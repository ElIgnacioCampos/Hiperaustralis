/** Pure bounds planner for the Kona Newén/Aguante stepper. */
export function planKonaResourceChange(props, key, delta) {
  if (!props || !["newen", "aguante"].includes(key) || ![-1, 1].includes(delta)) return null;
  const current = Number(props[key] ?? 0);
  if (!Number.isFinite(current)) return null;
  let max = 4;
  if (key === "aguante") {
    const neque = Number(props.neque ?? 4);
    max = Number.isFinite(neque) ? Math.max(0, neque) : 4;
  }
  const next = Math.max(0, Math.min(max, current + delta));
  return { current, next, max };
}
