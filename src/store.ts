import { invoke } from "@tauri-apps/api/core";
import { emptyAnnotation, isEmptyAnnotation, annotationKey } from "./lib/filters.ts";
import { saveQueue } from "./lib/save-queue.ts";
import type { Annotation, MapSummary, Settings } from "./types.ts";

/** Estado global mínimo: configurações (persistidas no backend) e o acervo carregado. */
export const settings: Settings = { last_dir: null, slots: 32, lang: null, theme: null, auto_update: true, annotations: {} };
export let maps: MapSummary[] = [];

export function setMaps(next: MapSummary[]): void {
  maps = next;
}

export function applySettings(loaded: Partial<Settings>): void {
  Object.assign(settings, loaded);
  settings.annotations ??= {};
}

const save = saveQueue(() => invoke<void>("save_settings", { settings }));
let reportSave: (error: string | null) => void = () => {};

/** Avisa o resultado de cada gravação: a mensagem da falha, ou `null` quando gravou. */
export function onSave(listener: (error: string | null) => void): void {
  reportSave = listener;
}

export async function saveSettings(): Promise<void> {
  // sem backend (pré-visualização no navegador) as preferências só valem na sessão
  if (!("__TAURI_INTERNALS__" in window)) return;
  try {
    await save();
    reportSave(null);
  } catch (err) {
    reportSave(String(err));
  }
}

export function annotationOf(map: MapSummary): Annotation {
  return settings.annotations[annotationKey(map)] ?? emptyAnnotation();
}

/** Atualiza a anotação do mapa; anotação vazia é removida para o arquivo não crescer à toa. */
export async function updateAnnotation(map: MapSummary, patch: Partial<Annotation>): Promise<Annotation> {
  const next: Annotation = { ...annotationOf(map), ...patch };
  const key = annotationKey(map);
  if (isEmptyAnnotation(next)) delete settings.annotations[key];
  else settings.annotations[key] = next;
  await saveSettings();
  return next;
}
