import {readFlag, D3_SCOPE, DELETED} from "./flag-compat.js";
/* LAB companion tokens: presentation only, no new combat action or resource. */
export function createCompanionTokens({moduleId, getLink}) {
  const FLAG='companionTokenV1', SOURCE='companionSourceV1', queues=new Map();
  const pathBudgetMs=1500; // bounded search, no polling or teleport fallback
  const values=c=>Array.from(c??[]);
  const activeGM=()=>globalThis.game?.user?.isGM && values(game.users).filter(u=>u.active&&u.isGM).sort((a,b)=>String(a.id).localeCompare(String(b.id)))[0]?.id===game.user.id;
  const tag=t=>readFlag(t, moduleId, FLAG);
  const isKona=a=>{const p=a?.system?.props;return a?.type==='character'&&p&&String(p.oficio??'').trim()&&['temple','picardia','neque'].every(k=>p[k]!==null&&p[k]!==''&&Number.isFinite(Number(p[k])))&&Number.isFinite(Number(p.sentir??p.onda))&&values(game.users).some(u=>!u.isGM&&a.testUserPermission?.(u,'OWNER'))&&!['HipRivalTpl00001','HipCriatTpl00001','HipAnimalTpl00001','HipObstTpl00001','HipCreatureTpl01','HipObstacTpl0001'].includes(a.system?.template);};
  const isSource=a=>a?.documentName==='Actor'&&['HipCriatTpl00001','HipAnimalTpl00001','HipCreatureTpl01'].includes(a.system?.template)&&!isKona(a);
  const managed=(scene,id)=>values(scene?.tokens).filter(t=>tag(t)?.ownerTokenId===id);
  function enqueue(task,k='world'){const p=(queues.get(k)??Promise.resolve()).catch(()=>{}).then(()=>activeGM()?task():undefined);queues.set(k,p);return p.finally(()=>{if(queues.get(k)===p)queues.delete(k);});}
  const finite=(v,f)=>Number.isFinite(Number(v))&&Number(v)>0?Number(v):f;
  function positions(scene,owner,pet,excludeId=null){
    const d=scene.getDimensions?.()??scene.dimensions;const g=finite(d?.size??scene.grid?.size,0);if(!g)return [];
    const rect=d?.sceneRect??{x:d?.sceneX??0,y:d?.sceneY??0,width:d?.sceneWidth??scene.width,height:d?.sceneHeight??scene.height};
    if(![rect.x,rect.y,rect.width,rect.height,owner.x,owner.y].every(Number.isFinite)||rect.width<=0||rect.height<=0)return [];
    const ow=finite(owner.width,1)*g,oh=finite(owner.height,1)*g,pw=finite(pet.width,1)*g,ph=finite(pet.height,1)*g;
    const cx=owner.x+ow/2,cy=owner.y+oh/2;
    const candidates=[[owner.x-pw,cy-ph/2],[owner.x+ow,cy-ph/2],[cx-pw/2,owner.y+oh],[cx-pw/2,owner.y-ph],[owner.x-pw,owner.y+oh],[owner.x+ow,owner.y+oh],[owner.x-pw,owner.y-ph],[owner.x+ow,owner.y-ph]];
    const collides=(x,y)=>values(scene.tokens).some(t=>t.id!==excludeId&&t.id!==owner.id&&x<t.x+finite(t.width,1)*g&&x+pw>t.x&&y<t.y+finite(t.height,1)*g&&y+ph>t.y);
    return candidates.map(([x,y])=>({x:Math.round(x),y:Math.round(y)})).filter(p=>p.x>=rect.x&&p.y>=rect.y&&p.x+pw<=rect.x+rect.width&&p.y+ph<=rect.y+rect.height&&!collides(p.x,p.y));
  }
  const activeCanvas=scene=>globalThis.canvas?.ready&&canvas.scene?.id===scene.id;
  function position(scene,owner,pet,excludeId=null){
    const candidates=positions(scene,owner,pet,excludeId);
    if(!values(scene.walls).length)return candidates[0]??null;
    // At spawn, avoid placing a companion on the far side of a wall.
    if(!activeCanvas(scene)||typeof owner.object?.checkCollision!=='function')return null;
    const g=finite(scene.getDimensions?.()?.size??scene.grid?.size,0);
    return candidates.find(p=>!owner.object.checkCollision({x:p.x+finite(pet.width,1)*g/2,y:p.y+finite(pet.height,1)*g/2,elevation:owner.elevation??0},{type:'move',mode:'any'}))??null;
  }
  const samePoint=(a,b)=>Math.abs(Number(a.x)-Number(b.x))<=1&&Math.abs(Number(a.y)-Number(b.y))<=1;
  const snapshot=t=>[t.x,t.y,t.elevation??0,t.level??null,t.width,t.height].join('|');
  async function routeTo(scene,owner,pet){
    if(!activeCanvas(scene)||typeof pet.object?.findMovementPath!=='function'||typeof pet.move!=='function')return false;
    // Do not invent climbing, flying or level transitions.
    if((owner.elevation??0)!==(pet.elevation??0)||(owner.level??null)!==(pet.level??null))return false;
    const targets=positions(scene,owner,pet,pet.id).sort((a,b)=>Math.hypot(a.x-pet.x,a.y-pet.y)-Math.hypot(b.x-pet.x,b.y-pet.y));
    if(targets.some(t=>samePoint(t,pet)))return true;
    const ownerAt=snapshot(owner),petAt=snapshot(pet),link=tag(pet)?.sourceUuid;
    const current=()=>activeGM()&&activeCanvas(scene)&&scene.tokens.get(owner.id)===owner&&scene.tokens.get(pet.id)===pet&&snapshot(owner)===ownerAt&&snapshot(pet)===petAt&&getLink(owner.actor)?.uuid===link;
    const deadline=Date.now()+pathBudgetMs;
    const origin={x:pet.x,y:pet.y,elevation:pet.elevation??0};
    const constrainOptions={ignoreWalls:false,ignoreCost:false};
    for(const target of targets){
      if(!current()||Date.now()>=deadline)return false;
      let job, timer, path;
      try{
        job=pet.object.findMovementPath([origin,{...target,elevation:origin.elevation}],{constrainOptions});
        if(!job?.promise)return false;
        path=await Promise.race([job.promise,new Promise(resolve=>{timer=setTimeout(()=>{job.cancel?.();resolve(null)},Math.max(1,deadline-Date.now()));})]);
      } catch {continue;} finally {clearTimeout(timer);}
      // Only complete paths are used. Partial paths must never become a direct jump.
      if(!Array.isArray(path)||path.length<2||!samePoint(path[0],origin)||!samePoint(path.at(-1),target)||!path.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)))continue;
      if(!current()||!positions(scene,owner,pet,pet.id).some(p=>samePoint(p,target)))return false;
      return await pet.move(path.slice(1),{constrainOptions,animate:true,pan:false,showRuler:false});
    }
    return false;
  }
  async function sourceActor(uuid){
    const src=await fromUuid(uuid);if(!isSource(src))return null;
    if(!src.pack&&game.actors?.get?.(src.id)===src)return src;
    if(!src.pack)return null; // never turn a synthetic token into a base actor
    const existing=values(game.actors).find(a=>readFlag(a, moduleId, SOURCE)?.uuid===uuid&&isSource(a));
    if(existing)return existing;
    const data=src.toObject();delete data._id;delete data._stats;data.folder=null;data.ownership={default:0};
    data.flags??={};data.flags[moduleId]??={};if(moduleId===D3_SCOPE)data.flags[moduleId].mascotaPortrait=DELETED;else delete data.flags[moduleId].mascotaPortrait;
    data.flags[moduleId][SOURCE]={uuid};
    return CONFIG.Actor.documentClass.create(data);
  }
  async function onCreate(owner){
    if(tag(owner)||!isKona(owner.actor)||!owner.parent?.tokens)return;
    const scene=owner.parent,id=owner.id;
    return enqueue(async()=>{
      const live=scene.tokens.get(id);if(!live||tag(live)||!isKona(live.actor)||managed(scene,id).length)return;
      const link=getLink(live.actor);if(!link?.uuid)return;
      const actor=await sourceActor(link.uuid);if(!actor||!scene.tokens.get(id)||getLink(live.actor)?.uuid!==link.uuid)return;
      const token=await actor.getTokenDocument({actorLink:false,hidden:!!live.hidden,elevation:live.elevation??0},{parent:scene});
      const data=token.toObject(),pos=position(scene,live,data);if(!pos)return;
      delete data._id;delete data._stats;data.actorId=actor.id;data.actorLink=false;data.x=pos.x;data.y=pos.y;
      // Companion must not provide extra player sight or light automatically.
      data.sight={...data.sight,enabled:false};data.light={...data.light,dim:0,bright:0};data.flags??={};data.flags[moduleId]??={};data.flags[moduleId][FLAG]={ownerTokenId:id,sourceUuid:link.uuid};
      if(managed(scene,id).length||!scene.tokens.get(id)||getLink(live.actor)?.uuid!==link.uuid)return;
      await scene.createEmbeddedDocuments('Token',[data]);
    });
  }
  async function onUpdate(owner,changes){
    if(tag(owner)||!owner.parent?.tokens||!['x','y','elevation','hidden'].some(k=>Object.hasOwn(changes??{},k)))return;
    const scene=owner.parent,id=owner.id;
    return enqueue(async()=>{const live=scene.tokens.get(id);if(!live)return;const link=getLink(live.actor);for(const pet of managed(scene,id)){
      if(tag(pet)?.sourceUuid!==link?.uuid)continue; // no silent replacement of a companion
      if(pet.hidden!==!!live.hidden)await pet.update({hidden:!!live.hidden});
      await routeTo(scene,live,pet);
    }},`follow:${scene.id}:${id}`);
  }
  async function onDelete(owner){if(tag(owner)||!owner.parent?.tokens)return;const scene=owner.parent;return enqueue(async()=>{const ids=managed(scene,owner.id).map(t=>t.id);if(ids.length)await scene.deleteEmbeddedDocuments('Token',ids);});}
  async function retryScene(scene){if(!activeCanvas(scene)||!activeGM())return;const ids=new Set(values(scene.tokens).map(t=>tag(t)?.ownerTokenId).filter(Boolean));await Promise.all([...ids].map(id=>{const owner=scene.tokens.get(id);return owner?onUpdate(owner,{x:owner.x}):null;}));}
  function install(){const wrap=f=>(...a)=>{void f(...a).catch(err=>console.warn('MELIAZ · compañero en escena:',err));};Hooks.on('createToken',wrap(onCreate));Hooks.on('updateToken',wrap(onUpdate));Hooks.on('deleteToken',wrap(onDelete));for(const event of ['createWall','updateWall','deleteWall'])Hooks.on(event,wrap(wall=>retryScene(wall.parent)));Hooks.on('canvasReady',wrap(c=>retryScene(c.scene)));}
  return {install,onCreate,onUpdate,onDelete,position,routeTo,retryScene};
}
