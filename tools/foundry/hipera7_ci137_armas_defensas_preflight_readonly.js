/* HIPERA-7 — CI137 Armas/Defensas item preflight v02
 * READ ONLY. Lists world Items, embedded Actor Items, and registered Item packs.
 * Captures img + flags.hiperaustralis-sheet.background by ID.
 * Downloads a JSON report when Foundry's saveDataToFile helper is available.
 * Does not unlock packs, create/update/delete documents, or change settings.
 */
(async () => {
  if (!game.user?.isGM) throw new Error("Ejecutar como GM en Hipera 7.");
  const values = c => {
    try { return Array.from(c?.values?.() ?? c ?? []); }
    catch (_) { return []; }
  };
  const plain = doc => typeof doc?.toObject === 'function' ? doc.toObject() : doc;
  const lower = v => String(v ?? '').trim().toLowerCase();
  const getFamily = o => {
    const hipera = lower(o?.system?.props?.hipera_tipo);
    const bridge = lower(o?.flags?.['meliaz-bridge']?.kind);
    if (['arma','armas','weapon'].includes(hipera) || ['arma','armas','weapon'].includes(bridge)) return 'arma';
    if (['defensa','defensas','armor','armour','shield'].includes(hipera) || ['defensa','defensas','armor','armour','shield'].includes(bridge)) return 'defensa';
    return null;
  };
  const record = (doc, source, owner=null) => {
    const o = plain(doc) ?? {};
    const img = o.img ?? null;
    const background = o.flags?.['hiperaustralis-sheet']?.background ??
      o.flags?.hiperaustralisSheet?.background ?? null;
    const family = getFamily(o);
    const paths = [img,background].filter(v => typeof v === 'string');
    const pathHint = paths.some(v => /(?:^|\/)(?:armas|defensas)(?:\/|$)/i.test(v));
    const nameHint = /arma|defensa|escudo|cuchillo|hacha|lanza|arco|casco|coraza|manta|peto|capa|celada|armadura/i.test(String(o.name ?? ''));
    const backgroundHasValue = typeof background === 'string' && background.length > 0;
    // Include every Item with a sheet background even if its name/path is opaque.
    if (!family && !pathHint && !nameHint && !backgroundHasValue) return null;
    return {
      source,
      owner,
      id:o._id ?? o.id ?? null,
      name:o.name ?? null,
      documentType:o.type ?? null,
      family,
      hipera_tipo:o.system?.props?.hipera_tipo ?? null,
      bridgeKind:o.flags?.['meliaz-bridge']?.kind ?? null,
      template:o.system?.template ?? null,
      img,
      background,
      backgroundHasValue,
      pathHint,
      nameHint
    };
  };

  const worldItems = values(game.items).map(d => record(d,'world-item')).filter(Boolean);
  const actorItems = [];
  for (const actor of values(game.actors)) {
    for (const item of values(actor.items)) {
      const row = record(item,'actor-embedded-item',actor.name ?? actor.id);
      if (row) actorItems.push(row);
    }
  }

  const itemPacks = values(game.packs).filter(p => {
    const m=p.metadata ?? {};
    return m.type==='Item' || m.documentName==='Item' || p.documentName==='Item';
  });
  const packs = [];
  const packItems = [];
  for (const pack of itemPacks) {
    const collection=pack.collection ?? pack.metadata?.id ?? null;
    const meta=pack.metadata ?? {};
    const packInfo={
      collection,
      label:meta.label ?? pack.title ?? null,
      type:meta.type ?? null,
      locked:pack.locked ?? meta.locked ?? null,
      visible:pack.visible ?? meta.visible ?? null,
      count:null,
      readError:null
    };
    try {
      const docs=await pack.getDocuments();
      packInfo.count=docs.length;
      for (const item of docs) {
        const row=record(item,'compendium',collection);
        if(row)packItems.push(row);
      }
    } catch(e) {
      packInfo.readError=String(e?.message ?? e);
    }
    packs.push(packInfo);
  }

  const all=[...worldItems,...actorItems,...packItems];
  const report={
    diagnostic:'HIPERA7_CI137_ARMAS_DEFENSAS_PREFLIGHT_READONLY_v02',
    timestamp:new Date().toISOString(),
    world:{
      id:game.world?.id??null,
      title:game.world?.title??null,
      foundry:game.version??null,
      system:game.system?.id??null,
      systemVersion:game.system?.version??null,
      isGM:game.user?.isGM===true
    },
    counts:{
      worldItems:worldItems.length,
      actorEmbeddedItems:actorItems.length,
      compendiumItems:packItems.length,
      totalRows:all.length,
      byFamily:{
        arma:all.filter(x=>x.family==='arma').length,
        defensa:all.filter(x=>x.family==='defensa').length,
        unclassifiedHints:all.filter(x=>!x.family).length
      },
      withBackground:all.filter(x=>x.backgroundHasValue).length,
      withoutBackground:all.filter(x=>!x.backgroundHasValue).length
    },
    itemPacks:packs,
    worldArmaPackPresent:packs.some(p=>p.collection==='world.armas'),
    entries:all
  };
  const json=JSON.stringify(report,null,2);
  console.log('===== HIPERA-7 CI137 ARMAS/DEFENSAS PREFLIGHT · READ ONLY =====');
  console.log(json);
  if (typeof saveDataToFile === 'function') {
    saveDataToFile(json,'application/json','HIPERA7_CI137_ARMAS_DEFENSAS_PREFLIGHT_READONLY.json');
    console.info('Informe JSON descargado.');
  } else {
    console.info('saveDataToFile no disponible: copiar el JSON anterior desde la consola.');
  }
  return report;
})();
