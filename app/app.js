'use strict';
/* Oberfläche: eine Funktion je Ansicht, Navigation über #/…, Klicks zentral über data-act. */
const $ = s => document.querySelector(s);
const main = $('#main');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ARTEN = { k: 'Karteikarten', m: 'Multiple Choice', o: 'Offene Fragen', a: 'Abkürzungen' };
const ART1 = { k: 'Karteikarte', m: 'Multiple Choice', o: 'Offene Frage', a: 'Abkürzung' };
const themaVon = id => PV.themen.find(t => t.id === id);
const testVon = id => PV.tests.find(t => t.id === id);
const summe = a => a.reduce((s, x) => s + x, 0);
const punkteVon = a => summe(a.bewertung.map(b => b[1]));
const datum = (d, opt = { day: '2-digit', month: '2-digit', year: 'numeric' }) => new Date(d).toLocaleDateString('de-DE', opt);
const isoDatum = s => s.split('-').reverse().join('.');
const mz = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;

/* ---------- Mini-Markdown: ##, Listen, Tabellen (erste Zeile = Kopf), >, **fett**, *kursiv* ---------- */
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(?=\S)([^*]+?)\*/g, '<i>$1</i>');
function md(text) {
  const out = []; let liste = null, tab = null;
  const zu = () => {
    if (liste) { out.push(`<${liste.tag}>${liste.li.map(x => `<li>${inline(x)}</li>`).join('')}</${liste.tag}>`); liste = null; }
    if (tab) {
      const z = (r, t) => `<tr>${r.map(c => `<${t}>${inline(c)}</${t}>`).join('')}</tr>`;
      out.push(`<div class="table-wrap" tabindex="0"><table><thead>${z(tab[0], 'th')}</thead><tbody>${tab.slice(1).map(r => z(r, 'td')).join('')}</tbody></table></div>`); tab = null;
    }
  };
  text.trim().split('\n').forEach(roh => {
    const l = roh.trim(); let m;
    if (l[0] === '|') { if (!tab) { zu(); tab = []; } tab.push(l.replace(/^\||\|$/g, '').split('|').map(c => c.trim())); return; }
    if ((m = l.match(/^(-|\d+\.) (.*)/))) {
      const tag = m[1] === '-' ? 'ul' : 'ol';
      if (!liste || liste.tag !== tag) { zu(); liste = { tag, li: [] }; }
      liste.li.push(m[2]); return;
    }
    zu();
    if (!l) return;
    if (l.startsWith('## ')) out.push(`<h2>${inline(l.slice(3))}</h2>`);
    else if (l.startsWith('> ')) out.push(`<p class="tipp">${inline(l.slice(2))}</p>`);
    else out.push(`<p>${inline(l)}</p>`);
  });
  zu();
  return out.join('');
}

/* ---------- Abkürzungen im Text antippbar machen (je Bereich nur das erste Vorkommen) ---------- */
const abkMap = new Map(PV.abk.map(a => [a.kurz, a]));
const abkRe = () => new RegExp('(^|[^\\wäöüÄÖÜß-])(' + PV.abk.map(a => a.kurz.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|') + ')(?![\\wäöüÄÖÜß])', 'g');
function abkLinks(el) {
  const da = new Set(), knoten = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) if (!w.currentNode.parentElement.closest('button, a, textarea')) knoten.push(w.currentNode);
  knoten.forEach(n => {
    const re = abkRe(), t = n.nodeValue; let m, pos = 0; const f = document.createDocumentFragment();
    while ((m = re.exec(t))) {
      re.lastIndex = m.index + m[0].length;
      if (da.has(m[2])) continue;
      da.add(m[2]);
      const start = m.index + m[1].length;
      f.append(t.slice(pos, start));
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'abk'; b.dataset.act = 'abk'; b.dataset.abk = m[2]; b.textContent = m[2];
      f.append(b); pos = start + m[2].length;
    }
    if (pos) { f.append(t.slice(pos)); n.replaceWith(f); }
  });
}
const pop = $('#pop');
function zeigeAbk(btn) {
  const a = abkMap.get(btn.dataset.abk);
  pop.innerHTML = `<b>${esc(a.kurz)}</b><span>${esc(a.lang)}</span><p>${esc(a.erkl)}</p>`;
  pop.hidden = false;
  const r = btn.getBoundingClientRect(), p = pop.getBoundingClientRect(), vw = document.documentElement.clientWidth;
  const unten = document.querySelector('nav').getBoundingClientRect(), grenze = unten.top > 200 ? unten.top : innerHeight;
  pop.style.left = Math.max(12, Math.min(r.left, vw - p.width - 12)) + 'px';
  pop.style.top = (r.bottom + p.height + 12 < grenze ? r.bottom + 6 : Math.max(8, r.top - p.height - 6)) + 'px';
}
const popZu = () => { pop.hidden = true; };
addEventListener('scroll', popZu, { passive: true });

let toastT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { e.hidden = true; }, 3200); }

/* ---------- Bausteine ---------- */
function balken(s, name) {
  const p = x => s.alle ? x / s.alle * 100 : 0;
  return `<div class="bar" role="img" aria-label="${esc(name)}: ${s.sicher} sicher, ${s.lernen} in Arbeit, ${s.neu} neu"><i class="b-sicher" style="width:${p(s.sicher)}%"></i><i class="b-lernen" style="width:${p(s.lernen)}%"></i></div>`;
}
const legende = `<p class="legende"><span><i class="b-sicher"></i>sicher</span><span><i class="b-lernen"></i>in Arbeit</span><span><i></i>neu</span></p>`;
const themaZeile = t => {
  const s = PV.stand(PV.vonThema(t.id));
  return `<a class="zeile" href="#/thema/${t.id}"><span class="zeile-kopf"><span class="zeile-titel">${esc(t.titel)}</span><span class="proz">${s.prozent} %</span></span>${balken(s, t.titel)}
    <span class="zeile-info">${t.vorjahr ? `<span>2026: ${t.vorjahr} Punkte</span>` : ''}<span>${s.sicher} von ${s.alle} sicher</span>${s.faellig ? `<span class="warn">${s.faellig} fällig</span>` : ''}</span></a>`;
};

/* ---------- Start ---------- */
function vStart() {
  const ziel = PV.tagesziel(), prozent = Math.min(100, Math.round(ziel.n / ziel.ziel * 100));
  const naechster = [1, 2, 3].map(t => ({ t, tage: PV.tageBis(PV.st.termine[t]) })).filter(x => x.tage >= 0).sort((a, b) => a.tage - b.tage)[0];
  const e = PV.entwurf.get(), eTest = e && testVon(e.test);
  const faellig = PV.items.filter(i => i.teil && PV.faellig(i)).length;
  const mitFehler = PV.themen.map(t => {
    const r = PV.vonThema(t.id).map(i => PV.st.items[i.id]).filter(Boolean);
    const offen = r.filter(x => x[3] > 0 && x[0] < 3).length;
    return { t, offen };
  }).filter(x => x.offen).sort((a, b) => b.offen - a.offen).slice(0, 3);
  const neu = PV.themen.filter(t => PV.stand(PV.vonThema(t.id)).neu === PV.vonThema(t.id).length)
    .sort((a, b) => PV.tageBis(PV.st.termine[a.teil]) - PV.tageBis(PV.st.termine[b.teil]) || b.vorjahr - a.vorjahr).slice(0, 3);
  main.innerHTML = `<h1>${naechster ? (naechster.tage === 0 ? 'Heute ist Prüfung' : `Noch ${mz(naechster.tage, 'Tag', 'Tage')}`) : 'Prüfungsvorbereitung'}</h1>
  <p class="lead">${naechster ? `bis ${PV.TEILE[naechster.t].kurz}, ${esc(PV.TEILE[naechster.t].name)}, am ${isoDatum(PV.st.termine[naechster.t])}` : 'Alle eingetragenen Termine sind vorbei. <a href="#/mehr">Termin ändern</a>'}</p>
  <section class="panel heute">
    <div class="zeile-kopf"><h2>Tagesziel</h2><span class="proz">${ziel.n} von ${ziel.ziel}</span></div>
    <div class="bar gross" role="progressbar" aria-label="Tagesziel" aria-valuemin="0" aria-valuemax="${ziel.ziel}" aria-valuenow="${Math.min(ziel.n, ziel.ziel)}"><i class="b-sicher" style="width:${prozent}%"></i></div>
    <p class="muted small">${ziel.n >= ziel.ziel ? 'Geschafft! Mehr geht immer.' : faellig ? `${mz(faellig, 'Aufgabe ist', 'Aufgaben sind')} zur Wiederholung fällig.` : 'So viele Antworten am Tag, dann sitzt bis eine Woche vor der Prüfung alles.'}</p>
    <div class="row wrap"><button class="btn primary" data-act="heute">Jetzt lernen</button>${eTest ? `<a class="btn" href="#/schreiben">Test fortsetzen: ${esc(eTest.titel)}</a>` : ''}</div>
  </section>
  <h2>Fortschritt</h2>
  <section class="panel fort">${[1, 2, 3].map(t => {
    const s = PV.stand(PV.vonTeil(t));
    return `<a class="zeile" href="#/themen"><span class="zeile-kopf"><span class="zeile-titel">${esc(PV.TEILE[t].name)}</span><span class="proz">${s.prozent} %</span></span>${balken(s, PV.TEILE[t].name)}</a>`;
  }).join('')}${(() => { const s = PV.stand(PV.vonThema('abk')); return `<a class="zeile" href="#/abk"><span class="zeile-kopf"><span class="zeile-titel">Abkürzungen</span><span class="proz">${s.prozent} %</span></span>${balken(s, 'Abkürzungen')}</a>`; })()}${legende}</section>
  ${mitFehler.length ? `<h2>Hier hakt es noch</h2><section class="liste">${mitFehler.map(x => themaZeile(x.t)).join('')}</section>` : ''}
  ${neu.length ? `<h2>Noch nicht angefangen</h2><section class="liste">${neu.map(themaZeile).join('')}</section>` : ''}`;
}

/* ---------- Themen ---------- */
function vThemen() {
  main.innerHTML = `<h1>Themen</h1><p class="lead">Gegliedert nach den drei schriftlichen Prüfungsteilen. „2026“ zeigt, wie viele Punkte das Thema in der Vorjahresprüfung brachte. Jeder Teil hatte 200.</p>
  ${[1, 2, 3].map(t => {
    const s = PV.stand(PV.vonTeil(t)), tage = PV.tageBis(PV.st.termine[t]);
    return `<section class="teil"><h2>${PV.TEILE[t].kurz}: ${esc(PV.TEILE[t].name)}</h2>
      <p class="muted small">${isoDatum(PV.st.termine[t])}${tage >= 0 ? `, noch ${mz(tage, 'Tag', 'Tage')}` : ', vorbei'} · ${s.sicher} von ${s.alle} Aufgaben sicher</p>
      <div class="liste">${PV.themen.filter(x => x.teil === t).map(themaZeile).join('')}</div></section>`;
  }).join('')}`;
}

function vThema(id) {
  const t = themaVon(id);
  if (!t) return geh('#/themen');
  const s = PV.stand(PV.vonThema(id));
  const i = PV.themen.indexOf(t), weiter = PV.themen[i + 1];
  main.innerHTML = `<p class="pfad"><a href="#/themen">Themen</a> / ${PV.TEILE[t.teil].kurz}</p><h1>${esc(t.titel)}</h1>
  <section class="panel"><div class="zeile-kopf"><span>${s.sicher} von ${s.alle} sicher</span><span class="proz">${s.prozent} %</span></div>${balken(s, t.titel)}${legende}
    <div class="row wrap"><button class="btn primary" data-act="ueben" data-thema="${id}" data-art="alle">Alles üben</button>
    ${['k', 'm', 'o'].map(a => `<button class="btn" data-act="ueben" data-thema="${id}" data-art="${a}">${ARTEN[a]} <span class="zahl">${PV.vonThema(id, a).length}</span></button>`).join('')}</div></section>
  ${t.vorjahr ? `<p class="tipp"><b>In der Prüfung 2026 (${t.vorjahr} Punkte):</b> ${esc(t.vorjahrText)}</p>` : ''}
  <article class="md" id="text">${md(t.text)}</article>
  ${weiter ? `<p class="weiter"><a class="btn" href="#/thema/${weiter.id}">Nächstes Thema: ${esc(weiter.titel)}</a></p>` : ''}`;
  abkLinks($('#text'));
}

/* ---------- Üben: Auswahl ---------- */
const wahl = { bereich: 'alle', art: 'alle', umfang: 'offen', anzahl: 20 };
function pool() {
  let l = wahl.bereich === 'alle' ? PV.items.filter(i => i.teil)
    : wahl.bereich.startsWith('teil') ? PV.vonTeil(+wahl.bereich[4])
    : PV.vonThema(wahl.bereich);
  if (wahl.art !== 'alle' && wahl.bereich !== 'abk') l = l.filter(i => i.art === wahl.art);
  if (wahl.umfang === 'offen') l = l.filter(i => PV.status(i) === 'neu' || PV.faellig(i));
  if (wahl.umfang === 'fehler') l = l.filter(i => { const r = PV.st.items[i.id]; return r && r[3] > 0 && r[0] < 3; });
  return l;
}
function vUeben() {
  const seg = (name, liste) => `<div class="seg" role="group">${liste.map(([w, l]) => `<button type="button" data-act="wahl" data-name="${name}" data-wert="${w}" aria-pressed="${String(wahl[name]) === String(w)}">${l}</button>`).join('')}</div>`;
  const n = pool().length;
  main.innerHTML = `<h1>Üben</h1>
  <section class="panel form">
    <label>Bereich <select id="bereich"><option value="alle">Alle drei Prüfungsteile</option>${[1, 2, 3].map(t => `<optgroup label="${PV.TEILE[t].kurz}: ${esc(PV.TEILE[t].name)}"><option value="teil${t}">${PV.TEILE[t].kurz} komplett</option>${PV.themen.filter(x => x.teil === t).map(x => `<option value="${x.id}">${esc(x.titel)}</option>`).join('')}</optgroup>`).join('')}<optgroup label="Extra"><option value="abk">Abkürzungen</option></optgroup></select></label>
    ${wahl.bereich === 'abk' ? '' : `<div><span class="feld">Aufgabenart</span>${seg('art', [['alle', 'Gemischt'], ['k', 'Karteikarten'], ['m', 'Multiple Choice'], ['o', 'Offene Fragen']])}</div>`}
    <div><span class="feld">Auswahl</span>${seg('umfang', [['offen', 'Neu und fällig'], ['fehler', 'Nur Fehler'], ['alle', 'Alles']])}</div>
    <div><span class="feld">Anzahl</span>${seg('anzahl', [[10, '10'], [20, '20'], [40, '40'], [999, 'Alle']])}</div>
    <div class="row wrap"><button class="btn primary" data-act="los" ${n ? '' : 'disabled'}>${n ? `${mz(Math.min(n, wahl.anzahl), 'Aufgabe', 'Aufgaben')} starten` : 'Keine Aufgaben'}</button>
    ${n ? '' : `<span class="muted small">${wahl.umfang === 'fehler' ? 'Hier gibt es keine offenen Fehler.' : 'Hier ist gerade nichts neu oder fällig. Wähle „Alles“, um trotzdem zu üben.'}</span>`}</div>
  </section>
  <p class="muted small">Richtig beantwortete Aufgaben kommen nach 1, 3, 7 und 21 Tagen wieder. Nicht gewusste kommen noch in derselben Runde dran.</p>`;
  $('#bereich').value = wahl.bereich;
}

/* ---------- Lernrunde ---------- */
let R = null;
function starte(liste, zurueck) {
  if (!liste.length) return toast('Hier gibt es gerade keine Aufgaben.');
  R = { q: liste, i: 0, offen: false, ok: 0, teils: 0, falsch: [], erneut: new Set(), gewaehlt: new Set(), text: '', opt: null, zurueck: zurueck || '#/start' };
  if (location.hash === '#/runde') vRunde(); else geh('#/runde');
}
function vRunde() {
  if (!R) return geh('#/ueben');
  if (R.i >= R.q.length) return vRundeEnde();
  const it = R.q[R.i], t = themaVon(it.thema), prozent = R.i / R.q.length * 100;
  if (it.art === 'm' && !R.opt) R.opt = PV.mischen(it.opt);
  const kopf = `<div class="runde-kopf"><button class="btn small" data-act="ende">Beenden</button><div class="bar" role="progressbar" aria-label="Fortschritt der Runde" aria-valuemin="0" aria-valuemax="${R.q.length}" aria-valuenow="${R.i}"><i class="b-sicher" style="width:${prozent}%"></i></div><span class="proz">${R.i + 1} / ${R.q.length}</span></div>
    <p class="muted small thema-info">${ART1[it.art]}${t ? ` · ${esc(t.titel)}` : ''}</p>`;
  let html = '';
  if (it.art === 'k' || it.art === 'a') {
    html = `<div class="karte${R.offen ? '' : ' zu'}" ${R.offen ? '' : 'data-act="auf"'}><div class="frage">${esc(it.frage)}</div>${R.offen ? `<hr><div class="antwort">${esc(it.antwort)}</div>${it.art === 'a' ? `<p class="muted">${esc(it.erkl)}</p>` : ''}` : ''}</div>
      <div class="knoepfe">${R.offen ? '<button class="btn bad" data-act="wert" data-wert="0">Nicht gewusst<kbd>1</kbd></button><button class="btn ok" data-act="wert" data-wert="1">Gewusst<kbd>2</kbd></button>' : '<button class="btn primary" data-act="auf">Antwort zeigen<kbd>Leer</kbd></button>'}</div>`;
  } else if (it.art === 'o') {
    html = `<div class="frage links">${esc(it.frage)}</div>${R.offen
      ? `${R.text.trim() ? `<h2>Deine Antwort</h2><p class="eigene">${esc(R.text)}</p>` : ''}<h2>Musterlösung</h2><ul class="muster">${it.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul><div class="knoepfe drei"><button class="btn bad" data-act="wert" data-wert="0">Nicht gewusst</button><button class="btn" data-act="wert" data-wert="0.5">Teilweise</button><button class="btn ok" data-act="wert" data-wert="1">Gewusst</button></div>`
      : `<label class="schreib">Deine Antwort in Stichpunkten <textarea id="offen" rows="6"></textarea></label><div class="knoepfe"><button class="btn primary" data-act="auf">Mit Lösung vergleichen</button></div>`}`;
  } else {
    const mehr = it.opt.filter(o => o.ok).length > 1;
    html = `<div class="frage links">${esc(it.frage)}</div>${mehr ? '<p class="muted small">Mehrere Antworten sind richtig.</p>' : ''}
      <div class="options">${R.opt.map((o, i) => {
        const g = R.gewaehlt.has(i), kl = R.offen ? (o.ok ? ' correct' : g ? ' incorrect' : ' dim') : '';
        const hin = R.offen ? (o.ok ? (g ? 'richtig' : 'wäre richtig') : g ? 'falsch' : '') : '';
        return `<button type="button" class="opt${kl}" data-act="opt" data-i="${i}" ${R.offen ? 'disabled' : ''} ${mehr ? `aria-pressed="${g}"` : ''}><kbd>${i + 1}</kbd><span>${esc(o.text)}</span>${hin ? `<em>${hin}</em>` : ''}</button>`;
      }).join('')}</div>
      ${R.offen ? `<p class="result ${R.richtig ? 'ok-text' : 'bad-text'}" role="status">${R.richtig ? 'Richtig' : 'Nicht richtig'}</p><p class="erkl">${esc(it.erkl)}</p><div class="knoepfe"><button class="btn primary" data-act="weiter">Weiter<kbd>Enter</kbd></button></div>`
      : mehr ? `<div class="knoepfe"><button class="btn primary" data-act="pruefen" ${R.gewaehlt.size ? '' : 'disabled'}>Prüfen</button></div>` : ''}`;
  }
  main.innerHTML = `<section class="runde">${kopf}<div id="aufgabe">${html}</div></section>`;
  if (R.offen) abkLinks($('#aufgabe'));                      /* vorher nicht: Die Erklärung würde die Antwort verraten */
  const ta = $('#offen'); if (ta) ta.value = R.text;
}
function rundeWeiter() { R.i++; R.offen = false; R.opt = null; R.text = ''; R.gewaehlt = new Set(); vRunde(); scrollTo(0, 0); }
function werte(it, wert) {
  PV.antwort(it, wert);
  const zweites = R.erneut.has(it.id);
  if (!zweites) { if (wert === 1) R.ok++; else if (wert === 0) R.falsch.push(it); else R.teils++; }
  if (wert === 0 && !zweites) { R.erneut.add(it.id); R.q.push(it); }
  if (PV.speicherFehler) toast('Achtung: Der Lernstand kann nicht gespeichert werden.');
}
function pruefeMc() {
  const it = R.q[R.i];
  R.richtig = R.opt.every((o, i) => o.ok === R.gewaehlt.has(i));
  R.offen = true; werte(it, R.richtig ? 1 : 0); vRunde();
}
function vRundeEnde() {
  const n = R.ok + R.teils + R.falsch.length, f = R.falsch;
  if (!n) { const z = R.zurueck; R = null; return geh(z); }
  main.innerHTML = `<h1>Runde geschafft</h1><p class="lead">${R.ok} von ${mz(n, 'Aufgabe', 'Aufgaben')} auf Anhieb gewusst${R.teils ? `, ${R.teils} teilweise` : ''}.</p>
  <div class="panel">${balken({ alle: n, sicher: R.ok, lernen: R.teils, neu: f.length }, 'Ergebnis')}<div class="row wrap">
    <button class="btn primary" data-act="heute">Weiterlernen</button>${f.length ? `<button class="btn" data-act="fehlerrunde">${mz(f.length, 'Fehler', 'Fehler')} wiederholen</button>` : ''}<a class="btn" href="${R.zurueck}">Fertig</a></div></div>
  ${f.length ? `<h2>Noch einmal ansehen</h2><div class="liste">${f.map(it => `<div class="zeile"><span class="zeile-titel">${esc(it.frage)}</span><span class="muted">${esc(it.art === 'm' ? it.opt.filter(o => o.ok).map(o => o.text).join(' · ') : it.art === 'o' ? it.punkte.join(' · ') : it.antwort)}</span></div>`).join('')}</div>` : ''}`;
}

/* ---------- Test: Übersicht ---------- */
function vTest() {
  const e = PV.entwurf.get(), eTest = e && testVon(e.test), verlauf = PV.st.tests.slice().reverse();
  main.innerHTML = `<h1>Test</h1><p class="lead">Textaufgaben im Stil der schriftlichen Prüfung, mit Zeit, Musterlösung und Punkten. Die Fälle sind erfunden, Aufbau und Punkte folgen der Prüfung 2026.</p>
  ${eTest ? `<section class="panel"><h2>Angefangen: ${esc(eTest.titel)}</h2><div class="row wrap"><a class="btn primary" href="#/schreiben">Fortsetzen</a><button class="btn" data-act="verwerfen">Verwerfen</button></div></section>` : ''}
  ${[1, 2, 3].map(t => `<h2>${PV.TEILE[t].kurz}: ${esc(PV.TEILE[t].name)}</h2><div class="liste">${PV.tests.filter(x => x.teil === t).map(x => {
    const l = verlauf.find(v => v.test === x.id && v.nur == null);
    return `<a class="zeile" href="#/test/${x.id}"><span class="zeile-kopf"><span class="zeile-titel">${esc(x.titel)}</span>${l ? `<span class="proz">${l.punkte} / ${l.max}</span>` : ''}</span><span class="muted">${esc(x.untertitel)}</span><span class="zeile-info"><span>${x.aufgaben.length} Aufgaben</span><span>${x.minuten} Minuten</span>${l ? `<span>zuletzt ${datum(l.id)}, ${PV.note(l.punkte / l.max * 100)}</span>` : ''}</span></a>`;
  }).join('')}</div>`).join('')}
  ${verlauf.length ? `<h2>Bisherige Ergebnisse</h2><div class="panel ergebnisse">${verlauf.slice(0, 12).map(v => {
    const x = testVon(v.test), p = Math.round(v.punkte / v.max * 100);
    return `<div><span>${datum(v.id, { day: '2-digit', month: '2-digit' })}</span><span class="erg-name">${esc(x.titel)}${v.nur != null ? `: ${esc(x.aufgaben[v.nur].titel)}` : ''}</span><span class="bar"><i class="${p >= 50 ? 'b-sicher' : 'b-bad'}" style="width:${p}%"></i></span><span class="proz">${p} %</span></div>`;
  }).join('')}<p class="muted small">Ab 50 Punkten von 100 ist eine Prüfungsleistung bestanden.</p></div>` : ''}`;
}
function vTestInfo(id) {
  const x = testVon(id);
  if (!x) return geh('#/test');
  main.innerHTML = `<p class="pfad"><a href="#/test">Test</a> / ${PV.TEILE[x.teil].kurz}</p><h1>${esc(x.titel)}</h1>
  <p class="lead">${x.aufgaben.length} Aufgaben, 100 Punkte, ${x.minuten} Minuten</p>
  <div class="row wrap"><button class="btn primary" data-act="teststart" data-test="${id}">Ganze Prüfung starten</button></div>
  <h2>Ausgangssituation</h2><article class="md" id="text">${md(x.situation)}</article>
  <h2>Oder eine Aufgabe einzeln üben</h2><div class="liste">${x.aufgaben.map((a, i) => `<div class="zeile quer"><span><span class="zeile-titel">${i + 1}. ${esc(a.titel)}</span><span class="zeile-info"><span>${punkteVon(a)} Punkte</span><span>ca. ${zeitFuer(x, i)} Minuten</span></span></span><button class="btn small" data-act="teststart" data-test="${id}" data-nur="${i}" aria-label="${esc(a.titel)} üben">Üben</button></div>`).join('')}</div>`;
  abkLinks($('#text'));
}
const zeitFuer = (x, i) => Math.round(x.minuten * punkteVon(x.aufgaben[i]) / 100);

/* ---------- Test: schreiben und bewerten. Entwurf liegt in localStorage und überlebt Neuladen. ---------- */
let D = null, uhrT;
const aufgabenIdx = (x, d) => d.nur == null ? x.aufgaben.map((_, i) => i) : [d.nur];
const restZeit = () => D.rest - (D.seit ? Math.round((Date.now() - D.seit) / 1000) : 0);
function testStart(id, nur) {
  if (PV.entwurf.get() && !confirm('Es gibt schon einen angefangenen Test. Verwerfen und neu beginnen?')) return;
  const x = testVon(id);
  D = { test: id, nur, phase: 'schreiben', texte: {}, werte: {}, rest: (nur == null ? x.minuten : zeitFuer(x, nur)) * 60, seit: Date.now() };
  PV.entwurf.set(D); geh('#/schreiben');
}
function vSchreiben() {
  D = PV.entwurf.get();
  const x = D && testVon(D.test);
  if (!x) return geh('#/test');
  if (D.phase === 'bewerten') return vBewerten(x);
  main.innerHTML = `<div class="uhr-leiste"><span id="uhr" role="timer"></span><button class="btn small" data-act="pause">${D.seit ? 'Pause' : 'Weiter'}</button><button class="btn small primary" data-act="abgeben">Abgeben</button></div>
  <h1>${esc(x.titel)}</h1>
  <details class="situation" ${D.zu ? '' : 'open'}><summary>Ausgangssituation</summary><article class="md">${md(x.situation)}</article></details>
  ${aufgabenIdx(x, D).map(i => { const a = x.aufgaben[i]; return `<section class="aufgabe"><div class="zeile-kopf"><h2>Aufgabe ${i + 1}: ${esc(a.titel)}</h2><span class="proz">${punkteVon(a)} P.</span></div><article class="md">${md(a.text)}</article><textarea class="antwortfeld" data-i="${i}" rows="10" aria-label="Antwort zu Aufgabe ${i + 1}" placeholder="Deine Antwort"></textarea></section>`; }).join('')}
  <div class="row wrap"><button class="btn primary" data-act="abgeben">Abgeben und bewerten</button></div>`;
  document.querySelectorAll('.antwortfeld').forEach(t => { t.value = D.texte[t.dataset.i] || ''; });
  uhr();
}
function uhr() {
  clearInterval(uhrT);
  const tick = () => {
    const e = $('#uhr'); if (!e) return clearInterval(uhrT);
    const r = restZeit(), b = Math.abs(r);
    e.textContent = `${r < 0 ? '+' : ''}${Math.floor(b / 60)}:${String(b % 60).padStart(2, '0')}${r < 0 ? ' über der Zeit' : ''}`;
    e.classList.toggle('bad-text', r < 0); e.classList.toggle('warn', r >= 0 && r < 600);
  };
  tick(); uhrT = setInterval(tick, 1000);
}
function vBewerten(x) {
  const idx = aufgabenIdx(x, D);
  main.innerHTML = `<h1>Bewerten</h1><p class="lead">Vergleiche deine Antwort mit der Musterlösung und vergib Punkte wie eine Prüferin. Andere sinnvolle Lösungen zählen auch. Volle Punkte gibt es nur, wenn du wirklich erklärt und nicht bloß aufgezählt hast.</p>
  ${idx.map(i => { const a = x.aufgaben[i]; return `<section class="aufgabe"><h2>Aufgabe ${i + 1}: ${esc(a.titel)}</h2><details><summary>Aufgabentext</summary><article class="md">${md(a.text)}</article></details>
    <h3>Deine Antwort</h3><p class="eigene">${D.texte[i] && D.texte[i].trim() ? esc(D.texte[i]) : '<span class="muted">Keine Antwort geschrieben</span>'}</p>
    <h3>Mögliche Lösung</h3><ul class="muster">${a.loesung.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
    <h3>Deine Punkte</h3><div class="punkte">${a.bewertung.map(([name, p], j) => `<div><span id="b-${i}-${j}">${esc(name)}</span><span class="seg" role="group" aria-labelledby="b-${i}-${j}">${Array.from({ length: p + 1 }, (_, w) => `<button type="button" data-act="punkt" data-k="${i}-${j}" data-wert="${w}" aria-pressed="${D.werte[`${i}-${j}`] === w}">${w}</button>`).join('')}</span></div>`).join('')}</div></section>`; }).join('')}
  <div class="summe-leiste"><span id="summe"></span><button class="btn primary" data-act="speichern" id="speichern">Speichern</button></div>`;
  document.querySelectorAll('.muster').forEach(abkLinks);
  summeZeigen();
}
function summeZeigen() {
  const x = testVon(D.test), idx = aufgabenIdx(x, D);
  const alle = summe(idx.map(i => x.aufgaben[i].bewertung.length)), fertig = Object.keys(D.werte).length;
  const p = summe(Object.values(D.werte)), max = summe(idx.map(i => punkteVon(x.aufgaben[i])));
  $('#summe').innerHTML = `<b>${p} von ${max}</b> ${fertig < alle ? `<span class="muted small">noch ${alle - fertig} offen</span>` : `<span class="small">${PV.note(p / max * 100)}</span>`}`;
  $('#speichern').disabled = fertig < alle;
  return { p, max };
}

/* ---------- Abkürzungen ---------- */
const abkF = { text: '', bereich: 'Alle' };
const falte = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function vAbk() {
  const bereiche = ['Alle', ...new Set(PV.abk.map(a => a.bereich))], s = PV.stand(PV.vonThema('abk'));
  main.innerHTML = `<h1>Abkürzungen</h1>
  <section class="panel"><div class="zeile-kopf"><span>${s.sicher} von ${s.alle} sicher</span><span class="proz">${s.prozent} %</span></div>${balken(s, 'Abkürzungen')}<div class="row wrap"><button class="btn primary" data-act="abkueben">20 Abkürzungen üben</button></div></section>
  <label class="suche">Suchen <input id="abk-suche" type="search" placeholder="z. B. RTO oder Datenverlust" autocomplete="off" autocapitalize="off"></label>
  <div class="seg" role="group" aria-label="Bereich">${bereiche.map(b => `<button type="button" data-act="abkbereich" data-wert="${b}" aria-pressed="${b === abkF.bereich}">${b}</button>`).join('')}</div>
  <div id="abk-liste"></div>`;
  $('#abk-suche').value = abkF.text;
  abkListe();
}
function abkListe() {
  const q = falte(abkF.text.trim());
  const l = PV.abk.filter(a => (abkF.bereich === 'Alle' || a.bereich === abkF.bereich) && (!q || falte(`${a.kurz} ${a.lang} ${a.erkl}`).includes(q)))
    .sort((a, b) => (q ? (falte(b.kurz).startsWith(q) - falte(a.kurz).startsWith(q)) : 0) || a.kurz.localeCompare(b.kurz, 'de', { sensitivity: 'base', numeric: true }));
  $('#abk-liste').innerHTML = l.length ? `<dl class="abk-dl">${l.map(a => `<div><dt>${esc(a.kurz)}</dt><dd><b>${esc(a.lang)}</b><span>${esc(a.erkl)}</span></dd></div>`).join('')}</dl>` : '<p class="leer">Keine Abkürzung gefunden.</p>';
}

/* ---------- Mehr: Prüfungsinfos, Termine, Sicherung ---------- */
function vMehr() {
  main.innerHTML = `<h1>Prüfung & Einstellungen</h1>
  <h2>Prüfungstermine</h2><section class="panel form"><p class="muted small">Vorgegeben sind die schriftlichen Termine im Frühjahr 2027. Dein Termin laut IHK-Einladung zählt.</p><div class="drei-sp">${[1, 2, 3].map(t => `<label>${PV.TEILE[t].kurz} <input type="date" data-termin="${t}" value="${PV.st.termine[t]}"></label>`).join('')}</div></section>
  <h2>So läuft die Prüfung</h2><article class="md" id="text">${md(`
| Teil | Schriftlich | Dazu |
| 1 Informationssicherheit | 2 × 120 Minuten | Präsentation und Fachgespräch |
| 2 IT-Handlungsfelder | 2 × 120 Minuten, eine Aufgabe auf Englisch | – |
| 3 Führung und Personal | 2 × 60 Minuten | Gesprächssimulation |
| 4 IT-Projekt | Dokumentation | Präsentation und Fachgespräch |
Bestanden ist jede Prüfungsleistung ab **50 Punkten**. Ohne bestandenen Teil 1 geht es nicht weiter. Das IT-Projekt zählt 40 % der Gesamtnote, die anderen Teile je 20 %. Grundlage ist die BAProITFPrV. Verbindlich ist die Auskunft deiner IHK.
## Was die Aufgabe verlangt
| Wort | Was du tun musst |
| nennen, identifizieren | aufzählen, ohne Erklärung |
| beschreiben | in eigenen Worten darstellen |
| erläutern | beschreiben **und** mit Beispiel oder „weil …“ erklären |
| begründen | sagen, warum |
| entwickeln | eigenen, vollständigen Plan in sinnvoller Reihenfolge |
## Tipps
- Situation genau lesen: Probleme stehen dort oft fast wörtlich.
- Genau die geforderte Anzahl liefern.
- Immer auf das Unternehmen beziehen.
- Zuordnungen zeigen: Risiko 1 gehört zu Maßnahme 1.
- Zeit einteilen: Bei 120 Minuten und 100 Punkten gut eine Minute je Punkt.
## Notenschlüssel
| Punkte | Note |
| 92–100 | sehr gut |
| 81–91 | gut |
| 67–80 | befriedigend |
| 50–66 | ausreichend |
| 30–49 | mangelhaft |
| 0–29 | ungenügend |`)}</article>
  <h2>Lernstand sichern und abgleichen</h2><section class="panel"><p>Der Lernstand liegt nur in diesem Browser. Mac und iPhone zählen also getrennt. Sichere ihn auf einem Gerät und spiele ihn auf dem anderen ein: Beides wird zusammengeführt, das Neuere gewinnt.</p>
    <div class="row wrap"><button class="btn primary" data-act="export">Lernstand sichern</button><label class="btn">Sicherung einspielen<input type="file" id="import" accept=".json,application/json"></label></div></section>
  <h2>Neu beginnen</h2><section class="panel"><p>Löscht alle Antworten und Testergebnisse auf diesem Gerät.</p><button class="btn danger" data-act="reset">Lernstand löschen</button></section>`;
  abkLinks($('#text'));
}
async function exportieren() {
  const name = `pruefungsvorbereitung-${PV.tagKey()}.json`;
  const inhalt = JSON.stringify({ app: 'pruefungsvorbereitung', version: 1, exportiert: new Date().toISOString(), stand: PV.st });
  const datei = new File([inhalt], name, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [datei] })) {
    try { await navigator.share({ files: [datei], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast('Sicherung gespeichert.');
}

/* ---------- Farbmodus ---------- */
function theme(w) {
  try { localStorage.setItem('pv.theme', w); } catch (e) { /* gilt dann nur bis zum Schließen */ }
  if (w === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', w);
  themeZeigen();
}
function themeZeigen() {
  const w = document.documentElement.getAttribute('data-theme') || 'auto';
  document.querySelectorAll('.theme-switch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.wert === w));
  const dunkel = w === 'dark' || (w === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  $('meta[name=theme-color]').content = dunkel ? '#09090b' : '#ffffff';
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', themeZeigen);

/* ---------- Navigation ---------- */
const geh = h => { if (location.hash === h) zeige(); else location.hash = h; };
function zeige() {
  const [, v = 'start', id] = location.hash.split('/');
  popZu(); clearInterval(uhrT);
  ({ start: vStart, themen: vThemen, thema: vThema, ueben: vUeben, runde: vRunde, test: id ? vTestInfo : vTest, schreiben: vSchreiben, abk: vAbk, mehr: vMehr }[v] || vStart)(id);
  const nav = { thema: 'themen', runde: 'ueben', schreiben: 'test' }[v] || v;
  document.querySelectorAll('[data-nav]').forEach(a => { if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.body.classList.toggle('fokus', v === 'runde' || v === 'schreiben');
  scrollTo(0, 0);
}
addEventListener('hashchange', () => { zeige(); main.focus({ preventScroll: true }); });

/* ---------- Klicks ---------- */
const AKT = {
  theme: b => theme(b.dataset.wert),
  abk: b => zeigeAbk(b),
  heute: () => starte(PV.tagesrunde(15), '#/start'),
  ueben: b => {
    const l = PV.vonThema(b.dataset.thema, b.dataset.art === 'alle' ? null : b.dataset.art);
    const offen = l.filter(i => PV.status(i) === 'neu' || PV.faellig(i));
    starte(PV.mischen(offen.length ? offen : l), `#/thema/${b.dataset.thema}`);
  },
  wahl: b => { const n = b.dataset.name; wahl[n] = n === 'anzahl' ? +b.dataset.wert : b.dataset.wert; vUeben(); $(`[data-name="${n}"][data-wert="${b.dataset.wert}"]`).focus(); },
  los: () => starte(PV.mischen(pool()).slice(0, wahl.anzahl), '#/ueben'),
  auf: () => { const t = $('#offen'); if (t) R.text = t.value; R.offen = true; vRunde(); },
  wert: b => { werte(R.q[R.i], +b.dataset.wert); rundeWeiter(); },
  opt: b => {
    const i = +b.dataset.i, mehr = R.q[R.i].opt.filter(o => o.ok).length > 1;
    if (!mehr) { R.gewaehlt.add(i); return pruefeMc(); }
    if (R.gewaehlt.has(i)) R.gewaehlt.delete(i); else R.gewaehlt.add(i);
    vRunde(); $(`.opt[data-i="${i}"]`).focus();
  },
  pruefen: pruefeMc,
  weiter: rundeWeiter,
  ende: () => { R.i = R.q.length; vRunde(); scrollTo(0, 0); },
  fehlerrunde: () => starte(PV.mischen(R.falsch), R.zurueck),
  teststart: b => testStart(b.dataset.test, b.dataset.nur === undefined ? null : +b.dataset.nur),
  verwerfen: () => { if (confirm('Angefangenen Test verwerfen? Deine Antworten gehen verloren.')) { PV.entwurf.weg(); vTest(); } },
  pause: b => {
    if (D.seit) { D.rest = restZeit(); D.seit = null; } else D.seit = Date.now();
    PV.entwurf.set(D); b.textContent = D.seit ? 'Pause' : 'Weiter'; uhr();
  },
  abgeben: () => {
    if (!confirm('Abgeben und bewerten? Danach kannst du nicht weiterschreiben.')) return;
    D.rest = restZeit(); D.seit = null; D.phase = 'bewerten'; PV.entwurf.set(D); zeige();
  },
  punkt: b => {
    D.werte[b.dataset.k] = +b.dataset.wert; PV.entwurf.set(D);
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); summeZeigen();
  },
  speichern: () => {
    const { p, max } = summeZeigen();
    PV.st.tests.push({ id: Date.now(), test: D.test, nur: D.nur, punkte: p, max });
    PV.sichern(); PV.entwurf.weg(); D = null; geh('#/test'); toast(`Gespeichert: ${p} von ${max} Punkten, ${PV.note(p / max * 100)}.`);
  },
  abkueben: () => { const l = PV.vonThema('abk'), o = l.filter(i => PV.status(i) === 'neu' || PV.faellig(i)); starte(PV.mischen(o.length ? o : l).slice(0, 20), '#/abk'); },
  abkbereich: b => { abkF.bereich = b.dataset.wert; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); abkListe(); },
  export: exportieren,
  reset: () => { if (confirm('Wirklich den gesamten Lernstand auf diesem Gerät löschen? Das lässt sich nicht rückgängig machen.')) { PV.zuruecksetzen(); toast('Lernstand gelöscht.'); geh('#/start'); } },
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.dataset.act !== 'abk') popZu();
  if (b && !b.disabled && AKT[b.dataset.act]) AKT[b.dataset.act](b);
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'abk-suche') { abkF.text = t.value; abkListe(); }
  else if (t.id === 'offen') R.text = t.value;
  else if (t.classList.contains('antwortfeld')) { D.texte[t.dataset.i] = t.value; PV.entwurf.set(D); if (PV.speicherFehler) toast('Achtung: Der Entwurf kann nicht gespeichert werden.'); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'bereich') { wahl.bereich = t.value; vUeben(); $('#bereich').focus(); }
  else if (t.dataset.termin && t.value) { PV.st.termine[t.dataset.termin] = t.value; PV.st.termineAm = Date.now(); const h = PV.st.tage[PV.tagKey()]; if (h) { const n = h.n; delete PV.st.tage[PV.tagKey()]; PV.tagesziel().n = n; } PV.sichern(); toast('Termin gespeichert.'); }
  else if (t.id === 'import' && t.files[0]) {
    try { PV.einspielen(JSON.parse(await t.files[0].text())); toast('Sicherung eingespielt und zusammengeführt.'); }
    catch (err) { toast(err instanceof SyntaxError ? 'Die Datei ist keine gültige Sicherung.' : err.message); }
    t.value = '';
  }
});
document.addEventListener('toggle', e => { if (D && e.target.classList && e.target.classList.contains('situation')) { D.zu = !e.target.open; PV.entwurf.set(D); } }, true);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') popZu();
  if (!R || !location.hash.startsWith('#/runde') || e.metaKey || e.ctrlKey || e.altKey || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName)) return;
  const k = e.key, klick = s => { const b = main.querySelector(s); if (b && !b.disabled) { e.preventDefault(); b.click(); } };
  if (k === ' ' && e.target.tagName !== 'BUTTON') klick('button[data-act=auf]');
  else if (k === 'Enter' && e.target.tagName !== 'BUTTON') klick('button[data-act=weiter], button[data-act=pruefen]');
  else if (/^[1-4]$/.test(k)) {
    if (main.querySelector('.karte') && R.offen && k <= 2) klick(`button[data-act=wert][data-wert="${k - 1}"]`);
    else klick(`.opt[data-i="${k - 1}"]`);
  }
});

/* ---------- Start ---------- */
themeZeigen();
zeige();
/* Offline-Betrieb und Installation gibt es nur über https oder localhost, nicht unter file:// */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  const m = document.createElement('link'); m.rel = 'manifest'; m.href = 'manifest.webmanifest'; document.head.append(m);
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
