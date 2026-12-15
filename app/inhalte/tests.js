'use strict';
/* Textaufgaben wie in der schriftlichen Prüfung. Unternehmen und Situationen sind erfunden.
   bewertung: [[Bezeichnung, Punkte], …] – danach bewertest du dich selbst. n(6, 3, 'Maßnahme') = sechs Zeilen à 3 Punkte. */
(function () {
  const n = (anzahl, punkte, name) => Array.from({ length: anzahl }, (_, i) => [`${name} ${i + 1}`, punkte]);

  PV.test({
    id: 'is-a', teil: 1, titel: 'Informationssicherheit A', minuten: 120,
    untertitel: 'Neuer Standort: Anforderungen, Schutzbedarf, Schulung, Tests',
    situation: `Die **Nordhafen Kliniken gGmbH** betreibt fünf Krankenhäuser mit rund 3.200 Beschäftigten. In den nächsten zwölf Monaten entsteht ein ambulantes Gesundheitszentrum mit 90 Arbeitsplätzen. Dort werden Termine, Befunde und Abrechnungen digital verarbeitet. Das Zentrum wird an das Kliniknetz angebunden.

Der IT-Dienstleister **Kranich Systems GmbH** liefert Netzwerk und Hardware. Du bist bei Kranich Systems für die Informationssicherheit im Projekt zuständig.`,
    aufgaben: [
      { titel: 'Umfeldanalyse', text: 'a) Nenne fünf Kategorien deiner Umfeldanalyse. (5 Punkte)\n\nb) Beschreibe zu jeder Kategorie zwei Aspekte, die du für das Gesundheitszentrum untersuchst. (20 Punkte)',
        loesung: ['Wirtschaftlich: Projektbudget und Fördermittel; Preissteigerungen bei Hardware', 'Organisatorisch: Personalbedarf und Stellenprofile; Zuständigkeiten zwischen Klinik und Dienstleister', 'Technisch: geforderte Verfügbarkeit der Praxissysteme; Stromversorgung mit USV', 'Rechtlich: DSGVO mit Gesundheitsdaten nach Art. 9; NIS-2-Pflichten', 'Ökologisch: Energieverbrauch der Technik; Wiederverwendung und Entsorgung alter Geräte'],
        bewertung: [['a) Fünf Kategorien genannt', 5], ...n(5, 4, 'b) Zwei Aspekte zu Kategorie')] },
      { titel: 'Datenschutz und Datensicherheit', text: 'Erläutere sechs Anforderungen, mit denen das Gesundheitszentrum Datenschutz und Datensicherheit gewährleistet. (18 Punkte)',
        loesung: ['Verschlüsselte Übertragung zwischen Zentrum und Klinik, damit Befunde nicht mitgelesen werden', 'Mehr-Faktor-Anmeldung für das Personal, damit gestohlene Passwörter nicht reichen', 'Rollen- und Rechtekonzept: Empfang sieht Termine, aber keine Befunde', 'Verschlüsselte Speicherung, damit gestohlene Datenträger wertlos sind', 'Updates und Patchmanagement, um bekannte Lücken zu schließen', 'Redundante Systeme und getestete Backups gegen Datenverlust', 'Zutrittsregelung für Technikräume', 'Schulung des Personals zu Phishing und Schweigepflicht'],
        bewertung: n(6, 3, 'Anforderung') },
      { titel: 'Schutzbedarfsfeststellung', text: 'Lege für die drei Datenarten\n\n- Terminkalender der Praxis\n- Befunde der Patienten\n- Zugangsdaten der Administratoren\n\nden Schutzbedarf für Vertraulichkeit, Integrität und Verfügbarkeit fest und begründe ihn. (18 Punkte)',
        loesung: ['Termine – Vertraulichkeit hoch: Schon der Termin verrät etwas über die Gesundheit', 'Termine – Integrität normal: Fehler stören den Ablauf, lassen sich aber klären', 'Termine – Verfügbarkeit hoch: Ohne Kalender steht der Praxisbetrieb', 'Befunde – Vertraulichkeit sehr hoch: besondere Kategorie nach Art. 9 DSGVO', 'Befunde – Integrität sehr hoch: Falsche Werte können zu falscher Behandlung führen', 'Befunde – Verfügbarkeit hoch: Für die Behandlung nötig, kurzfristig überbrückbar', 'Admin-Zugang – Vertraulichkeit sehr hoch: Zugriff auf alle Systeme möglich', 'Admin-Zugang – Integrität sehr hoch: Manipulierte Konten schaffen Hintertüren', 'Admin-Zugang – Verfügbarkeit hoch: Ohne Anmeldung keine Störungsbehebung', 'Andere Stufen sind richtig, wenn die Begründung passt'],
        bewertung: [['Termine: 3 Schutzziele mit Begründung', 6], ['Befunde: 3 Schutzziele mit Begründung', 6], ['Admin-Zugang: 3 Schutzziele mit Begründung', 6]] },
      { titel: 'Schulungsplan', text: 'Erläutere sechs fachliche Inhalte eines Schulungsplans für die neue Belegschaft. (18 Punkte)',
        loesung: ['Grundlagen: Schutzziele, typische Bedrohungen, Mensch als Risikofaktor', 'Passwörter und MFA: lange Passwörter, Passwortmanager, keine geteilten Konten', 'Phishing: verdächtige Mails erkennen, mit Simulation üben', 'Datenschutz: Umgang mit Patientendaten, Meldepflichten', 'Geräte: Bildschirm sperren, Verlust melden, keine privaten USB-Sticks', 'Vorfälle: Wen rufe ich an, was tue ich sofort?'],
        bewertung: n(6, 3, 'Inhalt') },
      { titel: 'Funktionstests', text: 'Erläutere für sieben Funktionstests der Infrastruktur jeweils Ziel, Inhalt und erwartetes Ergebnis. (21 Punkte)',
        loesung: ['Konnektivität: Standort erreichbar – Ping, Traceroute, VLAN – kein Paketverlust', 'VPN: Tunnel sicher und stabil – Aufbau, Leitungsausfall – Daten verschlüsselt, Umschaltung klappt', 'Anmeldung: Rechte korrekt – Testkonten je Rolle – nur erlaubte Zugriffe', 'DHCP/DNS: Adressen und Namen – neue Geräte anschließen – richtige Adresse, Namen werden aufgelöst', 'Firewall: Regeln greifen – Portscan – nur freigegebene Dienste offen', 'Backup: Wiederherstellung – Testdaten zurückspielen – vollständig, innerhalb der RTO', 'Last: Spitzen aushalten – 90 Nutzer simulieren – Antwortzeiten im Rahmen', 'Stromausfall: USV übernimmt – Netzspannung trennen – kein Ausfall'],
        bewertung: n(7, 3, 'Test (Ziel, Inhalt, Ergebnis)') },
    ],
  });

  PV.test({
    id: 'is-b', teil: 1, titel: 'Informationssicherheit B', minuten: 120,
    untertitel: 'Notfallplan, Cloud, Zutritt, ISMS, Projektrisiken',
    situation: `Die **Albtal Energie AG** versorgt 240.000 Haushalte mit Strom und Wärme. Das alte Rechenzentrum im Keller der Verwaltung soll durch einen Neubau ersetzt werden. Gleichzeitig prüft der Vorstand, Teile der IT in eine Public Cloud zu verlagern.

Du unterstützt als Fachkraft für Informationssicherheit die Projektleitung.`,
    aufgaben: [
      { titel: 'Notfallplan', text: 'Erläutere sieben Inhalte eines Notfallplans nach BSI-Vorgaben. (21 Punkte)',
        loesung: ['Notfallvorsorge: Gefahren wie Stromausfall und Cyberangriff analysieren, vorbeugen', 'Notfallhandbuch: zentrale Anweisungen, aktuell und auch ausgedruckt', 'Geschäftsfortführungspläne: Notbetrieb kritischer Prozesse, z. B. Netzleitstelle am Ersatzstandort', 'Wiederanlaufpläne: Reihenfolge und Verantwortliche je System', 'Alarmierung und Kommunikation: Eskalation, Behörden, Presse', 'Dokumentation und Nachbereitung: Entscheidungen festhalten, Lessons Learned', 'Übungen und Schulungen: regelmäßig testen, Rollen trainieren'],
        bewertung: n(7, 3, 'Inhalt') },
      { titel: 'Cloud: ja oder nein?', text: 'Erläutere aus Sicht der Sicherheit je drei Aspekte, die für und gegen den Umstieg auf eine Public Cloud sprechen. (18 Punkte)',
        loesung: ['Dafür: Redundanz über mehrere Rechenzentren', 'Dafür: zertifizierte Sicherheitsmaßnahmen und Fachpersonal des Anbieters', 'Dafür: schnelle Skalierung, z. B. gegen Lastspitzen', 'Dagegen: Abhängigkeit vom Anbieter, Wechsel teuer', 'Dagegen: Ausfall von Internet oder Anbieter legt Prozesse lahm', 'Dagegen: Zugriff durch Dritte oder Behörden aus Drittstaaten, weniger Kontrolle'],
        bewertung: [...n(3, 3, 'Dafür'), ...n(3, 3, 'Dagegen')] },
      { titel: 'Zutrittskonzept', text: 'Erläutere sechs Maßnahmen eines Zutrittskonzepts für das neue Rechenzentrum. (18 Punkte)',
        loesung: ['Mehrstufige Kontrolle mit Karte, PIN und Biometrie', 'Vereinzelungsanlage gegen Mitlaufen', 'Sicherheitszonen vom Empfang bis zum Serverraum', 'Besucherregelung: Anmeldung, Ausweis, Begleitung', 'Video und Protokolle, mit Datenschutz und Betriebsrat abgestimmt', 'Notfallzugang für Feuerwehr und bei Stromausfall', 'Regelmäßige Prüfung der Berechtigungen, Entzug beim Austritt', 'Schulung: niemanden ohne Anmeldung mitnehmen'],
        bewertung: n(6, 3, 'Maßnahme') },
      { titel: 'ISMS-Dokument', text: 'Für den Zutrittsschutz ist ein ISMS-Dokument nötig. Nenne sechs Themenbereiche und beschreibe je mögliche Inhalte. (18 Punkte)',
        loesung: ['Ziele und Geltungsbereich: Schutzbedarf, betroffene Räume', 'Risikobewertung: unbefugter Zutritt, Sabotage, nach Wahrscheinlichkeit und Schaden', 'Zutrittsregelungen: Rollen, Antrag, Genehmigung, Entzug', 'Technische Maßnahmen: Schleuse, MFA, Video, Alarm', 'Dokumentation: Protokolle, Nachweise für Audits', 'Kontrolle und Verbesserung: interne Audits, Auswertung, PDCA'],
        bewertung: n(6, 3, 'Themenbereich mit Inhalt') },
      { titel: 'Projektrisiken', text: 'a) Identifiziere fünf Risiken des Rechenzentrums-Neubaus. (5 Punkte)\n\nb) Nenne zu jedem Risiko Ursache und Auswirkung. (10 Punkte)\n\nc) Beschreibe zu jedem Risiko eine Gegenmaßnahme. (10 Punkte)',
        loesung: ['Lieferverzug – Engpass beim Hersteller – Inbetriebnahme verschiebt sich – früh bestellen, Zweitlieferant', 'Anbindung fehlt – Provider verlegt Leitung zu spät – kein Testbetrieb – früh beauftragen, 5G als Ersatz', 'Bau verzögert sich – Vorleistungen fehlen – IT kann nicht installieren – gemeinsamer Terminplan, Eskalation', 'Compliance-Mangel – NIS-2-Anforderungen übersehen – Nachbesserung, Bußgeld – ISB ab der Planung beteiligen', 'Abhängigkeit vom Dienstleister – Wissen liegt nur dort – hohe Kosten, Verzug – eigene Dokumentation, Exit-Klausel'],
        bewertung: [['a) Fünf Risiken', 5], ...n(5, 2, 'b) Ursache und Auswirkung zu Risiko'), ...n(5, 2, 'c) Gegenmaßnahme zu Risiko')] },
    ],
  });

  PV.test({
    id: 'is-c', teil: 1, titel: 'Informationssicherheit C', minuten: 120,
    untertitel: 'Themen aus deinen Mitschriften, die 2026 nicht direkt drankamen',
    situation: `Die **Feinwerk Lenz GmbH** fertigt mit 180 Beschäftigten Bauteile für die Medizintechnik. Am Montagmorgen sind mehrere Server verschlüsselt, auf den Bildschirmen steht eine Lösegeldforderung. Die Produktion steht.

Das einzige Backup-System ist dauerhaft mit dem Netz verbunden. Eine Sekretärin hatte am Freitag den Anhang einer angeblichen Rechnung geöffnet. Alle Beschäftigten arbeiten mit Administratorrechten. Ein zweiter Standort ist per VPN angebunden.

Du wirst als ISB hinzugezogen.`,
    aufgaben: [
      { titel: 'Incident Response', text: 'Entwickle eine fünfstufige Incident-Response-Strategie für die Feinwerk Lenz GmbH. Beschreibe zu jeder Stufe konkrete Schritte. (20 Punkte)',
        loesung: ['Vorbereitung: Notfallteam, Kontaktliste, Handbuch und Übungen festlegen, auch für die Zukunft', 'Erkennung und Analyse: betroffene Server erfassen, Weg über den Anhang klären, Priorität bestimmen', 'Eindämmung: Server und VPN trennen, nicht ausschalten, Beweise sichern', 'Beseitigung: Systeme neu aufsetzen, Lücke schließen, alle Passwörter ändern', 'Wiederherstellung: sauberes Backup prüfen, Produktion zuerst, danach Lessons Learned'],
        bewertung: n(5, 4, 'Stufe') },
      { titel: 'Sofortmaßnahmen und Meldungen', text: 'a) Begründe, warum betroffene Server vom Netz getrennt, aber nicht ausgeschaltet werden. (4 Punkte)\n\nb) Nenne vier Stellen, die zu informieren sind, und begründe kurz. (8 Punkte)',
        loesung: ['a) Trennen stoppt die Ausbreitung', 'a) Der Arbeitsspeicher bleibt erhalten und liefert Spuren', 'b) Geschäftsleitung: entscheidet und trägt die Verantwortung', 'b) Datenschutzbeauftragte und Aufsichtsbehörde: 72 Stunden bei betroffenen Personendaten', 'b) Polizei (ZAC): Strafanzeige', 'b) Cyberversicherung oder Kunden: vertragliche Pflichten', 'b) BSI: Pflicht, falls das Unternehmen unter NIS-2 fällt'],
        bewertung: [['a) Ausbreitung stoppen', 2], ['a) Beweise im RAM erhalten', 2], ...n(4, 2, 'b) Stelle mit Begründung')] },
      { titel: 'Risikobewertung', text: 'Bewerte vier Schwachstellen der Feinwerk Lenz GmbH mit R = W × S (Stufen 1 bis 3). Begründe W und S, ordne die Risikoklasse zu und bilde eine Rangfolge. (20 Punkte)',
        loesung: ['Administratorrechte für alle: W 3 × S 3 = 9, hoch – Gelegenheit besteht ständig, Schaden am ganzen System', 'Backup dauerhaft am Netz: W 3 × S 3 = 9, hoch – wird mitverschlüsselt, Ausfall länger als ein Tag', 'Fehlende Schulung: W 3 × S 3 = 9, hoch – ist gerade eingetreten', 'VPN ohne Segmentierung: W 2 × S 3 = 6, hoch – braucht einen Anlass, betrifft beide Standorte', 'Rangfolge: höheres R zuerst, bei Gleichstand höherer Schaden, sonst begründen', 'Andere Werte sind richtig, wenn Begründung und Rechnung passen'],
        bewertung: [...n(4, 4, 'Schwachstelle: W, S, R und Klasse begründet'), ['Rangfolge begründet', 4]] },
      { titel: 'Backupkonzept', text: 'Entwickle ein Backupkonzept, das einen solchen Vorfall übersteht. Gehe auf RPO und RTO, Sicherungsarten, die 3-2-1-1-0-Regel und Tests ein. (20 Punkte)',
        loesung: ['RPO und RTO je Prozess festlegen, z. B. Produktion RPO 4 h, RTO 8 h', 'Wöchentlich Vollbackup, dazwischen inkrementell oder differenziell, mit Begründung', '3 Kopien, 2 Medien, 1 außer Haus', '1 Kopie offline oder unveränderlich, getrennte Zugangsdaten', '0 Fehler: regelmäßige Restore-Tests mit Protokoll'],
        bewertung: [['RPO und RTO mit Werten', 4], ['Sicherungsarten begründet', 4], ['3-2-1 angewendet', 4], ['Offline oder unveränderlich', 4], ['Restore-Tests', 4]] },
      { titel: 'Zugriffsschutz und IT-Grundschutz', text: 'a) Erläutere drei Maßnahmen, um die Administratorrechte in den Griff zu bekommen. (9 Punkte)\n\nb) Nenne die sieben Schritte der Standard-Absicherung nach BSI 200-2 in der richtigen Reihenfolge. (7 Punkte)\n\nc) Nenne und begründe die passende Absicherungsart für einen schnellen Einstieg. (3 Punkte)',
        loesung: ['a) Minimale Rechte: normale Konten für die tägliche Arbeit', 'a) Getrennte, persönliche Admin-Konten mit MFA', 'a) Rollen- und Rechtekonzept, regelmäßig prüfen und protokollieren', 'b) Initiierung, Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, Grundschutz-Check, Risikoanalyse, Umsetzung und Verbesserung', 'c) Basis-Absicherung: wichtigste Anforderungen schnell und flächendeckend'],
        bewertung: [...n(3, 3, 'a) Maßnahme'), ['b) Sieben Schritte in Reihenfolge', 7], ['c) Absicherungsart mit Begründung', 3]] },
      { titel: 'VPN', text: 'Erläutere drei Punkte, die bei der VPN-Anbindung des zweiten Standorts zu beachten sind. (9 Punkte)',
        loesung: ['Tunnelmodus mit IPsec oder WireGuard, aktuelle Kryptografie', 'Unterschiedliche IP-Netze und Routen in beide Richtungen', 'Firewall am Tunnel: nur nötige Dienste, damit sich Schadsoftware nicht ausbreitet', 'Private Schlüssel bleiben auf dem jeweiligen Gerät'],
        bewertung: n(3, 3, 'Punkt') },
    ],
  });

  PV.test({
    id: 'hf-en', teil: 2, titel: 'IT-Handlungsfelder A (English)', minuten: 120,
    untertitel: 'Englische Aufgabenstellung, wie in der echten Prüfung üblich',
    situation: `**Brightfield Foods AG** is a food producer based in Hanover with 1,100 employees. It has recently acquired **Lakeshore Snacks Ltd** in Toronto, Canada, with 140 employees. The Toronto site is to be integrated into the corporate network within nine months. A test kitchen for students of a partner university will be built at the same time, co-funded by a regional development agency.

You have been assigned to manage the integration project.

*Du darfst auf Deutsch oder Englisch antworten. Kläre vor der Prüfung mit deiner IHK, welche Sprache für die Antworten verlangt ist.*`,
    aufgaben: [
      { titel: 'Stakeholders', text: 'Describe the potential expectations and concerns of the following stakeholders: board of directors, works council, employees in Toronto, students, development agency. (20 points)',
        loesung: ['Board: fast integration, new customers / budget and schedule overruns', 'Works council: safe jobs, fair conditions / monitoring, unclear data protection rules', 'Employees in Toronto: job security, development / job cuts, high workload', 'Students: practical experience, exchange / bureaucracy, use as cheap labour', 'Development agency: visible results, proof of spending / misuse of funds, damage to its image'],
        bewertung: n(5, 4, 'Stakeholder: expectation and concern') },
      { titel: 'Process model', text: 'a) Explain a suitable process model and justify your decision. (5 points)\n\nb) Explain five consecutive work packages. (15 points)',
        loesung: ['a) Waterfall: requirements and order are fixed, clear milestones, easy to control budget and time', 'b) 1. Record the existing infrastructure', 'b) 2. Analyse applications and data', 'b) 3. Design network, VPN and access rights', 'b) 4. Set up and test in a pilot environment', 'b) 5. Migrate, accept and document'],
        bewertung: [['a) Model explained and justified', 5], ...n(5, 3, 'b) Work package')] },
      { titel: 'Process analysis', text: 'a) Identify five people or roles in Toronto who should take part in the process analysis. (5 points)\n\nb) Explain five goals of the analysis. (15 points)',
        loesung: ['a) Site manager, quality manager, heads of department, data protection officer, IT security officer', 'b) Check whether processes match the quality manual', 'b) Check whether documented processes are followed in practice', 'b) Complete missing documentation', 'b) Review the results of earlier audits', 'b) Find duplicate work and potential for improvement'],
        bewertung: [['a) Five roles', 5], ...n(5, 3, 'b) Goal')] },
      { titel: 'Change process', text: 'A second internet provider is needed for redundancy. List the steps of a change process from the request to the end, including the decision points. (16 points)',
        loesung: ['1. Receive the RFC and start the process', '2. Check authorisation – if no: reject', '3. Emergency? – if yes: emergency process', '4. Assess the impact', '5. Alternatives available? – if yes: use the alternative', '6. Minor change? – if no: obtain approval', '7. Plan and carry out the change', '8. Evaluate the change and close'],
        bewertung: n(8, 2, 'Step') },
      { titel: 'Data protection', text: 'Explain four data protection aspects of connecting the test kitchen network to the corporate network. (12 points)',
        loesung: ['Students are not employees: separate accounts and networks', 'Purpose limitation: student data must not be used for company purposes and vice versa', 'National law: GDPR and Canadian rules both have to be checked', 'Technical and organisational measures: segmentation, access rights, logging'],
        bewertung: n(4, 3, 'Aspect') },
      { titel: 'Communication plan', text: 'Develop a communication plan for the board of directors, the works council, the employees and the development agency. State sender, frequency and content. (12 points)',
        loesung: ['Board: project manager, weekly, progress, key figures, forecast', 'Works council: project manager, every two weeks, progress and planned changes', 'Employees: project manager and HR, monthly, status and next steps', 'Development agency: project manager, monthly, progress and use of funds'],
        bewertung: n(4, 3, 'Stakeholder: sender, frequency, content') },
    ],
  });

  PV.test({
    id: 'hf-de', teil: 2, titel: 'IT-Handlungsfelder B', minuten: 120,
    untertitel: 'Earned Value, Lastenheft, Risiken, Nutzwertanalyse, SLA',
    situation: `Die **Stadtwerk Möbel GmbH** betreibt 14 Einrichtungshäuser und eröffnet ein neues Zentrallager mit eigener IT. Das Projekt läuft acht Monate, das Budget (BAC) beträgt **2.400.000 €**. Du leitest das IT-Teilprojekt und berichtest an den CIO.

Stand am Ende des vierten Monats: **EV = 960.000 €**, **AC = 1.200.000 €**, **PV = 1.280.000 €**.`,
    aufgaben: [
      { titel: 'Statusbericht', text: 'a) Berechne CPI, SPI, CV, SV und PC. (10 Punkte)\n\nb) Beschreibe fünf weitere Inhalte deines Statusberichts. (10 Punkte)',
        loesung: ['a) CPI = 960.000 ÷ 1.200.000 = 0,8', 'a) SPI = 960.000 ÷ 1.280.000 = 0,75', 'a) CV = 960.000 − 1.200.000 = −240.000 €', 'a) SV = 960.000 − 1.280.000 = −320.000 €', 'a) PC = 960.000 ÷ 2.400.000 = 40 %', 'b) Fortschritte, Blockaden, eingetretene und erwartete Risiken, Changes, Ausblick'],
        bewertung: [['a) CPI', 2], ['a) SPI', 2], ['a) CV', 2], ['a) SV', 2], ['a) PC', 2], ...n(5, 2, 'b) Inhalt')] },
      { titel: 'Lastenheft', text: 'Beschreibe fünf Gliederungspunkte des Lastenhefts für die Lager-IT. (10 Punkte)',
        loesung: ['Ausgangssituation und Ziel: warum das Lager gebaut wird', 'Anforderungen: z. B. WLAN in der ganzen Halle, 99,9 % Verfügbarkeit', 'Rahmenbedingungen: Normen, Datenschutz, Brandschutz', 'Termine, Zuständigkeiten, Mitwirkungspflichten', 'Abnahmekriterien: wann gilt die Leistung als erbracht', 'Vertragskonditionen: Gewährleistung, Zahlung'],
        bewertung: n(5, 2, 'Gliederungspunkt') },
      { titel: 'Risikosequenzen', text: 'Beschreibe fünf Projektrisiken jeweils mit Ereignis, Ursache und Auswirkung. (15 Punkte)',
        loesung: ['Hardware fehlt – Lieferengpass – Start verschiebt sich', 'Schlüsselperson fällt aus – Krankheit – Entscheidungen und Arbeiten stocken', 'Genehmigung fehlt – Antrag zu spät – Lager darf nicht öffnen', 'Lieferant fällt aus – Insolvenz – neue Ausschreibung, Mehrkosten', 'Zu wenig Personal – kaum Bewerbungen – Support nicht besetzt'],
        bewertung: n(5, 3, 'Risiko (Ereignis, Ursache, Auswirkung)') },
      { titel: 'Nutzwertanalyse', text: 'Ein zweiter Internetanbieter wird ausgewählt.\n\na) Beschreibe fünf objektiv bewertbare Kriterien. (10 Punkte)\n\nb) Ermittle die Bedeutung der Kriterien mit einem paarweisen Vergleich. (10 Punkte)',
        loesung: ['a) Verfügbarkeit in Prozent', 'a) Bandbreite in Mbit/s', 'a) Wiederherstellungszeit in Stunden', 'a) Gesamtkosten über drei Jahre', 'a) Anzahl Referenzkunden', 'b) Jedes Kriterium mit jedem vergleichen: 10 Vergleiche bei fünf Kriterien', 'b) 2 = wichtiger, 1 = gleich, 0 = unwichtiger, die Gesamtsumme ist 20', 'b) Beispiel: Verfügbarkeit 7, Kosten 5, Wiederherstellung 4, Bandbreite 3, Referenzen 1', 'b) Rangfolge nennen und kurz begründen'],
        bewertung: [...n(5, 2, 'a) Kriterium'), ['b) Vergleich vollständig', 6], ['b) Summen und Rangfolge', 4]] },
      { titel: 'Support: intern oder extern?', text: 'Die Stellen im IT-Support sind noch nicht besetzt.\n\na) Vergleiche „verspäteter interner Support“ und „sofortiger externer Support“ anhand von drei Kriterien. (12 Punkte)\n\nb) Gib eine begründete Empfehlung. (3 Punkte)',
        loesung: ['a) Kosten: intern Ausfallkosten bis zum Start, extern laufende Vertragskosten', 'a) Passgenauigkeit: intern auf das Unternehmen zugeschnitten, extern standardisiert', 'a) Reaktionszeit: intern direkt, extern nach SLA', 'b) Zum Beispiel extern für sechs Monate, mit Übergabe an das interne Team'],
        bewertung: [...n(3, 4, 'a) Kriterium für beide Optionen'), ['b) Empfehlung begründet', 3]] },
      { titel: 'SLA', text: 'a) Nenne fünf Inhalte eines SLA. (5 Punkte)\n\nb) Erläutere fünf Dienstleistungen, die du per SLA absicherst. (15 Punkte)',
        loesung: ['a) Leistungsumfang, Servicezeiten, Reaktionszeit, Verfügbarkeit, Vertragsstrafen', 'b) User-Support: First- und Second-Level, z. B. Reaktion in 30 Minuten', 'b) Serverbetrieb: Überwachung und garantierte Verfügbarkeit', 'b) Netzwerkmanagement: Störungen an WLAN und Switches beheben', 'b) Patchmanagement: kritische Updates innerhalb fester Frist', 'b) Backup und Recovery: tägliche Sicherung, vereinbarte RTO'],
        bewertung: [['a) Fünf Inhalte', 5], ...n(5, 3, 'b) Dienstleistung')] },
    ],
  });

  PV.test({
    id: 'mp-a', teil: 3, titel: 'Führung & Personal A', minuten: 60,
    untertitel: 'Lehrmethoden, Qualifizierung, Zeugnis, Ziele, Information',
    situation: `Die **Rheintal Versicherung AG** mit 800 Beschäftigten übernimmt einen kleineren Wettbewerber. Du leitest ein IT-Team mit neun Personen und bildest zwei Auszubildende zum Fachinformatiker aus. Durch die Übernahme ändern sich Aufgaben, Systeme und Zuständigkeiten.`,
    aufgaben: [
      { titel: 'Lehr- und Lernmethoden', text: 'a) Erläutere drei Kriterien, nach denen du Methoden auswählst. (9 Punkte)\n\nb) Beschreibe drei Methoden und ordne jeweils einen Führungsstil zu. (9 Punkte)',
        loesung: ['a) Lernziel: Wissen, Können oder Haltung', 'a) Lerntyp und Reifegrad der Auszubildenden', 'a) Gruppengröße und Vorgaben des Ausbildungsrahmenplans', 'b) Vier-Stufen-Methode – autoritär', 'b) Lehrgespräch – kooperativ', 'b) Projektmethode – Laissez-faire'],
        bewertung: [...n(3, 3, 'a) Kriterium'), ...n(3, 3, 'b) Methode mit Führungsstil')] },
      { titel: 'Qualifizierung', text: 'a) Beschreibe Training on the Job und off the Job mit je einem Beispiel. (6 Punkte)\n\nb) Nenne zu jedem je zwei Vor- und Nachteile. (8 Punkte)\n\nc) Erläutere drei Möglichkeiten, den Erfolg zu prüfen. (9 Punkte)',
        loesung: ['a) On the Job: Lernen am Arbeitsplatz, z. B. Mentoring', 'a) Off the Job: Lernen außerhalb, z. B. Seminar', 'b) On: praxisnah, günstig / stört den Ablauf, wenig Theorie', 'b) Off: viel Theorie, neuer Blick / Transfer nötig, Abwesenheit', 'c) Feedbackgespräch', 'c) Beobachtung im Arbeitsalltag', 'c) Kennzahlen oder Test'],
        bewertung: [['a) On the Job mit Beispiel', 3], ['a) Off the Job mit Beispiel', 3], ['b) Vor- und Nachteile on the Job', 4], ['b) Vor- und Nachteile off the Job', 4], ...n(3, 3, 'c) Erfolgskontrolle')] },
      { titel: 'Zwischenzeugnis', text: 'Ein Teammitglied wird versetzt und bittet um ein Zwischenzeugnis.\n\na) Erläutere, ob ein Anspruch besteht. (5 Punkte)\n\nb) Nenne neun Inhalte eines qualifizierten Zeugnisses. (9 Punkte)',
        loesung: ['a) Kein ausdrücklicher gesetzlicher Anspruch, § 109 GewO gilt für das Endzeugnis', 'a) Versetzung und Übernahme sind anerkannte berechtigte Gründe, oft auch tariflich geregelt', 'a) Ergebnis: Zwischenzeugnis ausstellen', 'b) Name, Geburtsdatum, Beginn, Werdegang, Art der Tätigkeit, Aufgaben im Detail, Leistung, Fachwissen, Verhalten, Schlussformel'],
        bewertung: [['a) Rechtslage und Grund erläutert', 5], ['b) Neun Inhalte (je 1 Punkt)', 9]] },
      { titel: 'Ziele vereinbaren', text: 'a) Beschreibe drei Maßnahmen, um dein Team in die Ziele einzubinden. (6 Punkte)\n\nb) Erläutere vier Kriterien für die Vorbereitung von Zielvereinbarungsgesprächen. (12 Punkte)',
        loesung: ['a) Zielfindungsworkshop in kleinen Gruppen', 'a) Teamgespräch', 'a) Einzelgespräche', 'b) Auf wenige wichtige Ziele beschränken', 'b) Realistisch und messbar', 'b) Gewünschtes Ergebnis und Termin beschreiben', 'b) Sach- und Formalziele unterscheiden, Rahmenbedingungen nennen'],
        bewertung: [...n(3, 2, 'a) Maßnahme'), ...n(4, 3, 'b) Kriterium')] },
      { titel: 'Informationsverhalten', text: 'a) Erläutere, welches Informationsverhalten motiviert und welches demotiviert. (6 Punkte)\n\nb) Erläutere drei Wege, dein Team zu informieren. (9 Punkte)',
        loesung: ['a) Motivierend: offen und früh informieren, zeigt Wertschätzung', 'a) Demotivierend: Wissen zurückhalten, Gerüchte und Misstrauen entstehen', 'b) Direkt: Teammeeting, Einzelgespräch – Rückfragen möglich', 'b) Digital: Intranet, Chat – schnell und nachlesbar', 'b) Schriftlich: Rundschreiben, Newsletter – erreicht alle gleich'],
        bewertung: [['a) Motivation', 3], ['a) Demotivation', 3], ...n(3, 3, 'b) Weg')] },
      { titel: 'Stellenbeschreibung', text: 'a) Erläutere den Unterschied zwischen Stellenbeschreibung und Anforderungsprofil. (3 Punkte)\n\nb) Erläutere drei Inhalte einer Stellenbeschreibung. (9 Punkte)',
        loesung: ['a) Stellenbeschreibung: die Stelle, unabhängig von der Person; Anforderungsprofil: nötige Kompetenzen', 'b) Aufgaben und Befugnisse', 'b) Einordnung: Vorgesetzte, unterstellte Stellen, Vertretung', 'b) Qualifikation und Erfahrung'],
        bewertung: [['a) Unterschied', 3], ...n(3, 3, 'b) Inhalt')] },
    ],
  });

  PV.test({
    id: 'mp-b', teil: 3, titel: 'Führung & Personal B', minuten: 60,
    untertitel: 'Personalbedarf, Ausbildungsplan, Evaluierung, Versetzung, Team',
    situation: `Die **Optik Sander SE** beschäftigt 1.300 Menschen in Produktion, Forschung und Vertrieb. Wegen eines großen Digitalprojekts wird die Personalplanung überarbeitet. Im nächsten Jahr sollen vier weitere Auszubildende in der IT starten. Im IT-Team gibt es seit Monaten Spannungen.`,
    aufgaben: [
      { titel: 'Personalplanung', text: 'a) Erläutere an drei Geschäftsbereichen, welche Faktoren den Planungszeitraum bestimmen. (12 Punkte)\n\nb) Beschreibe in fünf Schritten, wie du mit der Stellenplanmethode Brutto- und Nettopersonalbedarf ermittelst. (10 Punkte)',
        loesung: ['a) Forschung: langfristig, lange Ausbildung und enger Arbeitsmarkt', 'a) Produktion: mittelfristig, abhängig von Aufträgen und Maschinen', 'a) Vertrieb: kurz- bis mittelfristig, abhängig von Saison und Markt', 'b) Ist-Stellen und Besetzung prüfen', 'b) Künftigen Bedarf mit den Bereichen abstimmen', 'b) Stellenplan: Bruttobedarf', 'b) Künftigen Besetzungsplan aufstellen', 'b) Zu- und Abgänge verrechnen: Nettobedarf'],
        bewertung: [...n(3, 4, 'a) Geschäftsbereich mit Faktoren'), ...n(5, 2, 'b) Schritt')] },
      { titel: 'Ausbildung planen', text: 'a) Erläutere die Bedeutung von Berufsbild, Ausbildungsrahmenplan und Prüfungsanforderungen. (9 Punkte)\n\nb) Beschreibe drei Einflussfaktoren auf den betrieblichen Ausbildungsplan. (6 Punkte)',
        loesung: ['a) Berufsbild: verbindliche Mindestinhalte', 'a) Rahmenplan: sachliche und zeitliche Gliederung, Grundlage des Ausbildungsplans', 'a) Prüfungsanforderungen: Inhalte und Ablauf der Prüfung, Grundlage der Vorbereitung', 'b) Eignung und Ausstattung des Betriebs', 'b) Berufsschulzeiten, z. B. Blockunterricht', 'b) Urlaub und betriebliche Zusatzinhalte'],
        bewertung: [...n(3, 3, 'a) Bestandteil'), ...n(3, 2, 'b) Einflussfaktor')] },
      { titel: 'Weiterbildung evaluieren', text: 'Erläutere vier Ebenen der Erfolgskontrolle von Weiterbildungen. (12 Punkte)',
        loesung: ['Zufriedenheit: Feedbackbogen direkt danach', 'Lernerfolg: Tests und Arbeitsproben', 'Transfer: Anwendung im Alltag beobachten', 'Unternehmenserfolg: Kennzahlen, Kosten-Nutzen-Vergleich'],
        bewertung: n(4, 3, 'Ebene') },
      { titel: 'Versetzungen', text: 'Erläutere drei Regelungen, die bei Versetzungen für Rechtssicherheit sorgen. (12 Punkte)',
        loesung: ['Gesetz: Definition der Versetzung und Beteiligung des Betriebsrats im BetrVG', 'Auswahlrichtlinien: vereinbarte Kriterien, z. B. Standort und Dauer', 'Arbeitsvertrag: Versetzungsklausel zu Ort und Tätigkeit'],
        bewertung: n(3, 4, 'Regelung') },
      { titel: 'Widerstände im Team', text: 'a) Erläutere an fünf Beispielen mögliche Ursachen für Widerstand gegen Teamarbeit. (15 Punkte)\n\nb) Erläutere zu drei Ursachen je eine Teamentwicklungsmaßnahme. (9 Punkte)',
        loesung: ['a) Unklare Ziele führen zu Doppelarbeit', 'a) Unpassende Zusammensetzung führt zu Konflikten', 'a) Verschiedene Erwartungen senken den Einsatz', 'a) Konkurrenz und Dominanz stören das Klima', 'a) Fehlende Anerkennung senkt die Motivation', 'b) Kick-off oder Workshop zu Zielen und Rollen', 'b) Moderiertes Konfliktgespräch, gemeinsame Teamregeln', 'b) Regelmäßiges Feedback und sichtbare Teamerfolge'],
        bewertung: [...n(5, 3, 'a) Ursache'), ...n(3, 3, 'b) Maßnahme passend zur Ursache')] },
      { titel: 'Motivation', text: 'Erläutere fünf immaterielle Anreize, mit denen du dein Team motivierst. (15 Punkte)',
        loesung: ['Anerkennung und Erfolgserlebnisse', 'Aufgaben passend zu Stärken und Interessen', 'Mehr Verantwortung und Befugnisse', 'Regelmäßiges Feedback', 'Freiräume und flexible Arbeitszeiten', 'Ideen zügig aufgreifen', 'Achtung: Geld und Prämien zählen nicht'],
        bewertung: n(5, 3, 'Anreiz') },
    ],
  });
})();
