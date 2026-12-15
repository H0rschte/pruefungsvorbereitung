'use strict';
/* Prüfungsteil 1 – Informationssicherheit.
   Format je Thema siehe CLAUDE.md. MC: Antworten mit „+“ am Anfang sind richtig. */

PV.thema({
  id: 'grundlagen', teil: 1, titel: 'Grundlagen, Schutzziele & Schutzbedarf', vorjahr: 18,
  vorjahrText: 'Schutzbedarf für drei Datenarten je Schutzziel festlegen und begründen',
  text: `
## Was ist Sicherheit?
Absolute Sicherheit gibt es nicht. Maßnahmen machen einen Angriff **aufwendiger und langsamer**. Der Schutz muss zum Wert des geschützten Guts passen. Der Angreifer braucht nur eine Lücke, der Verteidiger muss alle schließen.
## Die drei Schutzziele (Grundwerte)
| Schutzziel | Bedeutung | Verletzt, wenn … |
| Vertraulichkeit | nur Berechtigte sehen die Daten | Kundendaten gestohlen werden |
| Integrität | Daten sind korrekt und unverändert | Kontodaten manipuliert werden |
| Verfügbarkeit | Daten und Systeme sind nutzbar, wenn man sie braucht | ein Server ausfällt |
Dazu kommt oft die **Authentizität**: Absender oder Gegenstelle ist wirklich echt.
## Schutzbedarf feststellen (BSI 200-2)
- **normal**: Schaden begrenzt und überschaubar
- **hoch**: Schaden beträchtlich
- **sehr hoch**: Schaden existenzbedrohend oder katastrophal
Man bewertet **jedes Schutzziel einzeln** und begründet mit dem konkreten Schaden: Gesetz, Geld, Betrieb, Ruf, Personen.
## Vererbung
- **Maximumprinzip**: Das System erbt den höchsten Schutzbedarf seiner Anwendungen.
- **Kumulationseffekt**: Viele kleine Schäden auf einem System ergeben zusammen einen höheren Schutzbedarf.
- **Verteilungseffekt**: Durch Redundanz kann der Schutzbedarf einzelner Systeme sinken.
> Prüfungstipp: Immer Stufe **plus** Begründung schreiben. Die Stufe allein bringt nur die Hälfte der Punkte.`,
  karten: [
    ['Nenne die drei Grundwerte der Informationssicherheit.', 'Vertraulichkeit, Integrität und Verfügbarkeit.'],
    ['Was bedeutet Vertraulichkeit?', 'Nur Berechtigte können auf Informationen zugreifen.'],
    ['Was bedeutet Integrität?', 'Daten sind korrekt, vollständig und nicht unbemerkt verändert.'],
    ['Was bedeutet Verfügbarkeit?', 'Systeme und Daten stehen zur Verfügung, wenn sie gebraucht werden.'],
    ['Was bedeutet Authentizität?', 'Absender, Daten oder Gegenstelle sind echt, also wirklich die, die sie vorgeben zu sein.'],
    ['Welche drei Schutzbedarfskategorien nutzt BSI 200-2?', 'Normal (Schaden begrenzt), hoch (beträchtlich) und sehr hoch (existenzbedrohend).'],
    ['Was besagt das Maximumprinzip?', 'Ein IT-System übernimmt den höchsten Schutzbedarf der Anwendungen, die darauf laufen.'],
    ['Was ist der Kumulationseffekt?', 'Mehrere kleinere Schäden auf einem System können zusammen einen höheren Gesamtschaden ergeben. Der Schutzbedarf steigt.'],
    ['Was ist der Verteilungseffekt?', 'Ist eine Anwendung auf mehrere Systeme verteilt (Redundanz), kann der Schutzbedarf des einzelnen Systems niedriger sein.'],
    ['Warum gibt es keine absolute Sicherheit?', 'Mit genug Zeit und Mitteln lässt sich fast jeder Schutz überwinden, und dem Angreifer reicht eine einzige Schwachstelle.'],
  ],
  mc: [
    ['Ein Mitarbeiter ändert versehentlich Beträge in der Buchhaltung. Welches Schutzziel ist verletzt?', ['+Integrität', 'Vertraulichkeit', 'Verfügbarkeit', 'Autorisierung'], 'Die Daten sind nicht mehr korrekt. Damit ist die Integrität verletzt.'],
    ['Ein Webshop ist nach einem DDoS-Angriff nicht erreichbar. Welches Schutzziel ist betroffen?', ['+Verfügbarkeit', 'Integrität', 'Vertraulichkeit', 'Authentizität'], 'Es wurden keine Daten gelesen oder geändert, der Dienst ist nur nicht nutzbar.'],
    ['Auf einem Server laufen drei Anwendungen mit Schutzbedarf normal, hoch und sehr hoch. Welchen Schutzbedarf hat der Server nach dem Maximumprinzip?', ['+Sehr hoch', 'Hoch, als Mittelwert', 'Normal', 'Er hat keinen eigenen Schutzbedarf'], 'Das System erbt den höchsten Wert.'],
    ['Welche Angaben gehören in eine Schutzbedarfsfeststellung?', ['+Bewertung je Schutzziel', '+Begründung über den möglichen Schaden', 'Kaufpreis der Hardware', 'Name des Angreifers'], 'Bewertet wird je Schutzziel und begründet über den Schaden. Mehrere Antworten sind richtig.'],
    ['Was senkt den Schutzbedarf von Zahlungsdaten?', ['+Keine Schutzmaßnahme – er hängt am möglichen Schaden', 'Eine Firewall', 'Verschlüsselung der Datenbank', 'Ein tägliches Backup'], 'Maßnahmen senken das Risiko, nicht den Schutzbedarf.'],
  ],
  offen: [
    ['Bestimme den Schutzbedarf von Administrator-Zugangsdaten für alle drei Schutzziele und begründe.', ['Vertraulichkeit: sehr hoch – wer sie kennt, hat vollen Zugriff auf alle Systeme und Daten', 'Integrität: hoch bis sehr hoch – manipulierte Konten ermöglichen unbemerkte Rechteausweitung', 'Verfügbarkeit: hoch – ohne Anmeldung ist keine Administration und keine Störungsbehebung möglich', 'Jede Stufe braucht eine Begründung über den konkreten Schaden']],
    ['Erkläre den Unterschied zwischen Schutzbedarf und Risiko.', ['Schutzbedarf: Wie hoch wäre der Schaden, wenn ein Schutzziel verletzt wird?', 'Risiko: Schaden zusammen mit der Wahrscheinlichkeit, dass es passiert', 'Maßnahmen senken das Risiko, der Schutzbedarf bleibt gleich']],
    ['Nenne fünf Schadensarten, mit denen man einen hohen Schutzbedarf begründen kann.', ['Verstoß gegen Gesetze oder Verträge (z. B. DSGVO)', 'Finanzieller Schaden', 'Beeinträchtigung des Betriebs', 'Rufschaden', 'Gefahr für Personen oder deren informationelle Selbstbestimmung']],
  ],
});

PV.thema({
  id: 'umfeld', teil: 1, titel: 'Umfeldanalyse & Sicherheitsanforderungen', vorjahr: 25,
  vorjahrText: 'Fünf Kategorien der Umfeldanalyse mit je zwei Aspekten',
  text: `
## Wozu eine Umfeldanalyse?
Vor einem Projekt klärt man, welche Einflüsse von innen und außen auf die Informationssicherheit wirken. Daraus folgen die Anforderungen.
## Kategorien mit Beispielen
| Kategorie | Aspekte |
| wirtschaftlich | Budget, Liquidität, Preissteigerungen |
| organisatorisch | Personalbedarf, Zuständigkeiten, Arbeitsorganisation |
| technisch | vorhandene Infrastruktur, Verfügbarkeit, Zugangsmanagement, Stromversorgung |
| rechtlich | DSGVO, BDSG, NIS-2, Umweltrecht, Verträge |
| ökologisch | Energieverbrauch, Green IT, Entsorgung |
| sozial | Betriebsrat, Akzeptanz, Qualifikation |
> Merkhilfe **WORTÖS**: Wirtschaftlich, Organisatorisch, Rechtlich, Technisch, Ökologisch, Sozial.
## Vom Aspekt zur Anforderung
Aspekt beschreiben → prüfen, was er für das Projekt bedeutet → Anforderung ableiten. Beispiel: *Stromversorgung am Standort instabil* → Ausfall möglich → USV und Notstromaggregat nötig.`,
  karten: [
    ['Wozu dient eine Umfeldanalyse?', 'Sie erfasst innere und äußere Einflüsse auf ein Projekt, um daraus Anforderungen und Risiken abzuleiten.'],
    ['Nenne fünf Kategorien einer Umfeldanalyse.', 'Wirtschaftlich, organisatorisch, technisch, rechtlich und ökologisch. Oft kommt sozial dazu.'],
    ['Nenne zwei rechtliche Aspekte einer Umfeldanalyse.', 'Zum Beispiel Datenschutz (DSGVO, BDSG) und Umwelt- oder Baurecht. Auch NIS-2 ist möglich.'],
    ['Nenne zwei technische Aspekte einer Umfeldanalyse.', 'Zum Beispiel Verfügbarkeit (Uptime) der Systeme und das Zugangsmanagement. Auch die Energieversorgung passt.'],
    ['Nenne zwei wirtschaftliche Aspekte einer Umfeldanalyse.', 'Zum Beispiel Projektbudget und das Risiko steigender Preise. Auch Liquidität passt.'],
    ['Was ist Green IT?', 'Umweltschonende IT: sparsame Geräte, gute Auslastung durch Virtualisierung, effiziente Kühlung, lange Nutzung und Recycling.'],
  ],
  mc: [
    ['Zu welcher Kategorie der Umfeldanalyse gehört die Anzahl der benötigten Fachkräfte?', ['+Organisatorisch', 'Technisch', 'Rechtlich', 'Ökologisch'], 'Personalbedarf und Stellenprofile sind organisatorische Aspekte.'],
    ['Welche Aspekte sind rechtlich?', ['+Vorgaben der DSGVO', '+Pflichten aus NIS-2', 'Stromverbrauch der Server', 'Bandbreite der Standortanbindung'], 'DSGVO und NIS-2 sind rechtliche Vorgaben. Mehrere Antworten sind richtig.'],
    ['Wann wird die Umfeldanalyse sinnvollerweise erstellt?', ['+Zu Projektbeginn, später aktualisieren', 'Nach der Abnahme', 'Nur bei Problemen', 'Erst während des Rollouts'], 'Anforderungen und Risiken müssen vor der Planung bekannt sein.'],
    ['Welche Maßnahme folgt am direktesten aus dem Aspekt „instabile Stromversorgung am Standort“?', ['+USV und Netzersatzanlage einplanen', 'Passwortrichtlinie verschärfen', 'Datenschutzerklärung anpassen', 'Mitarbeitende befragen'], 'Die USV überbrückt sofort, das Aggregat übernimmt längere Ausfälle.'],
  ],
  offen: [
    ['Beschreibe je zwei Aspekte zu „wirtschaftlich“ und „technisch“ für den Neubau eines Standorts.', ['Wirtschaftlich: Liquidität – kann das Unternehmen Hardware und Dienstleister jederzeit bezahlen?', 'Wirtschaftlich: Preissteigerungen bei Komponenten während der Projektlaufzeit', 'Technisch: Verfügbarkeit – welche Uptime brauchen die Systeme, ist Redundanz nötig?', 'Technisch: Energieversorgung – reicht der Anschluss, gibt es USV und Notstrom?']],
    ['Wie leitest du aus einem Umfeldaspekt eine Sicherheitsanforderung ab? Zeige es an einem Beispiel.', ['Aspekt beschreiben, z. B. externe Dienstleister arbeiten auf der Baustelle', 'Auswirkung bewerten: Unbefugte könnten in Technikräume gelangen', 'Anforderung ableiten: Besucherregelung, Ausweise, Begleitpflicht']],
  ],
});

PV.thema({
  id: 'bsi', teil: 1, titel: 'ISMS & BSI IT-Grundschutz', vorjahr: 18,
  vorjahrText: 'Themenbereiche eines ISMS-Dokuments nennen und Inhalte beschreiben',
  text: `
## BSI-Standards
| Standard | Inhalt | Kurz |
| 200-1 | Managementsysteme für Informationssicherheit | WAS ein ISMS leisten muss |
| 200-2 | IT-Grundschutz-Methodik | WIE man es umsetzt |
| 200-3 | Risikoanalyse | bei hohem Schutzbedarf oder Sonderfällen |
| 200-4 | Business Continuity Management | wenn es doch passiert |
Laut Mitschrift kam im Oktober 2026 **300-1 (Grundschutz++)** als Nachfolger der Methodik dazu: maschinenlesbar (OSCAL), mit „Blaupausen“ statt Profilen.
## Verantwortung
Die **Leitung** trägt die Gesamtverantwortung. Sie kann die Aufgabe an den ISB delegieren, die Verantwortung nicht. Der ISB ist am besten eine **Stabsstelle** mit direktem Zugang zur Leitung.
## Leitlinie: Mindestinhalt
- Stellenwert der Informationssicherheit
- Bezug zu den Geschäftszielen
- Sicherheitsziele und Strategie
- Zusicherung der Leitung, inklusive Erfolgskontrolle
- Organisationsstruktur
## Absicherungsarten (200-2)
- **Basis**: schneller Einstieg, in der Breite
- **Kern**: die „Kronjuwelen“ zuerst, dafür gründlich
- **Standard**: vollständig, Normalfall für die Zertifizierung
## Ablauf der Standard-Absicherung
1. Initiierung (Leitlinie, ISB)
2. Strukturanalyse
3. Schutzbedarfsfeststellung
4. Modellierung mit Bausteinen
5. IT-Grundschutz-Check (Soll-Ist)
6. Risikoanalyse bei hohem Schutzbedarf
7. Umsetzung und Verbesserung (PDCA)
## Bausteine im Kompendium
Prozesse: ISMS, ORP, CON, OPS, DER. Systeme: APP, SYS, IND, NET, INF.
## Aufbau eines ISMS-Dokuments
Ziele und Geltungsbereich · Risikobewertung · Regelungen und Rollen · technische Maßnahmen · Dokumentation und Nachweise · Kontrolle und Verbesserung (PDCA)`,
  karten: [
    ['Was ist ein ISMS?', 'Ein Managementsystem für Informationssicherheit: Regeln, Rollen und Verfahren, um Informationssicherheit dauerhaft zu planen, umzusetzen, zu prüfen und zu verbessern.'],
    ['Worum geht es in BSI 200-1 bis 200-4?', '200-1: ISMS. 200-2: IT-Grundschutz-Methodik. 200-3: Risikoanalyse. 200-4: Business Continuity Management.'],
    ['Wer trägt die Gesamtverantwortung für Informationssicherheit?', 'Die Leitung. Delegieren kann sie nur die Aufgabe, z. B. an den ISB, nicht die Verantwortung.'],
    ['Warum sollte der ISB eine Stabsstelle sein?', 'Er hat direkten Zugang zur Leitung und ist unabhängig von der IT-Abteilung, die er mit prüft.'],
    ['Nenne den Mindestinhalt einer Sicherheitsleitlinie.', 'Stellenwert, Bezug zu den Geschäftszielen, Sicherheitsziele und Strategie, Zusicherung der Leitung mit Erfolgskontrolle, Organisationsstruktur.'],
    ['Welche drei Absicherungsarten gibt es?', 'Basis-Absicherung (Einstieg, breit), Kern-Absicherung (Kronjuwelen, tief), Standard-Absicherung (vollständig).'],
    ['Nenne die Schritte der Standard-Absicherung.', 'Initiierung, Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, Grundschutz-Check, Risikoanalyse, Umsetzung und Verbesserung.'],
    ['Was erfasst die Strukturanalyse?', 'Geschäftsprozesse, Anwendungen, IT-Systeme, Räume und Netze des Informationsverbunds.'],
    ['Was passiert beim IT-Grundschutz-Check?', 'Ein Soll-Ist-Vergleich: Welche Anforderungen der Bausteine sind schon erfüllt, welche nicht?'],
    ['Was bedeutet „Modellierung“ im IT-Grundschutz?', 'Den Zielobjekten werden die passenden Bausteine aus dem Kompendium zugeordnet.'],
    ['Welche Prozess-Bausteine gibt es?', 'ISMS, ORP (Organisation und Personal), CON (Konzepte), OPS (Betrieb), DER (Detektion und Reaktion).'],
    ['Welche System-Bausteine gibt es?', 'APP (Anwendungen), SYS (IT-Systeme), IND (industrielle IT), NET (Netze), INF (Infrastruktur).'],
  ],
  mc: [
    ['Welcher BSI-Standard beschreibt das Vorgehen „Wie setze ich IT-Grundschutz um?“', ['+200-2', '200-1', '200-3', '200-4'], '200-2 ist die Methodik. 200-1 sagt, was ein ISMS leisten muss.'],
    ['Ein Unternehmen will zuerst nur seine wichtigsten Geschäftsgeheimnisse gründlich schützen. Welche Absicherung passt?', ['+Kern-Absicherung', 'Basis-Absicherung', 'Standard-Absicherung', 'WiBA'], 'Die Kern-Absicherung konzentriert sich auf die „Kronjuwelen“.'],
    ['Der IT-Leiter soll nebenbei ISB werden. Was spricht dagegen?', ['+Interessenkonflikt: Er würde seine eigene Arbeit prüfen', 'Ein ISB muss Jurist sein', 'Ein ISB muss extern sein', 'Nur der Betriebsrat darf den ISB stellen'], 'Wer plant und betreibt, sollte nicht zugleich kontrollieren.'],
    ['Welcher Schritt kommt direkt nach der Strukturanalyse?', ['+Schutzbedarfsfeststellung', 'Modellierung', 'IT-Grundschutz-Check', 'Risikoanalyse'], 'Erst erfassen, dann den Schutzbedarf bewerten, dann Bausteine zuordnen.'],
    ['Welche Bausteinschicht behandelt Detektion und Reaktion?', ['+DER', 'OPS', 'CON', 'ORP'], 'DER steht für Detektion und Reaktion.'],
    ['Welche Inhalte gehören in die Leitlinie zur Informationssicherheit?', ['+Sicherheitsziele und Strategie', '+Zusicherung der Leitung', 'Firewall-Regeln im Detail', 'Passwörter der Administratoren'], 'Die Leitlinie ist ein kurzes Grundsatzdokument. Mehrere Antworten sind richtig.'],
  ],
  offen: [
    ['Nenne sechs Themenbereiche eines ISMS-Dokuments und je einen möglichen Inhalt.', ['Ziele und Geltungsbereich: Welche Räume, Systeme und Personen sind erfasst?', 'Risikobewertung: Bedrohungen nach Wahrscheinlichkeit und Schaden', 'Regelungen und Rollen: Beantragung, Genehmigung und Entzug von Rechten', 'Technische Maßnahmen: z. B. Mehr-Faktor-Anmeldung, Protokollierung', 'Dokumentation und Nachweise: Protokolle und Berichte für Audits', 'Kontrolle und Verbesserung: interne Audits, PDCA']],
    ['Erkläre die Aufgaben der Leitung in einem ISMS.', ['Gesamtverantwortung übernehmen und sichtbar machen', 'Sicherheitsprozess initiieren, steuern und kontrollieren', 'Ressourcen bereitstellen: Zeit, Geld, Personal', 'Ziele setzen und Leitlinie verabschieden', 'Vorbild sein, Restrisiken bewusst freigeben']],
    ['Beschreibe den PDCA-Zyklus am Beispiel eines ISMS.', ['Plan: Ziele festlegen, Risiken bewerten, Maßnahmen planen', 'Do: Maßnahmen umsetzen, Mitarbeitende schulen', 'Check: Audits, Kennzahlen, Auswertung von Vorfällen', 'Act: Mängel beheben, Konzept anpassen, dann von vorn']],
  ],
});

PV.thema({
  id: 'risiko', teil: 1, titel: 'Risikomanagement', vorjahr: 25,
  vorjahrText: 'Fünf Projektrisiken mit Ursache, Auswirkung und Gegenmaßnahme',
  text: `
## Formel aus dem Unterricht
**R = W × S** (Eintrittswahrscheinlichkeit × Schadensausmaß, je 1 bis 3)
| R | Klasse |
| 1–2 | gering |
| 3–4 | mittel |
| 6–9 | hoch |
Rangfolge: höheres R zuerst, bei Gleichstand der höhere Schaden. Fehlt eine Angabe, mit „Annahme:“ kennzeichnen und im Zweifel höher einstufen.
## Risikoanalyse nach BSI 200-3
1. Gefährdungsübersicht (47 elementare Gefährdungen plus eigene)
2. Risikoeinstufung
3. Risikobehandlung
4. Konsolidierung
5. Rückführung in den Sicherheitsprozess
**Nötig**, wenn der Schutzbedarf hoch oder sehr hoch ist, ein passender Baustein fehlt oder das Einsatzszenario im Grundschutz nicht vorgesehen ist.
## Umgang mit Risiken
| BSI 200-3 | Unterricht | Beispiel |
| Vermeidung | vermeiden | Dienst abschalten |
| Reduktion | behandeln | Update, Schulung |
| Transfer | begrenzen | Versicherung, Dienstleister |
| Akzeptanz | bewusst tragen | Restrisiko dokumentieren |
## Arten von Maßnahmen
technisch · organisatorisch · personell · infrastrukturell
## Risikosequenz für Prüfungsaufgaben
**Ursache → Ereignis → Auswirkung → Gegenmaßnahme.** Beispiel: Lieferengpass → Switches kommen zu spät → Inbetriebnahme verschiebt sich → früh bestellen, zweiter Lieferant.`,
  karten: [
    ['Wie lautet die Risikoformel?', 'R = W × S: Eintrittswahrscheinlichkeit mal Schadensausmaß.'],
    ['Welche Risikoklassen gibt es bei der 3×3-Matrix?', '1–2 gering, 3–4 mittel, 6–9 hoch.'],
    ['Wann ist eine Risikoanalyse nach BSI 200-3 nötig?', 'Bei hohem oder sehr hohem Schutzbedarf, wenn passende Bausteine fehlen oder bei einem nicht vorgesehenen Einsatzszenario.'],
    ['Wie viele elementare Gefährdungen kennt der IT-Grundschutz?', '47 (G 0.1 bis G 0.47).'],
    ['Nenne die vier Optionen der Risikobehandlung.', 'Vermeidung, Reduktion, Transfer und Akzeptanz.'],
    ['Was ist das Restrisiko und wer stimmt ihm zu?', 'Das Risiko, das nach den Maßnahmen übrig bleibt. Die Leitung stimmt zu, die Entscheidung wird dokumentiert.'],
    ['Welche vier Arten von Maßnahmen gibt es?', 'Technische, organisatorische, personelle und infrastrukturelle.'],
    ['Was bedeutet Least Privilege?', 'Jedes Konto bekommt nur die Rechte, die es für seine Aufgabe braucht.'],
    ['Was bedeutet Need-to-know?', 'Zugriff auf Daten bekommt nur, wer sie für seine Aufgabe braucht.'],
    ['Nenne die fünf Schritte des Risikomanagement-Prozesses aus dem Unterricht.', 'Strategie, Erkennen, Bewerten, Abschwächen, Kontrollieren. Der Ablauf wiederholt sich laufend.'],
  ],
  mc: [
    ['Ein Risiko hat W = 2 und S = 3. Wie ist es einzustufen?', ['+R = 6, hoch', 'R = 5, hoch', 'R = 6, mittel', 'R = 5, mittel'], '2 × 3 = 6. Ab 6 ist das Risiko hoch.'],
    ['Ein Unternehmen schließt eine Cyberversicherung ab. Welche Option ist das?', ['+Transfer', 'Vermeidung', 'Akzeptanz', 'Reduktion der Wahrscheinlichkeit'], 'Ein Teil des finanziellen Schadens geht auf den Versicherer über.'],
    ['Ein unsicherer Altdienst wird komplett abgeschaltet. Welche Option ist das?', ['+Vermeidung', 'Transfer', 'Akzeptanz', 'Reduktion'], 'Das Risiko kann nicht mehr eintreten, weil die Tätigkeit entfällt.'],
    ['Zwei Risiken haben R = 6: A mit W 3 × S 2, B mit W 2 × S 3. Welches kommt zuerst?', ['+B, wegen des höheren Schadens', 'A, wegen der höheren Wahrscheinlichkeit', 'Beide sind egal', 'Keines, 6 ist gering'], 'Bei gleichem R entscheidet der höhere Schaden.'],
    ['Welche Maßnahme ist organisatorisch?', ['+Rollen- und Rechtekonzept', 'Virenscanner', 'Abschließbarer Serverraum', 'Festplattenverschlüsselung'], 'Regeln und Abläufe sind organisatorisch.'],
    ['Welcher Wert kann bei R = W × S mit Stufen von 1 bis 3 nicht vorkommen?', ['+8', '4', '6', '9'], 'Möglich sind nur 1, 2, 3, 4, 6 und 9.'],
  ],
  offen: [
    ['Beschreibe für das Risiko „Hardware wird zu spät geliefert“ Ursache, Auswirkung und zwei Gegenmaßnahmen.', ['Ursache: Engpass in der Lieferkette', 'Auswirkung: Inbetriebnahme und Tests verschieben sich, Vertragsstrafen möglich', 'Maßnahme: früh bestellen, mit Zeitpuffer', 'Maßnahme: Zweitlieferant oder Rahmenvertrag mit festen Lieferzeiten']],
    ['Wann ist es in Ordnung, ein Risiko zu akzeptieren?', ['Wenn es gering ist oder die Maßnahme teurer wäre als der Schaden', 'Wenn es sich nicht beeinflussen lässt', 'Nur als bewusste, dokumentierte Entscheidung der Leitung', 'Das Risiko wird weiter beobachtet']],
    ['Nenne fünf typische Risiken eines IT-Infrastrukturprojekts.', ['Lieferverzögerungen', 'Standortanbindung kommt zu spät oder ist zu schwach', 'Andere Teilprojekte liefern ihre Vorleistungen nicht', 'Sicherheits- oder Compliance-Vorgaben werden nicht erfüllt', 'Abhängigkeit von einem Dienstleister']],
  ],
});

PV.thema({
  id: 'notfall', teil: 1, titel: 'Notfallmanagement & BCM', vorjahr: 21,
  vorjahrText: 'Sieben Inhalte eines Notfallplans erläutern',
  text: `
## Begriffe
- **Störung**: im Normalbetrieb lösbar
- **Notfall**: im Normalbetrieb nicht mehr lösbar
- **Krise**: sprengt auch den vorgeplanten Rahmen
## Stufen nach BSI 200-4
Reaktiv-BCMS → Aufbau-BCMS → Standard-BCMS
## Inhalte eines Notfallplans
1. Notfallvorsorge: Gefahren analysieren, vorbeugen
2. Notfallhandbuch: alle Anweisungen an einem Ort, auch ausgedruckt
3. Geschäftsfortführungspläne
4. Wiederanlaufpläne
5. Alarmierung und Kommunikation
6. Dokumentation und Nachbereitung
7. Übungen und Schulungen
## Drei Planarten
| Plan | Ziel |
| Geschäftsfortführung | Prozess läuft im Notbetrieb weiter |
| Wiederanlauf | IT auf Notbetriebsniveau bringen |
| Wiederherstellung | zurück in den Normalbetrieb |
## Kennzahlen
| Kennzahl | Frage |
| MTA | Wie lange darf der Prozess höchstens stehen? |
| RTO | Bis wann muss der Notbetrieb laufen? (kleiner als MTA) |
| RPO | Wie viel Datenverlust ist erlaubt? (bestimmt das Backup-Intervall) |
## Reihenfolge beim Wiederanlauf
Netz → DNS/DHCP → Active Directory → Datenbank → Anwendung
> Ein ungetesteter Plan ist im Ernstfall wenig wert: Restore-Tests und Übungen einplanen.`,
  karten: [
    ['Was ist der Unterschied zwischen Störung, Notfall und Krise?', 'Störung: im Normalbetrieb lösbar. Notfall: im Normalbetrieb nicht mehr lösbar. Krise: sprengt den vorgeplanten Rahmen.'],
    ['Was ist eine BIA?', 'Business-Impact-Analyse: Sie zeigt, welche Prozesse zeitkritisch sind und wie schnell welcher Schaden entsteht.'],
    ['Was ist die BAO?', 'Besondere Aufbauorganisation: Notfall- oder Krisenstab mit eigenen Rollen und Entscheidungswegen.'],
    ['Was bedeutet MTA?', 'Maximal tolerierbare Ausfallzeit: So lange darf ein Prozess höchstens stehen. International: MTPD.'],
    ['Was bedeutet RTO?', 'Recovery Time Objective: Zeit, bis der Notbetrieb laufen muss. Sie muss kleiner sein als die MTA.'],
    ['Was bedeutet RPO?', 'Recovery Point Objective: maximal erlaubter Datenverlust. Er bestimmt, wie oft gesichert wird.'],
    ['Welche drei Planarten nennt BSI 200-4?', 'Geschäftsfortführungsplan, Wiederanlaufplan und Wiederherstellungsplan.'],
    ['Welche drei Stufen hat das BCMS nach BSI 200-4?', 'Reaktiv-, Aufbau- und Standard-BCMS.'],
    ['Nenne eine sinnvolle Reihenfolge für den Wiederanlauf der IT.', 'Netz, DNS/DHCP, Active Directory, Datenbank, Anwendung.'],
    ['Warum muss das Notfallhandbuch auch ausgedruckt vorliegen?', 'Im Notfall kann die IT ausgefallen sein. Dann kommt niemand an die digitale Fassung.'],
    ['Welche Übungsarten gibt es im Notfallmanagement?', 'Planbesprechung, Stabsübung, Funktionstest und Vollübung.'],
  ],
  mc: [
    ['Ein Unternehmen darf höchstens 4 Stunden Daten verlieren. Welche Kennzahl ist das?', ['+RPO', 'RTO', 'MTA', 'SLA'], 'RPO misst den Datenverlust. Es muss also mindestens alle 4 Stunden gesichert werden.'],
    ['Welche Aussage ist richtig?', ['+RTO muss kleiner sein als MTA', 'MTA muss kleiner sein als RTO', 'RPO und RTO sind immer gleich', 'RPO bestimmt die Ausfallzeit'], 'Der Notbetrieb muss stehen, bevor die maximal tolerierbare Ausfallzeit erreicht ist.'],
    ['Nach einem Serverausfall arbeitet die Buchhaltung mit Papierformularen weiter. Welcher Plan greift?', ['+Geschäftsfortführungsplan', 'Wiederanlaufplan', 'Wiederherstellungsplan', 'Projektstrukturplan'], 'Der Prozess läuft im Notbetrieb weiter, unabhängig von der Technik.'],
    ['Welcher BSI-Standard behandelt das Notfallmanagement?', ['+200-4', '200-1', '200-2', '200-3'], '200-4 heißt Business Continuity Management und ersetzt 100-4.'],
    ['Welche Analyse zeigt, welche Prozesse zeitkritisch sind?', ['+BIA', 'SWOT', 'Nutzwertanalyse', 'Strukturanalyse'], 'BIA steht für Business-Impact-Analyse.'],
    ['Was gehört in ein Notfallhandbuch?', ['+Alarmierungswege und Kontakte', '+Rollen im Notfallstab', '+Wiederanlaufpläne', 'Gehaltslisten'], 'Alles, was man im Ernstfall sofort braucht. Mehrere Antworten sind richtig.'],
  ],
  offen: [
    ['Erläutere vier Inhalte eines Notfallplans.', ['Alarmierung und Kommunikation: wer informiert wen, auch Behörden und Presse', 'Geschäftsfortführung: Notbetrieb kritischer Prozesse, z. B. Ersatzarbeitsplätze', 'Wiederanlauf: Reihenfolge, Verantwortliche und Zeitbedarf je System', 'Übungen und Schulungen: Abläufe testen, damit im Ernstfall jeder seine Rolle kennt']],
    ['Erkläre MTA, RTO und RPO an einem Online-Shop.', ['MTA: nach 24 Stunden Ausfall droht ernster Schaden', 'RTO: nach 8 Stunden läuft ein eingeschränkter Shop', 'RPO: höchstens 1 Stunde Bestellungen darf fehlen, also stündliche Sicherung', 'RTO liegt unter der MTA']],
    ['Was steht in einem Wiederanlaufplan?', ['Auslöser und Freigabe: Wer startet den Plan?', 'Abhängigkeiten und Reihenfolge der Systeme', 'Voraussetzungen: Hardware, Lizenzen, Passwörter im Tresor', 'Schritt-für-Schritt-Anleitung mit Zeitbedarf', 'Test und Abnahme durch den Fachbereich']],
  ],
});

PV.thema({
  id: 'vorfall', teil: 1, titel: 'Sicherheitsvorfall & Incident Response', vorjahr: 0,
  text: `
## Fünf Schritte der Incident Response
1. **Vorbereitung**: Team, Meldewege, Handbuch, Übungen
2. **Erkennung und Analyse**: Alarm bewerten, Ausmaß bestimmen
3. **Eindämmung**: Systeme vom Netz trennen, Beweise sichern
4. **Beseitigung**: Schadsoftware entfernen, Lücke schließen, Passwörter ändern
5. **Wiederherstellung und Nachbereitung**: sauberes Backup, Lessons Learned
## BSI-Checkliste: Organisation
- Ruhe bewahren
- ISB, Datenschutz, IT-Betrieb und Leitung informieren
- Krisenstab bilden: Wer macht was bis wann?
- Meldepflichten prüfen, Strafanzeige (ZAC) abwägen
## BSI-Checkliste: Technik
- keine Admin-Konten auf infizierten Systemen benutzen
- vom Netz trennen, **nicht herunterfahren** (RAM bleibt erhalten)
- **erst forensisch sichern, dann Virenscan**
- infizierte Systeme neu aufsetzen
- Active Directory kompromittiert = gesamtes Netz kompromittiert
- Backups prüfen: aktuell, sauber, offline
## Meldefristen
| Grundlage | Frist |
| DSGVO Art. 33 | 72 Stunden an die Aufsichtsbehörde |
| NIS-2 | Erstmeldung 24 Stunden, Meldung 72 Stunden, Abschluss 1 Monat |`,
  karten: [
    ['Nenne die fünf Schritte der Incident Response.', 'Vorbereitung, Erkennung und Analyse, Eindämmung, Beseitigung, Wiederherstellung und Nachbereitung.'],
    ['Warum trennt man ein infiziertes System vom Netz, fährt es aber nicht herunter?', 'Die Ausbreitung wird gestoppt, aber der Arbeitsspeicher bleibt für die Analyse erhalten.'],
    ['Warum erst forensisch sichern und danach einen Virenscan starten?', 'Der Scan verändert Speicher und Dateien. Spuren für die Strafverfolgung gingen verloren.'],
    ['Was bedeutet ein kompromittiertes Active Directory?', 'Das gesamte Netz gilt als kompromittiert.'],
    ['Was ist die ZAC?', 'Zentrale Ansprechstelle Cybercrime der Polizei, Ansprechpartner für Unternehmen bei Strafanzeigen.'],
    ['Wie schnell muss eine Datenpanne nach DSGVO gemeldet werden?', 'Innerhalb von 72 Stunden an die Aufsichtsbehörde (Art. 33).'],
    ['Welche Fristen gelten nach NIS-2 für erhebliche Vorfälle?', 'Erstmeldung binnen 24 Stunden, ausführliche Meldung binnen 72 Stunden, Abschlussbericht nach einem Monat.'],
    ['Wie sollte man mit infizierten Systemen umgehen?', 'Als vollständig kompromittiert betrachten und neu aufsetzen. Auch die Zugangsdaten gelten als bekannt.'],
  ],
  mc: [
    ['Ein PC zeigt eine Lösegeldforderung. Was tust du zuerst?', ['+Vom Netz trennen und eingeschaltet lassen', 'Sofort ausschalten', 'Virenscan starten', 'Als Administrator anmelden'], 'Trennen stoppt die Ausbreitung. Eingeschaltet bleiben RAM-Spuren erhalten.'],
    ['In welchen Schritt gehört „Passwörter ändern und Lücke schließen“?', ['+Beseitigung', 'Vorbereitung', 'Erkennung', 'Nachbereitung'], 'In der Beseitigung wird die Ursache entfernt.'],
    ['Wen informierst du intern bei einem Vorfall?', ['+ISB', '+Datenschutzbeauftragte', '+Geschäftsleitung', 'Alle Kunden, sofort und ungeprüft'], 'Intern sofort. Externe Meldungen gehen geregelt über die Zuständigen. Mehrere Antworten sind richtig.'],
    ['Welches Backup ist nach einem Ransomware-Angriff am vertrauenswürdigsten?', ['+Geprüftes Offline-Backup von vor dem Angriff', 'Synchronisierte Kopie auf dem zweiten Standort', 'RAID-Spiegel', 'Letzter Snapshot auf demselben Gerät'], 'Online verbundene Kopien können mitverschlüsselt sein.'],
    ['Was gehört zur Nachbereitung?', ['+Lessons Learned und Abschlussbericht', 'Netzwerkkabel ziehen', 'Notfallteam benennen', 'Alarm auslösen'], 'Ziel ist, beim nächsten Vorfall besser vorbereitet zu sein.'],
  ],
  offen: [
    ['Entwickle eine fünfstufige Incident-Response-Strategie für ein Produktionsunternehmen.', ['Vorbereitung: Notfallteam, Kontaktliste, Handbuch, Übungen', 'Erkennung: Monitoring, Meldewege, Ausmaß und Priorität bestimmen', 'Eindämmung: betroffene Anlagen vom Netz trennen, Beweise sichern', 'Beseitigung: Schadsoftware entfernen, Lücke schließen, Passwörter ändern', 'Wiederherstellung: Produktion zuerst aus sauberem Backup, danach Lessons Learned']],
    ['Welche Meldepflichten prüfst du nach einem Vorfall?', ['DSGVO: 72 Stunden an die Aufsichtsbehörde, bei hohem Risiko auch an Betroffene', 'NIS-2: 24 Stunden, 72 Stunden, 1 Monat', 'Verträge mit Kunden und Dienstleistern', 'Cyberversicherung', 'Freiwillig: Meldung an das BSI, Strafanzeige über die ZAC']],
  ],
});

PV.thema({
  id: 'angriffe', teil: 1, titel: 'Angriffe, Social Engineering & Schulung', vorjahr: 18,
  vorjahrText: 'Sechs Inhalte eines Schulungsplans zur Datensicherheit',
  text: `
## Ziele von Angriffen
Diebstahl · Spionage (soll unbemerkt bleiben) · Sabotage · Ideologie (soll auffallen) · Erpressung
## Angreifer
Skript-Kiddies · kriminelle Gruppen · Konkurrenz · staatliche Akteure · Hacktivisten · Innentäter
## Social Engineering
Angreifer nutzen Menschen statt Technik. Hebel: **Autorität, Zeitdruck, Angst, Neugier, Hilfsbereitschaft, Vertrauen**.
## Schadsoftware
| Art | Merkmal |
| Virus | braucht einen Wirt (Datei, Programm) |
| Wurm | verbreitet sich selbst über das Netz |
| Trojaner | tarnt sich als nützliches Programm |
| Ransomware | verschlüsselt Daten und fordert Lösegeld |
## Inhalte eines Schulungsplans
1. Grundlagen: Schutzziele, typische Bedrohungen
2. Passwörter, Passwortmanager und MFA
3. E-Mail und Internet: Phishing erkennen, mit Simulation
4. Datenschutz: personenbezogene Daten, Meldepflichten
5. Geräte: Updates, Verschlüsselung, Verlust, private Geräte
6. Vorfälle erkennen und melden
> Wichtig ist eine Kultur, in der Rückfragen erwünscht sind und niemand Angst hat, einen Fehler zu melden.`,
  karten: [
    ['Was ist Social Engineering?', 'Angreifer manipulieren Menschen, damit diese etwas tun, was sie sonst nicht tun würden, z. B. ein Passwort nennen.'],
    ['Nenne sechs psychologische Hebel beim Social Engineering.', 'Autorität, Zeitdruck, Angst, Neugier, Hilfsbereitschaft und Vertrauen.'],
    ['Was unterscheidet Virus und Wurm?', 'Ein Virus braucht einen Wirt und muss ausgeführt werden. Ein Wurm verbreitet sich selbstständig über das Netz.'],
    ['Was ist ein Trojaner?', 'Schadsoftware, die sich als nützliches Programm tarnt und heimlich z. B. eine Hintertür öffnet.'],
    ['Was ist Ransomware?', 'Schadsoftware, die Daten verschlüsselt und Lösegeld fordert.'],
    ['Was ist CEO-Fraud?', 'Betrug mit gefälschten Anweisungen der Geschäftsführung, meist eilige Überweisungen. Hebel: Autorität und Zeitdruck.'],
    ['Was ist Phishing?', 'Gefälschte Nachrichten oder Webseiten, mit denen Zugangsdaten abgegriffen oder Schadsoftware verteilt wird.'],
    ['Warum soll Spionage unbemerkt bleiben, ein ideologischer Angriff aber nicht?', 'Spionage will lange Informationen abschöpfen. Ein ideologischer Angriff will eine Botschaft sichtbar machen.'],
    ['Was ist ein Bug-Bounty-Programm?', 'Unternehmen belohnen ethische Hacker, die Schwachstellen nach festen Regeln finden und melden.'],
    ['Nenne sechs Inhalte einer Schulung zur Informationssicherheit.', 'Grundlagen, Passwörter und MFA, Phishing, Datenschutz, sichere Geräte, Vorfälle melden.'],
  ],
  mc: [
    ['„Überweisen Sie sofort, ich bin im Meeting. Der Chef.“ Welche Hebel werden genutzt?', ['+Autorität', '+Zeitdruck', 'Neugier', 'Hilfsbereitschaft gegenüber Fremden'], 'Typischer CEO-Fraud. Mehrere Antworten sind richtig.'],
    ['Ein USB-Stick mit der Aufschrift „Gehälter“ liegt auf dem Parkplatz. Welcher Hebel ist das?', ['+Neugier', 'Autorität', 'Zeitdruck', 'Angst'], 'Der Finder soll wissen wollen, was darauf ist.'],
    ['Welche Schadsoftware verbreitet sich ohne Zutun des Nutzers über das Netz?', ['+Wurm', 'Virus', 'Trojaner', 'Adware'], 'WannaCry ist ein bekanntes Beispiel.'],
    ['Was bringt bei der Sensibilisierung am meisten?', ['+Regelmäßige Schulung mit Phishing-Simulation', 'Einmalige E-Mail zum Arbeitsbeginn', 'Strafen für jeden Klick', 'Aushang im Serverraum'], 'Übung und Wiederholung wirken besser als einmalige Hinweise oder Strafen.'],
    ['Wer ist ein Innentäter?', ['+Ein Beschäftigter, der absichtlich oder aus Versehen Schaden verursacht', 'Ein Hacker im Firmen-WLAN des Nachbarn', 'Ein externer Auditor', 'Jeder Administrator'], 'Auch unbeabsichtigte Fehler zählen dazu.'],
  ],
  offen: [
    ['Erläutere drei Inhalte eines Schulungsplans zur Informationssicherheit.', ['Phishing erkennen: Absender, Links und Anhänge prüfen, mit simulierten Mails üben', 'Passwörter und MFA: lange Passwörter, Passwortmanager, zweiter Faktor', 'Vorfälle melden: an wen, wie schnell, was sofort tun, z. B. Gerät vom Netz trennen']],
    ['Warum gilt der Mensch als größte Schwachstelle, und was hilft dagegen?', ['Menschen lassen sich über Gefühle und Gewohnheiten manipulieren', 'Technik kann nicht jede Täuschung abfangen', 'Schulungen und Übungen', 'Klare Regeln, z. B. Rückruf bei Zahlungsanweisungen', 'Offene Fehlerkultur: Rückfragen und Meldungen sind erwünscht']],
  ],
});

PV.thema({
  id: 'netz', teil: 1, titel: 'Netzwerksicherheit, VPN & Funktionstests', vorjahr: 21,
  vorjahrText: 'Sieben Funktionstests mit Ziel, Inhalt und erwartetem Ergebnis',
  text: `
## OSI-Modell
| Nr. | Schicht | Beispiel |
| 7 | Anwendung | HTTP, DNS |
| 6 | Darstellung | UTF-8, JPEG |
| 5 | Sitzung | RPC |
| 4 | Transport | TCP, UDP, Ports |
| 3 | Vermittlung | IP, Router |
| 2 | Sicherung | Ethernet, MAC, Switch |
| 1 | Bitübertragung | Kabel, Funk |
Merksatz von 7 nach 1: *Alle Deutschen Studenten Trinken Verschiedene Sorten Bier.*
## Absicherung
- **Default Deny**: alles zu, nur Erlaubtes geht durch
- **DMZ**: eigenes Segment für Dienste, die von außen erreichbar sind
- **Segmentierung**: getrennte Netze, z. B. per VLAN
- **IDS** meldet Angriffe, **IPS** blockt sie auch
## Wichtige Ports
22 SSH · 53 DNS · 80/443 HTTP/HTTPS · 3389 RDP · 51820 WireGuard
## VPN
| | IPsec | WireGuard |
| Code | groß, viele Optionen | rund 4.000 Zeilen |
| Kryptografie | wählbar | fest vorgegeben, modern |
| Transport | ESP/AH, IKE über UDP 500/4500 | nur UDP |
**Tunnelmodus**: ganzes Paket verschlüsselt (Standort ↔ Standort). **Transportmodus**: nur Nutzdaten (Host ↔ Host). Die Netze der Standorte dürfen sich nicht überschneiden.
## Funktionstests für einen neuen Standort
| Test | Ziel | Inhalt | Ergebnis |
| Konnektivität | Standort ist erreichbar | Ping, Traceroute, VLAN | kein Paketverlust |
| VPN/WAN | Tunnel ist stabil | Aufbau, Ausfall, Umschaltung | verschlüsselt, schaltet um |
| Anmeldung | Rechte stimmen | AD-Login, Rollen | nur erlaubte Zugriffe |
| DHCP/DNS | Adressen und Namen | Adressvergabe, Auflösung | keine Konflikte |
| Firewall | Regeln greifen | Portscan, verbotene Wege | nur Freigegebenes offen |
| Backup | Daten sind rettbar | Restore-Test | RTO und RPO eingehalten |
| Last | System hält durch | Stresstest | Antwortzeiten im Rahmen |`,
  karten: [
    ['Nenne die 7 OSI-Schichten von oben nach unten.', 'Anwendung, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung.'],
    ['Auf welcher OSI-Schicht arbeiten Router, Switch und TCP?', 'Router: Schicht 3. Switch: Schicht 2. TCP: Schicht 4.'],
    ['Was ist eine DMZ?', 'Ein eigenes Netzsegment zwischen Internet und internem Netz für Dienste, die von außen erreichbar sein müssen.'],
    ['Was bedeutet Default Deny?', 'Alles ist gesperrt, nur ausdrücklich erlaubter Verkehr darf durch.'],
    ['Was unterscheidet IDS und IPS?', 'Ein IDS erkennt und meldet Angriffe. Ein IPS greift zusätzlich selbst ein und blockt.'],
    ['Was ist ein Port?', 'Eine Nummer von 0 bis 65535 auf Schicht 4, die eingehende Verbindungen dem richtigen Programm zuordnet.'],
    ['Welche Aufgaben haben ESP, AH und IKE?', 'ESP verschlüsselt und schützt die Nutzdaten. AH schützt das ganze Paket, verschlüsselt aber nicht. IKE tauscht Schlüssel aus.'],
    ['Transport- oder Tunnelmodus für zwei Standorte?', 'Tunnelmodus: Das ganze Paket wird verschlüsselt und bekommt einen neuen Header.'],
    ['Was zeichnet WireGuard aus?', 'Wenig Code, feste moderne Kryptografie, einfache Einrichtung, nur UDP (Standardport 51820).'],
    ['Was unterscheidet Split Tunnel und Full Tunnel?', 'Split Tunnel: nur Firmenverkehr läuft durch das VPN. Full Tunnel: der gesamte Verkehr.'],
    ['Welche drei Angaben gehören zu jedem Funktionstest?', 'Ziel, Inhalt (was wird wie geprüft) und erwartetes Ergebnis.'],
  ],
  mc: [
    ['Auf welcher OSI-Schicht arbeitet IPsec?', ['+Schicht 3', 'Schicht 2', 'Schicht 4', 'Schicht 7'], 'IPsec sichert IP-Pakete, also die Vermittlungsschicht.'],
    ['Wo gehört ein öffentlich erreichbarer Webserver hin?', ['+In die DMZ', 'Ins interne Servernetz', 'Ins Gäste-WLAN', 'Ins Management-Netz'], 'Wird er übernommen, steht der Angreifer noch vor der internen Firewall.'],
    ['Welcher Port gehört zu HTTPS?', ['+443', '22', '53', '3389'], '22 ist SSH, 53 DNS, 3389 RDP.'],
    ['Zwei Standorte nutzen beide 192.168.1.0/24. Was passiert beim Site-to-Site-VPN?', ['+Das Routing ist nicht eindeutig', 'Der Tunnel wird doppelt so schnell', 'Nur UDP funktioniert', 'Es gibt kein Problem'], 'Die Netze dürfen sich nicht überschneiden.'],
    ['Welcher Test prüft, ob nur freigegebene Dienste erreichbar sind?', ['+Firewall-Test mit Portscan', 'DHCP-Test', 'Restore-Test', 'Stresstest'], 'Ein Portscan zeigt offene Türen.'],
    ['Warum funktioniert AH nicht mit NAT?', ['+AH schützt auch den IP-Header, den NAT verändert', 'AH nutzt nur UDP', 'NAT verschlüsselt doppelt', 'AH arbeitet auf Schicht 7'], 'Nach der Adressänderung schlägt die Prüfung fehl. Deshalb nutzt man ESP.'],
    ['Welche Maßnahmen begrenzen die Ausbreitung eines Angreifers im Netz?', ['+Segmentierung', '+Default Deny zwischen den Netzen', 'Ein einziges großes Netz', 'Größere Bandbreite'], 'Getrennte Netze mit strengen Regeln bremsen ihn. Mehrere Antworten sind richtig.'],
  ],
  offen: [
    ['Erläutere drei Funktionstests für einen neuen Standort mit Ziel, Inhalt und Ergebnis.', ['Konnektivität: Standort erreichbar – Ping, Traceroute, VLAN prüfen – kein Paketverlust, richtige Segmentierung', 'Firewall: Regeln greifen – Portscan, verbotene Verbindungen testen – nur Freigegebenes offen', 'Backup: Daten rettbar – Testdaten zurückspielen – vollständig und innerhalb der RTO']],
    ['Zwei Firmenstandorte sollen per VPN verbunden werden. Was ist zu beachten?', ['VPN-Gateway an jedem Standort', 'Verschlüsselter Tunnel: IPsec im Tunnelmodus oder WireGuard', 'Unterschiedliche IP-Netze an beiden Standorten', 'Routen in beide Richtungen', 'Mindestens eine Seite mit fester IP oder DynDNS', 'Firewall lässt nur den VPN-Port und nötige Dienste zu']],
    ['Vergleiche Default Deny und Default Allow.', ['Default Deny: alles gesperrt, nur Erlaubtes geht durch; sicherer, mehr Pflege', 'Default Allow: alles offen, nur Bekanntes gesperrt; bequem, neue Angriffe kommen durch', 'Empfohlen ist Default Deny']],
  ],
});

PV.thema({
  id: 'krypto', teil: 1, titel: 'Kryptografie, Hashing & Anmeldung', vorjahr: 0,
  text: `
## Codierung, Verschlüsselung, Hash
| | Zweck | Umkehrbar? | Beispiel |
| Codierung | andere Darstellung | ja, von jedem | Base64, UTF-8 |
| Verschlüsselung | geheim halten | nur mit Schlüssel | AES, RSA |
| Hash | Fingerabdruck | nein | SHA-256 |
## Symmetrisch und asymmetrisch
- **symmetrisch**: ein gemeinsamer Schlüssel, schnell (AES, ChaCha20)
- **asymmetrisch**: öffentlicher und privater Schlüssel, langsamer (RSA)
- **hybrid**: asymmetrisch den Schlüssel austauschen, symmetrisch die Daten verschlüsseln (TLS, VPN)
Jede Seite hat ihr **eigenes** Schlüsselpaar. Der private Schlüssel verlässt das Gerät nie.
## One-Time-Pad
Beweisbar sicher, wenn der Schlüssel echt zufällig, mindestens so lang wie die Nachricht, nur einmal verwendet und geheim ist. Haken: die Schlüsselverteilung.
## Hash
Einbahnstraße, feste Länge, Lawineneffekt, kollisionsresistent. SHA-256 = 64 Hex-Zeichen. MD5 ist gebrochen.
## Passwörter speichern
Nie im Klartext. **Salt** plus absichtlich langsames Verfahren: Argon2id, bcrypt, scrypt.
## Anmeldung
| Begriff | Wer? | Was? |
| Authentisierung | Benutzer | legt Nachweis vor |
| Authentifizierung | System | prüft den Nachweis |
| Autorisierung | System | vergibt Rechte |
**Echte 2FA** kombiniert verschiedene Kategorien: Wissen, Besitz, Biometrie.`,
  karten: [
    ['Was unterscheidet Codierung und Verschlüsselung?', 'Codierung ändert nur die Darstellung und ist ohne Schlüssel umkehrbar. Verschlüsselung ist nur mit Schlüssel lesbar.'],
    ['Was unterscheidet symmetrische und asymmetrische Verschlüsselung?', 'Symmetrisch: ein gemeinsamer Schlüssel, schnell. Asymmetrisch: Schlüsselpaar aus öffentlichem und privatem Schlüssel, langsamer.'],
    ['Was ist ein hybrides Verfahren?', 'Der Sitzungsschlüssel wird asymmetrisch ausgetauscht, die Daten werden symmetrisch verschlüsselt, z. B. bei TLS.'],
    ['Welche Bedingungen braucht ein One-Time-Pad?', 'Schlüssel echt zufällig, mindestens so lang wie die Nachricht, nur einmal benutzt und geheim.'],
    ['Nenne vier Eigenschaften eines kryptografischen Hashes.', 'Nicht umkehrbar, feste Länge, Lawineneffekt, kollisionsresistent.'],
    ['Wie lang ist ein SHA-256-Hash?', '256 Bit = 32 Byte = 64 Hex-Zeichen.'],
    ['Wozu dient ein Salt?', 'Ein Zufallswert je Passwort. Gleiche Passwörter ergeben verschiedene Hashes, Rainbow Tables werden nutzlos.'],
    ['Warum reicht SHA-256 für Passwörter nicht?', 'Es ist zu schnell. Angreifer testen Milliarden Passwörter pro Sekunde. Besser: Argon2id, bcrypt oder scrypt.'],
    ['Authentisierung, Authentifizierung, Autorisierung?', 'Der Benutzer weist sich aus, das System prüft den Nachweis, danach vergibt es die Rechte.'],
    ['Welche drei Faktor-Kategorien gibt es bei der Anmeldung?', 'Wissen (Passwort), Besitz (Token, Smartphone) und Biometrie (Fingerabdruck).'],
    ['Was ist Post-Quanten-Kryptografie?', 'Verfahren, die nach heutigem Wissen auch Quantencomputern standhalten, z. B. ML-KEM.'],
  ],
  mc: [
    ['Welche Anmeldung ist echte Zwei-Faktor-Authentifizierung?', ['+Passwort und Hardware-Token', 'Passwort und PIN', 'Zwei verschiedene Passwörter', 'Fingerabdruck und Gesicht'], 'Die Faktoren müssen aus verschiedenen Kategorien kommen: Wissen und Besitz.'],
    ['Base64 ist …', ['+eine Codierung ohne Schutz', 'eine symmetrische Verschlüsselung', 'ein Hash', 'ein Schlüsselaustausch'], 'Jeder kann Base64 zurückwandeln.'],
    ['Welches Verfahren eignet sich zum Speichern von Passwörtern?', ['+Argon2id mit Salt', 'MD5', 'AES mit festem Schlüssel', 'SHA-256 ohne Salt'], 'Argon2id ist absichtlich langsam und speicherintensiv.'],
    ['Ein Administrator vergibt nach der Anmeldung Leserechte. Was ist das?', ['+Autorisierung', 'Authentisierung', 'Authentifizierung', 'Auditierung'], 'Autorisierung heißt: Rechte zuweisen.'],
    ['Was macht man bei einer digitalen Signatur?', ['+Die Daten hashen und den Hash mit dem privaten Schlüssel signieren', 'Die Daten mit dem öffentlichen Schlüssel des Absenders signieren', 'Das Dokument mit Base64 codieren', 'Den privaten Schlüssel mitschicken'], 'Geprüft wird mit dem öffentlichen Schlüssel des Absenders.'],
    ['Welche Verfahren sind symmetrisch?', ['+AES', '+ChaCha20', 'RSA', 'SHA-256'], 'RSA ist asymmetrisch, SHA-256 ein Hash. Mehrere Antworten sind richtig.'],
  ],
  offen: [
    ['Beschreibe, wie ein Server ein Passwort prüft, ohne es im Klartext zu speichern.', ['Gespeichert sind nur Salt und Hash', 'Eingegebenes Passwort wird mit demselben Salt und Verfahren gehasht', 'Beide Hashes werden verglichen', 'Gleich: Anmeldung erfolgreich, sonst abgelehnt']],
    ['Warum nutzt man in der Praxis hybride Verschlüsselung?', ['Symmetrisch ist schnell, aber der Schlüssel muss sicher zum Partner', 'Asymmetrisch löst den Austausch, ist aber langsam', 'Hybrid verbindet beides: Schlüssel asymmetrisch, Daten symmetrisch']],
  ],
});

PV.thema({
  id: 'datenschutz', teil: 1, titel: 'Datenschutz & TOMs', vorjahr: 18,
  vorjahrText: 'Sechs Anforderungen an Datenschutz und Datensicherheit erläutern',
  text: `
## Datenschutz und Informationssicherheit
**Datenschutz** schützt personenbezogene Daten und damit Menschen. **Informationssicherheit** schützt alle Informationen des Unternehmens.
## Grundsätze (Art. 5 DSGVO)
Rechtmäßigkeit und Transparenz · Zweckbindung · Datenminimierung · Richtigkeit · Speicherbegrenzung · Integrität und Vertraulichkeit · Rechenschaftspflicht
## Rechte der Betroffenen
| Recht | Artikel |
| Information | 13/14 |
| Auskunft | 15 |
| Berichtigung | 16 |
| Löschung | 17 |
| Einschränkung | 18 |
| Datenübertragbarkeit | 20 |
| Widerspruch | 21 |
| keine rein automatisierte Entscheidung | 22 |
## Besondere Kategorien (Art. 9)
Gesundheit, Religion, politische Meinung, ethnische Herkunft, Gewerkschaft, genetische und biometrische Daten, Sexualleben. Grundsätzlich verboten, außer mit Gesetz oder ausdrücklicher Einwilligung.
## Fristen und Strafen
Meldung in **72 Stunden** (Art. 33). Bußgeld bis **20 Mio. € oder 4 %** des weltweiten Jahresumsatzes, der höhere Wert zählt.
## TOMs (Art. 32)
| technisch | organisatorisch |
| Verschlüsselung, Firewall, MFA, Backup, Virenschutz | Rollen und Rechte, Schulung, Protokollierung, Zutrittsregeln, Löschkonzept |
> Netze von verschiedenen Organisationen nicht einfach zusammenlegen: Zweckbindung und nationale Vorschriften prüfen.`,
  karten: [
    ['Was unterscheidet Datenschutz und Informationssicherheit?', 'Datenschutz schützt personenbezogene Daten und damit Menschen. Informationssicherheit schützt alle Informationen.'],
    ['Nenne die Grundsätze aus Art. 5 DSGVO.', 'Rechtmäßigkeit und Transparenz, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit, Rechenschaftspflicht.'],
    ['Nenne fünf Betroffenenrechte.', 'Auskunft, Berichtigung, Löschung, Datenübertragbarkeit, Widerspruch. Auch Einschränkung der Verarbeitung.'],
    ['Was sind TOMs?', 'Technische und organisatorische Maßnahmen für die Sicherheit der Verarbeitung, gefordert in Art. 32 DSGVO.'],
    ['Nenne je zwei technische und organisatorische Maßnahmen.', 'Technisch: Verschlüsselung, Firewall. Organisatorisch: Rechtekonzept, Schulung.'],
    ['Wie hoch können DSGVO-Bußgelder werden?', 'Bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes, je nachdem, was höher ist.'],
    ['Welche Daten gehören zu den besonderen Kategorien?', 'Gesundheit, Religion, politische Meinung, Herkunft, Gewerkschaft, Genetik, Biometrie, Sexualleben.'],
    ['Wann braucht ein Unternehmen einen Datenschutzbeauftragten?', 'In der Regel ab 20 Personen, die ständig automatisiert personenbezogene Daten verarbeiten.'],
    ['Wie verhält sich das BDSG zur DSGVO?', 'Die DSGVO gilt EU-weit direkt. Das BDSG ergänzt sie in Deutschland, wo sie Spielraum lässt.'],
    ['Was verbietet Art. 22 DSGVO?', 'Entscheidungen mit erheblicher Wirkung, die ausschließlich automatisiert fallen. Automatisierung an sich ist erlaubt.'],
  ],
  mc: [
    ['Ein Online-Formular fragt für eine Rückfrage auch das Geburtsdatum ab. Gegen welchen Grundsatz verstößt das?', ['+Datenminimierung', 'Richtigkeit', 'Rechenschaftspflicht', 'Speicherbegrenzung'], 'Es dürfen nur Daten erhoben werden, die für den Zweck nötig sind.'],
    ['Kundendaten aus einer Bestellung werden ohne Einwilligung für Werbung eines Partners genutzt. Welcher Grundsatz ist verletzt?', ['+Zweckbindung', 'Richtigkeit', 'Verfügbarkeit', 'Datenübertragbarkeit'], 'Daten dürfen nur für den ursprünglichen Zweck genutzt werden.'],
    ['Welche Maßnahmen sind organisatorisch?', ['+Schulungen', '+Besucherregelung', 'Firewall', 'Festplattenverschlüsselung'], 'Regeln, Abläufe und Schulungen sind organisatorisch. Mehrere Antworten sind richtig.'],
    ['Wer darf nicht Datenschutzbeauftragter sein?', ['+Der IT-Leiter', 'Ein externer Anwalt', 'Eine geschulte Mitarbeiterin der Buchhaltung', 'Ein externer Dienstleister'], 'Er würde sich selbst kontrollieren: Interessenkonflikt.'],
    ['An wen meldet ein Unternehmen eine Datenpanne?', ['+Landesdatenschutzbehörde', 'BSI', 'IHK', 'Bundesnetzagentur'], 'Für Unternehmen sind die Landesbehörden zuständig, nicht das BSI.'],
    ['Ein vorausgefülltes Häkchen für den Newsletter ist …', ['+keine wirksame Einwilligung', 'erlaubt, wenn es klein gedruckt ist', 'Pflicht nach DSGVO', 'nur bei Firmenkunden verboten'], 'Eine Einwilligung muss aktiv gegeben werden.'],
  ],
  offen: [
    ['Erläutere vier Anforderungen, mit denen ein Unternehmen Datenschutz und Datensicherheit gewährleistet.', ['Verschlüsselte Übertragung und Speicherung, damit Unbefugte nichts lesen können', 'Mehr-Faktor-Anmeldung und Rechtekonzept, damit nur Berechtigte zugreifen', 'Regelmäßige Updates, um bekannte Lücken zu schließen', 'Redundanz und Backup, um Datenverlust zu verhindern', 'Schulungen, um Fehler und Phishing zu vermeiden']],
    ['Ein Unternehmensnetz soll mit dem Netz einer Bildungseinrichtung verbunden werden. Welche Datenschutzaspekte prüfst du?', ['Zweckbindung: Daten von Studierenden nicht im Unternehmen nutzen und umgekehrt', 'Nicht alle Nutzer sind Beschäftigte, also getrennte Rollen und Netze', 'Nationale Vorschriften am anderen Standort, auch außerhalb der EU', 'TOMs: Segmentierung, Zugriffsrechte, Protokollierung, Verträge zur Auftragsverarbeitung']],
  ],
});

PV.thema({
  id: 'zutritt', teil: 1, titel: 'Zutrittsschutz, Rechenzentrum & Cloud', vorjahr: 36,
  vorjahrText: 'Zutrittskonzept (18 Punkte) sowie Argumente für und gegen die Cloud (18 Punkte)',
  text: `
## Drei Begriffe
| Begriff | Frage | Beispiel |
| Zutritt | Wer darf in den Raum? | Tür, Schleuse |
| Zugang | Wer darf an das System? | Anmeldung |
| Zugriff | Wer darf an die Daten? | Dateirechte |
## Zutrittskonzept: sechs Bausteine
1. **Physische Kontrolle**: Karte + PIN + Biometrie, Vereinzelungsanlage gegen „Piggybacking“
2. **Organisation**: Need-to-know, Besucheranmeldung, Begleitpflicht, Listen prüfen
3. **Überwachung**: Video, Protokolle, Alarm
4. **Sicherheitszonen**: Empfang → Technik → Serverraum
5. **Notfallzugang**: Feuerwehr, Stromausfall, Schlüsselkasten
6. **Schulung**: niemanden ohne Anmeldung mitnehmen
Bei Videoüberwachung immer Datenschutz und Betriebsrat einbinden.
## Infrastruktur
USV, Netzersatzanlage, Klimatisierung, Brandfrüherkennung, Löschanlage, Brandabschnitte
## Cloud: dafür und dagegen
| dafür | dagegen |
| keine eigene Hardware nötig | Abhängigkeit vom Anbieter (Vendor-Lock-in) |
| flexibel skalierbar | Ausfall bei Internet- oder Anbieterstörung |
| Redundanz, Zertifikate des Anbieters | Zugriff durch Dritte oder Behörden (CLOUD Act) |
| Hilfe bei Compliance | laufende Kosten, Wechsel ist aufwendig |
**Modelle**: IaaS (Infrastruktur), PaaS (Plattform), SaaS (Software). Es gilt die **geteilte Verantwortung**: Für Daten und Zugriffsrechte bleibt der Kunde zuständig.`,
  karten: [
    ['Was unterscheidet Zutritt, Zugang und Zugriff?', 'Zutritt: in den Raum. Zugang: an das System. Zugriff: auf die Daten.'],
    ['Was ist Piggybacking oder Tailgating?', 'Eine unbefugte Person geht zusammen mit einer berechtigten durch die Tür.'],
    ['Was ist eine Vereinzelungsanlage?', 'Schleuse oder Drehkreuz, das immer nur eine Person durchlässt.'],
    ['Nenne sechs Bausteine eines Zutrittskonzepts.', 'Physische Kontrolle, organisatorische Regeln, Überwachung und Protokolle, Sicherheitszonen, Notfallzugänge, Schulung.'],
    ['Nenne drei Argumente für die Public Cloud.', 'Keine Investition in Hardware, flexible Skalierung, Redundanz und Zertifizierungen des Anbieters.'],
    ['Nenne drei Argumente gegen die Public Cloud.', 'Vendor-Lock-in, Abhängigkeit von Internet und Anbieter, möglicher Zugriff durch Dritte oder Behörden.'],
    ['Was ist Vendor-Lock-in?', 'Starke Bindung an einen Anbieter, z. B. durch eigene Datenformate. Ein Wechsel wird teuer und kompliziert.'],
    ['Was unterscheidet IaaS, PaaS und SaaS?', 'IaaS: Server und Netz gemietet. PaaS: fertige Plattform für eigene Anwendungen. SaaS: fertige Software.'],
    ['Was bedeutet geteilte Verantwortung in der Cloud?', 'Der Anbieter schützt die Cloud-Infrastruktur. Der Kunde bleibt für Daten, Konten und Konfiguration zuständig.'],
    ['Wozu dient eine USV?', 'Sie überbrückt Stromausfälle sofort, bis die Netzersatzanlage läuft oder Systeme sauber herunterfahren.'],
  ],
  mc: [
    ['Eine Person hält einer fremden Person mit Paketen die Tür zum Rechenzentrum auf. Was verhindert das am besten?', ['+Vereinzelungsanlage', 'Firewall', 'Längere Passwörter', 'Notstromaggregat'], 'Die Schleuse lässt nur eine Person nach der anderen durch.'],
    ['Die Anmeldung am Server mit Benutzername und Passwort ist …', ['+Zugang', 'Zutritt', 'Zugriff', 'Zustand'], 'Zutritt betrifft Räume, Zugriff betrifft Daten.'],
    ['Ihr nutzt E-Mail und Office als fertigen Dienst im Browser. Welches Modell ist das?', ['+SaaS', 'IaaS', 'PaaS', 'On-Premises'], 'Software as a Service: Der Anbieter betreibt alles bis zur Anwendung.'],
    ['Wie verringert man Vendor-Lock-in?', ['+Offene Standards nutzen', '+Exit-Klauseln vereinbaren', 'Eigene Datenformate des Anbieters nutzen', 'Dokumentation beim Anbieter lassen'], 'Wichtig sind Datenportabilität und eigene Dokumentation. Mehrere Antworten sind richtig.'],
    ['Wer ist bei SaaS für die Zugriffsrechte der Mitarbeitenden verantwortlich?', ['+Der Kunde', 'Der Cloudanbieter', 'Der Internetprovider', 'Das BSI'], 'Daten und Berechtigungen bleiben immer Aufgabe des Kunden.'],
    ['Was gehört zu einem Notfallzugang?', ['+Dokumentierter Schlüsselkasten und geregelter Feuerwehrzugang', 'Offene Türen nach Feierabend', 'Generalschlüssel für alle', 'Verzicht auf Protokolle'], 'Auch im Notfall muss nachvollziehbar sein, wer im Raum war.'],
  ],
  offen: [
    ['Erläutere vier Maßnahmen eines Zutrittskonzepts für ein Rechenzentrum.', ['Mehrstufige Kontrolle: Karte, PIN und Biometrie, damit eine verlorene Karte allein nicht reicht', 'Vereinzelungsanlage: verhindert, dass Unbefugte mitlaufen', 'Sicherheitszonen: Besucher kommen nur bis zum Empfang, der Serverraum ist die innerste Zone', 'Protokollierung und Video: Zutritte sind nachvollziehbar, Alarm bei Fehlversuchen', 'Besucherregelung: Anmeldung, Ausweis, Begleitpflicht']],
    ['Erläutere je zwei Sicherheitsargumente für und gegen den Wechsel in die Public Cloud.', ['Dafür: Redundanz über mehrere Rechenzentren erhöht die Verfügbarkeit', 'Dafür: Anbieter haben zertifizierte Sicherheitsprozesse und Fachpersonal', 'Dagegen: Ausfall von Internet oder Anbieter legt Prozesse lahm', 'Dagegen: Kontrolle über Daten sinkt, Behördenzugriff aus Drittstaaten möglich']],
  ],
});

PV.thema({
  id: 'speicher', teil: 1, titel: 'Speicher, RAID & Backup', vorjahr: 0,
  text: `
## Speichersysteme
| System | Merkmal |
| DAS | direkt am Rechner |
| NAS | Dateien über das Netz (SMB, NFS) |
| SAN | Blöcke für Server, schnell und teuer |
| Object Storage | Objekte mit Metadaten (S3) |
## RAID
| RAID | Mind. | Ausfall erlaubt | Nutzbar |
| 0 | 2 | 0 | n |
| 1 | 2 | 1 | n ÷ 2 |
| 5 | 3 | 1 | n − 1 |
| 6 | 4 | 2 | n − 2 |
| 10 | 4 | 1 je Spiegelpaar | n ÷ 2 |
> **RAID ersetzt kein Backup.** Es hilft nur gegen Laufwerksausfall, nicht gegen Löschen, Ransomware oder Brand.
## Backup-Arten
- **Voll**: alles, einfacher Restore
- **Differenziell**: Änderungen seit dem letzten Vollbackup. Restore: Voll + letztes Differenzielles
- **Inkrementell**: Änderungen seit der letzten Sicherung. Restore: ganze Kette nötig
## 3-2-1-1-0
3 Kopien, 2 Medien, 1 außer Haus, 1 offline oder unveränderlich, 0 Fehler beim Restore-Test
## Großvater-Vater-Sohn
4 Söhne (Mo–Do) + 4 Väter (Fr) + 12 Großväter (Monate) = **20 Medien**
## Wachstum
Endwert = Anfangswert × (1 + p)ⁿ. Beispiel: 38 TB × 1,25³ ≈ 74,2 TB`,
  karten: [
    ['Was unterscheidet NAS und SAN?', 'NAS stellt Dateien über das Netz bereit. SAN stellt Servern Blockspeicher bereit.'],
    ['Wie viele Laufwerke dürfen bei RAID 5 und RAID 6 ausfallen?', 'RAID 5: eines. RAID 6: zwei.'],
    ['Wie viel Kapazität ist bei RAID 5 und RAID 6 nutzbar?', 'RAID 5: (n − 1) × Laufwerksgröße. RAID 6: (n − 2) × Laufwerksgröße.'],
    ['Warum ersetzt RAID kein Backup?', 'RAID schützt nur vor Laufwerksausfall. Löschen, Ransomware oder Brand treffen alle Laufwerke zugleich.'],
    ['Was unterscheidet inkrementelles und differenzielles Backup?', 'Inkrementell: Änderungen seit der letzten Sicherung. Differenziell: Änderungen seit dem letzten Vollbackup.'],
    ['Was besagt die 3-2-1-Regel?', 'Drei Kopien, auf zwei verschiedenen Medien, eine davon außer Haus.'],
    ['Wofür stehen 1 und 0 in 3-2-1-1-0?', 'Eine Kopie offline oder unveränderlich und null Fehler beim Wiederherstellungstest.'],
    ['Warum braucht Großvater-Vater-Sohn 20 Medien?', '4 Söhne (Mo–Do), 4 Väter (Freitage) und 12 Großväter (Monate).'],
    ['Was ist eine LUN?', 'Eine virtuelle Festplatte, die ein Speichersystem einem Server per iSCSI oder Fibre Channel bereitstellt.'],
    ['Was ist eine Hot Spare?', 'Ein Ersatzlaufwerk, das schon eingebaut ist und bei einem Ausfall automatisch einspringt.'],
    ['Warum hilft Synchronisation nicht gegen Ransomware?', 'Die verschlüsselten Dateien werden auf alle Kopien übertragen.'],
  ],
  mc: [
    ['Sechs Laufwerke à 4 TB in RAID 6: Wie viel ist nutzbar?', ['+16 TB', '20 TB', '24 TB', '12 TB'], '(6 − 2) × 4 TB = 16 TB.'],
    ['Vollbackup am Sonntag, täglich differenziell, Ausfall am Donnerstagmorgen. Was brauchst du?', ['+Sonntag und Mittwoch', 'Sonntag bis Mittwoch, alle', 'Nur Mittwoch', 'Nur Sonntag'], 'Differenziell enthält alle Änderungen seit dem Vollbackup.'],
    ['Gleiche Lage, aber inkrementell. Was brauchst du?', ['+Sonntag, Montag, Dienstag und Mittwoch', 'Sonntag und Mittwoch', 'Nur Mittwoch', 'Nur Sonntag'], 'Bei inkrementell ist die ganze Kette nötig.'],
    ['Was zählt bei der 3-2-1-Regel als eigene Kopie?', ['+Backup-Band im Bankschließfach', 'RAID-Spiegel', 'Snapshot auf demselben NAS', 'Papierkorb'], 'RAID und Snapshots liegen im selben Gerät.'],
    ['Welcher Speicher passt zu virtuellen Maschinen mit hoher Last?', ['+SAN oder iSCSI-LUN', 'USB-Festplatte', 'DVD-Archiv', 'SMB-Freigabe für Fotos'], 'VMs brauchen schnellen Blockzugriff.'],
    ['20 TB wachsen jährlich um 10 %. Wie viel sind es nach 2 Jahren?', ['+24,2 TB', '24 TB', '22 TB', '26,6 TB'], '20 × 1,1² = 24,2 TB.'],
  ],
  offen: [
    ['Plane ein Backupkonzept für ein Büro mit 40 Mitarbeitenden.', ['RPO und RTO mit der Leitung festlegen', 'Wöchentlich voll, täglich inkrementell oder differenziell', '3-2-1-1-0: lokales Backup-System, Kopie außer Haus, eine Kopie unveränderlich', 'Sicherungen verschlüsseln und Zugriff begrenzen', 'Restore regelmäßig testen und dokumentieren']],
    ['Vergleiche RAID 5 und RAID 6 für acht große Festplatten.', ['RAID 5: 7 Laufwerke nutzbar, ein Ausfall erlaubt', 'RAID 6: 6 Laufwerke nutzbar, zwei Ausfälle erlaubt', 'Rebuild großer HDDs dauert Tage, ein zweiter Fehler wäre bei RAID 5 fatal', 'Empfehlung: RAID 6, zusätzlich Backup']],
  ],
});
