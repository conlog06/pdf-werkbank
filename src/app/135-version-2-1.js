/* ======================= Version 2.1 ======================= */
const ACTS21 = {};

/* ---------- Handschrift durchsuchbar ----------
 * Nach einer Schreibpause werden neue Striche zu Wortgruppen zusammengefasst und im Hintergrund erkannt
 * (mit der KI, wenn eingerichtet, sonst mit der Texterkennung auf dem Gerät). Der Text hängt am ersten Strich
 * der Gruppe (a.ink, a.inkIds) und wird in der Suche, der Bibliothekssuche und als unsichtbarer Text in der PDF gefunden. */
const INK = { mode: lsGet('pdfwb.inkindex') || 'auto', t: 0, running: false, done: 0 };
function inkStore(strokes, text) {
  if (!strokes.length) return;
  const head = strokes[0], ids = strokes.map(a => a.id).sort().join(',');
  strokes.slice(1).forEach(a => { delete a.ink; delete a.inkIds; });
  if (text && text.trim() && !/^\[\?\]$/.test(text.trim())) { head.ink = text.trim().slice(0, 2000); head.inkIds = ids; }
  else { delete head.ink; head.inkIds = ids; } // leer erkannt: nicht jedes Mal neu versuchen
}
/* Striche zu Gruppen (Wörter/Zeilen) zusammenfassen: Rahmen, die sich mit etwas Abstand berühren */
function inkClusters(p) {
  const st = p.annots.filter(a => a.t === 'pen' && penKind(a) !== 'marker' && a.pts && a.pts.length > 1);
  if (!st.length) return [];
  const bs = st.map(bbox), par = st.map((_, i) => i);
  const find = i => (par[i] === i ? i : (par[i] = find(par[i])));
  for (let i = 0; i < st.length; i++) for (let j = i + 1; j < st.length; j++) {
    const a = bs[i], b = bs[j], h = Math.max(8, Math.min(Math.max(a.h, b.h), 40));
    const gx = h * 1.1, gy = h * 0.35;
    if (a.x - gx < b.x + b.w && b.x - gx < a.x + a.w && a.y - gy < b.y + b.h && b.y - gy < a.y + a.h) par[find(i)] = find(j);
  }
  const g = new Map();
  st.forEach((a, i) => { const r = find(i); if (!g.has(r)) g.set(r, []); g.get(r).push(a); });
  // Reihenfolge wie geschrieben (erster Strich zuerst), Gruppen ohne Reste behalten
  return [...g.values()].map(list => list.sort((a, b) => p.annots.indexOf(a) - p.annots.indexOf(b)));
}
function inkStale(group) {
  const ids = group.map(a => a.id).sort().join(',');
  return !group.some(a => a.inkIds === ids);
}
function inkSchedule() {
  if (INK.mode === 'off') return;
  clearTimeout(INK.t);
  INK.t = setTimeout(inkRun, 3500);
}
async function inkRun() {
  if (INK.running || INK.mode === 'off' || !S.pages.length) return;
  if (drag) { inkSchedule(); return; } // gerade am Schreiben
  const useAI = INK.mode !== 'ocr' && AIX && AIX.info().ready;
  if (!useAI && !window.WBTools) return;
  // aktuelle Seite zuerst
  const order = [S.pages[S.cur]].concat(S.pages.filter((_, i) => i !== S.cur)).filter(Boolean);
  const todo = [];
  for (const p of order) for (const g of inkClusters(p)) if (inkStale(g)) todo.push([p, g]);
  if (!todo.length) return;
  INK.running = true;
  let changed = 0;
  try {
    for (const [p, g] of todo.slice(0, 8)) {
      if (!S.pages.includes(p) || !g.every(a => p.annots.includes(a))) continue;
      const { c } = await inkCanvas(g);
      let text = '';
      try {
        if (useAI) text = await AIX.ask({ instructions: 'Du transkribierst Handschrift. Gib NUR den geschriebenen Text zurück, ohne Kommentar. Zeichnungen, Pfeile oder Kritzeleien ohne Text: gib nichts zurück. Formeln in normaler Schreibweise.', messages: [{ role: 'user', text: 'Was steht hier?', images: [c.toDataURL('image/jpeg', 0.85)] }], maxTokens: 300 });
        else { const r = await WBTools.recognizeImage(c, 'deu+eng'); text = (r.confidence == null || r.confidence > 45) ? r.text : ''; }
      } catch (e) { if (useAI) { INK.mode === 'auto' && console.warn('Handschrift (KI)', e); break; } }
      text = String(text || '').replace(/^```[a-z]*\n?|```$/g, '').replace(/[^\S\n]+/g, ' ').trim();
      if (!g.every(a => p.annots.includes(a))) continue; // inzwischen gelöscht
      inkStore(g, text); changed++;
      if (text) INK.done++;
    }
  } finally { INK.running = false; }
  if (changed) { markDirtyQuiet(); if (todo.length > 8) inkSchedule(); }
}
/* Speichern anstoßen, ohne die Rückgängig-Liste zu füllen */
function markDirtyQuiet() { const was = S.dirty; S.dirty = true; updateTitle(); scheduleAutosave(); if (!was && S.file) fileState(); }
{
  const md = markDirty;
  markDirty = function () { md.apply(this, arguments); inkSchedule(); };
}
function inkModeLabel() { return { auto: 'automatisch', ocr: 'nur auf dem Gerät', off: 'aus' }[INK.mode]; }
ACTS21.lang = () => { if (window.WBI18n) WBI18n.set(WBI18n.lang === 'en' ? 'de' : 'en'); };
if (window.WBI18n && WBI18n.lang === 'en') document.addEventListener('DOMContentLoaded', () => { const b = document.querySelector('[data-act=lang]'); if (b) b.textContent = 'Deutsche Oberfläche'; });
ACTS21.inkindex = () => {
  const n = S.pages.reduce((s, p) => s + p.annots.filter(a => a.ink).length, 0);
  dialog('Handschrift durchsuchbar', `<p class="note" style="margin:0">Was du mit dem Stift schreibst, wird nach einer kurzen Pause im Hintergrund gelesen. Danach findet die Suche (Strg+F), die Bibliothekssuche und jedes andere PDF-Programm den Text – die Handschrift bleibt, wie sie ist.</p>
    <div class="seg" role="radiogroup" style="margin:12px 0">${[['auto', 'Automatisch', 'KI, wenn eingerichtet, sonst auf dem Gerät'], ['ocr', 'Nur auf dem Gerät', 'nichts verlässt den Rechner, weniger genau'], ['off', 'Aus', '']].map(([k, l, d]) => `<label class="chkrow"><input type="radio" name="inkm" value="${k}" ${INK.mode === k ? 'checked' : ''}> <span><b>${l}</b>${d ? ` <small class="note">${d}</small>` : ''}</span></label>`).join('')}</div>
    <p class="note" style="margin:0">In diesem Dokument: ${n} erkannte ${n === 1 ? 'Stelle' : 'Stellen'}.</p>`, 'Übernehmen', b => {
    const v = (b.querySelector('input[name=inkm]:checked') || {}).value || 'auto';
    INK.mode = v; lsSet('pdfwb.inkindex', v);
    toast('Handschrift durchsuchbar: ' + inkModeLabel());
    if (v !== 'off') { clearTimeout(INK.t); INK.t = setTimeout(inkRun, 300); }
  });
};
