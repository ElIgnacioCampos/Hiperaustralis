/* D3.4 — flags compatibility. Never call Foundry flag API with inactive LAB scope. */
export const D3_SCOPE = "meliaz-bridge-lab-d3";
export const LEGACY_SCOPE = "meliaz-bridge-lab";
export const DELETED = "__MELIAZ_D3_FLAG_DELETED_V1__";
const own = (obj, key) => obj != null && Object.hasOwn(obj, key);
const raw = (doc, scope) => doc?.flags?.[scope];
export function readFlag(doc, scope, key) {
  if (!doc) return undefined;
  if (scope !== D3_SCOPE) return doc.getFlag?.(scope, key);
  const active = raw(doc, D3_SCOPE);
  if (own(active, key)) return active[key] === DELETED ? undefined : active[key];
  const legacy = raw(doc, LEGACY_SCOPE);
  return own(legacy, key) ? legacy[key] : undefined;
}
export function writeFlag(doc, scope, key, value) {
  return doc.setFlag(scope, key, scope === D3_SCOPE && value == null ? DELETED : value);
}
export function deleteFlag(doc, scope, key) {
  // A scalar tombstone replaces a prior object, and a later setFlag replaces it.
  if (scope === D3_SCOPE) return doc.setFlag(scope, key, DELETED);
  return doc.unsetFlag(scope, key);
}
export function updateAction(doc, scope, changes, options) {
  // First nested write to a legacy chat action must preserve all untouched fields.
  // Subsequent writes use the original Foundry flattened-update contract.
  const prefix = `flags.${scope}.action.`;
  if (scope !== D3_SCOPE || own(raw(doc, scope), "action")) return doc.update(changes, options);
  const keys = Object.keys(changes).filter(k => k.startsWith(prefix));
  if (!keys.length) return doc.update(changes, options);
  const legacy = readFlag(doc, scope, "action");
  const action = legacy && typeof legacy === "object" ? structuredClone(legacy) : {};
  const next = {...changes};
  for (const key of keys) {
    const field = key.slice(prefix.length);
    if (!field || field.includes(".") || ["__proto__", "constructor", "prototype"].includes(field)) throw new Error("MELIAZ: unsupported action flag path: " + key);
    action[field] = changes[key];
    delete next[key];
  }
  next[`flags.${scope}.action`] = action;
  return doc.update(next, options);
}
