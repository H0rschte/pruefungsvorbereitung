'use strict';
/* Prüfungsteil 3 – Mitarbeitendenführung und Personalmanagement */

PV.thema({
  id: 'personal', teil: 3, titel: 'Personalplanung, Stellen & Zeugnis', vorjahr: 60,
  vorjahrText: 'Personalbedarf mit der Stellenplanmethode, Stellenbeschreibung, Zwischenzeugnis, Versetzungen',
  text: `
## Planungszeiträume
kurzfristig (bis ca. 1 Jahr) · mittelfristig (1 bis 3 Jahre) · langfristig (über 3 Jahre). Entscheidend sind Auftragslage, Ausbildungsdauer, Arbeitsmarkt und Qualifikation.
## Stellenplanmethode in fünf Schritten
1. Aktuelle Stellen und Besetzung prüfen (Über- oder Unterdeckung)
2. Künftige Planung mit den Bereichen abstimmen
3. Neuen Stellenplan aufstellen = **Bruttopersonalbedarf**
4. Künftigen Stellenbesetzungsplan aufstellen
5. Unbesetzte Stellen, Zu- und Abgänge ermitteln = **Nettopersonalbedarf**
**Netto = Brutto − aktueller Bestand + Abgänge − Zugänge**
## Stellenbeschreibung und Anforderungsprofil
- **Stellenbeschreibung**: beschreibt die Stelle, unabhängig von der Person (Bezeichnung, Aufgaben, Befugnisse, Einordnung, Vertretung)
- **Anforderungsprofil**: Teil davon, beschreibt die nötigen Kompetenzen
## Zeugnis
- **Einfaches Zeugnis**: Art und Dauer der Tätigkeit
- **Qualifiziertes Zeugnis**: zusätzlich Leistung und Verhalten
- Anspruch auf Endzeugnis: § 109 GewO
- **Zwischenzeugnis**: kein gesetzlicher Anspruch, aber bei berechtigtem Grund anerkannt, z. B. neue Führungskraft, Versetzung, Betriebsübernahme, Elternzeit
## Versetzung rechtssicher regeln
Gesetz (§ 95 Abs. 3, § 99 BetrVG) · Auswahlrichtlinien mit dem Betriebsrat · Versetzungsklausel im Arbeitsvertrag`,
  karten: [
    ['Was unterscheidet Brutto- und Nettopersonalbedarf?', 'Brutto: alle benötigten Stellen. Netto: was nach Abzug des Bestands und unter Berücksichtigung von Zu- und Abgängen fehlt.'],
    ['Nenne die fünf Schritte der Stellenplanmethode.', 'Ist prüfen, Planung abstimmen, Stellenplan (brutto), Besetzungsplan, unbesetzte Stellen ermitteln (netto).'],
    ['Was unterscheidet Stellenbeschreibung und Anforderungsprofil?', 'Die Stellenbeschreibung beschreibt die Stelle unabhängig von der Person. Das Anforderungsprofil beschreibt die nötigen Kompetenzen.'],
    ['Nenne fünf Inhalte einer Stellenbeschreibung.', 'Bezeichnung, Aufgaben, Befugnisse, organisatorische Einordnung, Stellvertretung.'],
    ['Was unterscheidet einfaches und qualifiziertes Zeugnis?', 'Einfach: Art und Dauer der Tätigkeit. Qualifiziert: zusätzlich Leistung und Verhalten.'],
    ['Besteht ein Anspruch auf ein Zwischenzeugnis?', 'Gesetzlich nicht ausdrücklich, aber bei berechtigtem Grund oder laut Tarifvertrag, z. B. bei Versetzung oder Betriebsübernahme.'],
    ['Was ist eine Versetzung nach dem BetrVG?', 'Zuweisung eines anderen Arbeitsbereichs für voraussichtlich mehr als einen Monat oder mit erheblich geänderten Arbeitsumständen.'],
    ['Was sind Auswahlrichtlinien?', 'Mit dem Betriebsrat abgestimmte Regeln, nach denen z. B. bei Einstellungen und Versetzungen ausgewählt wird.'],
  ],
  mc: [
    ['Geplant sind 50 Stellen, 44 sind besetzt, 3 Personen gehen in Rente, 1 kommt aus der Elternzeit zurück. Wie hoch ist der Nettobedarf?', ['+8', '6', '9', '10'], '50 − 44 + 3 − 1 = 8.'],
    ['Was steht nur im qualifizierten Zeugnis?', ['+Bewertung von Leistung und Verhalten', 'Dauer der Beschäftigung', 'Art der Tätigkeit', 'Name des Arbeitgebers'], 'Das einfache Zeugnis enthält nur Art und Dauer.'],
    ['Was ist ein anerkannter Grund für ein Zwischenzeugnis?', ['+Wechsel der Führungskraft', '+Bevorstehende Versetzung', 'Ein schlechter Arbeitstag', 'Ende der Mittagspause'], 'Es braucht einen berechtigten Grund. Mehrere Antworten sind richtig.'],
    ['Wer oder was wird in einer Stellenbeschreibung beschrieben?', ['+Die Stelle, unabhängig von der Person', 'Der aktuelle Stelleninhaber', 'Der Wunschkandidat', 'Das Gehalt der Vorgesetzten'], 'Sie bleibt gültig, auch wenn die Person wechselt.'],
  ],
  offen: [
    ['Beschreibe, wie du mit der Stellenplanmethode den Nettopersonalbedarf ermittelst.', ['Aktuelle Stellen und Besetzung erfassen', 'Künftige Aufgaben mit den Bereichen abstimmen', 'Neuen Stellenplan aufstellen: Bruttobedarf', 'Künftige Besetzung planen', 'Zu- und Abgänge berücksichtigen: Nettobedarf']],
    ['Erläutere drei Regelungen, die Versetzungen rechtssicher machen.', ['Gesetz: Begriff der Versetzung und Zustimmung des Betriebsrats (BetrVG)', 'Auswahlrichtlinien: abgestimmte Kriterien wie Standort, Dauer, Qualifikation', 'Arbeitsvertrag: Versetzungsklausel für Ort und Tätigkeit']],
  ],
});

PV.thema({
  id: 'ausbildung', teil: 3, titel: 'Ausbildung & Qualifizierung', vorjahr: 68,
  vorjahrText: 'Lehrmethoden, Training on und off the Job, Ausbildungsordnung, Erfolgskontrolle',
  text: `
## Ausbildungsordnung
| Bestandteil | Bedeutung |
| Ausbildungsberufsbild | Mindestinhalte, rechtlich verbindlich |
| Ausbildungsrahmenplan | gliedert sachlich und zeitlich |
| Prüfungsanforderungen | Inhalte und Ablauf der Prüfung |
Daraus entsteht der **betriebliche Ausbildungsplan**. Einflüsse: Eignung des Betriebs, Berufsschule, Urlaub, Zusatzinhalte.
## Methoden und passender Führungsstil
| Methode | Stil |
| Vier-Stufen-Methode | autoritär |
| Lehrgespräch | kooperativ |
| Projektmethode | Laissez-faire |
**Vier Stufen**: Vorbereiten → Vormachen und erklären → Nachmachen und erklären lassen → Üben.
**Auswahlkriterien**: Lernziel, Lerntyp, Gruppengröße, Reifegrad, Vorgaben des Rahmenplans.
## Lernzielbereiche
kognitiv (Wissen) · psychomotorisch (Können) · affektiv (Haltung)
## Training on und off the Job
| | on the Job | off the Job |
| Ort | am Arbeitsplatz | außerhalb |
| Beispiele | Mentoring, Job-Rotation | Seminar, E-Learning |
| Vorteil | praxisnah, günstig | Theorie, neuer Blick |
| Nachteil | stört den Ablauf, wenig Theorie | Transfer nötig, Abwesenheit |
## Erfolg messen: vier Ebenen
1. Zufriedenheit (Feedback)
2. Lernerfolg (Test)
3. Transfererfolg (Anwendung im Alltag)
4. Unternehmenserfolg (Kennzahlen, Rendite)`,
  karten: [
    ['Nenne die vier Stufen der Vier-Stufen-Methode.', 'Vorbereiten, vormachen und erklären, nachmachen und erklären lassen, üben und festigen.'],
    ['Was unterscheidet Training on the Job und off the Job?', 'On the Job: Lernen am Arbeitsplatz. Off the Job: Lernen außerhalb, z. B. im Seminar.'],
    ['Nenne je zwei Vorteile von Training on und off the Job.', 'On: praxisnah, günstig. Off: viel Theorie, neuer Blick von außen.'],
    ['Nenne vier Ebenen der Erfolgskontrolle bei Weiterbildung.', 'Zufriedenheit, Lernerfolg, Transfererfolg und Unternehmenserfolg.'],
    ['Was unterscheidet Berufsbild und Ausbildungsrahmenplan?', 'Das Berufsbild legt die Mindestinhalte fest. Der Rahmenplan gliedert sie sachlich und zeitlich.'],
    ['Welche drei Lernzielbereiche gibt es?', 'Kognitiv (Wissen), psychomotorisch (Können) und affektiv (Haltung).'],
    ['Nenne drei Kriterien zur Auswahl einer Lehrmethode.', 'Zum Beispiel Lernziel, Lerntypen und Anzahl der Auszubildenden. Auch der Reifegrad zählt.'],
    ['Was unterscheidet Job-Rotation, Job-Enlargement und Job-Enrichment?', 'Rotation: Arbeitsplatz wechseln. Enlargement: mehr gleichwertige Aufgaben. Enrichment: anspruchsvollere Aufgaben mit mehr Verantwortung.'],
  ],
  mc: [
    ['Welche Methode passt zu einem kooperativen Führungsstil?', ['+Lehrgespräch', 'Vier-Stufen-Methode', 'Vortrag ohne Rückfragen', 'Anweisung'], 'Ausbilder und Auszubildende erarbeiten den Inhalt gemeinsam.'],
    ['Eine Mitarbeiterin übernimmt zusätzlich die Planung und Kontrolle ihrer Aufgabe. Was ist das?', ['+Job-Enrichment', 'Job-Enlargement', 'Job-Rotation', 'Training off the Job'], 'Enrichment bedeutet mehr Verantwortung.'],
    ['Wie misst man den Transfererfolg?', ['+Beobachtung und Kennzahlen im Arbeitsalltag', 'Feedbackbogen direkt nach dem Seminar', 'Abschlusstest im Seminar', 'Teilnahmebescheinigung'], 'Transfer heißt: Das Gelernte wird im Betrieb angewendet.'],
    ['Welche Beispiele sind Training off the Job?', ['+Externes Seminar', '+E-Learning-Kurs', 'Einarbeitung durch einen Mentor', 'Job-Rotation'], 'Sie finden nicht bei der eigentlichen Arbeit statt. Mehrere Antworten sind richtig.'],
    ['Woraus leitet der Betrieb seinen Ausbildungsplan ab?', ['+Ausbildungsrahmenplan', 'Arbeitsvertrag', 'Betriebsvereinbarung', 'Organigramm'], 'Der Rahmenplan gliedert die Inhalte sachlich und zeitlich.'],
  ],
  offen: [
    ['Beschreibe drei Lehrmethoden und ordne ihnen einen Führungsstil zu.', ['Vier-Stufen-Methode: vormachen, nachmachen, üben – autoritär', 'Lehrgespräch: Inhalte im Dialog erarbeiten – kooperativ', 'Projektmethode: Gruppe plant und arbeitet selbstständig – Laissez-faire']],
    ['Wie prüfst du, ob eine teure Schulung etwas gebracht hat?', ['Zufriedenheit: Feedbackbogen direkt danach', 'Lernerfolg: Test oder Arbeitsprobe', 'Transfer: Beobachtung und Gespräch nach einigen Wochen', 'Unternehmen: z. B. weniger Fehler, Kosten-Nutzen-Rechnung']],
  ],
});

PV.thema({
  id: 'fuehrung', teil: 3, titel: 'Führung, Motivation & Team', vorjahr: 72,
  vorjahrText: 'Ziele vereinbaren, Informationsverhalten, Widerstände im Team, immaterielle Anreize',
  text: `
## Führungsstile
**autoritär** (Anweisung) · **kooperativ** (gemeinsam) · **Laissez-faire** (freie Hand). **Situativ** führen heißt: Stil an Reife und Aufgabe anpassen.
## Ziele vereinbaren
Team einbinden über Workshop, Teamgespräch oder Einzelgespräch. Vorbereitung:
- wenige, wichtige Ziele
- realistisch und messbar (SMART)
- Ergebnis, Termin und Rahmenbedingungen klar
- Sachziele (was?) und Formalziele (wie, zu welchen Kosten?) trennen
## Informationsverhalten
| motiviert | demotiviert |
| offen, früh, vollständig | Geheimniskrämerei |
| Rückfragen erwünscht | Herrschaftswissen |
Wege: Gespräch und Meeting · Intranet und Chat · Rundschreiben und Aushang
## Widerstand gegen Teamarbeit
| Ursache | Maßnahme |
| unklare Ziele | Kick-off, Ziele und Rollen festlegen |
| unpassende Zusammensetzung | Rollen klären, Team anpassen |
| Konkurrenz | Teamziele statt Einzelziele, Moderation |
| fehlende Anerkennung | Lob, Erfolge sichtbar machen |
| unklare Rahmenbedingungen | Regeln, Zeit und Mittel klären |
## Teamphasen (Tuckman)
Forming → Storming → Norming → Performing → Adjourning
## Immaterielle Anreize
Lob und Anerkennung · mehr Verantwortung · passende Aufgaben · Feedback · Freiräume · flexible Arbeitszeit · Ideenmanagement
> Geld, Prämien und Zulagen sind **materielle** Anreize und zählen bei dieser Frage nicht.`,
  karten: [
    ['Nenne drei klassische Führungsstile.', 'Autoritär, kooperativ und Laissez-faire.'],
    ['Was bedeutet situative Führung?', 'Der Führungsstil wird an Reifegrad, Aufgabe und Lage angepasst.'],
    ['Nenne fünf immaterielle Anreize.', 'Anerkennung, Verantwortung, passende Aufgaben, Feedback und flexible Arbeitszeiten.'],
    ['Was unterscheidet intrinsische und extrinsische Motivation?', 'Intrinsisch: Antrieb aus der Aufgabe selbst. Extrinsisch: Antrieb von außen, z. B. durch Lohn.'],
    ['Wie motiviert oder demotiviert Informationsverhalten?', 'Offene, frühe Information zeigt Wertschätzung. Zurückgehaltenes Wissen erzeugt Gerüchte und Misstrauen.'],
    ['Nenne fünf Ursachen für Widerstand gegen Teamarbeit.', 'Unklare Ziele, unpassende Zusammensetzung, verschiedene Erwartungen, Konkurrenz, fehlende Anerkennung.'],
    ['Was unterscheidet Sachziele und Formalziele?', 'Sachziel: was erreicht werden soll. Formalziel: wie und zu welchen Kosten.'],
    ['Nenne die Teamphasen nach Tuckman.', 'Forming, Storming, Norming, Performing und Adjourning.'],
    ['Wie bindet man ein Team in die Zielfindung ein?', 'Mit Zielfindungsworkshop, Teamgespräch und Einzelgesprächen.'],
  ],
  mc: [
    ['Welche Anreize sind immateriell?', ['+Mehr Verantwortung', '+Lob vor dem Team', 'Bonuszahlung', 'Gehaltserhöhung'], 'Immaterielle Anreize kosten kein direktes Geld. Mehrere Antworten sind richtig.'],
    ['Im Team gibt es Streit um Rollen und Regeln. Welche Phase ist das?', ['+Storming', 'Forming', 'Norming', 'Performing'], 'Nach dem Kennenlernen folgt die Konfliktphase.'],
    ['Ein neuer Auszubildender erledigt eine gefährliche Aufgabe zum ersten Mal. Welcher Stil passt?', ['+Eng anleitend, eher autoritär', 'Laissez-faire', 'Gar keine Führung', 'Abstimmung im Team'], 'Bei wenig Erfahrung und hohem Risiko braucht es klare Anweisungen.'],
    ['Was ist die beste Vorbereitung auf ein Zielvereinbarungsgespräch?', ['+Wenige, realistische und messbare Ziele mit Termin', 'Eine möglichst lange Liste', 'Ziele erst im Gespräch erfinden', 'Nur die Fehler des letzten Jahres sammeln'], 'Beschränkung auf das Wichtige macht Ziele erreichbar.'],
    ['Was hilft gegen Konkurrenz im Team?', ['+Gemeinsame Teamziele', 'Rangliste der Einzelleistungen', 'Informationen zurückhalten', 'Nur die Besten loben'], 'Gemeinsame Ziele fördern Zusammenarbeit statt Wettbewerb.'],
  ],
  offen: [
    ['Erläutere drei Ursachen für Widerstand gegen Teamarbeit und je eine Maßnahme.', ['Unklare Ziele führen zu Doppelarbeit – Kick-off mit Zielen, Rollen und Maßstab', 'Konkurrenz stört das Klima – gemeinsame Teamziele, moderiertes Gespräch', 'Fehlende Anerkennung senkt die Motivation – regelmäßiges Feedback, Erfolge sichtbar machen']],
    ['Erläutere vier immaterielle Anreize für ein IT-Team.', ['Anerkennung: Erfolge im Teammeeting nennen', 'Verantwortung: eigenes Teilprojekt übertragen', 'Freiräume: Arbeitsweg selbst wählen, z. B. Homeoffice', 'Entwicklung: Aufgaben passend zu Stärken und Interessen', 'Feedback: regelmäßiges Gespräch zur Leistung']],
  ],
});

PV.thema({
  id: 'beauftragte', teil: 3, titel: 'Betriebsrat, Beauftragte & Arbeitsschutz', vorjahr: 0,
  text: `
## Wer ist ab wann nötig?
| Rolle | Grenze | Grundlage |
| Betriebsrat | ab 5 wahlberechtigten Beschäftigten möglich, keine Pflicht | BetrVG |
| JAV | ab 5 Jugendlichen oder Auszubildenden, setzt Betriebsrat voraus | BetrVG |
| Schwerbehindertenvertretung | ab 5 Schwerbehinderten oder Gleichgestellten | SGB IX |
| Datenschutzbeauftragte | in der Regel ab 20 Personen mit automatisierter Verarbeitung | BDSG |
| Ersthelfer | ab 2 Anwesenden einer, ab 21: 5 % (Büro) oder 10 % | DGUV Vorschrift 1 |
| Betriebsarzt, Fachkraft für Arbeitssicherheit | ab dem ersten Beschäftigten | ASiG |
| ISB | keine allgemeine Pflicht, praktisch nötig bei NIS-2 und KRITIS | BSI, ISO 27001 |
## Besonderheiten
- Der **DSB** ist weisungsfrei, hat Kündigungsschutz und darf keinen Interessenkonflikt haben.
- Leitende Angestellte dürfen nicht in den Betriebsrat.
- Streit zwischen Arbeitgeber und Betriebsrat klärt die **Einigungsstelle**. Streik ist dabei nicht erlaubt.
- **BEM** muss angeboten werden, wenn jemand innerhalb eines Jahres mehr als 6 Wochen krank ist. Die Teilnahme ist freiwillig.
## Umgang mit belasteten Mitarbeitenden
Ansprechen, **keine Diagnose** stellen, Hilfe anbieten (Betriebsarzt, Beratung, Betriebsrat), Gesundheitsdaten vertraulich behandeln.`,
  karten: [
    ['Ab wann kann ein Betriebsrat gewählt werden?', 'Ab 5 ständigen wahlberechtigten Beschäftigten, davon 3 wählbar. Die Wahl ist keine Pflicht.'],
    ['Was bedeutet BEM?', 'Betriebliches Eingliederungsmanagement. Es muss bei mehr als 6 Wochen Krankheit innerhalb eines Jahres angeboten werden.'],
    ['Wie viele Ersthelfer braucht ein Büro mit 100 Anwesenden?', '5 % der Anwesenden, also 5.'],
    ['Warum ist der DSB weisungsfrei?', 'Damit er die Einhaltung des Datenschutzes unabhängig kontrollieren kann.'],
    ['Was macht die Einigungsstelle?', 'Sie entscheidet, wenn sich Arbeitgeber und Betriebsrat nicht einigen.'],
    ['Wer vertritt jugendliche Beschäftigte und Auszubildende?', 'Die Jugend- und Auszubildendenvertretung (JAV).'],
    ['Was sollte eine Führungskraft bei einem gestressten Mitarbeiter tun und was nicht?', 'Ansprechen und Hilfe anbieten. Keine Diagnose stellen und nichts weitererzählen.'],
  ],
  mc: [
    ['Muss ein Unternehmen mit 30 Beschäftigten einen Betriebsrat haben?', ['+Nein, aber die Beschäftigten dürfen einen wählen', 'Ja, ab 5 Beschäftigten ist er Pflicht', 'Nein, erst ab 100 erlaubt', 'Ja, der Arbeitgeber muss ihn einsetzen'], 'Die Initiative geht von den Beschäftigten aus.'],
    ['Eine Mitarbeiterin war im letzten Jahr 8 Wochen krank. Was muss der Arbeitgeber tun?', ['+Ein BEM anbieten', 'Ein BEM erzwingen', 'Die Diagnose verlangen', 'Nichts'], 'Anbieten ist Pflicht, teilnehmen ist freiwillig.'],
    ['Wer darf nicht in den Betriebsrat gewählt werden?', ['+Leitende Angestellte', 'Teamleiter', 'Teilzeitkräfte', 'Beschäftigte über 60'], 'Leitende Angestellte nach § 5 Abs. 3 BetrVG sind ausgeschlossen.'],
    ['Wie viele Ersthelfer braucht ein Produktionsbetrieb mit 80 Anwesenden?', ['+8', '4', '1', '16'], 'In sonstigen Betrieben sind es 10 %.'],
  ],
  offen: [
    ['Ein Mitarbeiter ist oft krank und zieht sich zurück. Wie gehst du als Führungskraft vor?', ['Vertrauliches Gespräch, Beobachtungen schildern, keine Diagnose', 'Unterstützung anbieten: Betriebsarzt, Beratung, Betriebsrat', 'Aufgaben und Belastung prüfen', 'Bei mehr als 6 Wochen Krankheit BEM anbieten', 'Gesundheitsdaten nur an zuständige Stellen']],
    ['Warum darf der IT-Leiter nicht zugleich Datenschutzbeauftragter sein?', ['Er entscheidet über die Verarbeitung der Daten', 'Er müsste seine eigenen Entscheidungen kontrollieren', 'Das ist ein Interessenkonflikt']],
  ],
});
