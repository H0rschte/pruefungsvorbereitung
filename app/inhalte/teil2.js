'use strict';
/* Prüfungsteil 2 – IT-spezifische Handlungsfelder */

PV.thema({
  id: 'projekt', teil: 2, titel: 'Projektplanung & Statusbericht', vorjahr: 65,
  vorjahrText: 'Vorgehensmodell und Arbeitspakete, Earned Value, Statusbericht, Lastenheft, Projektrisiken',
  text: `
## Vorgehensmodelle
| Modell | Passt, wenn … |
| Wasserfall | Anforderungen fest und klar sind |
| V-Modell | jede Phase eine passende Testphase braucht |
| Scrum | Anforderungen sich ändern, Ergebnisse früh sichtbar sein sollen |
| Hybrid | Infrastruktur fest geplant ist, Software agil entsteht |
## Projektstrukturplan
Projekt → Phasen → **Arbeitspakete** (Ergebnis, Verantwortlicher, Dauer, Kosten). „Team koordinieren“ ist eine laufende Aufgabe und kein Arbeitspaket.
## Lastenheft und Pflichtenheft
- **Lastenheft** (Auftraggeber): WAS und WOFÜR
- **Pflichtenheft** (Auftragnehmer): WIE und WOMIT
Gliederung Lastenheft: Ausgangslage · Ziele · Anforderungen · Rahmenbedingungen · Termine und Mitwirkung · Vertrag · Abnahmekriterien
## Earned Value
| Kennzahl | Formel | Gut, wenn |
| CV (Kosten) | EV − AC | > 0 |
| SV (Termin) | EV − PV | > 0 |
| CPI | EV ÷ AC | > 1 |
| SPI | EV ÷ PV | > 1 |
| PC (fertig) | EV ÷ BAC | – |
| EAC (Prognose) | BAC ÷ CPI | – |
Merke: **EV steht immer vorn.** Minus vergleicht in Euro, geteilt als Faktor.
## Statusbericht
Fortschritt · Blockaden · eingetretene und neue Risiken · Changes · Kosten und Termine · Ausblick`,
  karten: [
    ['Was unterscheidet Lastenheft und Pflichtenheft?', 'Lastenheft: Der Auftraggeber beschreibt, was er will. Pflichtenheft: Der Auftragnehmer beschreibt, wie er es umsetzt.'],
    ['Nenne fünf Gliederungspunkte eines Lastenhefts.', 'Ausgangssituation, Ziele, Anforderungen, Rahmenbedingungen, Abnahmekriterien. Dazu Termine und Vertragskonditionen.'],
    ['Wie berechnet man CPI und SPI?', 'CPI = EV ÷ AC (Kosten). SPI = EV ÷ PV (Termin). Unter 1 ist schlecht.'],
    ['Wie berechnet man CV und SV?', 'CV = EV − AC. SV = EV − PV. Negativ heißt: zu teuer bzw. im Verzug.'],
    ['Wie berechnet man den Fertigstellungsgrad PC?', 'PC = EV ÷ BAC, als Prozentwert.'],
    ['Wofür stehen PV, EV, AC und BAC?', 'PV: geplanter Wert. EV: Wert der fertigen Arbeit. AC: tatsächliche Kosten. BAC: Gesamtbudget.'],
    ['Wann passt das Wasserfallmodell?', 'Wenn Anforderungen früh feststehen und sich kaum ändern, z. B. beim Aufbau von Infrastruktur.'],
    ['Was macht ein Arbeitspaket aus?', 'Abgrenzbares Ergebnis, ein Verantwortlicher, planbare Dauer und Kosten.'],
    ['Nenne fünf Inhalte eines Projektstatusberichts.', 'Fortschritt, Blockaden, Risiken, Changes und Ausblick. Dazu Kosten- und Terminkennzahlen.'],
    ['Wie schätzt man die Gesamtkosten bei Fertigstellung (EAC)?', 'EAC = BAC ÷ CPI, wenn die Kostenentwicklung so weitergeht.'],
  ],
  mc: [
    ['EV = 400.000 €, AC = 500.000 €. Wie hoch ist der CPI?', ['+0,8', '1,25', '−100.000 €', '0,9'], '400.000 ÷ 500.000 = 0,8. Pro ausgegebenem Euro entstanden nur 80 Cent Wert.'],
    ['EV = 400.000 €, PV = 320.000 €. Was sagt der SPI?', ['+1,25: schneller als geplant', '0,8: im Verzug', '1,25: zu teuer', '0,8: zu teuer'], '400.000 ÷ 320.000 = 1,25. Über 1 heißt: vor dem Plan.'],
    ['Wer schreibt das Lastenheft?', ['+Der Auftraggeber', 'Der Auftragnehmer', 'Der Betriebsrat', 'Die Zertifizierungsstelle'], 'Das Pflichtenheft kommt als Antwort vom Auftragnehmer.'],
    ['Welche Angabe ist ein Arbeitspaket?', ['+Standard-Image für Notebooks erstellen', 'Team koordinieren', 'Regelmäßig Soll und Ist vergleichen', 'Projekt leiten'], 'Nur hier entsteht ein abgrenzbares Ergebnis.'],
    ['BAC = 2.000.000 €, EV = 500.000 €. Wie viel Prozent sind fertig?', ['+25 %', '40 %', '50 %', '4 %'], '500.000 ÷ 2.000.000 = 25 %.'],
    ['CPI = 0,9 und SPI = 1,1: Wie steht das Projekt?', ['+Zu teuer, aber schneller als geplant', 'Günstig und im Verzug', 'Zu teuer und im Verzug', 'Alles im Plan'], 'CPI unter 1 heißt zu teuer, SPI über 1 heißt vor dem Plan.'],
  ],
  offen: [
    ['BAC 1.000.000 €, EV 300.000 €, AC 375.000 €, PV 400.000 €. Berechne CPI, SPI, CV, SV und PC.', ['CPI = 300.000 ÷ 375.000 = 0,8', 'SPI = 300.000 ÷ 400.000 = 0,75', 'CV = 300.000 − 375.000 = −75.000 €', 'SV = 300.000 − 400.000 = −100.000 €', 'PC = 300.000 ÷ 1.000.000 = 30 %', 'Fazit: zu teuer und im Verzug']],
    ['Begründe ein Vorgehensmodell für die Anbindung eines neuen Standorts.', ['Wasserfall oder V-Modell: Ziele und Anforderungen stehen fest', 'Klare Reihenfolge: Leitung, Netz, Server, Anwendungen', 'Feste Meilensteine und Abnahmen, gut für Termine und Budget', 'Nachteil: späte Änderungen sind teuer']],
    ['Nenne fünf aufeinanderfolgende Arbeitspakete einer Datenmigration.', ['Bestand der Systeme und Daten erfassen', 'Datenstruktur analysieren und bereinigen', 'Testumgebung aufbauen', 'Testmigration durchführen und prüfen', 'Produktive Migration mit Abnahme']],
  ],
});

PV.thema({
  id: 'stakeholder', teil: 2, titel: 'Stakeholder & Kommunikation', vorjahr: 32,
  vorjahrText: 'Erwartungen und Befürchtungen von Stakeholdern, Kommunikationsplan',
  text: `
## Stakeholder
Alle Personen und Gruppen, die vom Projekt **betroffen** sind oder es **beeinflussen** können. Man erfasst Einstellung, Einfluss, Erwartungen und Befürchtungen.
| Gruppe | Umgang |
| Promotoren | als Multiplikatoren einsetzen |
| Supporter | informiert halten |
| Hopper (unentschlossen) | aufklären und überzeugen |
| Opponenten | früh erkennen, aktiv ansprechen |
## Typische Erwartungen und Befürchtungen
| Stakeholder | Erwartung | Befürchtung |
| Geschäftsführung | schneller Nutzen | Budget, Termin |
| Betriebsrat | sichere Arbeitsplätze | Überwachung, Mehrarbeit |
| Mitarbeitende | gute Werkzeuge, Entwicklung | Arbeitsplatzabbau, Überlastung |
| Fördergeber | Ergebnisse, Nachweise | zweckfremde Mittel, Imageschaden |
## Strategien
**partizipativ** (einbinden) · **diskursiv** (Konflikte austragen) · **repressiv** (vor vollendete Tatsachen stellen, nur im Ausnahmefall)
## Partizipation
Mitentscheiden · Mitgestalten · Anhören · Informieren
## Kommunikationsplan
**Wer** informiert **wen**, **worüber**, **wie oft** und **über welchen Weg**?
## Betriebsrat
Mitbestimmung bei Technik, die Verhalten oder Leistung überwachen **kann** (§ 87 Abs. 1 Nr. 6 BetrVG). Lösung: früh einbinden und Betriebsvereinbarung schließen.`,
  karten: [
    ['Was ist ein Stakeholder?', 'Eine Person oder Gruppe, die vom Projekt betroffen ist oder es beeinflussen kann.'],
    ['In welche vier Gruppen teilt man Stakeholder nach ihrer Einstellung ein?', 'Promotoren, Supporter, Hopper und Opponenten.'],
    ['Welche fünf Angaben gehören in einen Kommunikationsplan?', 'Sender, Empfänger, Inhalt, Häufigkeit und Kanal.'],
    ['Nenne drei Strategien im Umgang mit Stakeholdern.', 'Partizipativ, diskursiv und repressiv.'],
    ['Nenne die vier Arten der Partizipation.', 'Mitentscheiden, Mitgestalten, Anhören und Informieren.'],
    ['Woran erkennt man Widerstand?', 'Schweigen, ausweichende Antworten, Nebensächlichkeiten, wenig Engagement, Killerphrasen.'],
    ['Wann bestimmt der Betriebsrat bei IT-Systemen mit?', 'Wenn die Technik Verhalten oder Leistung der Beschäftigten überwachen kann (§ 87 Abs. 1 Nr. 6 BetrVG).'],
    ['Was ist der Unterschied zwischen Sofort- und Eventualmaßnahme?', 'Die Sofortmaßnahme startet jetzt. Die Eventualmaßnahme ist vorbereitet und startet erst bei einem bestimmten Ereignis.'],
  ],
  mc: [
    ['Wie nutzt man Promotoren am besten?', ['+Als Multiplikatoren, die andere überzeugen', 'Gar nicht, sie sind schon überzeugt', 'Als Kontrolleure der Gegner', 'Nur zur Abnahme'], 'Sie übertragen ihre positive Einstellung auf andere.'],
    ['Ein Scan-System erfasst, wer wann was gescannt hat. Muss der Betriebsrat mitbestimmen?', ['+Ja, weil eine Überwachung möglich ist', 'Nein, weil sie nicht beabsichtigt ist', 'Nur ab 500 Beschäftigten', 'Nur in der Produktion'], 'Es genügt, dass die Technik zur Überwachung geeignet ist.'],
    ['Welche Strategie stellt Betroffene vor vollendete Tatsachen?', ['+Repressiv', 'Partizipativ', 'Diskursiv', 'Informativ'], 'Sie erzeugt Widerstand und passt nur im Ausnahmefall.'],
    ['Wie oft und womit informierst du den Vorstand über ein großes Projekt?', ['+Regelmäßig kurz mit Kennzahlen und Prognose', 'Täglich mit allen Tickets', 'Nur am Projektende', 'Nur bei Problemen'], 'Die Leitung braucht knappe, entscheidungsreife Informationen.'],
  ],
  offen: [
    ['Nenne je eine Erwartung und eine Befürchtung von Geschäftsführung, Betriebsrat und Mitarbeitenden bei einer Standortintegration.', ['Geschäftsführung: schnelle Integration / Budget- und Terminüberschreitung', 'Betriebsrat: Übernahme aller Beschäftigten / schlechtere Bedingungen, Überwachung', 'Mitarbeitende: sichere Stellen und Entwicklung / Arbeitsplatzabbau, hohe Belastung']],
    ['Entwirf einen Kommunikationsplan für Vorstand, Betriebsrat und Belegschaft.', ['Vorstand: wöchentlich, Kennzahlen, Soll-Ist-Vergleich, Prognose, Bericht oder Termin', 'Betriebsrat: alle zwei Wochen, Fortschritt und geplante Änderungen, Gespräch', 'Belegschaft: monatlich, Stand und nächste Schritte, Intranet oder Versammlung', 'Jeweils Sender und Kanal festlegen']],
  ],
});

PV.thema({
  id: 'service', teil: 2, titel: 'ITIL, Change & SLA', vorjahr: 51,
  vorjahrText: 'Schritte im Change-Prozess, interner oder externer Support, SLA-Inhalte',
  text: `
## ITIL-Prozesse
| Prozess | Aufgabe |
| Incident Management | Störung schnell beheben |
| Problem Management | Ursache finden |
| Change Management | Änderungen sicher umsetzen |
| Configuration Management | Komponenten in der CMDB pflegen |
| Service Request | Standardanfragen erledigen |
| Service Level Management | SLAs vereinbaren und überwachen |
Aktuell ist **ITIL 4** mit 34 Practices.
## Change-Prozess
1. RFC geht ein, Prozess startet
2. **Berechtigung prüfen**: nein → zurückweisen, Ende
3. **Notfall?** ja → Notfall-Prozess
4. Auswirkungen prüfen
5. **Alternativen vorhanden?** ja → Alternative umsetzen
6. **Kleiner Change?** ja → direkt planen; nein → Genehmigung einholen
7. Change planen
8. Change durchführen
9. Change evaluieren, Ende
## SLA: Inhalte
Leistungsbeschreibung · Servicezeiten · Reaktionszeit · Lösungszeit · Verfügbarkeit · Reporting · Mitwirkungspflichten · Vertragsstrafen
## Über SLAs absicherbare Leistungen
User-Support · Serverbetrieb · Netzwerkmanagement · Patchmanagement · Backup und Recovery
## Intern oder extern?
Vergleiche anhand von **Kosten**, **Reaktionszeit** und **Know-how/Passgenauigkeit**, danach eine klare, begründete Empfehlung.`,
  karten: [
    ['Was unterscheidet Incident und Problem?', 'Incident: einzelne Störung, schnell beheben. Problem: Ursache hinter wiederkehrenden Störungen finden.'],
    ['Was ist ein RFC im Change Management?', 'Request for Change: der formale Antrag auf eine Änderung.'],
    ['Nenne die Schritte eines Change-Prozesses.', 'RFC, Berechtigung prüfen, Notfall klären, Auswirkungen prüfen, Alternativen prüfen, genehmigen, planen, durchführen, evaluieren.'],
    ['Was ist ein SLA?', 'Service Level Agreement: Vereinbarung über messbare Leistungen eines IT-Dienstes.'],
    ['Nenne fünf Inhalte eines SLA.', 'Leistungsbeschreibung, Servicezeiten, Reaktionszeit, Verfügbarkeit, Reporting. Auch Vertragsstrafen.'],
    ['Was unterscheidet Reaktionszeit und Lösungszeit?', 'Reaktionszeit: bis die Bearbeitung beginnt. Lösungszeit: bis die Störung behoben ist.'],
    ['Was ist eine CMDB?', 'Configuration Management Database: Verzeichnis aller IT-Komponenten und ihrer Abhängigkeiten.'],
    ['Was ist der Unterschied zwischen First- und Second-Level-Support?', 'First Level: nimmt an und löst Standardprobleme. Second Level: löst komplexere Fälle.'],
    ['Wer ist das CAB?', 'Change Advisory Board: Gremium, das größere Änderungen bewertet und freigibt.'],
  ],
  mc: [
    ['Der Drucker im Büro fällt jede Woche aus. Wer sucht die Ursache?', ['+Problem Management', 'Incident Management', 'Service Request', 'Change Management'], 'Wiederkehrende Störungen sind ein Fall für das Problem Management.'],
    ['Was passiert, wenn der Antragsteller eines RFC nicht berechtigt ist?', ['+Der RFC wird zurückgewiesen', 'Der Change läuft als Notfall', 'Der Change wird ohne Prüfung geplant', 'Das SLA wird geändert'], 'Die Berechtigung wird gleich zu Beginn geprüft.'],
    ['Ein SLA garantiert 99,9 % Verfügbarkeit im Jahr. Wie viel Ausfall ist etwa erlaubt?', ['+Rund 8,8 Stunden', 'Rund 53 Minuten', 'Rund 3,7 Tage', 'Rund 1 Stunde'], '0,1 % von 8.760 Stunden sind 8,76 Stunden.'],
    ['Was ist der letzte Schritt im Change-Prozess?', ['+Change evaluieren', 'Genehmigung einholen', 'RFC stellen', 'Auswirkungen prüfen'], 'Am Ende prüft man, ob die Änderung ihr Ziel erreicht hat.'],
    ['Was gehört in ein SLA?', ['+Servicezeiten', '+Vertragsstrafen', 'Passwörter der Nutzer', 'Gehälter des Supports'], 'Ein SLA regelt messbare Leistungen und Folgen. Mehrere Antworten sind richtig.'],
  ],
  offen: [
    ['Beschreibe den Change-Prozess für einen zweiten Internetanbieter.', ['RFC stellen und Berechtigung prüfen', 'Kein Notfall, also normaler Ablauf', 'Auswirkungen auf Netz, Kosten und Sicherheit prüfen', 'Alternativen prüfen, z. B. 5G-Backup', 'Großer Change: Genehmigung einholen', 'Planen, durchführen, Umschaltung testen, evaluieren']],
    ['Interner oder externer IT-Support: Vergleiche anhand von drei Kriterien und empfiehl eine Lösung.', ['Kosten: intern feste Personalkosten, extern Kosten laut Vertrag', 'Reaktionszeit: intern direkt vor Ort, extern nach SLA', 'Passgenauigkeit: intern kennt die Systeme, extern arbeitet mit Standards', 'Empfehlung z. B.: extern als Übergang mit klarem SLA, bis die Stellen besetzt sind']],
  ],
});

PV.thema({
  id: 'qualitaet', teil: 2, titel: 'Qualität, Prozesse & Nutzwertanalyse', vorjahr: 40,
  vorjahrText: 'Prozessanalyse am neuen Standort, Nutzwertanalyse mit paarweisem Vergleich',
  text: `
## QM und QS
**QM**: alle organisatorischen Maßnahmen für Qualität. **QS**: operativer Teil, prüft per Soll-Ist-Vergleich.
| Norm | Inhalt |
| ISO 9000 | Grundlagen und Begriffe |
| ISO 9001 | Anforderungen an ein QM-System, zertifizierbar |
| ISO/IEC 27001 | Anforderungen an ein ISMS, zertifizierbar |
Zertifiziert wird durch akkreditierte Stellen (TÜV, DEKRA, DQS), nicht durch die IHK.
## Ziele einer Prozessanalyse
- Passen die Prozesse zum QM-Handbuch?
- Werden sie auch so gelebt?
- Ist die Dokumentation vollständig?
- Was ergaben frühere Audits?
- Wo gibt es Doppelarbeit und Verbesserungen?
**Beteiligte**: Standortleitung, QM-Beauftragte, Abteilungsleitungen, DSB, ISB
## Nutzwertanalyse
1. Kriterien festlegen (messbar!)
2. Gewichten, z. B. per **paarweisem Vergleich**
3. Alternativen bewerten, z. B. 1 bis 10
4. Gewicht × Punkte, dann addieren
5. Ergebnis prüfen und empfehlen
Paarweiser Vergleich: wichtiger = 2, gleich = 1, unwichtiger = 0 Punkte.
## SMART
Spezifisch · Messbar · Attraktiv/akzeptiert · Realistisch · Terminiert`,
  karten: [
    ['Was unterscheidet QM und QS?', 'QM: alle organisatorischen Maßnahmen für Qualität. QS: operative Prüfung, ob Anforderungen erfüllt sind.'],
    ['Was regeln ISO 9001 und ISO/IEC 27001?', 'ISO 9001: Qualitätsmanagement. ISO/IEC 27001: Informationssicherheits-Managementsystem. Beide sind zertifizierbar.'],
    ['Nenne die Schritte einer Nutzwertanalyse.', 'Kriterien festlegen, gewichten, Alternativen bewerten, Punkte mit Gewicht multiplizieren und addieren, empfehlen.'],
    ['Wie funktioniert der paarweise Vergleich?', 'Jedes Kriterium wird mit jedem anderen verglichen: wichtiger 2, gleich 1, unwichtiger 0 Punkte. Die Summe ergibt das Gewicht.'],
    ['Nenne fünf messbare Kriterien für einen Netzwerkanbieter.', 'Verfügbarkeit in %, Bandbreite, Wiederherstellungszeit, Gesamtkosten (TCO), Anzahl Referenzkunden.'],
    ['Wofür steht SMART?', 'Spezifisch, messbar, attraktiv bzw. akzeptiert, realistisch, terminiert.'],
    ['Was ist ein Audit?', 'Systematische, unabhängige Prüfung, ob Vorgaben eingehalten werden, intern oder extern.'],
    ['Was bedeutet TCO?', 'Total Cost of Ownership: alle Kosten über die Nutzungsdauer, nicht nur der Kaufpreis.'],
  ],
  mc: [
    ['Welches Kriterium ist objektiv messbar?', ['+Verfügbarkeit von mindestens 99,9 %', 'Guter Ruf', 'Nettes Personal', 'Moderner Eindruck'], 'Objektiv ist, was man in Zahlen prüfen kann.'],
    ['Anbieter A: Preis 7 Punkte (Gewicht 60 %), Service 9 Punkte (40 %). Wie hoch ist der Nutzwert?', ['+7,8', '8,0', '16', '7,2'], '7 × 0,6 + 9 × 0,4 = 4,2 + 3,6 = 7,8.'],
    ['Wer darf ein ISO-9001-Zertifikat für ein Unternehmen ausstellen?', ['+Eine akkreditierte Zertifizierungsstelle', 'Die IHK', 'Das BSI', 'Der Qualitätsmanager des Unternehmens'], 'Zum Beispiel TÜV, DEKRA oder DQS.'],
    ['Vier Kriterien werden paarweise verglichen, jedes mit jedem. Wie viele Vergleiche sind das?', ['+6', '4', '8', '12'], 'n × (n − 1) ÷ 2 = 4 × 3 ÷ 2 = 6.'],
    ['Welches Ziel ist SMART?', ['+Bis 30.06. sinkt die Zahl der Tickets um 10 %', 'Wir werden besser', 'Die IT soll schneller sein', 'Alle sind zufrieden'], 'Es ist messbar und terminiert.'],
  ],
  offen: [
    ['Führe für drei Kriterien (Verfügbarkeit, Kosten, Bandbreite) einen paarweisen Vergleich durch.', ['Verfügbarkeit gegen Kosten: 2 zu 0', 'Verfügbarkeit gegen Bandbreite: 2 zu 0', 'Kosten gegen Bandbreite: 1 zu 1', 'Summen: Verfügbarkeit 4, Kosten 1, Bandbreite 1', 'Summe muss bei drei Vergleichen 6 ergeben']],
    ['Erläutere drei Ziele einer Prozessanalyse an einem übernommenen Standort.', ['Vergleich mit dem QM-Handbuch: Wo weichen die Prozesse ab?', 'Praxis prüfen: Wird so gearbeitet, wie es dokumentiert ist?', 'Dokumentation vervollständigen, damit Audits bestanden werden']],
  ],
});

PV.thema({
  id: 'rechnen', teil: 2, titel: 'Zahlensysteme, Einheiten & Hardware', vorjahr: 0,
  text: `
## Zahlensysteme
| System | Basis | Beispiel für 42 |
| Binär | 2 | 0010 1010 |
| Oktal | 8 | 52 |
| Hexadezimal | 16 | 2A |
- 1 Hex-Ziffer = 4 Bit, 1 Oktalziffer = 3 Bit
- 1 Byte = 8 Bit = 256 Werte (0 bis 255)
- **Restwertmethode**: fortlaufend durch die Basis teilen, Reste von unten nach oben lesen
## chmod
r = 4, w = 2, x = 1. **754** heißt: Besitzer rwx, Gruppe r-x, andere r--
## Einheiten
1 kB = 1.000 Byte, 1 KiB = 1.024 Byte. Eine 1-TB-SSD zeigt Windows mit rund 931 GB an.
## Übertragungszeit
**Zeit = Datenmenge ÷ Datenrate.** Vorher Bit in Byte umrechnen: 1 Gbit/s ÷ 8 = 125 MB/s.
Beispiel: 42 TB über 1 Gbit/s → 42.000.000 MB ÷ 125 MB/s = 336.000 s ≈ 93,3 h ≈ 3,9 Tage
## Hardware
- **ECC-RAM** erkennt und korrigiert Speicherfehler, wichtig für Server
- **TPM**: sicherer Schlüsselspeicher, z. B. für BitLocker
- **TBW/DWPD**: Schreibfestigkeit von SSDs
- SLC → MLC → TLC → QLC: mehr Bit je Zelle, billiger, weniger haltbar
## Homogenisierung
Einheitliche Hardware, Images und Software senken Aufwand. Nachteil: Abhängigkeit und weniger Flexibilität.`,
  karten: [
    ['Wie rechnet man 42 in Binär und Hexadezimal um?', 'Binär 0010 1010 (32 + 8 + 2), hexadezimal 2A (2 × 16 + 10).'],
    ['Wie viele Bit hat eine Hex-Ziffer, wie viele eine Oktalziffer?', 'Hex: 4 Bit. Oktal: 3 Bit.'],
    ['Was bedeutet chmod 754?', 'Besitzer: lesen, schreiben, ausführen. Gruppe: lesen, ausführen. Andere: nur lesen.'],
    ['Was unterscheidet kB und KiB?', '1 kB = 1.000 Byte, 1 KiB = 1.024 Byte.'],
    ['Wie viel MB/s sind 1 Gbit/s?', '125 MB/s, denn 1.000 Mbit/s ÷ 8 = 125 MB/s.'],
    ['Wie berechnet man eine Übertragungszeit?', 'Datenmenge ÷ Datenrate, beides in passenden Einheiten (Byte zu Byte).'],
    ['Was bedeutet DWPD?', 'Drive Writes Per Day: wie oft eine SSD pro Tag komplett beschrieben werden darf.'],
    ['Wozu dient ein TPM?', 'Sicherer Speicher für Schlüssel auf dem Mainboard oder in der CPU, z. B. für BitLocker.'],
    ['Nenne einen Vor- und einen Nachteil der Homogenisierung.', 'Vorteil: einfacherer Betrieb und Support. Nachteil: Abhängigkeit vom Hersteller.'],
  ],
  mc: [
    ['Was ergibt 0110 1011 binär in dezimal?', ['+107', '105', '214', '83'], '64 + 32 + 8 + 2 + 1 = 107.'],
    ['Wie lange dauern 900 GB über 1 Gbit/s bei voller Auslastung?', ['+2 Stunden', '15 Minuten', '16 Stunden', '4 Stunden'], '900.000 MB ÷ 125 MB/s = 7.200 s = 2 h.'],
    ['Welche Rechte hat die Gruppe bei chmod 640?', ['+Nur lesen', 'Lesen und schreiben', 'Keine', 'Lesen und ausführen'], '6 = Besitzer rw-, 4 = Gruppe r--, 0 = andere ohne Rechte.'],
    ['Wie viele verschiedene Werte passen in 8 Bit?', ['+256', '255', '128', '64'], '2⁸ = 256, also 0 bis 255.'],
    ['Was ist FF hexadezimal in dezimal?', ['+255', '256', '240', '165'], '15 × 16 + 15 = 255.'],
  ],
  offen: [
    ['Ein Backup von 10 TB soll in 8 Stunden fertig sein. Reicht 1 Gbit/s?', ['8 h = 28.800 s', 'Nötig: 10.000.000 MB ÷ 28.800 s ≈ 347 MB/s ≈ 2,8 Gbit/s', '1 Gbit/s schafft nur 125 MB/s, reicht also nicht', 'Lösung: 10 Gbit/s, inkrementell sichern, Deduplizierung']],
    ['Wandle 174 (dezimal) in Oktal um und zeige den Rechenweg.', ['174 : 8 = 21 Rest 6', '21 : 8 = 2 Rest 5', '2 : 8 = 0 Rest 2', 'Von unten nach oben gelesen: 256 (oktal)']],
  ],
});

PV.thema({
  id: 'datenbank', teil: 2, titel: 'Datenbanken & SQL', vorjahr: 0,
  text: `
## Begriffe
**DB** = Daten, **DBMS** = Verwaltungssoftware, **DBS** = beides zusammen
## ER-Modell
Rechteck = Entität · Raute = Beziehung · Ellipse = Attribut · unterstrichen = Primärschlüssel
| Beziehung | Umsetzung |
| 1:1 | Fremdschlüssel auf einer Seite, UNIQUE |
| 1:n | Fremdschlüssel auf der **n-Seite** |
| n:m | eigene Zwischentabelle |
## ACID
| Eigenschaft | Überweisung |
| Atomarität | alles oder nichts |
| Konsistenz | Summe bleibt gleich |
| Isolation | zwei Abbuchungen stören sich nicht |
| Dauerhaftigkeit | nach COMMIT auch bei Absturz gespeichert |
## SQL-Gruppen
DDL (CREATE, ALTER, DROP) · DML (INSERT, UPDATE, DELETE) · DQL (SELECT) · TCL (COMMIT, ROLLBACK) · DCL (GRANT, REVOKE)
## Löschen
- DELETE: einzelne Zeilen
- TRUNCATE: alle Zeilen, Tabelle bleibt
- DROP: ganze Tabelle weg
> UPDATE und DELETE ohne WHERE treffen **alle** Zeilen. Geldbeträge als DECIMAL speichern, nie als DOUBLE.`,
  karten: [
    ['Was unterscheidet DB, DBMS und DBS?', 'DB: die Daten. DBMS: die Software. DBS: beides zusammen.'],
    ['Was bedeuten Rechteck, Raute und Ellipse im ER-Modell?', 'Entität, Beziehung und Attribut.'],
    ['Wo steht bei 1:n der Fremdschlüssel?', 'Auf der n-Seite.'],
    ['Wie setzt man eine n:m-Beziehung um?', 'Mit einer Zwischentabelle, die beide Primärschlüssel als Fremdschlüssel enthält.'],
    ['Wofür steht ACID?', 'Atomarität, Konsistenz, Isolation, Dauerhaftigkeit.'],
    ['Was machen COMMIT und ROLLBACK?', 'COMMIT speichert die Transaktion dauerhaft. ROLLBACK macht sie rückgängig.'],
    ['Was unterscheidet DELETE, TRUNCATE und DROP?', 'DELETE: einzelne Zeilen. TRUNCATE: alle Zeilen. DROP: die ganze Tabelle.'],
    ['Welchen Datentyp nimmt man für Geldbeträge?', 'DECIMAL, z. B. DECIMAL(10,2). DOUBLE hat Rundungsfehler.'],
    ['Was unterscheidet OLTP und OLAP?', 'OLTP: viele kleine Vorgänge im Tagesgeschäft. OLAP: große Auswertungen.'],
    ['Was unterscheidet Stack und Queue?', 'Stack: zuletzt rein, zuerst raus (LIFO). Queue: zuerst rein, zuerst raus (FIFO).'],
  ],
  mc: [
    ['Welcher Befehl zählt die Mitglieder je Wohnort?', ['+SELECT Wohnort, COUNT(*) FROM Mitglieder GROUP BY Wohnort;', 'SELECT COUNT(Wohnort) FROM Mitglieder;', 'SELECT DISTINCT Wohnort FROM Mitglieder;', 'SELECT * FROM Mitglieder ORDER BY Wohnort;'], 'GROUP BY fasst gleiche Werte zusammen, COUNT zählt je Gruppe.'],
    ['Eine neue Spalte soll bei vorhandenen Datensätzen gefüllt werden. Welcher Befehl passt?', ['+UPDATE', 'INSERT', 'ALTER', 'CREATE'], 'ALTER legt die Spalte an, UPDATE füllt sie.'],
    ['Mitten in einer Überweisung stürzt der Server ab. Was garantiert die Atomarität?', ['+Die Überweisung wird vollständig zurückgerollt', 'Nur die Abbuchung bleibt', 'Der Kontostand wird gerundet', 'Beide Konten werden gesperrt'], 'Alles oder nichts.'],
    ['Eine Rolle kann viele Rechte haben, ein Recht zu vielen Rollen gehören. Wie modellierst du das?', ['+Zwischentabelle mit zwei Fremdschlüsseln', 'Spalten Recht_1 bis Recht_10', 'Fremdschlüssel nur in Rolle', 'Alles in einer Tabelle'], 'Das ist eine n:m-Beziehung.'],
    ['Wie speichert man Postleitzahlen richtig?', ['+CHAR(5)', 'INT', 'DOUBLE', 'DATE'], 'Als Zahl ginge die führende Null verloren, z. B. bei 01067.'],
  ],
  offen: [
    ['Erkläre die ACID-Eigenschaften am Beispiel einer Überweisung.', ['Atomarität: Abbuchung und Gutschrift nur zusammen', 'Konsistenz: Regeln gelten vorher und nachher, kein Geld entsteht oder verschwindet', 'Isolation: gleichzeitige Überweisungen stören sich nicht', 'Dauerhaftigkeit: nach COMMIT bleibt die Buchung auch bei Stromausfall']],
    ['Warum sollten Anmeldedaten und Fachdaten in getrennten Datenbanken liegen?', ['Minimale Rechte: Jede Anwendung sieht nur ihre Daten', 'Ein Angriff auf eine Datenbank betrifft nicht automatisch die andere', 'Unterschiedliche Schutzmaßnahmen und Backups möglich']],
  ],
});
