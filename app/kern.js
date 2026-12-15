'use strict';
/* Kern: nimmt die Inhalte entgegen, speichert den Lernstand (localStorage) und rechnet Fortschritt, Fälligkeit und Tagesziel. */
const PV = (() => {
  const TAG = 86400000;
  /* Leitner: Fach 1 sofort, dann nach 1, 3, 7 und 21 Tagen wieder fällig. Ab Fach 3 gilt eine Aufgabe als sicher. */
  const PAUSE = [0, 0, 1, 3, 7, 21];
  const SICHER = 3;
  const TEILE = {
    1: { name: 'Informationssicherheit', kurz: 'Teil 1' },
    2: { name: 'IT-spezifische Handlungsfelder', kurz: 'Teil 2' },
    3: { name: 'Mitarbeitendenführung & Personal', kurz: 'Teil 3' },
  };
  const TERMINE = { 1: '2027-03-18', 2: '2027-05-12', 3: '2027-05-13' };

  const themen = [], abk = [], tests = [], items = [], index = {};

  /* Kurze, stabile Kennung aus dem Fragetext: Der Lernstand bleibt erhalten, wenn Fragen dazukommen oder umsortiert werden. */
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };

  function neu(art, thema, frage, rest) {
    const it = Object.assign({ id: `${thema}-${art}-${hash(frage)}`, art, thema, frage }, rest);
    if (index[it.id]) console.warn('Doppelte Frage:', frage);
    items.push(it); index[it.id] = it;
  }
  function thema(t) {
    themen.push(t);
    t.karten.forEach(([f, a]) => neu('k', t.id, f, { teil: t.teil, antwort: a }));
    t.mc.forEach(([f, opt, erkl]) => neu('m', t.id, f, { teil: t.teil, erkl, opt: opt.map(o => o[0] === '+' ? { text: o.slice(1), ok: true } : { text: o, ok: false }) }));
    t.offen.forEach(([f, punkte]) => neu('o', t.id, f, { teil: t.teil, punkte }));
  }
  function abkuerzungen(liste) {
    liste.forEach(([kurz, lang, erkl, bereich]) => {
      abk.push({ kurz, lang, erkl, bereich });
      neu('a', 'abk', kurz, { teil: 0, antwort: lang, erkl, bereich });
    });
  }

  /* ---------- Speicher ---------- */
  const leer = () => ({ v: 1, items: {}, tests: [], tage: {}, termine: Object.assign({}, TERMINE), termineAm: 0 });
  let st = leer();
  try { const r = JSON.parse(localStorage.getItem('pv.stand')); if (r && r.items) st = Object.assign(leer(), r); } catch (e) { /* erster Start */ }
  let speicherFehler = false;
  function sichern() {
    try { localStorage.setItem('pv.stand', JSON.stringify(st)); speicherFehler = false; }
    catch (e) { speicherFehler = true; }
  }
  const entwurf = {
    get() { try { return JSON.parse(localStorage.getItem('pv.entwurf')); } catch (e) { return null; } },
    set(d) { try { localStorage.setItem('pv.entwurf', JSON.stringify(d)); } catch (e) { speicherFehler = true; } },
    weg() { localStorage.removeItem('pv.entwurf'); },
  };

  /* ---------- Lernstand: st.items[id] = [Fach, fällig, richtig, falsch, geändert] ---------- */
  const tagKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const mitternacht = (tage = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + tage); return d.getTime(); };
  const status = it => { const r = st.items[it.id]; return !r ? 'neu' : r[0] >= SICHER ? 'sicher' : 'lernen'; };
  const faellig = it => { const r = st.items[it.id]; return !!r && r[1] <= Date.now(); };

  /* wert: 1 = gewusst, 0.5 = teilweise, 0 = nicht gewusst */
  function antwort(it, wert) {
    const r = st.items[it.id] || [1, 0, 0, 0, 0];
    tagesziel();                                             /* Ziel festhalten, bevor sich der Stand ändert */
    /* Vor dem Termin wiederholt und gewusst: Fach bleibt, sonst käme man durch Wiederholen am selben Tag auf „sicher“ */
    const zuFrueh = wert === 1 && r[0] > 1 && r[1] > Date.now();
    const fach = wert === 0 ? 1 : wert === 1 && !zuFrueh ? Math.min(5, r[0] + 1) : r[0];
    const wann = zuFrueh ? r[1] : wert === 0 ? Date.now() : mitternacht(wert === 1 ? PAUSE[fach] : 1);
    st.items[it.id] = [fach, wann, r[2] + (wert === 1 ? 1 : 0), r[3] + (wert === 0 ? 1 : 0), Date.now()];
    const t = st.tage[tagKey()]; t.n++;
    sichern();
  }

  function stand(liste) {
    const s = { neu: 0, lernen: 0, sicher: 0, faellig: 0, alle: liste.length };
    liste.forEach(it => { s[status(it)]++; if (faellig(it)) s.faellig++; });
    s.prozent = s.alle ? Math.round(s.sicher / s.alle * 100) : 0;
    return s;
  }
  const vonThema = (id, art) => items.filter(i => i.thema === id && (!art || i.art === art));
  const vonTeil = t => items.filter(i => i.teil === t);

  const tageBis = datum => { const [j, m, t] = datum.split('-').map(Number); return Math.round((new Date(j, m - 1, t) - mitternacht()) / TAG); };

  /* Noch nötige richtige Antworten je Teil, verteilt auf die Tage bis eine Woche vor dem Termin */
  function bedarf(teil) {
    const tage = tageBis(st.termine[teil]);
    if (tage < 0) return 0;
    const offen = vonTeil(teil).reduce((s, it) => { const r = st.items[it.id]; return s + Math.max(0, SICHER - (r ? r[0] : 1)); }, 0);
    return offen / Math.max(1, tage - 7);
  }
  function tagesziel() {
    const k = tagKey();
    if (!st.tage[k]) { st.tage[k] = { n: 0, ziel: Math.max(10, Math.ceil(bedarf(1) + bedarf(2) + bedarf(3))) }; }
    return st.tage[k];
  }

  const mischen = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Tagesrunde: erst Fälliges, dann Neues. Neues wird nach Dringlichkeit auf die Prüfungsteile verteilt. */
  function tagesrunde(anzahl) {
    const runde = items.filter(i => i.teil && faellig(i)).sort((a, b) => st.items[a.id][1] - st.items[b.id][1]).slice(0, anzahl);
    const teile = [1, 2, 3].map(t => ({ t, gewicht: bedarf(t), neu: mischen(vonTeil(t).filter(i => status(i) === 'neu')) }));
    while (runde.length < anzahl) {
      const da = teile.filter(x => x.neu.length);
      if (!da.length) break;
      let z = Math.random() * da.reduce((s, x) => s + x.gewicht + .01, 0);
      const wahl = da.find(x => (z -= x.gewicht + .01) <= 0) || da[0];
      runde.push(wahl.neu.pop());
    }
    return mischen(runde);
  }

  /* ---------- Sicherung: zusammenführen statt überschreiben ---------- */
  function einspielen(d) {
    if (!d || d.app !== 'pruefungsvorbereitung' || !d.stand || typeof d.stand.items !== 'object' || d.stand.items === null) throw new Error('Das ist keine Sicherung dieser App.');
    const n = d.stand;
    for (const id in n.items) {
      const r = n.items[id];
      if (!index[id] || !Array.isArray(r) || r.length !== 5 || !r.every(Number.isFinite)) continue;
      if (!st.items[id] || r[4] > st.items[id][4]) st.items[id] = r;
    }
    const da = new Set(st.tests.map(t => t.id));
    (Array.isArray(n.tests) ? n.tests : []).forEach(t => {
      if (t && Number.isFinite(t.id) && !da.has(t.id) && Number.isFinite(t.punkte) && Number.isFinite(t.max) && tests.some(x => x.id === t.test)) st.tests.push(t);
    });
    st.tests.sort((a, b) => a.id - b.id);
    for (const k in n.tage || {}) {
      const a = st.tage[k], b = n.tage[k];
      if (!/^\d{4}-\d\d-\d\d$/.test(k) || !b || !Number.isFinite(b.n) || !Number.isFinite(b.ziel)) continue;
      st.tage[k] = a ? { n: Math.max(a.n, b.n), ziel: a.ziel } : { n: b.n, ziel: b.ziel };
    }
    if ((n.termineAm || 0) > (st.termineAm || 0) && n.termine) {
      [1, 2, 3].forEach(t => { if (/^\d{4}-\d\d-\d\d$/.test(n.termine[t])) st.termine[t] = n.termine[t]; });
      st.termineAm = n.termineAm;
    }
    sichern();
  }
  function zuruecksetzen() { const t = st.termine, am = st.termineAm; st = leer(); st.termine = t; st.termineAm = am; entwurf.weg(); sichern(); }

  const note = p => p >= 92 ? 'sehr gut' : p >= 81 ? 'gut' : p >= 67 ? 'befriedigend' : p >= 50 ? 'ausreichend' : p >= 30 ? 'mangelhaft' : 'ungenügend';

  return {
    TEILE, themen, abk, tests, items, index, thema, abkuerzungen, test: t => tests.push(t),
    get st() { return st; }, get speicherFehler() { return speicherFehler; },
    sichern, entwurf, status, faellig, antwort, stand, vonThema, vonTeil, tageBis, tagesziel, tagKey, mischen, tagesrunde, einspielen, zuruecksetzen, note,
  };
})();
