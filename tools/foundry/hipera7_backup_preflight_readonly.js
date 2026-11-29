/* HIPERA-7 — backup preflight / only read
 * Lists active modules, registered compendium packs, world document counts,
 * and Forge Assets Library paths referenced by loaded world documents.
 * No document writes, settings changes, exports, imports, or file operations.
 */
(() => {
  const values = collection => {
    try { return Array.from(collection?.values?.() ?? collection ?? []); }
    catch (_) { return []; }
  };
  const moduleList = values(game.modules);
  const relevantModules = moduleList
    .filter(m => m.active || /hiperaustralis|compendios|meliaz-bridge|socketlib/i.test(m.id))
    .map(m => ({
      id: m.id,
      title: m.title ?? null,
      version: m.version ?? m.data?.version ?? null,
      active: m.active === true
    }))
    .sort((a,b) => a.id.localeCompare(b.id));

  const packs = values(game.packs).map(p => {
    const m = p.metadata ?? {};
    const collection = p.collection ?? m.id ?? null;
    return {
      collection,
      packageId: collection?.includes('.') ? collection.split('.')[0] : 'world',
      label: m.label ?? p.title ?? null,
      type: m.type ?? null,
      documentName: m.documentName ?? null,
      locked: p.locked ?? m.locked ?? null,
      visible: p.visible ?? m.visible ?? null
    };
  }).sort((a,b) => String(a.collection).localeCompare(String(b.collection)));

  const documentCollections = {
    actors: game.actors,
    items: game.items,
    scenes: game.scenes,
    journals: game.journal,
    tables: game.tables,
    macros: game.macros,
    playlists: game.playlists,
    combats: game.combats,
    cards: game.cards
  };
  const documentCounts = Object.fromEntries(
    Object.entries(documentCollections).map(([key,col]) => [key, values(col).length])
  );

  const assetFiles = new Map();
  let assetReferenceCount = 0;
  const walk = (value, depth=0, seen=new WeakSet()) => {
    if (depth > 10 || value == null) return;
    if (typeof value === 'string') {
      const marker = 'assets.forge-vtt.com/';
      const i = value.indexOf(marker);
      if (i >= 0) {
        assetReferenceCount++;
        const tail = value.slice(i + marker.length).split(/[?#]/)[0];
        const parts = tail.split('/').filter(Boolean);
        const relative = parts.length > 1 ? parts.slice(1).join('/') : (parts[0] ?? '(root)');
        const folder = parts.length > 1 ? parts[1] : '(root)';
        const entry = assetFiles.get(relative) ?? {path: relative, folder, references: 0};
        entry.references++;
        assetFiles.set(relative, entry);
      }
      return;
    }
    if (typeof value !== 'object' || seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
      for (const item of value) walk(item, depth+1, seen);
    } else {
      for (const v of Object.values(value)) walk(v, depth+1, seen);
    }
  };

  for (const collection of Object.values(documentCollections)) {
    for (const doc of values(collection)) {
      const plain = typeof doc?.toObject === 'function' ? doc.toObject() : doc;
      walk(plain);
    }
  }

  const byFolder = new Map();
  for (const entry of assetFiles.values()) {
    byFolder.set(entry.folder, (byFolder.get(entry.folder) ?? 0) + entry.references);
  }

  const report = {
    diagnostic: 'HIPERA7_BACKUP_PREFLIGHT_READONLY_v01',
    timestamp: new Date().toISOString(),
    world: {
      id: game.world?.id ?? null,
      title: game.world?.title ?? null,
      foundry: game.version ?? null,
      system: game.system?.id ?? null,
      systemVersion: game.system?.version ?? game.system?.data?.version ?? null,
      isGM: game.user?.isGM === true
    },
    documentCounts,
    activeAndRelevantModules: relevantModules,
    compendiumPacks: packs,
    forgeAssetsReferencedByWorldDocuments: {
      note: 'Sólo referencias encontradas en documentos cargados; no enumera archivos no referenciados ni reemplaza un asset sync/export de Assets Library.',
      referenceCount: assetReferenceCount,
      uniqueFiles: assetFiles.size,
      folders: Array.from(byFolder.entries()).map(([folder,references])=>({folder,references})).sort((a,b)=>b.references-a.references),
      samples: Array.from(assetFiles.values()).slice(0,30)
    }
  };
  console.log('===== HIPERA-7 BACKUP PREFLIGHT · READ ONLY =====');
  console.log(JSON.stringify(report, null, 2));
  return report;
})();
