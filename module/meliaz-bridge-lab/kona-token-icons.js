import {readFlag, D3_SCOPE} from "./flag-compat.js";
/* MELIAZ LAB D3 — no coactivation with stable Bridge or the legacy LAB package. */
if (game.modules?.get("meliaz-bridge")?.active || game.modules?.get("meliaz-bridge-lab")?.active) {
  console.error("MELIAZ LAB D3: BLOQUEADO. Desactiva Bridge estable y LAB original; no se registró ningún hook.");
} else {
/*
 * Hiperaustralis · MELIAZ Bridge — Kona full-body token icon bank (D3 clone)
 * Data reads retain legacy compatibility; writes and assets belong to D3.
 * 52 source PNGs are preserved; 40 derived WebP images are currently registered in the active bank.
 */
const KONA_TOKEN_ICON_MODULE_ID = D3_SCOPE;
const KONA_TOKEN_ICON_PACKAGE_ID = "meliaz-bridge-lab-d3";
const KONA_TOKEN_ICON_EXCLUDED_IDS = Object.freeze([]); // La selección activa se define por los 40 registros del banco; los 52 PNG originales se conservan.
const KONA_TOKEN_ICON_BANK = Object.freeze([
  {
    "id": "PJ-001",
    "culture": "Mapuche",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-001.webp`
  },
  {
    "id": "PJ-002",
    "culture": "Mapuche",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-002.webp`
  },
  {
    "id": "PJ-003",
    "culture": "Mapuche",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-003.webp`
  },
  {
    "id": "PJ-004",
    "culture": "Mapuche",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-004.webp`
  },
  {
    "id": "PJ-005",
    "culture": "Aymara",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-005.webp`
  },
  {
    "id": "PJ-006",
    "culture": "Aymara",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-006.webp`
  },
  {
    "id": "PJ-007",
    "culture": "Aymara",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-007.webp`
  },
  {
    "id": "PJ-008",
    "culture": "Aymara",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-008.webp`
  },
  {
    "id": "PJ-009",
    "culture": "Lickanantay",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-009.webp`
  },
  {
    "id": "PJ-010",
    "culture": "Lickanantay",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-010.webp`
  },
  {
    "id": "PJ-011",
    "culture": "Lickanantay",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-011.webp`
  },
  {
    "id": "PJ-012",
    "culture": "Lickanantay",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-012.webp`
  },
  {
    "id": "PJ-013",
    "culture": "Nordicos",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-013.webp`
  },
  {
    "id": "PJ-014",
    "culture": "Nordicos",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-014.webp`
  },
  {
    "id": "PJ-015",
    "culture": "Nordicos",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-015.webp`
  },
  {
    "id": "PJ-016",
    "culture": "Nordicos",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-016.webp`
  },
  {
    "id": "PJ-017",
    "culture": "Chinchorro",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-017.webp`
  },
  {
    "id": "PJ-018",
    "culture": "Chinchorro",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-018.webp`
  },
  {
    "id": "PJ-019",
    "culture": "Chinchorro",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-019.webp`
  },
  {
    "id": "PJ-020",
    "culture": "Chinchorro",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-020.webp`
  },
  {
    "id": "PJ-021",
    "culture": "Polinesia_oriental",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-021.webp`
  },
  {
    "id": "PJ-022",
    "culture": "Polinesia_oriental",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-022.webp`
  },
  {
    "id": "PJ-023",
    "culture": "Polinesia_oriental",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-023.webp`
  },
  {
    "id": "PJ-024",
    "culture": "Polinesia_oriental",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-024.webp`
  },
  {
    "id": "PJ-025",
    "culture": "Selknam",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-025.webp`
  },
  {
    "id": "PJ-026",
    "culture": "Selknam",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-026.webp`
  },
  {
    "id": "PJ-027",
    "culture": "Selknam",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-027.webp`
  },
  {
    "id": "PJ-028",
    "culture": "Selknam",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-028.webp`
  },
  {
    "id": "PJ-029",
    "culture": "Aonikenk",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-029.webp`
  },
  {
    "id": "PJ-030",
    "culture": "Aonikenk",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-030.webp`
  },
  {
    "id": "PJ-031",
    "culture": "Aonikenk",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-031.webp`
  },
  {
    "id": "PJ-032",
    "culture": "Aonikenk",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-032.webp`
  },
  {
    "id": "PJ-033",
    "culture": "Kawesqar",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-033.webp`
  },
  {
    "id": "PJ-034",
    "culture": "Kawesqar",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-034.webp`
  },
  {
    "id": "PJ-035",
    "culture": "Kawesqar",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-035.webp`
  },
  {
    "id": "PJ-036",
    "culture": "Kawesqar",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-036.webp`
  },
  {
    "id": "PJ-037",
    "culture": "Yagan",
    "office": "Sabio/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-037.webp`
  },
  {
    "id": "PJ-038",
    "culture": "Yagan",
    "office": "Cantor/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-038.webp`
  },
  {
    "id": "PJ-039",
    "culture": "Yagan",
    "office": "Viajero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-039.webp`
  },
  {
    "id": "PJ-040",
    "culture": "Yagan",
    "office": "Guerrero/a",
    "src": `modules/meliaz-bridge-lab-d3/assets/kona-token-icons/PJ-040.webp`
  }
].map(record => Object.freeze({
  ...record,
  cultureKey: konaTokenIconNormalize(record.culture),
  officeKey: konaTokenIconOfficeKey(record.office)
})));
const KONA_TOKEN_ICON_FLAG_PATH = "konaTokenIconPath";
const KONA_TOKEN_ICON_FLAG_ID = "konaTokenIconId";
const KONA_TOKEN_ICON_FLAG_LOCK = "konaTokenIconLocked";
const KONA_TOKEN_ICON_BUILD = "0.23.98";
const KONA_TOKEN_ICON_DEBUG = true;

function konaTokenIconDebug(message, details = undefined) {
  if (!KONA_TOKEN_ICON_DEBUG) return;
  if (details === undefined) console.info(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] ${message}`);
  else console.info(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] ${message}`, details);
}

const KONA_TOKEN_ICON_PENDING = new Map();
function konaTokenIconSchedule(label, callback, actor = null) {
  const key = actor?.uuid ?? actor?.id ?? "__global__";
  const current = KONA_TOKEN_ICON_PENDING.get(key);
  if (current) {
    // Coalesce repeated hooks; retain only the latest requested reconciliation.
    current.next = { label, callback, actor };
    return;
  }
  const state = { next: null };
  KONA_TOKEN_ICON_PENDING.set(key, state);
  queueMicrotask(async () => {
    try {
      let task = { label, callback, actor };
      do {
        state.next = null;
        await Promise.resolve().then(task.callback);
        task = state.next;
      } while (task);
    } catch (error) {
      console.error(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] ${label} falló.`, {
        actorId: actor?.id ?? null, actorName: actor?.name ?? null, error
      });
    } finally {
      KONA_TOKEN_ICON_PENDING.delete(key);
    }
  });
}

function konaTokenIconIsGenerationLocked(actor) {
  // El candado canónico de la hoja controla capacidades y generación Kona.
  // La bandera específica antigua se conserva solo como compatibilidad de lectura.
  return Boolean(
    readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, "capacidadesLocked") ||
    readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_LOCK)
  );
}

function konaTokenIconNormalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function konaTokenIconOfficeKey(value) {
  const key = konaTokenIconNormalize(value);
  if (key.startsWith("sabio") || key === "taita") return "sabio";
  if (key.startsWith("cantor") || key === "pueta") return "cantor";
  if (key.startsWith("viajero") || key === "patiperro") return "viajero";
  if (key.startsWith("guerrero") || key === "weichan") return "guerrero";
  return "";
}

function konaTokenIconActorCulture(actor) {
  const props = actor?.system?.props ?? {};
  const value = konaTokenIconNormalize(props.cultura ?? props.culture ?? "");
  if (!value) return "";
  const exact = KONA_TOKEN_ICON_BANK.find(record => record.cultureKey === value);
  if (exact) return exact.cultureKey;
  // Acepta etiquetas de interfaz como "Cultura Mapuche" sin crear nuevas culturas.
  const contained = KONA_TOKEN_ICON_BANK
    .filter(record => value.includes(record.cultureKey))
    .sort((a, b) => b.cultureKey.length - a.cultureKey.length)[0];
  return contained?.cultureKey ?? "";
}

function konaTokenIconActorOffice(actor) {
  const props = actor?.system?.props ?? {};
  return konaTokenIconOfficeKey(props.oficio ?? props.office ?? "");
}

function konaTokenIconIsKonaPJ(actor) {
  const props = actor?.system?.props;
  if (!actor || actor.documentName !== "Actor" || !props) return false;
  if (actor.type && actor.type !== "character") return false;
  // En la ficha real probada, Cultura puede estar vacía aunque el actor tenga
  // Oficio y Maestrías Kona válidas. No exigir Cultura para mostrar el token.
  const office = String(props.oficio ?? props.office ?? "").trim();
  const hasMastery = ["temple", "onda", "picardia", "neque"].some(key =>
    Object.prototype.hasOwnProperty.call(props, key) && props[key] !== undefined && props[key] !== null
  );
  return Boolean(office && hasMastery);
}

function konaTokenIconRandom(pool) {
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

function konaTokenIconChooseInitial(actor) {
  const cultureKey = konaTokenIconActorCulture(actor);
  const officeKey = konaTokenIconActorOffice(actor);
  // Prioridad 1: coincidencia exacta Cultura + Oficio.
  if (cultureKey && officeKey) {
    const exact = KONA_TOKEN_ICON_BANK.find(record => record.cultureKey === cultureKey && record.officeKey === officeKey);
    if (exact) return exact;
  }
  // Prioridad 2: si no existe coincidencia exacta Cultura + Oficio, sortear dentro del Oficio.
  const officePool = officeKey ? KONA_TOKEN_ICON_BANK.filter(record => record.officeKey === officeKey) : [];
  if (officePool.length) return konaTokenIconRandom(officePool);
  // Prioridad 3: si no hay fichas del Oficio, probar el conjunto de la Cultura.
  const culturePool = cultureKey ? KONA_TOKEN_ICON_BANK.filter(record => record.cultureKey === cultureKey) : [];
  if (culturePool.length) return konaTokenIconRandom(culturePool);
  // Último recurso: sorteo general entre las fichas elegibles.
  return konaTokenIconRandom(KONA_TOKEN_ICON_BANK);
}

function konaTokenIconChooseReroll(actor) {
  const currentId = readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_ID);
  const officeKey = konaTokenIconActorOffice(actor);
  const officePool = officeKey
    ? KONA_TOKEN_ICON_BANK.filter(record => record.officeKey === officeKey && record.id !== currentId)
    : [];
  if (officePool.length) return konaTokenIconRandom(officePool);
  const cultureKey = konaTokenIconActorCulture(actor);
  const culturePool = cultureKey
    ? KONA_TOKEN_ICON_BANK.filter(record => record.cultureKey === cultureKey && record.id !== currentId)
    : [];
  if (culturePool.length) return konaTokenIconRandom(culturePool);
  const pool = KONA_TOKEN_ICON_BANK.filter(record => record.id !== currentId);
  return konaTokenIconRandom(pool.length ? pool : KONA_TOKEN_ICON_BANK);
}

function konaTokenIconTokenSrc(tokenDoc) {
  return String(tokenDoc?.texture?.src ?? tokenDoc?._source?.texture?.src ?? "").trim();
}

function konaTokenIconPrototypeSrc(actor) {
  return String(actor?.prototypeToken?.texture?.src ?? "").trim();
}

// Read-only compatibility resolver for actors whose saved portrait/token path
// still points to the parent package. Never writes Actor data during sheet render.
function konaTokenIconPreviewSrc(actor) {
  const selectedId = readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_ID);
  const selected = KONA_TOKEN_ICON_BANK.find(record => record.id === selectedId);
  if (selected) return selected.src;
  const stored = String(
    readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_PATH) ??
    actor?.img ?? ""
  ).trim();
  const match = stored.match(/(?:^|\/)(PJ-\d+)\.webp(?:[?#].*)?$/i);
  const byFilename = match ? KONA_TOKEN_ICON_BANK.find(record => record.id.toLowerCase() === match[1].toLowerCase()) : null;
  return byFilename?.src ?? stored;
}

function konaTokenIconChanged(changes, path) {
  if (!changes || typeof changes !== "object") return false;
  if (Object.prototype.hasOwnProperty.call(changes, path)) return true;
  let current = changes;
  for (const part of path.split(".")) {
    if (!current || typeof current !== "object" || !Object.prototype.hasOwnProperty.call(current, part)) return false;
    current = current[part];
  }
  return true;
}

async function konaTokenIconApply(actor, record, { tokenDoc = null, mode = "culture-office", forceSync = false } = {}) {
  if (!game.user?.isGM || !konaTokenIconIsKonaPJ(actor) || !record) return false;
  if (konaTokenIconIsGenerationLocked(actor)) return false;

  // One selected image is intentionally shared by the actor portrait, prototype token,
  // and all placed scene tokens. This is the current Kona LAB behavior.
  const update = {
    img: record.src,
    "prototypeToken.texture.src": record.src,
    [`flags.${KONA_TOKEN_ICON_MODULE_ID}.${KONA_TOKEN_ICON_FLAG_PATH}`]: record.src,
    [`flags.${KONA_TOKEN_ICON_MODULE_ID}.${KONA_TOKEN_ICON_FLAG_ID}`]: record.id,
    [`flags.${KONA_TOKEN_ICON_MODULE_ID}.konaTokenIconCulture`]: record.culture,
    [`flags.${KONA_TOKEN_ICON_MODULE_ID}.konaTokenIconOffice`]: record.office,
    [`flags.${KONA_TOKEN_ICON_MODULE_ID}.konaTokenIconMode`]: mode
  };
  const actorImg = String(actor?.img ?? actor?._source?.img ?? "").trim();
  const prototypeSrc = konaTokenIconPrototypeSrc(actor);
  const previousPath = String(readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_PATH) ?? "");
  const previousId = readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_ID);
  const needsActorUpdate = actorImg !== record.src || prototypeSrc !== record.src || previousPath !== record.src || previousId !== record.id;
  if (needsActorUpdate) await actor.update(update, { render: false });

  // Keep already placed tokens in sync, including tokens whose image was originally
  // created by Tokenizer. Kona's selected icon is the authoritative image for this LAB.
  const candidates = new Set();
  for (const doc of Array.from(canvas?.scene?.tokens ?? [])) {
    if (doc?.actorId === actor.id || doc?.actor?.id === actor.id) candidates.add(doc);
  }
  if (tokenDoc) candidates.add(tokenDoc);
  for (const doc of candidates) {
    const source = konaTokenIconTokenSrc(doc);
    if (source === record.src) continue;
    try {
      await doc.update({ "texture.src": record.src }, { render: false });
    } catch (error) {
      console.warn("MELIAZ Bridge · Kona token LAB: no pude actualizar una ficha de escena.", error);
    }
  }
  return true;
}

async function konaTokenIconEnsure(actor, tokenDoc = null) {
  if (!game.user?.isGM || !konaTokenIconIsKonaPJ(actor)) return false;
  const previousPath = String(readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_PATH) ?? "");
  const previousId = readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_ID);
  if (previousPath) {
    const selected = KONA_TOKEN_ICON_BANK.find(record => record.id === previousId);
    if (!selected) return false;
    const actorImg = String(actor?.img ?? actor?._source?.img ?? "").trim();
    const protoSrc = konaTokenIconPrototypeSrc(actor);
    const tokenSrc = konaTokenIconTokenSrc(tokenDoc);
    if (actorImg === selected.src && protoSrc === selected.src && (!tokenDoc || tokenSrc === selected.src)) return true;
    return konaTokenIconApply(actor, selected, {
      tokenDoc,
      mode: readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, "konaTokenIconMode") ?? "culture-office",
      forceSync: true
    });
  }
  if (konaTokenIconIsGenerationLocked(actor)) return false;
  return konaTokenIconApply(actor, konaTokenIconChooseInitial(actor), { tokenDoc, mode: "culture-office" });
}

async function konaTokenIconReconcileActor(actor) {
  if (!game.user?.isGM || !konaTokenIconIsKonaPJ(actor)) return;
  if (konaTokenIconIsGenerationLocked(actor)) return;
  const selected = konaTokenIconChooseInitial(actor);
  if (!selected) return;
  const currentId = readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_ID);
  const currentPath = String(readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_PATH) ?? "");
  const actorImg = String(actor?.img ?? actor?._source?.img ?? "").trim();
  const prototypeSrc = konaTokenIconPrototypeSrc(actor);
  if (selected.id === currentId && selected.src === currentPath && actorImg === selected.src && prototypeSrc === selected.src) return;
  await konaTokenIconApply(actor, selected, { mode: "culture-office" });
}

function konaTokenIconHtmlRoot(html) {
  if (typeof HTMLElement !== "undefined" && html instanceof HTMLElement) return html;
  if (html?.[0] && typeof HTMLElement !== "undefined" && html[0] instanceof HTMLElement) return html[0];
  if (html?.element && typeof HTMLElement !== "undefined" && html.element instanceof HTMLElement) return html.element;
  return null;
}

function konaTokenIconInstallStyles() {
  if (document.getElementById("ha-kona-token-icon-style")) return;
  const style = document.createElement("style");
  style.id = "ha-kona-token-icon-style";
  style.textContent = `
    .ha-kona-token-display {
      position:absolute !important; left:84.5% !important; top:calc(31.25% - 13.5px) !important;
      width:12.5% !important; height:32.5% !important; z-index:45 !important;
      display:flex !important; align-items:center !important; justify-content:center !important;
      overflow:visible !important; pointer-events:none !important;
    }
    .ha-kona-token-display img {
      display:block !important; position:relative !important; top:3px !important; width:100% !important; height:100% !important;
      object-fit:contain !important; object-position:center center !important;
      background:transparent !important; border:0 !important; box-shadow:none !important;
      border-radius:0 !important; pointer-events:auto !important; cursor:pointer !important;
      transition:filter 120ms ease !important;
    }
    .ha-kona-token-display img:hover { filter:drop-shadow(0 0 3px rgba(139,53,37,.65)) !important; }
    .ha-kona-token-display img.ha-kona-token-locked { filter:grayscale(.2) drop-shadow(0 0 2px rgba(80,80,80,.65)) !important; cursor:not-allowed !important; }
    .ha-kona-token-display img:focus-visible { outline:1px solid #8b3525 !important; outline-offset:2px !important; }
  `;
  document.head.appendChild(style);
}


Hooks.once("ready", () => {
  konaTokenIconDebug("módulo cargado; banco disponible", {
    moduleActive: Boolean(game.modules?.get?.(KONA_TOKEN_ICON_PACKAGE_ID)?.active),
    foundryVersion: game.version ?? game.release?.version ?? "desconocida",
    isGM: Boolean(game.user?.isGM),
    eligibleAssets: KONA_TOKEN_ICON_BANK.length,
    excludedAssets: KONA_TOKEN_ICON_EXCLUDED_IDS.length
  });
  if (!game.user?.isGM) {
    console.warn(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] La asignación automática requiere permisos de GM.`);
  }
});

Hooks.on("createActor", actor => {
  if (!game.user?.isGM) return;
  konaTokenIconDebug("createActor detectado", {
    actorId: actor?.id, actorName: actor?.name, actorType: actor?.type,
    culture: actor?.system?.props?.cultura ?? actor?.system?.props?.culture ?? "",
    office: actor?.system?.props?.oficio ?? actor?.system?.props?.office ?? "",
    recognized: konaTokenIconIsKonaPJ(actor)
  });
  konaTokenIconSchedule("asignación tras crear actor", () => konaTokenIconEnsure(actor), actor);
});

Hooks.on("updateActor", (actor, changes) => {
  if (!game.user?.isGM || !konaTokenIconIsKonaPJ(actor)) return;
  const cultureChanged = konaTokenIconChanged(changes, "system.props.cultura") || konaTokenIconChanged(changes, "system.props.culture");
  const officeChanged = konaTokenIconChanged(changes, "system.props.oficio") || konaTokenIconChanged(changes, "system.props.office");
  if (!cultureChanged && !officeChanged) return;
  konaTokenIconSchedule("reconciliación por cambio real de Cultura/Oficio", () => konaTokenIconReconcileActor(actor), actor);
});

function konaTokenIconInstallSheetRefresh(application, html) {
  const actor = application?.actor ?? application?.document ?? null;
  const root = konaTokenIconHtmlRoot(html) ?? application?.element?.[0] ?? application?.element ?? null;
  const isKona = konaTokenIconIsKonaPJ(actor);
  const selectorFound = Boolean(root?.querySelector?.(".ha-kona-sheet"));
  konaTokenIconDebug("Diagnóstico render ficha", {
    hook: application?.constructor?.name ?? null,
    actorId: actor?.id ?? null,
    actorName: actor?.name ?? null,
    actorType: actor?.type ?? null,
    actorDocumentName: actor?.documentName ?? null,
    systemId: actor?.system?.id ?? actor?.system?.type ?? game.system?.id ?? null,
    systemKeys: actor?.system ? Object.keys(actor.system) : null,
    propsExists: Boolean(actor?.system?.props),
    propsKeys: actor?.system?.props ? Object.keys(actor.system.props) : null,
    cultura: actor?.system?.props?.cultura ?? null,
    culture: actor?.system?.props?.culture ?? null,
    oficio: actor?.system?.props?.oficio ?? null,
    office: actor?.system?.props?.office ?? null,
    isGM: Boolean(game.user?.isGM),
    isKona,
    htmlType: html?.constructor?.name ?? typeof html,
    htmlIsElement: typeof HTMLElement !== "undefined" && html instanceof HTMLElement,
    htmlFirstIsElement: typeof HTMLElement !== "undefined" && html?.[0] instanceof HTMLElement,
    applicationElementType: application?.element?.constructor?.name ?? null,
    rootType: root?.constructor?.name ?? null,
    rootClass: root?.className ?? null,
    rootId: root?.id ?? null,
    rootConnected: Boolean(root?.isConnected),
    rootHasQuerySelector: typeof root?.querySelector === "function",
    konaSheetCount: root?.querySelectorAll?.(".ha-kona-sheet")?.length ?? null,
    tokenDisplayCount: root?.querySelectorAll?.(".ha-kona-token-display")?.length ?? null
  });
  if (!game.user?.isGM || !isKona) {
    konaTokenIconDebug("Render omitido: no es GM o actor no Kona", { isGM: Boolean(game.user?.isGM), isKona });
    return;
  }
  if (!root) {
    console.warn(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] DIAG: no se pudo resolver la raíz de la ficha.`);
    return;
  }
  const canvas = root.matches?.(".ha-kona-sheet") ? root : root.querySelector?.(".ha-kona-sheet");
  if (!canvas) {
    console.warn(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] DIAG: raíz encontrada, pero no contiene .ha-kona-sheet.`, {
      rootClass: root.className ?? null,
      descendants: Array.from(root.querySelectorAll?.("[class]") ?? []).slice(0, 80).map(el => el.className).filter(Boolean)
    });
    return;
  }
  konaTokenIconInstallStyles();
  canvas.style.setProperty("position", "relative", "important");
  let display = canvas.querySelector(":scope > .ha-kona-token-display");
  if (!display) {
    display = document.createElement("div");
    display.className = "ha-kona-token-display";
    display.setAttribute("aria-label", "Token Kona");
    const image = document.createElement("img");
    image.className = "ha-kona-token-preview";
    image.alt = "Token del personaje";
    image.draggable = false;
    image.style.pointerEvents = "none";
    display.append(image);
    canvas.appendChild(display);
    konaTokenIconDebug("DIAG: contenedor e imagen estática insertados", {
      canvasClass: canvas.className ?? null,
      canvasConnected: Boolean(canvas.isConnected),
      displayConnected: Boolean(display.isConnected),
      childCount: canvas.children?.length ?? null
    });
  } else {
    konaTokenIconDebug("DIAG: contenedor de token ya existía", { displayConnected: Boolean(display.isConnected) });
  }
  // El propio token es el control: sin botón de regeneración.
  const image = display.querySelector(".ha-kona-token-preview");
  if (image && !image.dataset.konaHoverCycleBound) {
    image.dataset.konaHoverCycleBound = "true";
    image.tabIndex = 0;
    image.title = "Haz clic para elegir otro token Kona";
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", "Elegir otro token Kona");
    const changeToken = async event => {
      event.preventDefault(); event.stopPropagation();
      // El candado original de capacidades gobierna también la generación Kona.
      // Si está activo, no hacer nada ni mostrar una notificación.
      if (konaTokenIconIsGenerationLocked(actor)) return;
      try {
        const currentId = readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_ID);
        const record = currentId ? konaTokenIconChooseReroll(actor) : konaTokenIconChooseInitial(actor);
        const applied = await konaTokenIconApply(actor, record, { mode: currentId ? "sheet-reroll" : "sheet-initial" });
        if (applied) { image.src = record.src; ui.notifications?.info?.("MELIAZ: token actualizado y sincronizado."); }
        else ui.notifications?.warn?.("MELIAZ: no se pudo actualizar el token. Comprueba permisos, tipo de actor y Cultura/Oficio.");
      } catch (error) { console.error(`[MELIAZ KonaTokens ${KONA_TOKEN_ICON_BUILD}] Falló el cambio de token desde la ficha.`, error); ui.notifications?.error?.("MELIAZ: falló el cambio de token. Revisa la consola."); }
    };
    image.addEventListener("click", changeToken);
    image.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") changeToken(event); });
  }

  const current = konaTokenIconPreviewSrc(actor);
  const previewImage = display.querySelector(".ha-kona-token-preview");
  const isLocked = Boolean(readFlag(actor, KONA_TOKEN_ICON_MODULE_ID, KONA_TOKEN_ICON_FLAG_LOCK));
  if (previewImage) {
    previewImage.classList.toggle("ha-kona-token-locked", isLocked);
    previewImage.title = isLocked ? "Token bloqueado: desbloquea la selección automática para cambiarlo" : "Pasa el cursor y haz clic para elegir otro token Kona";
    previewImage.setAttribute("aria-label", isLocked ? "Token Kona bloqueado" : "Elegir otro token Kona");
  }
  if (previewImage && current && previewImage.getAttribute("src") !== current) previewImage.src = current;
  konaTokenIconDebug("DIAG: resultado final de render", {
    currentImage: current || null,
    imageSrc: image?.getAttribute("src") ?? null,
    imageComplete: Boolean(image?.complete),
    imageNaturalWidth: image?.naturalWidth ?? null,
    imageNaturalHeight: image?.naturalHeight ?? null,
    imageConnected: Boolean(image?.isConnected),
    displayRect: display?.getBoundingClientRect?.().toJSON?.() ?? null,
    canvasRect: canvas?.getBoundingClientRect?.().toJSON?.() ?? null
  });
}

const konaTokenIconOnRenderActorSheet = (application, html) => {
  konaTokenIconInstallSheetRefresh(application, html);
  if (!game.user?.isGM) return;
  // Render de hoja estrictamente de lectura: no sincronizar ni escribir Actor aquí.
};
// V1 sheets use renderActorSheet; ApplicationV2 sheets use renderActorSheetV2.
Hooks.on("renderActorSheet", konaTokenIconOnRenderActorSheet);
Hooks.on("renderActorSheetV2", konaTokenIconOnRenderActorSheet);

Hooks.on("createToken", tokenDoc => {
  if (!game.user?.isGM) return;
  const actor = tokenDoc?.actor ?? tokenDoc?.parent?.actor ?? null;
  if (actor) konaTokenIconSchedule("sincronización al crear token", () => konaTokenIconEnsure(actor, tokenDoc), actor);
});

// No se reacciona a updateToken: la sincronización propia no debe reabrir el ciclo.


konaTokenIconDebug(`script evaluado; banco LAB de fichas Kona listo (${KONA_TOKEN_ICON_BANK.length} fichas; retrato y token sincronizados; Cultura/Oficio, sorteo y candado).`);

}
