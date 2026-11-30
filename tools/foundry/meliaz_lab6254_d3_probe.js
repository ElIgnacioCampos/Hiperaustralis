/* MELIAZ LAB 6.25.4 CORE5 — D3 read-only probe
 * Run as GM and assigned player in an isolated test world.
 * No Actor/Scene/Combat/Item/flag/setting writes; no hooks are registered.
 * Open an active combat and the Actuar menu before running for full UI coverage.
 */
(() => {
  const MODULE='meliaz-bridge-lab', VERSION='0.24.206-lab.6.25.4-core5';
  const moduleInfo=id=>{const m=game.modules?.get(id);return {active:Boolean(m?.active),version:m?.version??m?.data?.version??m?.manifest?.version??null};};
  const system={id:game.system?.id??null,version:game.system?.version??game.system?.data?.version??null};
  const atLeast=(actual,minimum)=>{const a=String(actual??'').match(/\d+/g)?.map(Number)??[],b=String(minimum).match(/\d+/g)?.map(Number)??[];if(!a.length||!b.length)return false;for(let i=0;i<Math.max(a.length,b.length);i++){const x=a[i]??0,y=b[i]??0;if(x>y)return true;if(x<y)return false;}return true;};
  const visible=el=>{if(!el)return false;const s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)>0&&r.width>0&&r.height>0;};
  const group=ui.controls?.controls?.hiperaLvdm??null;
  const tools=Object.entries(group?.tools??{}).map(([key,t])=>({key,title:t?.title??null,visible:t?.visible??null,hasHandler:typeof t?.onChange==='function'}));
  const expected=['combate','descanso','kawin','territorio','trokero'];
  const exactTools=tools.length===expected.length&&expected.every((x,i)=>tools[i]?.key===x);
  const controlRoot=ui.controls?.element??document;
  const controlDom=Array.from(controlRoot.querySelectorAll?.('*')??[]).filter(el=>{
    const s=[el.dataset?.control,el.dataset?.tool,el.title,el.getAttribute?.('aria-label'),el.textContent].filter(Boolean).join(' ');
    return /hiperaLvdm|Voz del Mundo|Agregar Trokero|Territorio|Descanso/i.test(s);
  }).slice(0,20).map(el=>({tag:el.tagName,control:el.dataset?.control??null,tool:el.dataset?.tool??null,title:el.title||null,text:String(el.textContent??'').trim().slice(0,70),visible:visible(el)}));
  const menu=document.querySelector('#ha-meliaz-act-menu');
  const core=menu?.querySelector('.ha-act-core')??null;
  const cell=(key)=>menu?.querySelector('.ha-act-resource-'+key)??null;
  const cellData=key=>{const el=cell(key);return el?{label:el.querySelector('.ha-act-resource-label')?.textContent?.trim()??null,value:el.querySelector('.ha-act-resource-value')?.textContent?.trim()??null,border:getComputedStyle(el).borderWidth,borderStyle:getComputedStyle(el).borderStyle,visible:visible(el)}:null;};
  const coreStyle=core?getComputedStyle(core):null;
  const cells={newen:cellData('newen'),aguante:cellData('aguante')};
  const cellValuesNoDenominators=Object.values(cells).every(x=>x&&x.value&&!x.value.includes('/'));
  const independentCells=Boolean(cells.newen&&cells.aguante&&cells.newen.label==='Newén'&&cells.aguante.label==='Aguante');
  const coreNoOuterFrame=Boolean(coreStyle&&(coreStyle.borderStyle==='none'||parseFloat(coreStyle.borderWidth)===0)&&coreStyle.pointerEvents==='none');
  const sheet=document.querySelector('.ha-kona-sheet.ha-kona-experimental-sheet');
  const newenStepper=sheet?.querySelector('.ha-step-newen')??null;
  const aguanteStepper=sheet?.querySelector('.ha-step-aguante')??null;
  const stepperInfo=el=>el?{buttons:el.querySelectorAll('button[data-ha-resource]').length,deltas:Array.from(el.querySelectorAll('button[data-ha-resource]')).map(b=>b.dataset.haDelta),visible:visible(el)}:null;
  const descansoSheetButton=sheet?.querySelector('.ha-descanso-button')??null;
  const marker=document.querySelector('#ha-meliaz-round-marker');
  const markerHeader=marker?.querySelector('header strong')?.textContent?.trim()??null;
  const roundLabel=/Ronda\s+\d+/i.test(markerHeader??'');
  const stable=moduleInfo('meliaz-bridge'),lab=moduleInfo(MODULE),socket=moduleInfo('socketlib');
  const report={
    runtime:{foundry:game.version??null,system,world:game.world?.id??null,scene:canvas?.scene?.name??null},
    user:{id:game.user?.id??null,isGM:game.user?.isGM===true},
    modules:{stable,lab,socket},
    requirements:{foundryMinimum:'14.370',foundryPass:atLeast(game.version,'14.370'),systemExpected:'custom-system-builder',systemPass:system.id==='custom-system-builder'&&atLeast(system.version,'6.1.2'),socketlibActive:socket.active},
    lvdm:{present:Boolean(group),visible:group?.visible??null,exactFiveTools:exactTools,tools,controlDom},
    actuar:{menuOpen:Boolean(menu),corePresent:Boolean(core),coreVisible:visible(core),cells,independentCells,cellValuesNoDenominators,coreNoOuterFrame,stepperNewen:stepperInfo(newenStepper),stepperAguante:stepperInfo(aguanteStepper),descansoSheetButtonPresent:Boolean(descansoSheetButton)},
    roundMarker:{present:Boolean(marker),visible:visible(marker),header:markerHeader,roundLabel},
    targeting:{nativeTargetSetAvailable:Boolean(game.user?.targets&&typeof game.user.targets[Symbol.iterator]==='function'),currentTargetCount:game.user?.targets?.size??null,manualInteractionCheck:'Use Foundry Select Targets / T; verify targetToken updates game.user.targets. No custom double-click handler is installed.'}
  };
  report.status={
    labVersion:lab.active&&String(lab.version??'')===VERSION?'PASS':'FAIL',
    stableInactive:!stable.active?'PASS':'FAIL',
    dependencies:report.requirements.foundryPass&&report.requirements.systemPass&&socket.active?'PASS':'FAIL',
    lvdm:game.user?.isGM?(group&&group.visible===true&&exactTools?'PASS':'FAIL'):(group?'FAIL_PLAYER_CAN_SEE_GROUP':'PASS_HIDDEN_FOR_PLAYER'),
    actuar:!menu?'OPEN_ACTUAR_AND_RERUN':(independentCells&&cellValuesNoDenominators&&coreNoOuterFrame?'PASS':'FAIL'),
    steppers:!sheet?'OPEN_KONA_SHEET_AND_RERUN':(newenStepper?.querySelectorAll('button[data-ha-resource]').length===2&&aguanteStepper?.querySelectorAll('button[data-ha-resource]').length===2?'PASS':'FAIL'),
    descanso:!sheet?'OPEN_KONA_SHEET_AND_RERUN':(!descansoSheetButton?'PASS':'FAIL'),
    roundMarker:!game.combat?.started?'START_ISOLATED_COMBAT_AND_RERUN':(marker&&visible(marker)&&roundLabel?'PASS':'FAIL')
  };
  window.__MELIAZ_D3_LAB6254_CORE5__=report;
  console.log('MELIAZ LAB 6.25.4 CORE5 · D3 READ-ONLY REPORT',report);
  console.table(tools);console.table(Object.entries(report.status).map(([test,result])=>({test,result})));
  return report;
})();
