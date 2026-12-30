import { invoke } from "@tauri-apps/api/core";
import { ask, open } from "@tauri-apps/plugin-dialog";
import "./style-explorer.css";
import "./style-observatory.css";
import "./style-observatory-views.css";
import { applyStatic, detectLang, getLang, modeLabel, ruleLabel, setLang, t } from "./i18n.ts";
import {
  allRules,
  allTags,
  EMPTY_FILTERS,
  filterAndSort,
  flagsOf,
  type FilterState,
  type SeverityFilter,
  type SortKey,
} from "./lib/filters.ts";
import { fmtSize } from "./lib/report.ts";
import { appVersion, checkForUpdate, installUpdate, onUpdateProgress, percent } from "./lib/updates.ts";
import { openSettings } from "./ui/settings.ts";
import type { UpdateInfo } from "./types/updater.ts";
import { annotationOf, applySettings, maps, onSave, saveSettings, setMaps, settings, updateAnnotation } from "./store.ts";
import type { Lang, MapDetail, MapSummary, Settings, Theme } from "./types.ts";
import { openAudit } from "./ui/audit.ts";
import { openCompare } from "./ui/compare.ts";
import { detailHtml, disposeDetail, wireDetail } from "./ui/detail.ts";
import { escapeHtml, trapTab } from "./ui/dom.ts";
import { initModal, isModalOpen, openModal } from "./ui/modal.ts";
import { initPalette, type PaletteCommand } from "./ui/palette.ts";
import { initClaudeLink } from "./ui/claude-link.ts";
import type { SkinsController } from "./ui/skins/index.ts";

const gallery = document.querySelector<HTMLElement>("#gallery")!;
const statusBar = document.querySelector<HTMLElement>("#status")!;
const search = document.querySelector<HTMLInputElement>("#search")!;
const modeFilter = document.querySelector<HTMLSelectElement>("#mode-filter")!;
const sevFilter = document.querySelector<HTMLSelectElement>("#sev-filter")!;
const ruleFilter = document.querySelector<HTMLSelectElement>("#rule-filter")!;
const tagFilter = document.querySelector<HTMLSelectElement>("#tag-filter")!;
const favOnly = document.querySelector<HTMLButtonElement>("#fav-only")!;
const sortBy = document.querySelector<HTMLSelectElement>("#sort")!;
const pickButton = document.querySelector<HTMLButtonElement>("#pick")!;
const compareBtn = document.querySelector<HTMLButtonElement>("#compare")!;
const auditBtn = document.querySelector<HTMLButtonElement>("#audit")!;
const langBtn = document.querySelector<HTMLButtonElement>("#lang-toggle")!;
const themeBtn = document.querySelector<HTMLButtonElement>("#theme-toggle")!;
const updateBtn = document.querySelector<HTMLButtonElement>("#update-toggle")!;
const slotsInput = document.querySelector<HTMLInputElement>("#slots")!;
const drawer = document.querySelector<HTMLElement>("#drawer")!;
const drawerBody = document.querySelector<HTMLElement>("#drawer-body")!;
const scrim = document.querySelector<HTMLElement>("#scrim")!;
const closeDrawerBtn = document.querySelector<HTMLButtonElement>("#close-drawer")!;

const navMaps = document.querySelector<HTMLButtonElement>("#nav-maps")!;
const navSkins = document.querySelector<HTMLButtonElement>("#nav-skins")!;
const mapControls = document.querySelector<HTMLElement>("#map-controls")!;
const hero = document.querySelector<HTMLElement>("#hero")!;
const heroStats = document.querySelector<HTMLElement>("#hero-stats")!;
const modeChips = document.querySelector<HTMLElement>("#mode-chips")!;
const skinsSection = document.querySelector<HTMLElement>("#skins")!;
const claudeSection = document.querySelector<HTMLElement>("#claude")!;
const navClaude = document.querySelector<HTMLButtonElement>("#nav-claude")!;

/** elemento a devolver o foco quando o drawer fechar (o card que foi clicado/ativado) */
let lastFocused: HTMLElement | null = null;

/** filtros da galeria (a UI de seleção é só um espelho deste objeto) */
const filters: FilterState = { ...EMPTY_FILTERS };
/** mapas marcados para comparar (no máximo 2, por caminho) */
const compareSet: string[] = [];
/** detalhe aberto no momento (para redesenhar ao trocar de idioma) */
let current: { map: MapSummary; detail: MapDetail } | null = null;

type Tone = "info" | "error";
let status: { text: string; tone: Tone } = { text: "", tone: "info" };
/** falha da última gravação das configurações; fica à vista até uma gravação dar certo */
let saveError: string | null = null;

function setStatus(text: string, tone: Tone = "info") {
  status = { text, tone };
  const unsaved = saveError !== null && tone === "info";
  statusBar.textContent = unsaved ? t("settings.saveFailed", saveError!) : text;
  statusBar.dataset.tone = unsaved ? "error" : tone;
}

onSave((error) => {
  if (error === saveError) return;
  saveError = error;
  setStatus(status.text, status.tone);
});

// ------------------------------------------------------------------ tema e idioma

function systemTheme(): Theme {
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "☾" : "☀";
  themeBtn.setAttribute("aria-label", t("tools.theme"));
}

function refreshLanguage() {
  applyStatic();
  langBtn.textContent = getLang().toUpperCase();
  fillModeFilter();
  fillRuleFilter();
  fillTagFilter();
  applyTheme((document.documentElement.dataset.theme as Theme) || "dark");
  favOnly.title = t("filter.fav");
  render();
  updateCompareButton();
  if (current && !drawer.hidden) renderCurrentDetail();
  skins?.refreshLanguage();
  claude.refreshLanguage();
}

// ------------------------------------------------------------------ galeria

function visibleMaps(): MapSummary[] {
  return filterAndSort(maps, filters, settings.annotations, settings.slots, (m) => modeLabel(m.mode));
}

/** Miniaturas só são geradas quando o card entra na tela: 200 mapas de uma vez travaria. */
const lazyThumbs = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const card = entry.target as HTMLElement;
      lazyThumbs.unobserve(card);
      const path = card.dataset.path;
      const holder = card.querySelector<HTMLElement>(".thumb");
      if (!path || !holder || holder.dataset.loaded) continue;
      holder.dataset.loaded = "1";
      invoke<string>("map_thumbnail", { path })
        .then((svg) => {
          holder.innerHTML = svg;
        })
        .catch((err) => {
          holder.classList.add("thumb-error");
          holder.textContent = String(err);
        });
    }
  },
  { rootMargin: "300px" },
);

function updateCompareButton() {
  compareBtn.disabled = compareSet.length !== 2;
  compareBtn.textContent = compareSet.length ? t("compare.buttonN", compareSet.length) : t("compare.button");
}

function toggleCompare(map: MapSummary, on: boolean) {
  const at = compareSet.indexOf(map.path);
  if (on && at < 0) {
    if (compareSet.length === 2) compareSet.shift(); // o mais antigo sai
    compareSet.push(map.path);
  } else if (!on && at >= 0) {
    compareSet.splice(at, 1);
  }
  updateCompareButton();
  for (const box of gallery.querySelectorAll<HTMLInputElement>(".cmp-check")) {
    box.checked = compareSet.includes(box.closest<HTMLElement>(".card")!.dataset.path!);
  }
}

/** estatísticas do topo: total, críticos, avisos e o anel de "sem avisos" */
function renderHero() {
  const total = maps.length;
  let crit = 0;
  let warn = 0;
  for (const m of maps) {
    const flags = flagsOf(m, settings.slots);
    if (flags.some((f) => f.severity === "critical")) crit++;
    else if (flags.length) warn++;
  }
  const clean = total - crit - warn;
  const pct = total ? Math.round((clean / total) * 100) : 0;
  const off = 189 * (1 - pct / 100);
  heroStats.innerHTML = total
    ? `<div class="stat"><strong>${total}</strong><span>${escapeHtml(t("hero.maps"))}</span></div>
       <div class="stat crit"><strong>${crit}</strong><span>${escapeHtml(t("hero.critical"))}</span></div>
       <div class="stat warn"><strong>${warn}</strong><span>${escapeHtml(t("hero.warn"))}</span></div>
       <div class="ringcard">
         <svg class="ring" viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="obs-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38d9c3"/><stop offset="1" stop-color="#f6b93b"/></linearGradient></defs><circle class="bg" cx="35" cy="35" r="30"/><circle class="fg" cx="35" cy="35" r="30" style="--ring-off:${off.toFixed(1)}"/></svg>
         <div><strong>${pct}%</strong><span>${escapeHtml(t("hero.healthy"))}</span></div>
       </div>`
    : "";
}

/** chips de modo de jogo: espelho do select `#mode-filter` (que segue sendo a fonte da verdade) */
function renderModeChips() {
  const counts = new Map<string, number>();
  for (const m of maps) counts.set(m.mode, (counts.get(m.mode) ?? 0) + 1);
  const opts = Array.from(modeFilter.options).filter((o) => o.value);
  const make = (value: string, label: string, n: number) =>
    `<button type="button" class="mchip" data-mode="${escapeHtml(value)}" aria-pressed="${modeFilter.value === value}">${escapeHtml(label)} <b>${n}</b></button>`;
  modeChips.innerHTML = maps.length
    ? make("", t("filter.mode.all"), maps.length) + opts.map((o) => make(o.value, o.textContent ?? o.value, counts.get(o.value) ?? 0)).join("")
    : "";
  modeChips.hidden = !maps.length || mapControls.hidden;
}

modeChips.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".mchip");
  if (!btn) return;
  modeFilter.value = btn.dataset.mode ?? "";
  modeFilter.dispatchEvent(new Event("change"));
});

function render() {
  const list = visibleMaps();
  renderHero();
  renderModeChips();
  gallery.replaceChildren();

  if (!maps.length) {
    gallery.innerHTML = `<p class="empty">${t("gallery.empty")}</p>`;
    return;
  }
  if (!list.length) {
    gallery.innerHTML = `<p class="empty">${escapeHtml(t("gallery.noMatch"))}</p>`;
    return;
  }

  for (const map of list) {
    const flags = flagsOf(map, settings.slots);
    const note = annotationOf(map);
    const card = document.createElement("article");
    card.className = list.length >= 5 && !gallery.children.length ? "card feat" : "card";
    card.style.setProperty("--i", String(Math.min(gallery.children.length, 14)));
    card.dataset.path = map.path;
    if (flags.length) card.dataset.problem = flags.some((f) => f.severity === "critical") ? "critical" : "warn";

    card.innerHTML = `
      <div class="card-open" role="button" tabindex="0" aria-label="${escapeHtml(t("card.open", map.name))}">
        <div class="thumb"><div class="spinner"></div></div>
        <div class="meta">
          <div class="row">
            <h2>${escapeHtml(map.name)}</h2>
            <span class="chip mode-${map.mode}">${escapeHtml(modeLabel(map.mode))}</span>
          </div>
          ${map.title ? `<p class="title">${escapeHtml(map.title)}</p>` : ""}
          <dl class="facts">
            <div><dt>${escapeHtml(t("card.spawns"))}</dt><dd>${map.ct_spawns} CT · ${map.t_spawns} T</dd></div>
            <div><dt>${escapeHtml(t("card.entities"))}</dt><dd>${map.entity_count}</dd></div>
            <div><dt>${escapeHtml(t("card.file"))}</dt><dd>${fmtSize(map.file_size)}</dd></div>
          </dl>
          ${
            flags.length
              ? `<ul class="flags">${flags.map((p) => `<li class="${p.severity}">${escapeHtml(ruleLabel(p.id))}</li>`).join("")}</ul>`
              : ""
          }
          ${note.tags.length ? `<ul class="card-tags">${note.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>` : ""}
        </div>
      </div>
      <div class="card-tools">
        <label class="cmp-label" title="${escapeHtml(t("card.compare"))}">
          <input type="checkbox" class="cmp-check" aria-label="${escapeHtml(t("card.compareAria", map.name))}" ${compareSet.includes(map.path) ? "checked" : ""} />
        </label>
        <button class="fav-btn" aria-pressed="${note.favorite}" aria-label="${escapeHtml(t("note.favorite"))}" title="${escapeHtml(t("note.favorite"))}">${note.favorite ? "★" : "☆"}</button>
      </div>`;

    const opener = card.querySelector<HTMLElement>(".card-open")!;
    opener.addEventListener("click", () => openDetail(map, opener));
    opener.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetail(map, opener);
      }
    });
    card.querySelector<HTMLInputElement>(".cmp-check")!.addEventListener("change", (e) =>
      toggleCompare(map, (e.target as HTMLInputElement).checked),
    );
    const favBtn = card.querySelector<HTMLButtonElement>(".fav-btn")!;
    favBtn.addEventListener("click", async () => {
      const nextFav = !annotationOf(map).favorite;
      await updateAnnotation(map, { favorite: nextFav });
      if (filters.favoritesOnly) {
        render();
      } else {
        favBtn.setAttribute("aria-pressed", String(nextFav));
        favBtn.textContent = nextFav ? "★" : "☆";
      }
      fillTagFilter();
    });
    gallery.append(card);
    lazyThumbs.observe(card);
  }

  const problems = list.filter((m) => flagsOf(m, settings.slots).length).length;
  setStatus(
    problems ? t("status.count.problems", list.length, maps.length, problems) : t("status.count", list.length, maps.length),
  );
}

// ------------------------------------------------------------------ detalhe

/** invalida `openDetail` antigos: o último pedido vence, e fechar a gaveta cancela o pendente */
let detailRequest = 0;

async function openDetail(map: MapSummary, trigger?: HTMLElement) {
  const mine = ++detailRequest;
  lastFocused = trigger ?? (document.activeElement as HTMLElement | null);
  drawer.hidden = false;
  scrim.hidden = false;
  drawerBody.innerHTML = `<div class="loading">${escapeHtml(t("detail.reading", map.name))}</div>`;
  document.addEventListener("keydown", onDrawerKeydown);
  closeDrawerBtn.focus();

  try {
    const detail = await invoke<MapDetail>("map_detail", { path: map.path, slots: settings.slots });
    if (mine !== detailRequest) return;
    current = { map, detail };
    renderCurrentDetail();
  } catch (err) {
    if (mine !== detailRequest) return;
    drawerBody.innerHTML = `<div class="loading error">${escapeHtml(String(err))}</div>`;
  }
}

function renderCurrentDetail() {
  if (!current) return;
  disposeDetail();
  drawerBody.innerHTML = detailHtml(current.detail, current.map);
  wireDetail(drawerBody, current.detail, current.map, {
    slots: settings.slots,
    setStatus,
    onAnnotationChange: () => {
      render();
      fillTagFilter();
    },
  });
}

/** mantém o Tab preso dentro do drawer enquanto ele estiver aberto (foco não vaza pro fundo) */
function onDrawerKeydown(e: KeyboardEvent) {
  if (isModalOpen()) return;
  trapTab(drawer, e);
}

function closeDrawer() {
  detailRequest++;
  disposeDetail();
  current = null;
  drawer.hidden = true;
  scrim.hidden = true;
  drawerBody.replaceChildren();
  document.removeEventListener("keydown", onDrawerKeydown);
  lastFocused?.focus();
  lastFocused = null;
}

// ------------------------------------------------------------------ pasta e filtros

async function loadDir(dir: string) {
  setStatus(t("status.reading", dir));
  try {
    setMaps(await invoke<MapSummary[]>("scan_maps", { dir }));
    settings.last_dir = dir;
    await saveSettings();
    compareSet.length = 0;
    updateCompareButton();
    fillModeFilter();
    fillRuleFilter();
    fillTagFilter();
    render();
  } catch (err) {
    setStatus(String(err), "error");
  }
}

function fillSelect(select: HTMLSelectElement, first: [string, string], options: [string, string][]) {
  const current = select.value;
  select.replaceChildren(new Option(first[1], first[0]));
  for (const [value, label] of options) select.append(new Option(label, value));
  select.value = options.some(([v]) => v === current) ? current : "";
}

function fillModeFilter() {
  const seen = new Map<string, string>();
  for (const m of maps) seen.set(m.mode, modeLabel(m.mode));
  fillSelect(modeFilter, ["", t("filter.mode.all")], [...seen].sort((a, b) => a[1].localeCompare(b[1])));
  filters.mode = modeFilter.value;
}

function fillRuleFilter() {
  const rules = allRules(maps, settings.slots).map((id): [string, string] => [id, ruleLabel(id)]);
  fillSelect(ruleFilter, ["", t("filter.rule.any")], rules.sort((a, b) => a[1].localeCompare(b[1])));
  filters.rule = ruleFilter.value;
}

function fillTagFilter() {
  const tags = allTags(settings.annotations).map((tag): [string, string] => [tag, tag]);
  fillSelect(tagFilter, ["", t("filter.tag.any")], tags);
  filters.tag = tagFilter.value;
}

// -------------------------------------------------------------- seções (features)

let skins: SkinsController | null = null;
let skinsLoading: Promise<SkinsController> | null = null;
let activeView: "maps" | "skins" | "claude" = "maps";

function ensureSkins(): Promise<SkinsController> {
  if (skins) return Promise.resolve(skins);
  if (!skinsLoading) {
    skinsSection.innerHTML = `<div class="exp-state"><div class="spinner" aria-hidden="true"></div></div>`;
    skinsLoading = import("./ui/skins/index.ts")
      .then(({ initSkins }) => {
        skins = initSkins(skinsSection, {
          getLastDir: () => settings.last_dir,
        });
        return skins;
      })
      .catch((err) => {
        skinsLoading = null;
        skinsSection.innerHTML = `<div class="exp-state exp-error">${escapeHtml(String(err))}</div>`;
        throw err;
      });
  }
  return skinsLoading;
}

function switchView(view: "maps" | "skins" | "claude") {
  activeView = view;
  const showMaps = view === "maps";
  const showSkins = view === "skins";
  const showClaude = view === "claude";
  for (const [btn, on] of [
    [navMaps, showMaps],
    [navSkins, showSkins],
    [navClaude, showClaude],
  ] as const) {
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
  }
  mapControls.hidden = !showMaps;
  hero.hidden = !showMaps;
  modeChips.hidden = !showMaps || !maps.length;
  gallery.hidden = !showMaps;
  statusBar.hidden = !showMaps;
  skinsSection.hidden = !showSkins;
  claudeSection.hidden = !showClaude;
  if (showSkins) {
    void ensureSkins()
      .then((ctrl) => {
        if (activeView === "skins") ctrl.show();
      })
      .catch(() => {});
  } else {
    skins?.hide();
  }
  if (showClaude) claude.show();
  else claude.hide();
}

const claude = initClaudeLink(claudeSection, { getLastDir: () => settings.last_dir });

navMaps.addEventListener("click", () => switchView("maps"));
navSkins.addEventListener("click", () => switchView("skins"));
navClaude.addEventListener("click", () => switchView("claude"));

// ------------------------------------------------------------------------------------

pickButton.addEventListener("click", async () => {
  const dir = await open({ directory: true, multiple: false, title: t("pick.title") });
  if (typeof dir === "string") await loadDir(dir);
});

slotsInput.addEventListener("change", async () => {
  const value = Number.parseInt(slotsInput.value, 10);
  settings.slots = Number.isFinite(value) ? Math.min(128, Math.max(2, value)) : 32;
  slotsInput.value = String(settings.slots);
  await saveSettings();
  fillRuleFilter();
  render();
});

let searchDebounce = 0;
search.addEventListener("input", () => {
  window.clearTimeout(searchDebounce);
  searchDebounce = window.setTimeout(() => {
    filters.query = search.value;
    render();
  }, 120);
});
modeFilter.addEventListener("change", () => {
  filters.mode = modeFilter.value;
  render();
});
sevFilter.addEventListener("change", () => {
  filters.severity = sevFilter.value as SeverityFilter;
  render();
});
ruleFilter.addEventListener("change", () => {
  filters.rule = ruleFilter.value;
  render();
});
tagFilter.addEventListener("change", () => {
  filters.tag = tagFilter.value;
  render();
});
sortBy.addEventListener("change", () => {
  filters.sort = sortBy.value as SortKey;
  render();
});
favOnly.addEventListener("click", () => {
  filters.favoritesOnly = !filters.favoritesOnly;
  favOnly.setAttribute("aria-pressed", String(filters.favoritesOnly));
  favOnly.textContent = filters.favoritesOnly ? "★" : "☆";
  render();
});

compareBtn.addEventListener("click", () => {
  const [a, b] = compareSet.map((p) => maps.find((m) => m.path === p));
  if (a && b) void openCompare(a, b, settings.slots);
});

auditBtn.addEventListener("click", () => {
  if (!settings.last_dir) {
    setStatus(t("audit.needFolder"), "error");
    return;
  }
  void openAudit(
    settings.last_dir,
    settings.slots,
    (path) => {
      const map = maps.find((m) => m.path === path);
      if (map) void openDetail(map);
    },
    setStatus,
  );
});

async function toggleLang() {
  const next: Lang = getLang() === "pt" ? "en" : "pt";
  settings.lang = next;
  setLang(next);
  refreshLanguage();
  await saveSettings();
}
langBtn.addEventListener("click", () => void toggleLang());

async function toggleTheme() {
  const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  settings.theme = next;
  applyTheme(next);
  await saveSettings();
}
themeBtn.addEventListener("click", () => void toggleTheme());

let knownUpdate: UpdateInfo | null = null;
void appVersion().then((v) => {
  document.querySelector<HTMLElement>("#app-version")!.textContent = `v${v}`;
});
document.querySelector("#settings-btn")!.addEventListener("click", () =>
  void openSettings({
    toggleLang,
    toggleTheme,
    setAutoUpdate: async (on) => {
      settings.auto_update = on;
      await saveSettings();
    },
    autoUpdate: () => settings.auto_update,
    isDark: () => document.documentElement.dataset.theme !== "light",
    langLabel: () => (getLang() === "pt" ? "Português" : "English"),
    known: () => knownUpdate,
    setStatus,
  }),
);

/** Manual: pergunta antes de instalar. Automática (ao abrir): só avisa na barra de status; falhas ficam quietas. */
async function runUpdate(manual: boolean): Promise<void> {
  if (manual) setStatus(t("update.checking"));
  try {
    const info = await checkForUpdate();
    knownUpdate = info.available ? info : null;
    if (!info.available) {
      if (manual) setStatus(t("update.upToDate", info.current));
      return;
    }
    if (!manual) {
      setStatus(t("update.available", info.latest));
      return;
    }
    const notes = info.notes ? `\n\n${info.notes}` : "";
    const yes = await ask(t("update.confirm", info.latest, notes), { title: t("update.title"), kind: "info" });
    if (!yes) return;
    setStatus(t("update.installing", info.latest));
    const off = await onUpdateProgress((p) => {
      const pct = percent(p);
      setStatus(p.done ? t("update.verifying") : t("update.downloading", info.latest, pct === null ? "" : `${pct}%`));
    });
    try {
      await installUpdate();
    } finally {
      off();
    }
  } catch (e) {
    if (manual) setStatus(t("update.failed", String(e)), "error");
  }
}
updateBtn.addEventListener("click", () => void runUpdate(true));
setTimeout(() => {
  if (settings.auto_update) void runUpdate(false);
}, 8_000);

closeDrawerBtn.addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);
initModal();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !isModalOpen() && !drawer.hidden && !palette.isOpen()) closeDrawer();
});

// ------------------------------------------------------------------ paleta de comandos e atalhos

function showShortcuts() {
  const { body } = openModal(t("sc.title"));
  const rows: [string, string][] = [
    ["Ctrl/⌘ + K", t("sc.palette")],
    ["/", t("sc.palette")],
    ["↑ ↓ Enter", t("sc.arrows")],
    ["F", t("sc.search")],
    ["?", t("sc.help")],
    ["Esc", t("sc.esc")],
  ];
  body.innerHTML = `<dl class="shortcuts">${rows.map(([k, d]) => `<dt><kbd>${escapeHtml(k)}</kbd></dt><dd>${escapeHtml(d)}</dd>`).join("")}</dl><p class="dim">${escapeHtml(t("sc.view3d"))}</p>`;
}

function paletteSource(): PaletteCommand[] {
  const act = (id: string, label: string, run: () => void | Promise<void>, keywords = ""): PaletteCommand => ({
    id,
    label,
    group: "action",
    keywords,
    run,
  });
  const cmds: PaletteCommand[] = [
    act("go-maps", t("pal.go.maps"), () => switchView("maps")),
    act("go-skins", t("pal.go.skins"), () => switchView("skins"), "mdl wad spr sprite sound audio modelo skin textura"),
    act("go-claude", t("pal.go.claude"), () => switchView("claude"), t("pal.go.claude.kw")),
    act("focus-search", t("pal.focusSearch"), () => {
      switchView("maps");
      search.focus();
      search.select();
    }),
    act("audit", t("pal.audit"), () => auditBtn.click()),
    act("pick", t("pal.pick"), () => pickButton.click()),
    act("theme", t("pal.theme"), () => themeBtn.click(), t("pal.theme.kw")),
    act("lang", t("pal.lang"), () => langBtn.click(), t("pal.lang.kw")),
    act("update", t("pal.update"), () => updateBtn.click()),
    act("favs", t("pal.favs"), () => favOnly.click()),
    act("clear", t("pal.clear"), () => {
      Object.assign(filters, EMPTY_FILTERS);
      search.value = "";
      for (const s of [modeFilter, sevFilter, ruleFilter, tagFilter]) s.value = "";
      favOnly.setAttribute("aria-pressed", "false");
      favOnly.textContent = "☆";
      render();
    }),
    act("shortcuts", t("pal.shortcuts"), showShortcuts, "help ajuda ? keys teclas"),
  ];
  if (compareSet.length === 2) cmds.push(act("compare", t("pal.compare"), () => compareBtn.click()));
  for (const m of maps) {
    cmds.push({
      id: `map:${m.path}`,
      label: m.name,
      hint: [m.title, modeLabel(m.mode)].filter(Boolean).join(" · "),
      group: "map",
      keywords: m.path,
      run: () => {
        switchView("maps");
        return openDetail(m);
      },
    });
  }
  return cmds;
}

const palette = initPalette(paletteSource, document.querySelector<HTMLElement>("#palette-btn"));
document.addEventListener("keydown", (e) => {
  const n = e.target as HTMLElement | null;
  const typing = !!n && (n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.tagName === "SELECT" || n.isContentEditable);
  if (typing || e.ctrlKey || e.metaKey || e.altKey || palette.isOpen() || isModalOpen()) return;
  if (e.key === "?") {
    e.preventDefault();
    showShortcuts();
  } else if (e.key.toLowerCase() === "f" && !mapControls.hidden) {
    e.preventDefault();
    search.focus();
    search.select();
  }
});

void (async () => {
  try {
    applySettings(await invoke<Partial<Settings>>("load_settings"));
  } catch {
    // sem backend: segue com os padrões
  }
  setLang(detectLang(settings.lang, navigator.language));
  applyTheme(settings.theme ?? systemTheme());
  slotsInput.value = String(settings.slots);
  refreshLanguage();
  if (settings.last_dir) await loadDir(settings.last_dir);
  else render();
})();

// PWA: registra o service worker apenas quando rodando em navegador web (não no app Tauri).
if (
  "serviceWorker" in navigator &&
  !("__TAURI_INTERNALS__" in window) &&
  (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("/sw.js").catch(() => {
      // sem suporte ou bloqueado pelo ambiente: segue normalmente sem offline cache
    });
  });
}
