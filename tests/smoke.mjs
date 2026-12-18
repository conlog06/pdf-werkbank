// PDF Werkbank – Rauchtests (laufen bei jedem Push in GitHub Actions)
// Start: python3 -m http.server 8080 im Repo-Ordner, dann: node tests/smoke.mjs
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8080/';
let failed = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) failed++; };
const browser = await chromium.launch();
async function page(vp = { width: 1400, height: 900 }) {
  const ctx = await browser.newContext({ viewport: vp, acceptDownloads: true });
  if (process.env.WB_TEST_HOOK) await (await import(process.env.WB_TEST_HOOK)).default(ctx);
  const p = await ctx.newPage(), errors = [];
  p.on('pageerror', e => errors.push(String(e)));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::|favicon/.test(m.text())) errors.push(m.text()); });
  p.setDefaultTimeout(30000);
  return { p, ctx, errors };
}
try {
  // 1 Editor startet mit Beispiel, alle Module geladen
  {
    const { p, ctx, errors } = await page();
    await p.goto(BASE + 'index.html'); await p.waitForSelector('.page canvas');
    const mods = await p.evaluate(() => ['WBTools', 'WBConvert', 'WBTemplates', 'WBSign', 'WBCite', 'WBPdfA', 'WBEInvoice', 'WBStats', 'WBScan', 'WBBatch', 'WBLibChat', 'WBAnki', 'WBLedger', 'WBTasks', 'WBUni', 'WBReport', 'WBI18n'].filter(k => !window[k]));
    ok(!mods.length, 'Module geladen ' + mods.join(','));
    // Suche mit Trefferliste
    await p.keyboard.press('Control+f'); await p.keyboard.type('werkbank'); await p.waitForTimeout(1200);
    ok(/\d+\/\d+/.test(await p.textContent('#findCount')) && await p.$$eval('.fl-r', e => e.length) > 0, 'Suche mit Trefferliste');
    // Speichern als PDF
    await p.keyboard.press('Escape');
    ok(!errors.length, 'Editor ohne Fehler ' + errors.join(' | '));
    await ctx.close();
  }
  // 2 schmale Fenster: keine horizontale Scrollleiste, Suche erreichbar
  for (const w of [1000, 820, 390]) {
    const { p, ctx } = await page({ width: w, height: 800 });
    await p.goto(BASE + 'index.html'); await p.waitForSelector('.page canvas');
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    await p.keyboard.press('Control+f'); await p.keyboard.type('werkbank'); await p.waitForTimeout(1000);
    const vis = await p.$eval('#findInput', e => { const r = e.getBoundingClientRect(); return r.width > 60 && r.right <= innerWidth; });
    ok(sw <= w && vis, `Kopfzeile bei ${w}px (Breite ${sw}, Suchfeld sichtbar ${vis})`);
    await ctx.close();
  }
  // 3 Bibliothek
  {
    const { p, ctx, errors } = await page();
    await p.goto(BASE + 'library.html'); await p.waitForSelector('#nav .nitem');
    ok(await p.$$eval('#nav .nitem', e => e.length) >= 5, 'Bibliothek mit Navigation');
    ok(!errors.length, 'Bibliothek ohne Fehler ' + errors.join(' | '));
    await ctx.close();
  }
  // 4 E-Rechnung: ZUGFeRD erzeugen und wieder lesen
  {
    const { p, ctx } = await page();
    await p.goto(BASE + 'index.html'); await p.waitForSelector('.page canvas');
    const r = await p.evaluate(async () => {
      await WBLazy.ready; // ab 2.2 später geladen
      const P = { name: 'Max Muster', company: 'Muster IT', street: 'Weg 1', city: '33602 Bielefeld', email: 'a@b.de', phone: '0521 1', taxId: '1/2/3', iban: 'DE89 3704 0044 0532 0130 00', kleinunternehmer: true, vat: 19 };
      const data = { profile: P, to: 'Kunde GmbH\nStr. 2\n49074 Osnabrück', toName: 'Kunde GmbH', no: 'RE-1', date: '20.11.2026', items: [{ desc: 'Leistung', qty: '2', unit: 'Std.', price: '50' }], terms: 14 };
      const inv = await WBTemplates.invoicePdf('invoice', data);
      const z = await WBEInvoice.zugferd(inv.bytes, WBEInvoice.cii(data), { title: 'Rechnung RE-1' });
      const pdf = await pdfjsLib.getDocument({ data: z.bytes.slice() }).promise;
      const m = WBEInvoice.parse((await WBEInvoice.fromPdf(pdf)).xml);
      return { gross: m.gross, part: z.part };
    });
    ok(r.gross === 100 && r.part === 3, 'ZUGFeRD erzeugt und gelesen');
    await ctx.close();
  }
  // 5 Version 2.1: Studium, Büro, Problem melden, Englisch, schmales Handy
  {
    const { p, ctx, errors } = await page();
    await p.goto(BASE + 'library.html'); await p.waitForSelector('#nav .nitem');
    const r = await p.evaluate(async () => {
      const U = WBUni; U.addSemester({}); U.addModule({ name: 'Mathematik II', ects: 8, grade: '1,7' }); U.addModule({ name: 'Rechnernetze', ects: 5, grade: '2,4' });
      const ics = 'BEGIN:VCALENDAR\nBEGIN:VEVENT\nSUMMARY:VL Mathematik II\nDTSTART:20261013T101500\nDTEND:20261013T114500\nRRULE:FREQ=WEEKLY;BYDAY=TU,TH;COUNT=20\nEXDATE:20261015T101500\nEND:VEVENT\nBEGIN:VEVENT\nSUMMARY:Klausur Mathematik II\nDTSTART:20270215T090000\nDTEND:20270215T110000\nEND:VEVENT\nEND:VCALENDAR';
      const imp = U.importIcs(ics);
      const wk = U.week(new Date(2026, 9, 12)).length, now = U.now(new Date(2026, 9, 20, 10, 30));
      const P = { name: 'Max', kleinunternehmer: false, vat: '19', terms: 14 }; WBTemplates.saveProfile(P);
      const data = { profile: WBTemplates.profile(), to: 'Kunde GmbH\nStr. 2', toName: 'Kunde GmbH', no: 'RE-T1', date: '02.01.2026', items: [{ desc: 'X', qty: '1', price: '100' }], terms: 14, formal: true };
      await WBTemplates.create('invoice', data); WBLedger.update('RE-T1', { paid: +new Date(2026, 0, 10) });
      const a = WBLedger.anlage(2026, [{ date: '05.03.2026', total: 119, vatRate: 19, cat: 'Büromaterial' }], { klein: false });
      return { exams: imp.exams, wk, now: now && now.mod && now.mod.name, avg: U.average(U.data().modules).grade, kz112: (a.rows.find(x => x.kz === 112) || {}).amount, kz229: (a.rows.find(x => x.kz === 229) || {}).amount, profit: a.profit, mod: U.data().modules[0].exam };
    });
    ok(r.exams === 1 && r.wk === 1 && r.now === 'Mathematik II' && r.mod, 'Stundenplan: Termine, Ausnahmen, laufende Vorlesung, Prüfung ' + JSON.stringify(r));
    ok(r.avg === 1.9, 'Notenschnitt nach ECTS ' + r.avg);
    ok(r.kz112 === 100 && r.kz229 === 100 && r.profit === 0, 'Anlage EÜR Kennzahlen');
    await p.evaluate(() => WBReport.open({ text: 'Test' }));
    ok(/Version/.test(await p.textContent('.wbr pre')), 'Problem melden mit technischen Angaben');
    ok(!errors.length, '2.1 ohne Fehler ' + errors.join(' | '));
    await p.evaluate(() => localStorage.setItem('pdfwb.lang', 'en')); await p.reload(); await p.waitForSelector('#nav .nitem'); await p.waitForTimeout(300);
    ok(/Documents/.test(await p.textContent('#nav')), 'Englische Oberfläche');
    await ctx.close();
  }
  {
    const { p, ctx } = await page({ width: 360, height: 740 });
    await p.goto(BASE + 'index.html'); await p.waitForSelector('.page canvas');
    const h = await p.$eval('.top', e => e.getBoundingClientRect().height);
    ok(h < 70, 'Kopfzeile bei 360px einzeilig (' + Math.round(h) + 'px)');
    await ctx.close();
  }
  // 6 Version 2.2: Lernplan, Kontoabgleich, Stundenerfassung, später geladene Module
  {
    const { p, ctx, errors } = await page();
    await p.goto(BASE + 'library.html'); await p.waitForSelector('#nav .nitem');
    const r = await p.evaluate(async () => {
      await WBLazy.ready;
      const U = WBUni; U.addSemester({}); const m = U.addModule({ name: 'Datenbanken', ects: 5, exam: Date.now() + 10 * 864e5 });
      U.setUnits(m.id, ['K1', 'K2', 'K3', 'K4']); const sch = U.schedule();
      const units = sch.flatMap(d => d.items).filter(i => i.unit).length, exam = sch.some(d => d.items.some(i => i.exam));
      WBTemplates.saveProfile({ name: 'Max', kleinunternehmer: true });
      await WBTemplates.create('invoice', { profile: WBTemplates.profile(), to: 'Studio Nord', toName: 'Studio Nord', no: 'RE-77', date: '01.12.2026', items: [{ desc: 'X', qty: '1', price: '500' }], terms: 14, formal: true });
      const csv = 'Buchungstag;Verwendungszweck;Beguenstigter/Zahlungspflichtiger;Betrag\n10.12.2026;Rechnung RE-77;Studio Nord;500,00\n11.12.2026;Miete;Vermieter;-300,00';
      const mt = WBLedger.matchBank(WBLedger.parseBank(csv));
      const T = WBLedger.times; T.save({ start: Date.now() - 3 * 36e5, end: Date.now() - 36e5 - 10 * 6e4, project: 'Web', rate: 60 });
      return { units, exam, match: mt.length === 1 && mt[0].inv && mt[0].inv.no, items: T.items(null).map(i => i.qty), lazy: !!(window.WBCompare && window.WBEInvoice), supa: !!window.supabase };
    });
    ok(r.units === 4 && r.exam, 'Lernplan verteilt Stoff bis zur Prüfung ' + JSON.stringify(r));
    ok(r.match === 'RE-77', 'Kontoauszug: Rechnung erkannt');
    ok(r.items[0] === '1,75', 'Stundenerfassung rundet auf Viertelstunden (' + r.items + ')');
    ok(r.lazy, 'Später geladene Module sind da');
    ok(!errors.length, '2.2 ohne Fehler ' + errors.join(' | '));
    await ctx.close();
  }
  // 7 Version 2.3: Notenrechner, Kleinunternehmergrenze, DATEV, Barrierefreiheit-Grundlagen
  {
    const { p, ctx, errors } = await page();
    await p.goto(BASE + 'library.html'); await p.waitForSelector('#nav .nitem');
    const r = await p.evaluate(async () => {
      await WBLazy.ready;
      const need = WBUni.needed('2,0', [{ grade: '1,7', ects: 8 }, { grade: '2,4', ects: 5 }, { grade: null, ects: 11 }]);
      WBTemplates.saveProfile({ name: 'Max', kleinunternehmer: true });
      await WBTemplates.create('invoice', { profile: WBTemplates.profile(), to: 'A', toName: 'A', no: 'RE-9', date: '01.03.2026', items: [{ desc: 'X', qty: '1', price: '24000' }], terms: 14, formal: true });
      WBLedger.update('RE-9', { paid: +new Date(2026, 2, 10) }); localStorage.setItem('pdfwb.ku.founded', '2026');
      const k = WBLedger.ku(2026), dv = WBLedger.datev(2026, [], { klein: true });
      return { need: need.need, ku: k.level, lim: k.limCur, dv: dv.csv.split('\r\n')[2], tree: document.getElementById('tree').getAttribute('role') };
    });
    ok(r.need === 2.2, 'Notenrechner ' + r.need);
    ok(r.ku === 'warn' && r.lim === 25000, 'Kleinunternehmergrenze im Gründungsjahr ' + r.ku);
    ok(/^24000,00;"S";"EUR";;;;1200;8195;/.test(r.dv), 'DATEV-Buchung ' + r.dv);
    ok(r.tree !== 'tree', 'Leerer Ordnerbaum ohne ungültige Rolle');
    ok(!errors.length, '2.3 ohne Fehler ' + errors.join(' | '));
    await ctx.close();
  }
} catch (e) { console.error(e); failed++; }
await browser.close();
console.log(failed ? `${failed} Fehler` : 'Alles in Ordnung');
process.exit(failed ? 1 : 0);
