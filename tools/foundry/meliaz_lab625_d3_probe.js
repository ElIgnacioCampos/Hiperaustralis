/* MELIAZ LAB 6.25 — D3 probe Actuar + LVDM
 * READ-ONLY: no Actor, Scene, Combat, Item, flag, setting or module writes.
 * Run in the Foundry browser console. Run once as GM and once as the assigned player
 * while that player's Actuar menu is open.
 */
(() => {
  const moduleInfo = id => {
    const m = game.modules?.get(id);
    return { active: Boolean(m?.active), version: m?.version ?? m?.data?.version ?? m?.manifest?.version ?? null };
  };
  const rectOf = el => {
    const r = el?.getBoundingClientRect?.();
    return r ? { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) } : null;
  };
  const styleOf = el => {
    if (!el) return null;
    const s = getComputedStyle(el);
    return {
      display: s.display, visibility: s.visibility, opacity: s.opacity,
      position: s.position, zIndex: s.zIndex, fontSize: s.fontSize,
      width: s.width, height: s.height, background: s.backgroundColor
    };
  };

  const controlsApp = ui.controls ?? null;
  const controlRecord = controlsApp?.controls ?? null;
  const group = controlRecord?.hiperaLvdm ?? null;
  const tools = Object.entries(group?.tools ?? {}).map(([key, tool]) => ({
    key, name: tool?.name ?? null, title: tool?.title ?? null,
    visible: tool?.visible ?? null, button: tool?.button ?? null,
    order: tool?.order ?? null, hasHandler: typeof tool?.onChange === "function"
  }));

  const root = controlsApp?.element ?? document;
  const domMatches = Array.from(root.querySelectorAll?.("*") ?? [])
    .filter(el => {
      const text = [
        el.dataset?.control, el.dataset?.tool, el.title,
        el.getAttribute?.("aria-label"), el.textContent
      ].filter(Boolean).join(" ");
      return /hiperaLvdm|Voz del Mundo|Agregar Trokero|Territorio|Combate|Descanso|Kawín/i.test(text);
    })
    .slice(0, 30)
    .map(el => ({
      tag: el.tagName, className: String(el.className ?? "").slice(0, 100),
      control: el.dataset?.control ?? null, tool: el.dataset?.tool ?? null,
      title: el.title || null, aria: el.getAttribute?.("aria-label") ?? null,
      text: String(el.textContent ?? "").trim().slice(0, 90),
      rect: rectOf(el), style: styleOf(el)
    }));

  const menu = document.querySelector("#ha-meliaz-act-menu");
  const core = menu?.querySelector(".ha-act-core") ?? null;
  const disk = menu?.querySelector(".ha-act-disk") ?? null;
  const actor = globalThis.canvas?.tokens?.controlled?.[0]?.actor ?? game.user?.character ?? null;
  const props = actor?.system?.props ?? {};
  const styleNew = document.getElementById("ha-round-marker-style-lab625");
  const styleOld = document.getElementById("ha-round-marker-style");
  let cssRuleCount = null;
  try { cssRuleCount = styleNew?.sheet?.cssRules?.length ?? null; } catch (_) {}

  const isGM = game.user?.isGM === true;
  const expectedTools = ["combate", "descanso", "kawin", "territorio", "trokero"];
  const hasExpectedTools = expectedTools.every(name => Boolean(group?.tools?.[name]));
  const exactlyFiveTools = tools.length === 5 && hasExpectedTools;
  const groupDomFound = domMatches.some(row =>
    /hiperaLvdm|Voz del Mundo/i.test([row.control, row.title, row.aria, row.text].filter(Boolean).join(" "))
  );
  const coreRect = rectOf(core), diskRect = rectOf(disk);
  const coreCentered = Boolean(coreRect && diskRect &&
    Math.abs((coreRect.x + coreRect.width / 2) - (diskRect.x + diskRect.width / 2)) <= 8 &&
    Math.abs((coreRect.y + coreRect.height / 2) - (diskRect.y + diskRect.height / 2)) <= 8);
  const coreStyle = styleOf(core);
  const coreVisible = Boolean(core && coreStyle &&
    coreStyle.display !== "none" && coreStyle.visibility !== "hidden" &&
    Number(coreStyle.opacity) > 0 && (coreRect?.width ?? 0) > 0 &&
    (coreRect?.height ?? 0) > 0);
  const expectedNewen = props.newen !== null && props.newen !== undefined && props.newen !== ""
    ? `${Number(props.newen)}/4` : "—";
  const expectedAguante = props.aguante !== null && props.aguante !== undefined && props.aguante !== "" &&
    props.neque !== null && props.neque !== undefined && props.neque !== ""
    ? `${Number(props.aguante)}/${Number(props.neque)}` : "—";
  const resourceValuesMatch = Boolean(core &&
    core.innerText.includes(`Newén ${expectedNewen}`) &&
    core.innerText.includes(`Aguante ${expectedAguante}`));

  const report = {
    runtime: {
      foundry: game.version ?? null, system: game.system?.id ?? null,
      systemVersion: game.system?.version ?? null, world: game.world?.id ?? null,
      scene: globalThis.canvas?.scene?.name ?? null
    },
    user: { id: game.user?.id ?? null, isGM },
    modules: {
      stable: moduleInfo("meliaz-bridge"),
      lab: moduleInfo("meliaz-bridge-lab"),
      socketlib: moduleInfo("socketlib"),
      csb: moduleInfo("custom-system-builder")
    },
    lvdm: {
      expectedForGM: isGM, registered: Boolean(group),
      visible: group?.visible ?? null, order: group?.order ?? null,
      toolCount: tools.length, exactlyFiveTools, groupDomFound,
      tools, domMatches
    },
    actuar: {
      menuOpen: Boolean(menu), corePresent: Boolean(core),
      coreText: core?.innerText?.trim() ?? null,
      coreVisible, coreCentered, resourceValuesMatch,
      coreRect, diskRect, coreStyle,
      styleLab625Present: Boolean(styleNew), styleLab625RuleCount: cssRuleCount,
      legacyStylePresent: Boolean(styleOld),
      actor: actor?.name ?? null,
      resources: { newen: props.newen ?? null, aguante: props.aguante ?? null, neque: props.neque ?? null }
    }
  };

  report.status = {
    labActive: report.modules.lab.active && String(report.modules.lab.version ?? "").includes("6.25"),
    stableInactive: !report.modules.stable.active,
    lvdm: isGM
      ? (group && group.visible === true && exactlyFiveTools
          ? (groupDomFound ? "PASS_OBJECT_AND_DOM" : "REGISTERED_DOM_NEEDS_INSPECTION")
          : "NOT_REGISTERED_OR_INCOMPLETE")
      : (!group ? "PASS_HIDDEN_FOR_PLAYER" : "CHECK_PLAYER_VISIBILITY"),
    actuar: !menu ? "NOT_OPEN_RUN_WHILE_ACTUAR_IS_OPEN"
      : (coreVisible && coreCentered && /Newén/.test(core.innerText) && /Aguante/.test(core.innerText)
          ? (actor ? (resourceValuesMatch ? "PASS_VISIBLE_VALUES_MATCH" : "VISIBLE_VALUES_NEED_COMPARISON") : "PASS_VISIBLE_ACTOR_NOT_FOUND")
          : "FAIL_OR_STALE_CSS")
  };

  window.__MELIAZ_D3_ACTUAR_LVDM__ = report;
  console.log("MELIAZ LAB 6.25 · D3 READ-ONLY REPORT", report);
  console.table(tools);
  console.table(domMatches);
  return report;
})();
