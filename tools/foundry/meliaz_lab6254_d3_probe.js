/* MELIAZ LAB 6.25.4 CORE5 — D3 acceptance recorder v03
 * Read-only observer. It does not write Foundry documents, flags, settings or Compendia.
 * Manual results live in this browser tab and export as a JSON evidence record.
 * Run separately as authority GM, second GM (if used), and player.
 */
(() => {
  'use strict';
  const MODULE='meliaz-bridge-lab-d3', DATA_NAMESPACE='meliaz-bridge-lab', STABLE='meliaz-bridge';
  const VERSION='0.24.206-lab.6.25.4-core5-d3.4';
  const SCHEMA='MELIAZ_D3_ACCEPTANCE_RECORD_v03';
  const EXPECTED=['combate','descanso','kawin','territorio','trokero'];
  const CASES=[
    'ENV-01','ENV-02','ENV-03','ENV-04',
    'CTRL-01','CTRL-02','CTRL-03','CTRL-04','CTRL-05',
    'ACT-01','ACT-02','ACT-03','ACT-04','ACT-05',
    'COM-01','COM-02','COM-03','COM-04','COM-05',
    'KAW-01','KAW-02','KAW-03','RES-01','RES-02','RES-03',
    'TRK-01','TRK-02','TRK-03','TRK-04','TRK-05','TRK-06','TRK-07','TRK-08','TRK-09',
    'TAR-01','MULTI-01','MULTI-02','MULTI-03','MULTI-04','OPS-01','OPS-02','FLAG-01','FLAG-02','FLAG-03'
  ];
  const STATUSES=['NOT_RUN','PASS','FAIL','BLOCKED','NOT_APPLICABLE'];
  const now=()=>new Date().toISOString();
  const visible=el=>{
    if(!el)return false;
    const s=getComputedStyle(el),r=el.getBoundingClientRect();
    return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)>0&&r.width>0&&r.height>0;
  };
  const moduleInfo=id=>{
    const m=game.modules?.get(id);
    return {active:Boolean(m?.active),version:m?.version??m?.data?.version??m?.manifest?.version??null};
  };
  const atLeast=(actual,minimum)=>{
    const a=String(actual??'').match(/\d+/g)??[],b=String(minimum??'').match(/\d+/g)??[];
    if(!a.length||!b.length)return false;
    for(let i=0;i<Math.max(a.length,b.length);i++){
      const x=Number(a[i]??0),y=Number(b[i]??0);
      if(x>y)return true;if(x<y)return false;
    }
    return true;
  };
  const activeGMs=()=>Array.from(game.users??[]).filter(u=>u.active&&u.isGM).sort((a,b)=>String(a.id).localeCompare(String(b.id)));
  const authority=()=>{
    const g=activeGMs();
    return {activeGMCount:g.length,currentUserIsGM:game.user?.isGM===true,
      currentUserIsAuthority:Boolean(game.user?.isGM&&g[0]?.id===game.user.id),
      policy:'first_active_GM_sorted_by_user_id'};
  };
  const snapshot=label=>({
    label:String(label||'snapshot'),at:now(),
    actors:game.actors?.size??null,worldItems:game.items?.size??null,
    scenes:game.scenes?.size??null,combats:game.combats?.size??null,
    chatMessages:game.messages?.size??null,
    activeSceneTokens:canvas?.scene?.tokens?.size??null,
    controlledTokens:canvas?.tokens?.controlled?.length??null,
    activeCombat:Boolean(game.combat?.started),activeCombatRound:game.combat?.round??null,
    currentTargetCount:game.user?.targets?.size??null
  });
  const state={
    schema:SCHEMA,runId:crypto?.randomUUID?.()??('D3-'+Date.now()),createdAt:now(),
    build:{moduleId:MODULE,moduleVersion:VERSION,
      sourceBranch:'work/meliaz-lab6254-d3-clone-20261130',
      sourceCommit:null,
      previousSourceCommit:'191ddbcdf08be06cc1f51c15852d3d928e0e437d',
      buildLineage:'D3.4 active-scope flag compatibility plus D3.3 strict CI137 routing'},
    role:game.user?.isGM?'GM':'PLAYER',automatic:null,lastProbe:null,
    manual:Object.fromEntries(CASES.map(id=>[id,{status:'NOT_RUN',note:'',evidence:[],recordedAt:null}])),
    snapshots:[],worldWriteWatches:[],targetCaptures:[],notes:[]
  };
  const activeObservers=new Map();let observerSeq=0;

  function run(){
    const stable=moduleInfo(STABLE),legacy=moduleInfo(DATA_NAMESPACE),lab=moduleInfo(MODULE),socket=moduleInfo('socketlib');
    const compendios=moduleInfo('hiperaustralis-compendios-prototype');
    const itemPack=game.packs?.get?.('hiperaustralis-compendios-prototype.ha-proto-items');
    const compendiosReady=Boolean(compendios.active&&itemPack?.documentName==='Item');
    const system={id:game.system?.id??null,version:game.system?.version??game.system?.data?.version??null};
    const group=ui.controls?.controls?.hiperaLvdm??null;
    const tools=Object.entries(group?.tools??{}).map(([key,t])=>({
      key,visible:t?.visible===true,hasHandler:typeof t?.onChange==='function',titlePresent:Boolean(t?.title)
    }));
    const exactFive=tools.length===EXPECTED.length&&EXPECTED.every((x,i)=>tools[i]?.key===x);
    const allHandlers=tools.length===EXPECTED.length&&tools.every(t=>t.visible&&t.hasHandler&&t.titlePresent);
    const menu=document.querySelector('#ha-meliaz-act-menu');
    const core=menu?.querySelector('.ha-act-core');
    const cell=key=>menu?.querySelector('.ha-act-resource-'+key);
    const cellInfo=key=>{
      const el=cell(key);if(!el)return null;
      const s=getComputedStyle(el),value=el.querySelector('.ha-act-resource-value')?.textContent?.trim()??'';
      return {label:el.querySelector('.ha-act-resource-label')?.textContent?.trim()??null,
        valuePresent:Boolean(value),valueHasDenominator:value.includes('/'),
        borderWidth:s.borderWidth,borderStyle:s.borderStyle,visible:visible(el)};
    };
    const cells={newen:cellInfo('newen'),aguante:cellInfo('aguante')};
    const coreStyle=core?getComputedStyle(core):null;
    const coreNoOuterFrame=Boolean(coreStyle&&(coreStyle.borderStyle==='none'||parseFloat(coreStyle.borderWidth)===0)&&coreStyle.pointerEvents==='none');
    const sheet=document.querySelector('.ha-kona-sheet.ha-kona-experimental-sheet');
    const tokenPreview=sheet?.querySelector('.ha-kona-token-preview');
    const tokenPreviewInfo={present:Boolean(tokenPreview),src:tokenPreview?.getAttribute('src')??null,
      loaded:Boolean(tokenPreview?.complete&&tokenPreview?.naturalWidth>0),naturalWidth:tokenPreview?.naturalWidth??null};
    const stepper=key=>{
      const root=sheet?.querySelector('.ha-step-'+key);
      const buttons=Array.from(root?.querySelectorAll('button[data-ha-resource]')??[]);
      return {present:Boolean(root),visible:visible(root),count:buttons.length,
        deltas:buttons.map(b=>b.dataset.haDelta),
        correctContract:buttons.length===2&&buttons.every(b=>b.dataset.haResource===key)&&buttons.map(b=>b.dataset.haDelta).sort().join(',')==='-1,1'};
    };
    const marker=document.querySelector('#ha-meliaz-round-marker');
    const header=marker?.querySelector('header strong')?.textContent?.trim()??null;
    const af=game.combat?.flags?.[MODULE], lf=game.combat?.flags?.[DATA_NAMESPACE];
    const rawState=af&&Object.hasOwn(af,'roundMarkerV1')?af.roundMarkerV1:lf?.roundMarkerV1;
    const mstate=rawState==='__MELIAZ_D3_FLAG_DELETED_V1__'?null:rawState??null;
    const match=header?.match(/Ronda\s+(\d+)/i);
    const headerRound=match?Number(match[1]):null;
    const auth=authority();
    const report={
      schema:SCHEMA,capturedAt:now(),
      runtime:{foundryVersion:game.version??null,system,lab,legacyLab:legacy,stable,socketlib:socket,
        compendios:{...compendios,canonicalItemPack:'hiperaustralis-compendios-prototype.ha-proto-items',packAvailable:Boolean(itemPack),documentName:itemPack?.documentName??null,ready:compendiosReady},
        activeSceneTokenCount:canvas?.scene?.tokens?.size??null,
        activeCombat:Boolean(game.combat?.started),activeCombatRound:game.combat?.round??null},
      user:{role:game.user?.isGM?'GM':'PLAYER',authority:auth},
      controls:{groupPresent:Boolean(group),groupVisible:group?.visible===true,
        exactFiveInOrder:exactFive,allFiveVisibleWithHandlers:allHandlers,tools},
      actuar:{menuOpen:Boolean(menu),corePresent:Boolean(core),coreVisible:visible(core),coreNoOuterFrame,
        cells,independentCells:Boolean(cells.newen&&cells.aguante&&cells.newen.label==='Newén'&&cells.aguante.label==='Aguante'),
        valuesHaveNoDenominators:Boolean(cells.newen&&cells.aguante&&cells.newen.valuePresent&&cells.aguante.valuePresent&&!cells.newen.valueHasDenominator&&!cells.aguante.valueHasDenominator),
        cellBordersPresent:Boolean(cells.newen&&cells.aguante&&[cells.newen,cells.aguante].every(x=>x.borderStyle!=='none'&&parseFloat(x.borderWidth)>0))},
      konaSheet:{open:Boolean(sheet),tokenPreview:tokenPreviewInfo,newenStepper:stepper('newen'),aguanteStepper:stepper('aguante'),
        descansoButtonAbsent:Boolean(sheet&&!sheet.querySelector('.ha-descanso-button'))},
      roundMarker:{present:Boolean(marker),visible:visible(marker),header,headerRound,
        stateRound:mstate?.round??null,headerRoundMatchesState:Boolean(mstate&&headerRound!==null&&headerRound===Number(mstate.round)),
        pendingCount:Array.isArray(mstate?.pending)?mstate.pending.length:null,
        usedCount:Array.isArray(mstate?.used)?mstate.used.length:null},
      targeting:{nativeTargetSetAvailable:Boolean(game.user?.targets&&typeof game.user.targets[Symbol.iterator]==='function'),
        currentTargetCount:game.user?.targets?.size??null,
        instruction:'Arm target capture, use Foundry Select Targets / T, then stop capture.'},
      automatic:{}
    };
    const a=report.automatic;
    a.moduleVersion=lab.active&&String(lab.version??'')===VERSION?'PASS':'FAIL';
    a.stableInactive=!stable.active?'PASS':'FAIL';
    a.legacyLabInactive=!legacy.active?'PASS':'FAIL';
    a.dependencies=atLeast(game.version,'14.370')&&system.id==='custom-system-builder'&&atLeast(system.version,'6.1.2')&&socket.active&&compendiosReady?'PASS':'FAIL';
    a.compendiosCanonicalPack=compendiosReady?'PASS':'FAIL';
    if(game.user?.isGM){
      a.lvdmGroup=group&&group.visible===true&&exactFive&&allHandlers?'PASS':'FAIL';
      a.authority=auth.currentUserIsAuthority?'PASS_AUTHORITY':'INFO_NON_AUTHORITY_GM';
    }else{
      a.lvdmGroup=!group?'PASS_HIDDEN_FOR_PLAYER':'FAIL_PLAYER_CAN_SEE_GROUP';
      a.authority='NOT_APPLICABLE';
    }
    a.actuar=!menu?'OPEN_ACTUAR_AND_RERUN':(report.actuar.independentCells&&report.actuar.valuesHaveNoDenominators&&report.actuar.cellBordersPresent&&coreNoOuterFrame?'PASS':'FAIL');
    a.steppers=!sheet?'OPEN_KONA_SHEET_AND_RERUN':(report.konaSheet.newenStepper.correctContract&&report.konaSheet.aguanteStepper.correctContract?'PASS':'FAIL');
    a.descansoSheet=!sheet?'OPEN_KONA_SHEET_AND_RERUN':(report.konaSheet.descansoButtonAbsent?'PASS':'FAIL');
    a.roundMarker=!report.runtime.activeCombat?'START_ISOLATED_COMBAT_AND_RERUN':(report.roundMarker.present&&report.roundMarker.visible&&report.roundMarker.headerRoundMatchesState?'PASS':'FAIL');
    report.snapshot=snapshot('automatic-probe');
    state.automatic=report.automatic;state.lastProbe=report;
    console.group('MELIAZ LAB D3 6.25.4 CORE5 · acceptance probe v03');
    console.table(Object.entries(a).map(([test,result])=>({test,result})));
    console.log(report);console.groupEnd();return report;
  }

  function record(id,status,note,evidence){
    if(!CASES.includes(id))throw new Error('Unknown D3 case: '+id);
    if(!STATUSES.includes(status))throw new Error('Invalid status: '+status);
    const refs=Array.isArray(evidence)?evidence.map(String):(evidence?[String(evidence)]:[]);
    if(status==='PASS'&&!refs.length)throw new Error('PASS requires at least one evidence filename/reference.');
    state.manual[id]={status,note:String(note||''),evidence:refs,recordedAt:now()};
    console.info('D3 recorded',id,state.manual[id]);return state.manual[id];
  }
  function takeSnapshot(label){const x=snapshot(label);state.snapshots.push(x);console.info('D3 snapshot',x);return x;}
  const WRITE_HOOKS=['createActor','updateActor','deleteActor','createToken','updateToken','deleteToken',
    'createItem','updateItem','deleteItem','createCombat','updateCombat','deleteCombat',
    'createCombatant','updateCombatant','deleteCombatant','createScene','updateScene','deleteScene',
    'createChatMessage','updateChatMessage','deleteChatMessage'];
  function startWorldWriteWatch(label){
    if(!globalThis.Hooks||typeof Hooks.on!=='function'||typeof Hooks.off!=='function')throw new Error('Foundry Hooks API unavailable.');
    const id='world-write-'+(++observerSeq),events=[],callbacks=[];
    for(const hook of WRITE_HOOKS){const fn=()=>events.push({hook,at:now()});Hooks.on(hook,fn);callbacks.push({hook,fn});}
    activeObservers.set(id,{type:'worldWrites',label:String(label||id),events,callbacks});return id;
  }
  function stopWorldWriteWatch(id){
    const o=activeObservers.get(id);if(!o||o.type!=='worldWrites')throw new Error('Unknown world-write observer: '+id);
    for(const x of o.callbacks)Hooks.off(x.hook,x.fn);
    const result={label:o.label,eventCount:o.events.length,events:o.events.slice()};
    state.worldWriteWatches.push(result);activeObservers.delete(id);return result;
  }
  function startTargetCapture(label){
    if(!globalThis.Hooks||typeof Hooks.on!=='function'||typeof Hooks.off!=='function')throw new Error('Foundry Hooks API unavailable.');
    const id='target-events-'+(++observerSeq),events=[];
    const fn=(user,token,targeted)=>{if(user?.id===game.user?.id)events.push({targeted:Boolean(targeted),tokenPresent:Boolean(token),at:now()});};
    Hooks.on('targetToken',fn);activeObservers.set(id,{type:'targetEvents',label:String(label||id),events,callbacks:[{hook:'targetToken',fn}]});return id;
  }
  function stopTargetCapture(id){
    const o=activeObservers.get(id);if(!o||o.type!=='targetEvents')throw new Error('Unknown target observer: '+id);
    for(const x of o.callbacks)Hooks.off(x.hook,x.fn);
    const result={label:o.label,eventCount:o.events.length,targetedEvents:o.events.filter(x=>x.targeted).length,
      untargetedEvents:o.events.filter(x=>!x.targeted).length,events:o.events.slice()};
    state.targetCaptures.push(result);activeObservers.delete(id);return result;
  }
  function stopAllObservers(){
    const stopped=[];
    for(const [id,o] of Array.from(activeObservers.entries())){
      for(const x of o.callbacks)Hooks.off(x.hook,x.fn);
      stopped.push({id,type:o.type,label:o.label,eventCount:o.events.length});activeObservers.delete(id);
    }
    return stopped;
  }
  function note(value){state.notes.push({at:now(),note:String(value)});}
  function report(){
    return JSON.parse(JSON.stringify({...state,
      activeObservers:Array.from(activeObservers.entries()).map(([id,o])=>({id,type:o.type,label:o.label})),
      exportedAt:now(),currentRole:game.user?.isGM?'GM':'PLAYER',currentAuthority:authority()}));
  }
  function download(filename){
    const name=String(filename||('D3_LAB6_25_4_CORE5_'+state.role+'_'+state.runId)).replace(/[^a-zA-Z0-9_-]+/g,'_');
    const blob=new Blob([JSON.stringify(report(),null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=name+'.json';document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),3000);return link.download;
  }
  const api={schema:SCHEMA,cases:CASES.slice(),statuses:STATUSES.slice(),run,record,snapshot:takeSnapshot,
    startWorldWriteWatch,stopWorldWriteWatch,startTargetCapture,stopTargetCapture,stopAllObservers,note,report,download,
    help:[
      'Run: __MELIAZ_D3_LAB6254__.run()',
      'Record: record(\"ACT-01\",\"PASS\",\"Two resource cells visible\",[\"GM_Actuar.png\"])',
      'Trokero: snapshot(\"BEFORE\"); startWorldWriteWatch(\"Trokero\"); perform preview; stopWorldWriteWatch(id); snapshot(\"AFTER\")',
      'Target: startTargetCapture(\"Rival\"); use Foundry Select Targets / T; stopTargetCapture(id)',
      'Export: download(\"D3_LAB6_25_4_CORE5_GM\"). PASS requires evidence.'
    ]};
  window.__MELIAZ_D3_LAB6254__=api;
  console.info('MELIAZ D3 recorder v02 ready. Run __MELIAZ_D3_LAB6254__.run(); no Foundry documents were changed.');
  return api;
})();