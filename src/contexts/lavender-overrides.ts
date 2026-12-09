import type { Language } from './LanguageContext';

/**
 * Copy that differs between the live pages and the redesigned ("Lavender")
 * pages while both exist side by side.
 *
 * The redesign addresses readers with "du" and uses sentence case / US
 * spelling in English. Changing the shared strings would change the live
 * pages as well, so the new wording lives here and is only consulted when a
 * page is rendered inside <LanguageProvider variant="lavender">. A key may
 * override one language only; the other falls through to the shared string.
 *
 * Go-live: fold these values into `translations` and delete this file.
 */
export const lavenderOverrides: Record<string, Partial<Record<Language, string>>> = {
  // --- EmpCo Audit ---
  'empco.hero.subtitle': {
    de: 'Der automatisierte Audit, der dich vor EmpCo-Verstößen auf deiner Website schützt. Innerhalb weniger Stunden weißt du, welche Nachhaltigkeitsaussagen belegbar sind und wo Handlungsbedarf besteht.',
  },
  'empco.anchor.what': { en: 'About the audit' },
  'empco.why.p2': {
    de: 'Parallel verschärft die CSRD die Anforderungen an die nicht-finanzielle Berichterstattung. Aussagen auf deiner Website müssen zu deiner ESG-Berichterstattung passen. Wer hier Lücken hat, fällt auf. Intern, extern, vor Gericht.',
  },
  'empco.what.p2': {
    de: 'Der EmpCo Audit ersetzt nicht deine Juristen. Er ersetzt die Arbeit davor. Statt sich durch die gesamte Website zu lesen, bekommt dein Team eine fertig priorisierte Liste auf den Tisch. Mit jeder kritischen Aussage, jeder Fundstelle, jedem Regelverweis. Die juristische Letztprüfung läuft anschließend gezielt auf den Stellen, die wirklich juristische Bewertung benötigen.',
  },
  'empco.feature1.desc': {
    en: 'The audit reads every page, every PDF, every annual report. Long documents are analyzed in full — not just the first few paragraphs. What is online is seen.',
  },
  'empco.feature3.desc': {
    de: 'Jede beanstandete Textstelle ist mit dem wörtlichen Zitat aus der Quelle dokumentiert. Findet sich ein Zitat nicht im Text der Seite oder des Dokuments, wird der Befund automatisch aussortiert und erscheint nicht in deiner Liste. So werden erfundene Befunde abgefangen.',
  },
  'empco.feature4.desc': {
    de: 'Das Regelwerk basiert auf der EmpCo-Richtlinie (EU) 2024/825, ihrer Umsetzung im UWG (gilt seit 27.09.2026) und der einschlägigen Rechtsprechung. Jede Bewertung verweist auf eine konkrete Vorschrift oder ein Urteil. Keine freie Modell-Interpretation. Bei Siegeln prüft der Audit, ob sie auf einem anerkannten Zertifizierungssystem beruhen, etwa dem EU Ecolabel oder Typ-I-Umweltzeichen nach ISO 14024. Du siehst immer, warum etwas als problematisch markiert ist.',
  },
  'empco.feature5.desc': {
    de: 'Aussagen werden im vollen Kontext bewertet, mit umliegenden Absätzen und der visuellen Darstellung der Seite. Keine isolierte Stichwortsuche, sondern Lesen, das versteht, was die Seite tatsächlich sagt.',
  },
  'empco.feature6.desc': {
    de: 'Jede Statusänderung und jeder Kommentar ist mit Zeitstempel und Bearbeiter dokumentiert und als Audit-Trail exportierbar. Anschlussfähig an deine Compliance-Prozesse.',
  },
  'empco.test.title': { de: 'Sehen, was der Audit findet. Bevor du zahlst.' },
  'empco.test.step1.title': { de: 'Du nennst uns eine URL' },
  'empco.test.step1.desc': {
    de: 'Eine Seite aus deiner Domain. Sustainability-Landingpage, Produktseite, Pressemeldung. Du entscheidest.',
  },
  'empco.test.step2.desc': {
    de: 'Du erhältst deinen Befund als geschützten Online-Bericht, mit Zitaten, Regelverweisen und Priorisierung.',
  },
  'empco.test.step3.title': { de: 'Du entscheidest über den vollen Audit' },
  'empco.test.step3.desc': {
    de: 'Überzeugt das Ergebnis, beauftragst du den Audit für die gesamte Website. Festpreis, transparente Kostenvorschau vor Auftragserteilung.',
  },
  'empco.test.closing': {
    de: 'Die perfekte Steilvorlage für die Rechtsabteilung: Unser EmpCo Audit liefert Greenwashing-Risiken vorab heraus und bereitet deine Claims optimal für die juristische Prüfung auf.',
  },
  'empco.form.intro': {
    de: 'Sag uns, welche Seite wir prüfen sollen. Wir melden uns innerhalb weniger Werktage mit einem Beispielbericht.',
  },
  'empco.form.disclaimer': {
    de: 'Hinweis: Der EmpCo Audit ist eine erste technische Bestandsaufnahme und ersetzt keine qualifizierte Rechtsberatung. Für die Richtigkeit, Vollständigkeit und Aktualität der Ergebnisse übernehmen wir keine Haftung. Für die finale rechtliche Bewertung deiner Claims besprich die Audit-Ergebnisse bitte mit deiner Rechtsabteilung oder einem Rechtsanwalt bzw. einer Rechtsanwältin.',
  },
  'empco.seo.faq.a13': {
    en: 'Inventory all environmental claims and review them without delay – the Sep 27, 2026 cut-off date has already passed. Remove generic claims or back them with evidence, drop non-certified labels, and revise offsetting-based climate claims. A fixed approval process between marketing, legal and sustainability, plus an audit of external communication, is recommended – the 5 steps above summarize the approach.',
  },
  'empco.seo.faq.a17': {
    en: 'Manually, several departments read the website page by page, collect claims and match them against evidence – an effort that can quickly reach five figures. An automated EmpCo audit takes over this groundwork: it identifies critical claims with their exact location and rule reference and delivers a prioritized list on which the final legal review can build.',
  },

  // Content team 11/2026 (docs/korrekturen-2026-11.md E-6, E-9 to E-15, E-20).
  'empco.form.title': {
    de: 'Unser Angebot: deine kostenlose Probeseite',
  },
  'empco.seo.banned.title': {
    de: 'Das verbietet die EmpCo-Richtlinie',
  },
  'empco.seo.compare.r1.empco': {
    de: 'In Kraft, wird seit dem 27. September 2026 verbindlich angewendet',
  },
  'empco.seo.faq.a2': {
    de: 'Die EmpCo-Richtlinie wird seit dem 27. September 2026 verbindlich angewendet. Die EU-Mitgliedstaaten mussten sie bis zum 27. März 2026 in nationales Recht umsetzen, Deutschland hat das über das UWG getan. Eine Übergangsfrist gibt es nicht – seitdem müssen alle kommerziellen Aussagen den Vorgaben entsprechen.',
  },
  'empco.seo.faq.a6': {
    de: 'Nur mit belegbarem Nachweis. „Klimaneutral“ bleibt zulässig, wenn die Aussage auf tatsächlicher Emissionsminderung beruht, belastbar belegt ist und direkt in der Werbung erläutert wird. Verboten ist Werbung mit Klimaneutralität, die ausschließlich oder überwiegend auf CO₂-Kompensation (Offsetting) gestützt wird. Aussagen wie „klimaneutral durch Kompensation“ sind seit dem 27. September 2026 unzulässig und abmahngefährdet.',
  },
  'empco.seo.faq.q8': {
    de: 'Was ist der Unterschied zwischen der EmpCo-Richtlinie und der Green-Claims-Richtlinie?',
  },
  // E-11: German name like "EmpCo-Richtlinie" (content team 11/2026). The English
  // name stays visible twice (comparison heading, q9) because people search for
  // and ask AI assistants about it (SEO/GEO session, 13.11.2026).
  'empco.seo.compare.title': {
    de: 'EmpCo-Richtlinie und Green-Claims-Richtlinie (Green Claims Directive) im Vergleich',
  },
  'empco.seo.compare.colGcd': { de: 'Green-Claims-Richtlinie (GCD)' },
  'empco.seo.faq.a8': {
    de: 'Die EmpCo setzt einen Mindeststandard und verbietet irreführende Umweltaussagen generell; sie gilt seit dem 27. September 2026. Die Green-Claims-Richtlinie (GCD) war als detaillierteres Regelwerk geplant, das eine verpflichtende externe Vorab-Prüfung („ex ante“) jeder grünen Aussage gefordert hätte. Die GCD wurde 2025 gestoppt – die EmpCo gilt davon unabhängig weiter.',
  },
  'empco.seo.faq.q9': {
    de: 'Wurde die Green-Claims-Richtlinie (Green Claims Directive) zurückgezogen? Was gilt jetzt?',
  },
  'empco.seo.faq.q19': {
    de: 'Wer haftet im Unternehmen für Greenwashing – Marketing, Geschäftsführung oder Nachhaltigkeitsmanagement?',
  },
  // E-14: same wording as the climate-neutral FAQ (no "echte Reduktionsnachweise").
  'empco.seo.step4.desc': {
    de: 'Klimaneutral-Aussagen, die auf Kompensation beruhen, streichen oder auf belegte eigene Emissionsminderung umstellen.',
  },
  'empco.seo.faq.a19': {
    de: 'Rechtlich haftet das Unternehmen; intern liegt das Problem meist in der Lücke zwischen den Abteilungen, die in getrennten Tools arbeiten. Das Marketing formuliert, das Nachhaltigkeitsmanagement liefert Daten, die Rechtsabteilung prüft – aber niemand hat den Gesamtüberblick über die Website. Ein gemeinsamer Audit als „Single Source of Truth“ schließt genau diese Lücke.',
  },

  // --- iKnow ---
  'iknow.anchor.statusQuo': { en: 'Status quo' },
  'iknow.anchor.benefits': { en: 'Your benefits', de: 'Dein Mehrwert' },
  'iknow.intro.p1': {
    de: 'Dein Unternehmen besitzt eine Goldmine: Das kollektive Wissen deiner Organisation und deiner Mitarbeiter, das du über Jahre aufgebaut hast.',
  },
  'iknow.intro.p2': {
    de: 'Hebe diesen Schatz! KI ermöglicht dir, das personengebundene Wissen allen verfügbar zu machen. Ein Wissenspool statt einer Insel, Struktur statt Silo, zugänglich für alle.',
  },
  // K-2: the conclusion line ends with a full stop, not a colon (content team 11/2026).
  'iknow.intro.p3': { de: 'Wie das geht? Mit iKnow.' },
  'iknow.what.p2': {
    de: 'Sie wächst mit dem Wissen deines Unternehmens. Kontinuierlich lernen? Selbstverständlich, das tust du ja auch.',
  },
  'iknow.what.p3': {
    de: 'Aber bitte transparent: Du behältst die volle Kontrolle über Inhalte, Quellen und Verarbeitung. Alle Daten bleiben lokal im Unternehmen, ohne Anbindung nach außen, also ohne öffentliche KI-APIs.',
  },
  'iknow.guidance.title': { de: 'Das hast du nun davon!' },
  // Content team 11/2026 (docs/korrekturen-2026-11.md K-1): the card titles
  // double as the bullets in the product head and should read on their own.
  'iknow.card1.title': { de: 'Alle Wissensquellen deines Unternehmens vereint an einem Ort' },
  'iknow.card3.title': { de: 'Optional: Nutze auch Gespräche' },
  'iknow.card3.description': {
    de: 'iKnow kann Meetings und Workshops transkribieren und so neues Wissen direkt in das System integrieren. So kannst du, wenn gewünscht, Wissen sichern, bevor es verloren geht.',
  },
  'iknow.card4.description': {
    de: 'Sichere Wissen heutiger Generationen für künftige: iKnow bewahrt deine wertvollste Ressource dauerhaft und sichert so das kollektive Gedächtnis deines Unternehmens.',
  },
  'iknow.card5.title': { de: 'Sicherheit und Souveränität in einer volatilen Welt' },
  'iknow.card5.description': {
    de: 'iKnow arbeitet lokal: Als Desktop-Software verarbeitet es Daten sicher vor Ort. Behalte die Kontrolle über deine Daten und dein Wissen, jederzeit.',
  },
  'iknow.card6.title': { de: 'Die Grundlage für deine Unternehmens-KI' },
  'iknow.card6.description': {
    de: 'iKnow baut für dich die Datengrundlage, die du für die Nutzung von KI-Agenten benötigst. So wird dein Unternehmen in kurzer Zeit bereit für die Zukunft mit KI – automatisiert, einfach, datensicher und auf der Höhe der Zeit.',
  },
  'iknow.howItWorks.title': { de: 'Entdecke iKnow: Der Blick ins Tool' },
  'iknow.howItWorks.p1': {
    de: 'Die Frage ist nicht, ob du KI einsetzt. Sondern worauf du sie aufbaust.',
  },
  'iknow.howItWorks.p2': {
    de: 'Erfolg und Sicherheit bedingen sich gegenseitig: Nur mit einer sicheren, internen Wissensbasis kann KI sicher und erfolgreich sein. Mach KI zu deinem Wettbewerbsvorteil!',
  },

  // --- Analytics Agent ---
  'analyticsAgent.hero.subtitle': { de: 'Deine Daten. Deine Fragen. Sofortige Antworten.' },
  'analyticsAgent.anchor.challenge': { en: 'The challenge' },
  'analyticsAgent.anchor.inAction': { en: 'In action' },
  'analyticsAgent.intro.p1': {
    de: 'Dein Unternehmen sammelt jeden Tag große Datenmengen – von Web-Analytics über CRM-Systeme bis hin zu Datenbanken und Tabellen. Doch um aussagekräftige Erkenntnisse zu gewinnen, braucht es technisches Know-how, komplexe Abfragen und stundenlange manuelle Analyse.',
  },
  'analyticsAgent.intro.p2': {
    de: 'Was wäre, wenn jeder in deinem Unternehmen einfach Fragen in natürlicher Sprache stellen und sofort visuelle Antworten erhalten könnte? Kein SQL, keine Dashboards konfigurieren, kein Warten auf das Data-Team.',
  },
  'analyticsAgent.intro.p3': { de: 'Genau das macht der Analytics Agent.' },
  'analyticsAgent.what.p1': {
    de: 'Der Analytics Agent ist ein eigenständiger KI-Agent, der sich mit jeder beliebigen Datenquelle verbinden lässt. Er versteht deine Daten, deinen Business-Kontext und deine Fragen – alles in natürlicher Sprache.',
  },
  'analyticsAgent.what.p2': {
    de: 'Einer der beliebtesten Anwendungsfälle: Google Analytics 4. Der Agent verbindet sich direkt mit der GA4-API und ermöglicht die Interaktion mit deinen Web-Analytics-Daten im Dialog. Frag alles – von einfachen Traffic-Fragen bis zu komplexen Funnel-Analysen.',
  },
  'analyticsAgent.what.p3': {
    de: 'Du arbeitest mit einem anderen Tool als GA4, vielleicht sogar mit einer individuellen Lösung? Kein Problem. Der Analytics Agent kann mit jeder erdenklichen Datenquelle verbunden werden – Datenbanken, APIs, Spreadsheets, Data Warehouses. Eine Wissensbasis darunter sorgt dafür, dass der Agent deine Daten im Zusammenhang deines Geschäfts richtig einordnet.',
  },
  'analyticsAgent.what.p4': {
    de: '→ Der Analytics Agent verwandelt Rohdaten in handlungsrelevante Erkenntnisse – sofort, visuell und in deiner Sprache.',
  },
  'analyticsAgent.features.title': { de: 'Das kannst du erwarten' },
  'analyticsAgent.card1.description': {
    de: 'Der Analytics Agent verbindet sich mit Google Analytics 4, Datenbanken, CRM-Systemen, Spreadsheets, APIs und Data Warehouses. Alle deine Datenquellen – zugänglich über eine einzige Konversationsschnittstelle.',
  },
  'analyticsAgent.card2.description': {
    de: 'Kein SQL, keine Query-Builder, kein technisches Wissen nötig. Stell deine Frage einfach so, wie du einen Kollegen fragen würdest: „Was waren unsere Top-Landingpages letzten Monat?" oder „Vergleiche die Conversion-Raten über alle Kanäle."',
  },
  'analyticsAgent.card4.description': {
    de: 'Eine Wissensbasis unter dem Agenten sorgt dafür, dass er deine Daten richtig einordnet. Sie weiß, was deine Metriken bedeuten und wie dein Business funktioniert, und liefert Erkenntnisse, die wirklich Sinn ergeben.',
  },
  // Content team 11/2026 (A-1): bullet in the product head and card title.
  'analyticsAgent.card5.title': { de: 'Sofort einsatzbereit mit Google Analytics 4' },
  'analyticsAgent.card5.description': {
    de: 'Die GA4-Integration ist einer der beliebtesten Anwendungsfälle für den iCompetence Analytics Agent. Verbinde dich direkt mit der GA4-API und stelle Fragen zu deinem Website-Traffic, Nutzerverhalten, Conversions und mehr – kein Dashboard-Setup nötig.',
  },
  'analyticsAgent.card6.title': { de: 'Für dein Unternehmen gebaut' },
  'analyticsAgent.card6.description': {
    de: 'Der Analytics Agent läuft als eigenständige Lösung, die sich in deine bestehende Infrastruktur integriert. Sicher, skalierbar und darauf ausgelegt, mit deiner Datenlandschaft zu wachsen.',
  },
  'analyticsAgent.howItWorks.title': { de: 'Sieh den Analytics Agent in Aktion' },
  // Not rendered since 11/2026: the content team found it confusing under
  // "in Aktion" (docs/korrekturen-2026-11.md A-6, A-7). Kept until it is
  // decided whether it moves elsewhere.
  'analyticsAgent.howItWorks.p1': {
    de: 'Die Frage ist nicht, ob du Daten hast. Sondern ob du sie nutzen kannst.',
  },
  'analyticsAgent.howItWorks.p2': {
    de: 'Mit dem Analytics Agent wird jedes Teammitglied zum Datenanalysten. Entscheidungen basieren nicht mehr auf Bauchgefühl – sondern auf Echtzeit-Erkenntnissen aus deinen tatsächlichen Daten.',
  },

  // --- User Journey Explorer (ICU) ---
  // U-3: only the first two sentences stay oversized; the rest became the
  // checklist below (lavender.icu.intro.point1–3).
  'icu.intro.text': {
    en: 'Most analytics tools show the journeys you presume your users take. ICU shows the ones they actually took.',
    de: 'Die meisten Analytics-Tools zeigen die Journeys, die du bei deinen Nutzern vermutest. ICU zeigt die, die tatsächlich stattgefunden haben.',
  },
  'icu.carousel.title': { en: "We bring clarity to your user's behavior. In an instant.", de: 'Wir bringen Klarheit in das Verhalten deiner Nutzer. Sofort.' },
  'icu.carousel.subline': { en: 'ICU is built for the people who make decisions and for everybody else. ICU automatically - effortlessly - reveals the real journeys your users take. No dashboards to configure, no filters to master, no IT course to take — just clear, visual behavior anyone on your team can understand intuitively.', de: 'ICU wurde für Entscheider entwickelt — und für alle anderen. ICU enthüllt automatisch und mühelos die echten Journeys deiner Nutzer. Keine Dashboards zu konfigurieren, keine Filter zu beherrschen, kein IT-Kurs nötig — nur klares, visuelles Verhalten, das jeder in deinem Team intuitiv versteht.' },
  'icu.carousel.item1.description': { de: 'ICU deckt jeden echten Pfad deiner Nutzer auf — einschließlich Schleifen, Rückkehrern und stillen Abbrüchen — automatisch aus deinem vollständigen Datensatz rekonstruiert. Kein Setup. Kein Zusammenstückeln. Kein Rätselraten.' },
  // Content team 11/2026 (U-2): bullet in the product head and carousel title.
  'icu.carousel.item2.title': { de: 'Für Nicht-Analysten gemacht – und natürlich auch für Analysten' },
  'icu.carousel.item2.description': { en: 'Marketing managers, product teams, and growth leads can explore behavior without relying on technical analysts. ICU removes the complexity and turns raw activity into understandable, actionable insights.' },
  'icu.carousel.item3.description': { en: 'Ask ICU in plain language —\n"Where did most users drop last week?"\n"How did returning users behave differently from new ones?"\nThe system runs the analysis for you and visualizes the result instantly.', de: 'Frag ICU in einfacher Sprache —\n„Wo sind letzte Woche die meisten Nutzer abgesprungen?"\n„Wie haben sich wiederkehrende Nutzer anders verhalten als neue?"\nDas System führt die Analyse für dich durch und visualisiert das Ergebnis sofort.' },
  'icu.guidance.subline': { de: 'Erkunde echte User Journeys durch visuelle Karten, die du navigieren kannst — oder frag einfach nach den Erkenntnissen, die du brauchst.' },
  'icu.card1.description': { en: 'ICU reconstructs every real journey end-to-end — every phase, step, loop, and event. Everything is linked automatically, so you can spot dominant patterns and understand behavior at both macro and micro levels.', de: 'ICU rekonstruiert jede echte Journey von Anfang bis Ende — jede Phase, jeden Schritt, jede Schleife und jedes Event. Alles ist automatisch verknüpft, sodass du dominante Muster erkennen und Verhalten sowohl auf Makro- als auch auf Mikroebene verstehen kannst.' },
  'icu.card2.description': { de: 'ICU visualisiert Übergänge und Pfade, die traditionelle Analytics in Tabellen verstecken. Selbst die verwirrensten Journeys werden lesbar: Klare Struktur, saubere Abläufe, kein Durcheinander — damit du dich auf das Wesentliche konzentrieren kannst, nicht auf das Entschlüsseln von Dashboards.' },
  'icu.card3.description': { de: 'ICU verfolgt alle relevanten Nutzerpfade, die zu einer Conversion führen. Du siehst sofort, welche Touchpoints den Fortschritt vorantreiben, welche Umwege unerwartet funktionieren und wo Reibung die Menschen ausbremst. Conversion-Journeys werden transparent — und optimierbar.' },
  'icu.card4.description': { en: "Ask ICU in everyday language and get the analysis instantly.\n\"Where did most users drop off last week?\"\n\"What's the biggest behavioral difference between new and returning users?\"\nICU's agent interprets the question, runs the analysis, and presents the answer in a comprehensible way. No filters, no SQL, no manual setup.", de: 'Frag ICU in Alltagssprache und erhalte die Analyse sofort.\n„Wo sind letzte Woche die meisten Nutzer abgesprungen?"\n„Was ist der größte Verhaltensunterschied zwischen neuen und wiederkehrenden Nutzern?"\nICUs Agent interpretiert die Frage, führt die Analyse durch und präsentiert die Antwort verständlich. Keine Filter, kein SQL, kein manuelles Setup.' },
  'icu.card5.description': { en: 'Every node is clickable, every transition explorable. ICU lets you dive in as deeply as you need: from high-level patterns to single behavioral decisions. Drop-offs, loops, progressions, anomalies — everything becomes visible the moment you explore it.', de: 'Jeder Knoten ist anklickbar, jeder Übergang erkundbar. ICU lässt dich so tief eintauchen, wie du möchtest: von übergeordneten Mustern bis zu einzelnen Verhaltensentscheidungen. Abbrüche, Schleifen, Fortschritte, Anomalien — alles wird sichtbar, sobald du es erkundest.' },
  'icu.faq.title': { en: 'Frequently asked questions' },
  'icu.faq.q1.content': { de: 'Die meisten Analytics-Plattformen lassen dich hypothetische Flows zusammenstellen.\nICU rekonstruiert die tatsächlichen Journeys deiner Nutzer — automatisch, aus deinem vollständigen Datensatz. Kein manuelles Setup, keine Dashboards zu konfigurieren, kein Rätselraten.' },
  // DE: content team 11/2026 (docs/korrekturen-2026-11.md U-6) — also names what analysts get.
  'icu.faq.q2.content': { en: 'No. ICU is designed for non-analysts.\nMarketing teams, product managers, and growth leads can explore behavior without filters, segments, event taxonomies, or SQL. Everything is visual, intuitive, and guided.', de: 'Nein. ICU ist intuitiv für Nicht-Analysten konzipiert – liefert aber gleichzeitig die Granularität, die Data- und Analytics-Teams erwarten.\nMarketing-Teams, Produktmanager und Growth Leads können Verhalten ohne Filter, Segmente, Event-Taxonomien oder SQL erkunden. Alles ist visuell, intuitiv und geführt.' },
  'icu.faq.q3.content': { en: 'ICU processes your raw event data and automatically maps every step, loop, return and drop-off. The system links events into complete journeys and visualizes them as clean, explorable paths.', de: 'ICU verarbeitet deine rohen Event-Daten und kartiert automatisch jeden Schritt, jede Schleife, jede Rückkehr und jeden Abbruch. Das System verknüpft Events zu vollständigen Journeys und visualisiert sie als übersichtliche, erkundbare Pfade.' },
  'icu.faq.q4.content': { de: 'Ja.\nICU enthält einen intelligenten Agenten, der einfache Fragen versteht wie:\n„Wo sind letzte Woche die meisten Nutzer abgesprungen?"\n„Wie verhalten sich neue Nutzer anders als wiederkehrende?"\nICU führt die Analyse für dich durch und zeigt die Antwort visuell.' },
  'icu.faq.q5.content': { en: 'ICU integrates seamlessly with common setups:\nTag Managers, event pipelines, backend events, CRM data, and custom tracking.\nIf your system emits behavioral data, ICU can process it.', de: 'ICU integriert sich nahtlos mit gängigen Setups:\nTag Manager, Event-Pipelines, Backend-Events, CRM-Daten und Custom Tracking.\nWenn dein System Verhaltensdaten ausgibt, kann ICU sie verarbeiten.' },
  'icu.faq.q6.content': { en: 'ICU never requires unnecessary personal data.\nAll analyses are based on behavioral signals, handled within secure environments, and processed according to privacy-first principles.\nWe show journeys, not identities.' },

  // --- Intelligentic Search ---
  'is.anchor.statusQuo': { en: 'Status quo' },
  // Same wording as iKnow and CPT (Dennis, 02.10.2026); tab and buy-box button.
  'is.anchor.howItWorks': { en: 'How it works', de: "So funktioniert's" },
  'is.quote.text': { de: 'Die Produktsuche ist im KI-Zeitalter angekommen: Von OpenAI und ChatGPT bis Amazon und Google – KI-Suche und KI-Shopping sind das Thema.\n\nMit Intelligentic Search kannst du Teil davon sein! Mehr Features als Amazons Rufus und ein datensicherer Ansatz zu einem erschwinglichen Preis, der sich schnell auszahlt.\nWir bieten die Next-Level-Suche für kleine und mittlere Unternehmen. Überlass deine Kunden nicht den großen Tech-Konzernen!' },
  'is.quote.conclusion': { de: 'Wir wissen, dass du es kannst. Intelligentic Search.' },
  'is.features.subline1': { de: 'Vergiss, was du über Filter wusstest - erlebe die Flexibilität und Hyper-Personalisierung, die nur KI bieten kann!\n\nIntelligentic Search ist eine moderne Form der Produkt- und Informationssuche. Sie erfasst und transformiert die Produktdaten eines Unternehmens automatisch und macht sie in natürlicher Sprache in Millisekunden durchsuchbar.' },
  'is.features.subline3': { de: "Starre Filter? Tausende von „Ergebnissen\" zum Durchklicken? So gestern!\n\nSei auf dem neuesten Stand mit Intelligentic Search. It's a match!" },
  // DE labels shortened per content team 11/2026 (docs/korrekturen-2026-11.md I-1 to I-3);
  // they are the bullets in the product head and the feature titles.
  'is.features.step1.label': { de: 'Präziser als herkömmliche KI-Suchen' },
  'is.features.step2.label': { en: 'Integrated image search' },
  'is.features.step3.label': { en: 'Intelligentic Search is the real AI', de: 'Die echte KI' },
  'is.features.step4.label': { de: 'Antworten in Millisekunden' },
  // A heading — no full stop (content team 11/2026, I-11).
  'is.modular.title': { de: 'Modular und dynamisch' },
  'is.modular.text1': { de: 'Unsere Mission ist es für jeden die perfekt zugeschnittene Lösung zu finden. Die Intelligentic Search ist ein Modulares System, das um eigene Wünsche und Funktionen erweitert und auf die Eigenschaften deines Unternehmens angepasst werden kann.' },
  'is.howItWorks.title': { en: 'Under the hood: How the Intelligentic Search engine works' },
  'is.comparison.title': { de: 'Die Vorteile für dich' },
  'is.comparison.secondaryHeader': { en: 'Traditional search' },
  'is.comparison.row1.feature': { en: 'Time to product' },
  'is.comparison.row2.feature': { en: 'Search style' },
  'is.comparison.row3.feature': { en: 'Recommended products' },

  // --- Campaign Parameter Tool ---
  'ct.hero.headline': { en: 'UTM automation for marketing, media & analytics teams' },
  'ct.hero.bullet3': { en: 'Clean data for analytics & attribution' },
  'ct.hero.bullet4': { en: 'Optimized for media and performance teams' },
  'ct.hero.cta1': { en: 'Start trial', de: 'Kostenlos testen' },
  'ct.values.title': { en: 'The value for your team', de: 'Der Mehrwert für dein Team' },
  // DE: content team 11/2026 (docs/korrekturen-2026-11.md C-2, C-2a) — German on the DE page.
  'ct.values.card1.title': {
    en: 'Consistent UTM parameters – across all channels',
    de: 'Konsistente UTM-Parameter – über alle Kanäle',
  },
  'ct.why.solution.item1': { de: 'Standardisierte Parameter über alle Kanäle' },
  // C-3 ("Parameterlogs" was a slip) and C-7 (the section now names the tool's benefit).
  'ct.values.card1.description': {
    de: 'Einmal definiert, überall genutzt. Eine einheitliche Parameterlogik verhindert Wildwuchs, Tippfehler und unklare Kampagnenbezeichnungen.',
  },
  'ct.why.description': {
    de: 'Kampagnen werden immer komplexer. Touchpoints vervielfachen sich. Ohne konsistente Tracking-Parameter entstehen Datenlücken, Reporting-Brüche und ineffiziente Workflows – mit direktem Impact auf Media Spend und Performance. Mit dem Campaign Parameter Tool vermeidest du diese Probleme und bekommst valide UTM-Parameter für dein Marketing, ohne Mehraufwand.',
  },
  'ct.values.card3.description': {
    de: 'Keine mühsame manuelle Parameterpflege mehr in Excel-Sheets oder Slack-Threads. Parameter werden automatisch in Echtzeit generiert und dokumentiert.',
  },
  'ct.values.card2.title': { en: 'Zero maintenance – clear governance in the team' },
  'ct.values.card3.title': { en: 'Less time wasted – more campaigns' },
  'ct.values.card4.title': { en: 'Clean analytics & attribution' },
  'ct.demo.title': { en: 'How the tool works' },
  'ct.testimonials.title': { en: 'Experts trust us' },
  'ct.features.title': {
    en: 'Everything you need for clean tracking',
    de: 'Alles, was du für sauberes Tracking brauchst',
  },
  // Features 01–08: since the first commit (21.01.2026) the titles came from a
  // different list than the descriptions (the descriptions match the icons of
  // the live page). Titles now name what each description does, in the terms
  // of the CPT product sheet; each line adds its benefit (content team
  // 11/2026, docs/korrekturen-2026-11.md C-6). Live page unchanged.
  'ct.features.item1.title': { en: 'Generation', de: 'Generierung' },
  'ct.features.item1.description': {
    en: 'Create clean campaign URLs in a few clicks, with validation and a preview before you use them.',
    de: 'In wenigen Klicks erzeugst du saubere Kampagnen-URLs, mit Validierung und Vorschau vor dem Einsatz.',
  },
  'ct.features.item2.title': { en: 'Naming conventions', de: 'Namenskonventionen' },
  'ct.features.item2.description': {
    en: "Set naming conventions and parameter structures once, following your company's standards. Every new campaign follows them automatically.",
    de: 'Du legst Namenskonventionen und Parameterstrukturen einmal nach den Standards deines Unternehmens fest. Jede neue Kampagne folgt ihnen automatisch.',
  },
  'ct.features.item3.title': { en: 'Governance', de: 'Governance' },
  'ct.features.item3.description': {
    en: 'Templates and role-based permissions for marketing, media and analytics. Campaigns stay consistent across teams, brands and countries.',
    de: 'Vorlagen und rollenbasierte Rechte für Marketing, Media und Analytics. So bleiben Kampagnen auch über Teams, Marken und Länder hinweg einheitlich.',
  },
  'ct.features.item4.title': { en: 'Checks', de: 'Prüfung' },
  'ct.features.item4.description': {
    en: 'The tool checks every URL for naming conventions, duplicates and format rules. Errors show up before they reach your reporting.',
    de: 'Das Tool prüft jede URL auf Namenskonventionen, Dubletten und Formatvorgaben. Fehler fallen auf, bevor sie im Reporting landen.',
  },
  'ct.features.item5.title': { en: 'Bulk creation', de: 'Massenerstellung' },
  'ct.features.item5.description': {
    en: 'Generate hundreds of campaign URLs in one central step via CSV import or API.',
    de: 'Generiere hunderte Kampagnen-URLs in einem einzigen, zentralen Arbeitsgang via CSV-Import oder API.',
  },
  'ct.features.item6.title': { en: 'Integrations', de: 'Anbindung' },
  'ct.features.item6.description': {
    en: 'Native integration with GA4, Adobe Analytics and other analytics platforms, plus export to BI tools.',
    de: 'Native Anbindung an GA4, Adobe Analytics und weitere Analytics-Plattformen, Export auch in BI-Tools.',
  },
  'ct.features.item7.title': { en: 'Links', de: 'Links' },
  'ct.features.item7.description': {
    en: 'Built-in link shortener with custom domains and click tracking. Long campaign URLs become easy to share and stay measurable.',
    de: 'Integrierter Link-Kürzer mit eigenen Domains und Klick-Tracking. Lange Kampagnen-URLs werden teilbar und bleiben messbar.',
  },
  'ct.features.item8.title': { en: 'History', de: 'Historie' },
  'ct.features.item8.description': {
    en: 'Every change is logged in full, so you can trace what changed in a campaign for compliance and quality assurance.',
    de: 'Jede Änderung wird vollständig protokolliert, damit du für Compliance und Qualitätssicherung nachvollziehen kannst, was sich an einer Kampagne geändert hat.',
  },
  'ct.why.title': { en: 'Why clean UTM parameters are critical' },
  'ct.why.problem.title': { en: 'Without standards' },
  'ct.pricing.trialBadge': { en: '14 day free trial', de: '14 Tage kostenlos testen' },
  'ct.pricing.tier1.rooms': { en: '1 parameter space' },
  'ct.pricing.tier2.rooms': { en: '2 to 4 parameter spaces per space' },
  'ct.pricing.tier3.rooms': { en: '5+ parameter spaces per space' },
  'ct.pricing.cta': { en: 'Start trial' },
  'ct.trial.modal.title': { en: 'Start your free trial', de: '14 Tage kostenlos testen' },
  'ct.trial.modal.subtitle': { de: 'Füll das Formular aus und wir melden uns in Kürze bei dir.' },
  'ct.trial.modal.email': { en: 'Email address' },
  'ct.trial.modal.submit': { en: 'Submit trial request', de: 'Testzugang anfordern' },
  'ct.trial.modal.success': { de: 'Vielen Dank! Wir melden uns in Kürze bei dir.' },
  'ct.demo.modal.title': { en: 'Request your demo', de: 'Demo anfragen' },
  'ct.demo.modal.subtitle': { de: 'Füll das Formular aus und wir vereinbaren eine persönliche Demo.' },
  'ct.demo.modal.submit': { en: 'Submit demo request', de: 'Demo-Anfrage absenden' },
  'ct.faq.title': { en: 'Frequently asked questions' },
  'ct.faq.item2.answer': {
    de: 'Ja – sämtliche Parameterstrukturen lassen sich flexibel an deine internen Standards anpassen. Du kannst eigene Templates, Naming Conventions und Validierungsregeln erstellen, die zu deiner Unternehmensstruktur passen.',
  },
  'ct.faq.item4.answer': {
    de: 'Die Abrechnung erfolgt pro Seat oder pro Team – je nach Use Case. Kontaktiere uns für ein individuelles Angebot, das zu deinen Anforderungen passt.',
  },
  'ct.cta.button': { en: 'Request demo' },

  // --- Contact ---
  'contact.form.email': { en: 'Email address', de: 'E-Mail-Adresse' },
  'contact.form.submit': { en: 'Send request' },

  // --- Imprint, privacy policy, what's new — DE in "du", TMG → DDG, EN in sentence case (as in Figma) ---
  'imprint.hero.title': { en: 'Imprint', de: 'Impressum' },
  'imprint.section1.title': { en: 'Information according to § 5 DDG (German Digital Services Act)', de: 'Angaben gemäß § 5 DDG' },
  'imprint.section2.title': { en: 'Register entry' },
  'imprint.section3.title': { en: 'Image credits' },
  'imprint.section4.content.title': { en: 'Liability for content' },
  'imprint.section4.content.text': { en: 'The contents of our pages were created with the greatest care. However, we cannot guarantee the accuracy, completeness, or topicality of the content. As a service provider, we are responsible for our own content on these pages in accordance with § 7 Para. 1 DDG under general law. According to §§ 8 to 10 DDG, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity. Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the time of knowledge of a specific infringement. Upon notification of such violations, we will remove this content immediately.', de: 'Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.' },
  'imprint.section4.links.title': { en: 'Liability for links' },
  'imprint.section4.copyright.text': { de: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Solltest du trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.' },
  'imprint.section4.privacy.title': { en: 'Privacy' },
  // Processors are named as not being third parties (feedback on the privacy text, 09.12.2026).
  'imprint.section4.privacy.text1': {
    en: 'The use of our website is generally possible without providing personal data. Insofar as personal data (e.g., name, address, or email addresses) is collected on our pages, this is always done on a voluntary basis as far as possible. This data will not be passed on to third parties without your express consent. Service providers that process data on our behalf and on our instructions (processors under Art. 28 GDPR) are not third parties (Art. 4 (10) GDPR). The following sections list the providers we use.',
    de: 'Die Nutzung unserer Webseite ist in der Regel ohne Angabe personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder eMail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets auf freiwilliger Basis. Diese Daten werden ohne deine ausdrückliche Zustimmung nicht an Dritte weitergegeben. Dienstleister, die Daten in unserem Auftrag und nach unseren Weisungen verarbeiten (Auftragsverarbeiter nach Art. 28 DSGVO), gelten nicht als Dritte (Art. 4 Nr. 10 DSGVO). Welche Dienstleister wir einsetzen, steht in den folgenden Abschnitten.',
  },
  'imprint.empco.title': { en: 'EmpCo Audit (greenwashing check)' },
  'imprint.empco.intro': { de: 'Über das EmpCo-Audit-Formular auf dieser Website kannst du eine kostenlose, KI-gestützte Prüfung deiner Website auf Nachhaltigkeits-/Greenwashing-Aussagen anfordern. Für diese Verarbeitung gelten ergänzend zu den allgemeinen Hinweisen die folgenden Angaben.' },
  'imprint.empco.purpose.value': { de: 'Erstellung eines kostenlosen EmpCo-Audits deiner Website als unverbindliche Marketing-Leistung der iCompetence GmbH.' },
  'imprint.empco.legalBasis.value': { de: 'Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen auf deine Anfrage hin).' },
  // How long Anthropic keeps the content (feedback on the privacy text, 09.12.2026). Standard API terms, no
  // zero data retention (Dennis, 09.12.2026); periods from privacy.claude.com, "How long do you store my
  // organization's data?" (01.07.2026). 30 days and no training on the content: confirmed by Lionel, who
  // runs the audit (09.12.2026).
  'imprint.empco.retention.value': {
    en: 'Until the request is completed, no longer than 12 months after initial contact. Deletion is possible at any time on request by email to info@icompetence.de. At Anthropic: according to Anthropic, the inputs and outputs of the AI analysis are deleted within 30 days. If Anthropic\'s automated safety check flags content as a violation of its usage policy, Anthropic may keep that content for up to 2 years and the result of the check for up to 7 years. Anthropic does not use the content to train its models.',
    de: 'Bis zum Abschluss der Anfrage, längstens 12 Monate nach Erstkontakt. Auf Wunsch jederzeit Löschung per Mail an info@icompetence.de. Bei Anthropic: Die Ein- und Ausgaben der KI-Analyse werden nach Angaben von Anthropic innerhalb von 30 Tagen gelöscht. Stuft Anthropics automatische Sicherheitsprüfung Inhalte als Verstoß gegen die Nutzungsrichtlinien ein, kann Anthropic diese Inhalte bis zu 2 Jahre und das Ergebnis der Prüfung bis zu 7 Jahre aufbewahren. Zum Training seiner Modelle verwendet Anthropic die Inhalte nicht.',
  },
  // No promise that nothing reaches Anthropic: an automatic replacement misses things (feedback on the privacy text, 09.12.2026).
  'imprint.empco.pseudonymization.value': {
    en: 'Before website content is transmitted to Anthropic, we automatically replace personal data in it (names, email addresses, phone numbers, IBANs) with placeholders. The detection is automated and does not catch every item. Individual data, such as names in running text, can therefore go undetected and reach Anthropic in plain text. Before the audit is delivered to you, the original content is reinserted.',
    de: 'Vor der Übermittlung an Anthropic ersetzen wir personenbezogene Daten in den analysierten Website-Inhalten (Namen, E-Mail-Adressen, Telefonnummern, IBANs) automatisiert durch Platzhalter. Die Erkennung läuft automatisch und findet nicht jede Angabe. Einzelne Daten, etwa Namen in einem Fließtext, können deshalb unerkannt bleiben und im Klartext an Anthropic gelangen. Vor Auslieferung des Audits an dich werden die ursprünglichen Inhalte wieder eingefügt.',
  },
  'imprint.empco.noAutomatedDecision.value': { de: 'Das Audit wird KI-gestützt erstellt. Alle Ergebnisse werden vor Versand redaktionell geprüft. Es findet kein Profiling und keine automatisierte Entscheidung mit rechtlicher Wirkung dir gegenüber statt.' },
  'whatsNew.hero.title': { en: "What's new at iCompetence" },
  'whatsNew.hero.subtitle': { de: 'Entdecke unsere neuesten Produkte, Features und Updates.' },
  'whatsNew.march2026.item1.description': { de: 'Unser KI-gestützter Analytics Agent ist jetzt für alle Kunden verfügbar. Verbinde beliebige Datenquellen, stelle Fragen in natürlicher Sprache und erhalte sofortige Visualisierungen und Insights.' },
  'whatsNew.february2026.item1.description': { de: 'iKnow unterstützt jetzt die Aufnahme mehrsprachiger Dokumente und eine verbesserte semantische Suche über deine gesamte Wissensbasis. Finde die richtigen Informationen schneller als je zuvor.' },
  'whatsNew.february2026.item2.title': { en: 'Privacy-led AI — our principle for AI with sensitive data', de: 'Privacy-led AI — unser Prinzip für KI mit sensiblen Daten' },
  'whatsNew.february2026.item2.description': { en: 'AI comes to your data, not the other way around. Clarity, responsibility, transparency and security: the four principles we follow when implementing AI inside your infrastructure.', de: 'KI kommt zu deinen Daten, nicht umgekehrt. Klarheit, Verantwortung, Transparenz und Sicherheit: Nach diesen vier Prinzipien setzen wir KI in deiner Infrastruktur um.' },
  'whatsNew.january2026.item2.description': { de: 'Speichere und verwende deine häufigsten UTM-Parameter-Konfigurationen mit unserer neuen Vorlagenbibliothek. Teile Vorlagen im Team für konsistentes Kampagnen-Tracking.' },

  // --- Shared (all pages) — docs/i18n-luecken.md §11a ---
  // Buttons say what happens, in the infinitive ("Kontakt aufnehmen"), not as an imperative (Dennis, 13.11.2026).
  'cta.button': { de: 'Erstgespräch buchen' },
  'burgerMenu.products': { en: 'Products & tools' },
  'burgerMenu.whatsNew': { en: "What's new" },
  // Content-Guidelines: „Privacy-led AI“, never „Privacy-Led AI“ (as in the nav).
  'burgerMenu.privacyLedAi': { en: 'Privacy-led AI', de: 'Privacy-led AI' },
  // Labels above the contact data are eyebrows (uppercase via CSS), without
  // the live site's parentheses — this also reads "Telefon: …" in the imprint.
  'footer.inquiries': { en: 'Inquiries', de: 'Anfragen' },
  'footer.phone': { en: 'Phone', de: 'Telefon' },
};
