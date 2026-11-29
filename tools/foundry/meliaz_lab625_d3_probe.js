/* MELIAZ LAB 6.25.1 CORE3 — D3 read-only probe
 * Run once as GM and once as the assigned player while Actuar is open.
 * No Actor/Scene/Combat/Item/flag/setting writes.
 */
(() => {
  const moduleInfo = id => {
    const m = game.modules?.get(id);
    return {active:Boolean(m?.active),version:m?.version??m?.data?.version??m?.manifest?.version??null};
  };
  const rect = el => {
    const r=el?.getBoundingClientRect?.();
    return r?{x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height)}:null;
  };
  const controlsApp=ui.controls??null;
  const group=controlsApp?.controls?.hiperaLvdm??null;
  const tools=Object.entries(group?.tools??{}).map(([key,t])=>({key,title:t?.title??null,visible:t?.visible??null,button:t?.button??null,order:t?.order??null,hasHandler:typeof t?.onChange==='function'}));
  const expected=['combate','descanso','kawin'];
  const exactTools=tools.length===3&&expected.every((key,i)=>tools[i]?.key===key);
  const root=controlsApp?.element??document;
  const domMatches=Array.from(root.querySelectorAll?.('*')??[]).filter(el=>{
    const s=[el.dataset?.control,el.dataset?.tool,el.title,el.getAttribute?.('aria-label'),el.textContent].filter(Boolean).join(' ');
    return /hiperaLvdm|Voz del Mundo|Combate|Descanso|Kawín/i.test(s);
  }).slice(0,25).map(el=>({tag:el.tagName,cls:String(el.className??'').slice(0,90),control:el.dataset?.control??null,tool:el.dataset?.tool??null,title:el.title||null,aria:el.getAttribute?.('aria-label')??null,text:String(el.textContent??'').trim().slice(0,80),rect:rect(el)}));
  const menu=document.querySelector('#ha-meliaz-act-menu');
  const disk=menu?.querySelector('.ha-act-disk')??null;
  const core=menu?.querySelector('.ha-act-core')??null;
  const actor=globalThis.canvas?.tokens?.controlled?.[0]?.actor??game.user?.character??null;
  const p=actor?.system?.props??{};
  const style=document.getElementById('ha-round-marker-style-lab625');
  const coreRect=rect(core),diskRect=rect(disk);
  const centered=Boolean(coreRect&&diskRect&&Math.abs((coreRect.x+coreRect.width/2)-(diskRect.x+diskRect.width/2))<=8&&Math.abs((coreRect.y+coreRect.height/2)-(diskRect.y+diskRect.height/2))<=8);
  const newen=p.newen!==undefined&&p.newen!==null&&p.newen!==''?`${Number(p.newen)}/4`:'—';
  const aguante=p.aguante!==undefined&&p.aguante!==null&&p.aguante!==''&&p.neque!==undefined&&p.neque!==null&&p.neque!==''?`${Number(p.aguante)}/${Number(p.neque)}`:'—';
  const valuesMatch=Boolean(core&&core.innerText.includes(`Newén ${newen}`)&&core.innerText.includes(`Aguante ${aguante}`));
  const groupDom=domMatches.some(x=>/hiperaLvdm|Voz del Mundo/i.test([x.control,x.title,x.aria,x.text].filter(Boolean).join(' ')));
  const report={
    runtime:{foundry:game.version??null,system:game.system?.id??null,systemVersion:game.system?.version??null,world:game.world?.id??null,scene:canvas?.scene?.name??null},
    user:{id:game.user?.id??null,isGM:game.user?.isGM===true},
    modules:{stable:moduleInfo('meliaz-bridge'),lab:moduleInfo('meliaz-bridge-lab'),socketlib:moduleInfo('socketlib'),csb:moduleInfo('custom-system-builder')},
    lvdm:{registered:Boolean(group),visible:group?.visible??null,exactTools,tools,groupDom,domMatches},
    actuar:{menuOpen:Boolean(menu),corePresent:Boolean(core),coreText:core?.innerText?.trim()??null,coreRect,diskRect,centered,stylePresent:Boolean(style),valuesMatch,actor:actor?.name??null,resources:{newen:p.newen??null,aguante:p.aguante??null,neque:p.neque??null}}
  };
  report.status={
    labActive:report.modules.lab.active&&String(report.modules.lab.version??'').includes('6.25.1'),
    stableInactive:!report.modules.stable.active,
    lvdm:report.user.isGM?(group&&group.visible===true&&exactTools?(groupDom?'PASS_REGISTERED_AND_DOM':'REGISTERED_DOM_NEEDS_INSPECTION'):'FAIL_REGISTER_OR_TOOLS'):(!group?'PASS_HIDDEN_FOR_PLAYER':'FAIL_PLAYER_VISIBILITY'),
    actuar:!menu?'NOT_OPEN_RUN_WHILE_ACTUAR_IS_OPEN':(core&&centered&&style?(actor?(valuesMatch?'PASS_VISIBLE_AND_VALUES_MATCH':'VISIBLE_VALUES_NEED_COMPARISON'):'VISIBLE_ACTOR_NOT_FOUND'):'FAIL_CORE_OR_CSS')
  };
  window.__MELIAZ_D3_ACTUAR_LVDM_CORE3__=report;
  console.log('MELIAZ LAB 6.25.1 CORE3 · D3 READ-ONLY REPORT',report);
  console.table(tools);console.table(domMatches);
  return report;
})();
