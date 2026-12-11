'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { lavenderOverrides } from './lavender-overrides';
import { lavenderSeo } from './lavender-seo';
import { lavenderLegal } from './lavender-legal';

export type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface Translations {
  [key: string]: {
    en: string;
    de: string;
  };
}

export const translations: Translations = {
  // Header
  'header.contact': {
    en: 'Contact us',
    de: 'Kontaktiere uns'
  },
  
  // Hero
  'hero.headline': {
    en: 'Empowering the Agentic Future. Built on Trust.',
    de: 'Empowering the Agentic Future. Built on Trust.'
  },
  'hero.learnMore': {
    en: 'Learn more about us',
    de: 'Erfahre mehr über uns'
  },

  // Be Among Section
  'beAmong.title': {
    en: 'Be among the top 10 %.',
    de: 'Sei Teil der 10%'
  },
  'beAmong.text': {
    en: 'Over 90% of AI projects in companies fail.* One of the main reasons: the dataset. With us you will get the dataset that makes you one of the successful 10%: Fit for AI. Find out about the latest analytics hacks, standard and custom AI solutions and how to boost your marketing with context data while keeping your data to yourself.',
    de: 'Über 90% aller KI-Projekte in Unternehmen scheitern.* Einer der Hauptgründe: die Datenbasis. Bei uns erhalten Sie die Datenbasis, mit der Sie zu den erfolgreichen 10% gehören werden – Fit for AI. Entdecken Sie die neuesten Analytics-Hacks, Standard- oder maßgeschneiderte KI-Lösungen und erfahren Sie, wie Sie Ihr Marketing mit Kontextdaten stärken können, ohne Ihre Daten herauszugeben.'
  },
  'beAmong.source': {
    en: '(*MIT, 2025, State of AI in Business 2025)',
    de: '(*MIT, 2025, State of AI in Business 2025)'
  },

  // Offer Section
  'offer.label': {
    en: 'Our Approach',
    de: 'Unser Ansatz'
  },
  'offer.title': {
    en: 'Be Better. Be Faster. Be AI.',
    de: 'Be Better. Be Faster. Be AI.'
  },
  'offer.subline': {
    en: 'Thinking about the advantages of AI, but your toolstack resembles a wilderness and your database a nightmare? No need to worry, help is at hand: We help you close the gaps in your database with Context Data, boost your data to a quality-level that will see your AI Agents deliver reliable results at a speed you haven\'t dreamt of before.',
    de: 'Sie möchten die Vorteile von KI nutzen, aber Ihr Toolstack ist unerschlossenes Land und Ihre Datenbank ein Albtraum? Kein Grund zur Sorge – Hilfe ist nah: Wir schließen Ihre Datenlücken mit Context Data und heben Ihre Datenqualität auf ein Niveau, mit dem Ihre KI-Agenten zuverlässig gute Ergebnisse liefern– schneller, als Sie es für möglich gehalten hätten.'
  },
  'offer.left.headline': {
    en: 'How To Context Data',
    de: 'How To Context Data'
  },
  'offer.left.intro': {
    en: 'No effective AI without context data.',
    de: 'Keine effektive KI ohne Kontextdaten.'
  },
  'offer.left.copy': {
    en: 'AI can boost your company\'s performance - but more than 40% of public AI search engine results are incorrect, due to misleading data. Get the data you need for the AI performance you want to excel in the AI race! We offer everything to enhance your company\'s data quality and quite a few AI hacks you will find hard to get anywhere else.',
    de: 'KI kann die Performance Ihres Unternehmens immens steigern – aber über 40% der öffentlich verfügbaren KI-Suchergebnisse sind falsch. Der Grund: irreführende Daten. Holen Sie sich die Daten, die Sie für die KI-Performance benötigen, damit Sie im KI-Rennen an der Spitze mitlaufen! Wir bieten alles, um die Datenqualität Ihres Unternehmens zu steigern, plus einige KI-Hacks, die Sie kaum irgendwo anders finden werden.'
  },
  'offer.left.outcome': {
    en: ' Measurable data quality, fewer silos, reliable KPIs, lower MarTech complexity.',
    de: 'Messbare Datenqualität, weniger Silos, verlässliche KPIs, geringere MarTech-Komplexität.'
  },
  'offer.left.accordionTitle': {
    en: 'Learn more about our Core Services:',
    de: 'Das können wir für Sie tun:'
  },
  'offer.left.service1': {
    en: 'Data layer architecture & governance',
    de: 'Data-Layer-Architecture & Governance'
  },
  'offer.left.service2': {
    en: 'Web & app tracking (Adobe, GA4, server‑side, consent integration)',
    de: 'Web- & App-Tracking (Adobe, GA4, server-seitig, Consent-Integration)'
  },
  'offer.left.service3': {
    en: 'Analytics setups & dashboards (Adobe/Google/BI)',
    de: 'Analytics-Setups & Dashboards (Adobe/Google/BI)'
  },
  'offer.left.service4': {
    en: 'Campaign parameter framework & taxonomy',
    de: 'Kampagnenparameter-Framework & Taxonomie'
  },
  'offer.left.service5': {
    en: 'CDP/CRM/Adtech connectivity & APIs',
    de: 'CDP/CRM/Adtech-Konnektivität & APIs'
  },
  'offer.left.service6': {
    en: 'QA, tag audits & monitoring',
    de: 'QA, Tag-Audits & Monitoring'
  },
  'offer.left.service7': {
    en: 'Training & enablement (Analytics, Marketing, Product)',
    de: 'Training & Enablement (Analytics, Marketing, Product)'
  },
  'offer.right.headline': {
    en: 'Be Part of the Agentic Era',
    de: 'Be Part of the Agentic Era'
  },
  'offer.right.intro': {
    en: 'From experiments to productive AI workflows.',
    de: 'Von Experimenten zu produktiven KI-Workflows.'
  },
  'offer.right.copy': {
    en: 'Consulting and implementation of custom AI solutions — from use‑case roadmaps and agents & automations to proprietary tools built on your data foundation.',
    de: 'Beratung und Implementierung maßgeschneiderter KI-Lösungen – von Use-Case-Roadmaps und Agenten & Automatisierungen bis hin zu proprietären Tools, die auf Ihrer Datenbasis aufbauen.'
  },
  'offer.right.outcome': {
    en: 'Faster time‑to‑value, productive automations, measurable impact on revenue & efficiency.',
    de: 'Schnellere Time-to-Value, produktive Automatisierungen, messbare Auswirkungen auf Umsatz & Effizienz.'
  },
  'offer.right.accordionTitle': {
    en: 'We are at your service:',
    de: 'Wir sind für Sie da:'
  },
  'offer.right.service1': {
    en: 'AI strategy & use‑case portfolio (prioritised by value/feasibility)',
    de: 'KI-Strategie & Use-Case-Portfolio'
  },
  'offer.right.service2': {
    en: 'Agentic workflows & orchestration (prompting, tools, guardrails)',
    de: 'Agentic Workflows & Orchestrierung (Prompting, Tools, Guardrails)'
  },
  'offer.right.service3': {
    en: 'Prototyping → pilot → scale',
    de: 'Prototyping → Pilot → Skalierung'
  },
  'offer.right.service4': {
    en: 'Integration into existing systems (Analytics, CRM, CMS, ticketing, BI)',
    de: 'Integration in bestehende Systeme (Analytics, CRM, CMS, Ticketing, BI)'
  },
  'offer.right.service5': {
    en: 'Proprietary tools/agents (e.g., Reporting Agent, Campaign QA Agent, Knowledge Copilot)',
    de: 'Proprietäre Tools/Agenten (z. B. Reporting Agent, Campaign QA Agent, Knowledge Copilot)'
  },
  'offer.right.service6': {
    en: 'Security & compliance (PII/GDPR, access, auditability)',
    de: 'Security & Compliance (PII/GDPR, Zugriff, Auditierbarkeit)'
  },

  // Offer Outcome Label
  'offer.outcomeLabel': {
    en: 'Outcome: ',
    de: 'Ihr Vorteil: '
  },

  // Context Data Tools Carousel
  'contextTools.title': {
    en: 'More context for your data',
    de: 'Mehr Kontext für deine Daten'
  },
  'contextTools.tool1.title': {
    en: 'Campaign Parameter Tool',
    de: 'Kampagnenparameter-Tool'
  },
  'contextTools.tool1.description': {
    en: 'A tool that helps marketers to leverage their campaign parameter framework for better campaign data.',
    de: 'Ein Tool, das Marketing-Teams hilft, Ihr Kampagnenparameter-Framework optimal zu nutzen. Für bessere Kampagnendaten.'
  },
  'contextTools.tool2.title': {
    en: 'Tracking & Analytics',
    de: 'Tracking & Analytics'
  },
  'contextTools.tool2.description': {
    en: 'How do customers behave on your digital channels? How does this affect sales? Why does one campaign work and another fail? We are certified in many of the leading analytics enterprise solutions and can guide you through planning, configuration, and implementation.',
    de: 'Wie verhalten sich Ihre Kund:innen auf Ihren digitalen Kanälen? Wie wirkt sich das auf Verkäufe aus? Warum funktioniert eine Kampagne – und eine andere nicht? Bekommen Sie mit uns die richtigen Insights! Wir sind in vielen führenden Enterprise-Analytics-Lösungen zertifiziert und unterstützen Sie bei Planung, Konfiguration und Implementierung.'
  },
  'contextTools.tool3.title': {
    en: 'Consent Risk Audit',
    de: 'Consent-Risiko-Audit'
  },
  'contextTools.tool3.description': {
    en: 'Comprehensive privacy and consent compliance assessment. Identify risks, gaps, and opportunities in your data collection practices with actionable recommendations.',
    de: 'Umfassende Analyse von Datenschutz- und Consent-Compliance. Identifizieren Sie Risiken, Lücken und Optimierungschancen in Ihren Datenerhebungsprozessen – und erhalten Sie von uns Handlungsempfehlungen.'
  },

  // How We Work
  'howWeWork.title': {
    en: 'This is how we work',
    de: 'This is how we work'
  },
  'howWeWork.step1.label': {
    en: 'Assess',
    de: 'Assess'
  },
  'howWeWork.step1.description': {
    en: 'Quick audit of tracking, data layer, parameters & systems',
    de: 'Schneller Audit von Tracking, Data Layer, Parametern & Systemen'
  },
  'howWeWork.step2.label': {
    en: 'Align',
    de: 'Align'
  },
  'howWeWork.step2.description': {
    en: 'Define target picture, use cases, KPI framework & governance',
    de: 'Zielbild, Use Cases, KPI-Framework & Governance definieren'
  },
  'howWeWork.step3.label': {
    en: 'Build',
    de: 'Build'
  },
  'howWeWork.step3.description': {
    en: 'Implement, integrate, train; pilot/PoC for AI applications',
    de: 'Implementieren, integrieren, trainieren; Pilot/PoC für KI-Anwendungen'
  },
  'howWeWork.step4.label': {
    en: 'Scale',
    de: 'Scale'
  },
  'howWeWork.step4.description': {
    en: 'Monitoring, automations & rollout across teams',
    de: 'Monitoring, Automatisierungen & Rollout über alle Teams'
  },

  // Metrics
  'metrics.title': {
    en: 'Metrics that matter',
    de: 'Metrics that matter'
  },
  'metrics.description': {
    en: 'Managing a small business today is already tough. Avoid further complications by ditching outdated, tedious trade methods. Our goal is to streamline SMB trade, making it easier and faster than ever.',
    de: 'Die Führung eines kleinen Unternehmens ist heute schon schwierig genug. Vermeide weitere Komplikationen, indem du veraltete, mühsame Handelsmethoden aufgibst. Unser Ziel ist es, den KMU-Handel zu rationalisieren und ihn einfacher und schneller als je zuvor zu machen.'
  },
  'metrics.stat1.value': {
    en: '40 %',
    de: '40 %'
  },
  'metrics.stat1.label': {
    en: 'Uplift in data coverage & quality ',
    de: 'mehr Datenabdeckung & -qualität'
  },
  'metrics.stat2.value': {
    en: '< 6 weeks',
    de: '< 6 Wochen'
  },
  'metrics.stat2.label': {
    en: 'Time to value for your first efficient agent',
    de: 'Erhalten Sie Ihren ersten auf Ihre Bedürfnisse abgestimmten Agenten in wenigen Wochen.'
  },

  // Agentic Tools Carousel
  'agenticTools.title': {
    en: 'Our Tools for the Agentic Era',
    de: 'Our Tools for the Agentic Era'
  },
  'agenticTools.tool1.title': {
    en: 'ICU – Customer Journey Explorer',
    de: 'ICU – Customer Journey Explorer'
  },
  'agenticTools.tool1.description': {
    en: 'A new dimension to your customer\'s journey: Instant oversight on each touchpoint in depth as well as the whole context at once. Easy to use, easier to comprehend. Why hasn\'t that been here before? With ICU you can map and analyze customer touchpoints with zero-party data insights. Understand authentic user journeys without tracking, using consented personal context for genuine experience optimization.',
    de: 'Die neue Dimension Ihrer Customer Journey: Erhalten Sie Überblick über jeden Touchpoint. Vom kleinsten Detail bis zum großen Kontext, alles auf einen Blick. Einfach zu nutzen, noch einfacher zu verstehen. Warum gab es das nicht schon früher? Mit ICU können Sie Customer Touchpoints mit Zero-Party-Data-Insights abbilden und analysieren. So wird Ihre Customer Journey real. Insights ohne Tracking. Mit freiwillig geteilten, persönlichen Kontext für echte Experience-Optimierung.'
  },
  'agenticTools.tool2.title': {
    en: 'Intelligentic Search',
    de: 'Intelligentic Search'
  },
  'agenticTools.tool2.description': {
    en: 'Our semantic search for your website. Deliver dynamic, contextual personalization powered by user-owned data. Create relevant experiences that adapt in real-time while respecting privacy and user control. The better Rufus with more options and better usabilty. For your company with your CI and exactly the information you want to provide. Be more relevant for your customers with less effort.',
    de: 'Unsere semantische Suche für Ihre Website. Bieten Sie Ihren Kunden dynamische, kontextuelle Personalisierung auf Basis nutzereigener Daten. Erstellen Sie relevante Erlebnisse, die sich in Echtzeit anpassen – bei voller Wahrung von Datenschutz und Nutzerkontrolle. Der bessere Rufus: mehr Optionen, bessere Usability. Für Ihr Unternehmen, in Ihrem CI und mit genau den Informationen, die Sie bereitstellen möchten. Mehr Relevanz für Ihre Kund:innen – mit weniger Aufwand.'
  },
  'agenticTools.tool3.title': {
    en: 'iKnow',
    de: 'iKnow'
  },
  'agenticTools.tool3.description': {
    en: 'The central knowledge platform for your organization. AI-powered, local, and secure – iKnow transforms distributed information into a structured, always-available knowledge foundation for better decisions and future AI applications.',
    de: 'Die zentrale Wissensplattform für Ihr Unternehmen. KI-basiert, lokal und sicher – iKnow verwandelt verteiltes Wissen in eine strukturierte, jederzeit verfügbare Wissensgrundlage für bessere Entscheidungen und zukunftssichere KI-Anwendungen.'
  },
  'agenticTools.empco.title': {
    en: 'EmpCo Audit',
    de: 'EmpCo Audit'
  },
  'agenticTools.empco.description': {
    en: 'The EmpCo Directive (EU 2024/825) bans greenwashing from 27 September 2026. That includes vague claims like "climate-neutral" or "eco-friendly", unverified sustainability labels and offset-based climate promises. Our automated EmpCo Audit scans your website for risky green claims and shows, in plain language, what needs to change before the deadline, so your sustainability communication stays compliant and credible.',
    de: 'Die EmpCo-Richtlinie (EU 2024/825) verbietet ab dem 27. September 2026 Greenwashing. Dazu zählen pauschale Aussagen wie „klimaneutral" oder „umweltfreundlich", nicht zertifizierte Nachhaltigkeitssiegel und kompensationsbasierte Klimaversprechen. Unser automatischer EmpCo-Audit prüft Ihre Website auf riskante Green Claims und zeigt verständlich, was Sie bis zum Stichtag anpassen müssen, damit Ihre Nachhaltigkeitskommunikation rechtssicher und glaubwürdig bleibt.'
  },
  'agenticTools.analytics.title': {
    en: 'Analytics Agent',
    de: 'Analytics Agent'
  },
  'agenticTools.analytics.description': {
    en: 'The AI agent for your data. Connect any data source and ask questions in plain language. The Analytics Agent delivers analyses, visualizations and insights at the touch of a button. No more waiting on reports or wrestling with dashboards: get the answers you need, directly from your own data.',
    de: 'Der KI-Agent für Ihre Daten. Verbinden Sie beliebige Datenquellen und stellen Sie Fragen in natürlicher Sprache. Der Analytics Agent liefert Analysen, Visualisierungen und Insights auf Knopfdruck. Kein Warten auf Reports, kein Ringen mit Dashboards: Erhalten Sie die Antworten, die Sie brauchen, direkt aus Ihren eigenen Daten.'
  },

  // iKnow Page
  'iknow.hero.subtitle': {
    en: 'AI without knowledge is just another tool',
    de: 'KI ohne Wissen ist nur ein weiteres Tool'
  },
  'iknow.anchor.intro': {
    en: 'Intro',
    de: 'Intro'
  },
  'iknow.anchor.statusQuo': {
    en: 'Status Quo',
    de: 'Status Quo'
  },
  'iknow.anchor.whatIs': {
    en: 'About iKnow',
    de: 'Über iKnow'
  },
  'iknow.anchor.benefits': {
    en: 'Your Benefits',
    de: 'Ihr Mehrwert'
  },
  'iknow.anchor.intoTool': {
    en: 'How it works',
    de: 'So funktioniert\'s'
  },
  'iknow.anchor.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },
  'iknow.intro.quote': {
    en: '"Every company\'s business data is their gold mine."',
    de: '"Every company\'s business data is their gold mine."'
  },
  'iknow.intro.quoteAuthor': {
    en: ' – Jensen Huang, 2024',
    de: ' – Jensen Huang, 2024'
  },
  'iknow.intro.p1': {
    en: 'Your company holds a gold mine: the collective knowledge of your organization and employees, built up over years.',
    de: 'Ihr Unternehmen besitzt eine Goldmine: Das kollektive Wissen Ihrer Organisation und Ihrer Mitarbeiter, das Sie über Jahre aufgebaut haben.'
  },
  'iknow.intro.p2': {
    en: 'Uncover this treasure! AI enables you to make individual knowledge available to everyone. A knowledge pool instead of an island, structure instead of silos, accessible to all.',
    de: 'Heben Sie diesen Schatz! KI ermöglicht Ihnen, das personengebundene Wissen allen verfügbar zu machen. Ein Wissenspool statt einer Insel, Struktur statt Silo, zugänglich für alle.'
  },
  'iknow.intro.p3': {
    en: 'How does it work? With iKnow:',
    de: 'Wie das geht? Mit iKnow:'
  },
  'iknow.what.title': {
    en: 'What is iKnow?',
    de: 'Was ist iKnow?'
  },
  'iknow.what.p1': {
    en: 'iKnow is the central knowledge platform for companies and organizations that want to make their knowledge sustainably usable. It captures knowledge where it arises in everyday work – simply, intuitively, automated, AI-based, secure, and without additional effort for employees.',
    de: 'iKnow ist die zentrale Wissensplattform für Unternehmen und Organisationen, die ihr Wissen nachhaltig nutzbar machen wollen. Sie sammelt Wissen dort, wo es im Arbeitsalltag entsteht – einfach, intuitiv, automatisiert, KI-basiert, sicher und ohne zusätzlichen Aufwand für Mitarbeitende.'
  },
  'iknow.what.p2': {
    en: 'It grows with your company\'s knowledge. Continuous learning? Of course – that\'s what you do too.',
    de: 'Sie wächst mit dem Wissen Ihres Unternehmens. Kontinuierlich lernen? Selbstverständlich, das tun Sie ja auch.'
  },
  'iknow.what.p3': {
    en: 'But with full transparency: you retain complete control over content, sources, and processing. All data stays local within your company, with no external connections – no public AI APIs.',
    de: 'Aber bitte transparent: Sie behalten die volle Kontrolle über Inhalte, Quellen und Verarbeitung. Alle Daten bleiben lokal im Unternehmen, ohne Anbindung nach außen, also ohne öffentliche KI-APIs.'
  },
  'iknow.what.p4': {
    en: '\u2192 This is how iKnow transforms distributed information within your company into a secure, structured, and always-available knowledge foundation for better decisions and future AI applications.',
    de: '\u2192 So verwandelt iKnow im Unternehmen verteilte Informationen in eine sichere, strukturierte und jederzeit verfügbare Wissensgrundlage für bessere Entscheidungen und zukünftige KI-Anwendungen.'
  },
  'iknow.guidance.title': {
    en: 'Here\'s what you get!',
    de: 'Das haben Sie nun davon!'
  },
  'iknow.card1.title': {
    en: 'All knowledge sources united',
    de: 'Alle Wissensquellen vereint'
  },
  'iknow.card1.description': {
    en: 'iKnow connects via API to tools like Microsoft 365, Google Workspace, or Slack. It brings distributed knowledge together in one central place.',
    de: 'iKnow verbindet sich per API mit Tools wie Microsoft 365, Google Workspace oder Slack. Es führt verteiltes Wissen zentral zusammen.'
  },
  'iknow.card2.title': {
    en: 'Organized and structured',
    de: 'Aufgeräumt und strukturiert'
  },
  'iknow.card2.description': {
    en: 'Emails, chats, and documents are automatically captured and standardized. This way, overwhelming amounts of data are transformed by local AI into a clearly structured knowledge base.',
    de: 'E-Mails, Chats und Dokumente werden automatisch erfasst und standardisiert. So werden unübersichtliche Datenmengen durch lokale KI zu einer klar strukturierten Wissensbasis.'
  },
  'iknow.card3.title': {
    en: 'Optional: Use conversations too',
    de: 'Optional: Nutzen Sie auch Gespräche'
  },
  'iknow.card3.description': {
    en: 'iKnow can transcribe meetings and workshops, integrating new knowledge directly into the system. This way, you can capture knowledge before it\'s lost – if desired.',
    de: 'iKnow kann Meetings und Workshops transkribieren und so neues Wissen direkt in das System integrieren. So können Sie, wenn gewünscht, Wissen sichern, bevor es verloren geht.'
  },
  'iknow.card4.title': {
    en: 'Today\'s knowledge for tomorrow',
    de: 'Wissen von heute für morgen'
  },
  'iknow.card4.description': {
    en: 'Preserve the knowledge of today\'s generations for the future: iKnow permanently safeguards your most valuable resource, securing your company\'s collective memory.',
    de: 'Sichern Sie Wissen heutiger Generationen für künftige: iKnow bewahrt Ihre wertvollste Ressource dauerhaft und sichert so das kollektive Gedächtnis Ihres Unternehmens.'
  },
  'iknow.card5.title': {
    en: 'Security and sovereignty',
    de: 'Sicherheit und Souveränität'
  },
  'iknow.card5.description': {
    en: 'iKnow works locally: as desktop software, it processes data securely on-site. Maintain control over your data and knowledge at all times.',
    de: 'iKnow arbeitet lokal: Als Desktop-Software verarbeitet es Daten sicher vor Ort. Behalten Sie die Kontrolle über Ihre Daten und Ihr Wissen, jederzeit.'
  },
  'iknow.card6.title': {
    en: 'Ready for your enterprise AI',
    de: 'Bereit für Ihre Unternehmens-KI'
  },
  'iknow.card6.description': {
    en: 'iKnow builds the data foundation you need for AI agents. This way, your company becomes ready for the future with AI in no time – automated, simple, data-secure, and state of the art.',
    de: 'iKnow baut für Sie die Datengrundlage, die Sie für die Nutzung von KI-Agenten benötigen. So wird Ihr Unternehmen in kurzer Zeit bereit für die Zukunft mit KI – automatisiert, einfach, datensicher und auf der Höhe der Zeit.'
  },
  'iknow.howItWorks.title': {
    en: 'Discover iKnow: A look into the tool',
    de: 'Entdecken Sie iKnow: Der Blick ins Tool'
  },
  'iknow.howItWorks.p1': {
    en: 'The question is not whether you use AI. But what you build it on.',
    de: 'Die Frage ist nicht, ob Sie KI einsetzen. Sondern worauf Sie sie aufbauen.'
  },
  'iknow.howItWorks.p2': {
    en: 'Success and security go hand in hand: only with a secure, internal knowledge base can AI be safe and successful. Make AI your competitive advantage!',
    de: 'Erfolg und Sicherheit bedingen sich gegenseitig: Nur mit einer sicheren, internen Wissensbasis kann KI sicher und erfolgreich sein. Machen Sie KI zu Ihrem Wettbewerbsvorteil!'
  },

  // EmpCo Audit Page
  'empco.hero.kicker': {
    en: 'In force since 27 Sep 2026 · Directive (EU) 2024/825',
    de: 'Gilt seit 27.09.2026 · EU-Richtlinie 2024/825'
  },
  // Second line of the H1 (the search phrase the page targets)
  'empco.hero.headline': {
    en: 'Check your website for greenwashing.',
    de: 'Website auf Greenwashing prüfen.'
  },
  'empco.hero.subtitle': {
    en: 'Sustainability that holds up under scrutiny: our AI-powered EmpCo check shows which environmental claims on your website are defensible and which put you at risk. With a verbatim quote, location and legal reference for every finding.',
    de: 'Nachhaltigkeit, die der Prüfung standhält: Der KI-gestützte EmpCo Check zeigt, welche Umweltaussagen auf Ihrer Website belegbar sind und welche zum Abmahnrisiko werden. Mit Zitat, Fundstelle und Regelverweis für jeden Befund.'
  },
  'empco.header.contact': {
    en: 'Contact us',
    de: 'Kontakt aufnehmen'
  },
  'empco.hero.ctaPrimary': {
    en: 'Request a free sample page',
    de: 'Kostenlose Probeseite anfordern'
  },
  'empco.hero.ctaSecondary': {
    en: 'How the EmpCo Audit works',
    de: 'So funktioniert der EmpCo Audit'
  },
  'empco.anchor.intro': {
    en: 'Intro',
    de: 'Intro'
  },
  'empco.anchor.why': {
    en: 'Why now',
    de: 'Warum jetzt'
  },
  'empco.anchor.what': {
    en: 'About the Audit',
    de: 'Über den Audit'
  },
  'empco.anchor.features': {
    en: 'What sets it apart',
    de: 'Was zeichnet es aus'
  },
  'empco.anchor.test': {
    en: 'Try it first',
    de: 'Erst testen'
  },
  'empco.anchor.directive': {
    en: 'EmpCo explained',
    de: 'EmpCo erklärt'
  },
  'empco.anchor.faq': {
    en: 'FAQ',
    de: 'FAQ'
  },
  'empco.anchor.knowledge': {
    en: 'Knowledge',
    de: 'Wissen'
  },
  'empco.anchor.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },

  // Section 2: Why now
  'empco.why.title': {
    en: 'Since 27 Sep 2026: environmental claims need evidence.',
    de: 'Seit 27.09.2026: Umweltaussagen brauchen Belege.'
  },
  'empco.why.p1': {
    en: 'Since 27 September 2026, the Empowering Consumers Directive (EmpCo, Directive (EU) 2024/825) has applied; in Germany it is transposed into the Act against Unfair Competition (UWG). Terms such as “climate-neutral”, “sustainable” or “environmentally friendly” are now only allowed with proof. Without proof, companies face cease-and-desist letters, fines and reputational damage. Greenwashing has become expensive.',
    de: 'Seit dem 27. September 2026 gilt die Empowering Consumers Directive (EmpCo, Richtlinie (EU) 2024/825), in Deutschland umgesetzt im Gesetz gegen den unlauteren Wettbewerb (UWG). Begriffe wie „klimaneutral“, „nachhaltig“ oder „umweltfreundlich“ sind seitdem nur noch mit Nachweis erlaubt. Ohne Nachweis drohen Abmahnungen nach UWG, Bußgelder und Reputationsschäden. Greenwashing ist teuer geworden.'
  },
  'empco.why.p2': {
    en: 'At the same time, the CSRD is tightening the requirements for non-financial reporting. Statements on your website have to match your ESG reporting. Anyone with gaps stands out — internally, externally, in court.',
    de: 'Parallel verschärft die CSRD die Anforderungen an die nicht-finanzielle Berichterstattung. Aussagen auf Ihrer Website müssen zu Ihrer ESG-Berichterstattung passen. Wer hier Lücken hat, fällt auf. Intern, extern, vor Gericht.'
  },
  'empco.why.p3': {
    en: 'The problem: most companies don\'t know exactly what is written on their own website. Marketing, sustainability, and legal work in separate tools. Texts have grown over the years. Nobody has the capacity to review hundreds of pages line by line.',
    de: 'Das Problem: Die meisten Unternehmen wissen nicht genau, was auf der eigenen Website steht. Marketing, Nachhaltigkeit und Recht arbeiten in getrennten Tools. Texte sind über Jahre gewachsen. Niemand hat die Kapazität, hunderte Seiten Zeile für Zeile zu prüfen.'
  },
  'empco.why.p4': {
    en: 'This is exactly where the EmpCo Audit comes in.',
    de: 'Genau hier setzt der EmpCo Audit an.'
  },

  // Section 3: What it is
  'empco.what.title': {
    en: 'The groundwork that usually takes months. Done in hours.',
    de: 'Die Vorarbeit, die sonst Monate dauert. In Stunden erledigt.'
  },
  'empco.what.p1': {
    en: 'A complete EmpCo or unfair-competition audit is costly and resource-intensive for most companies. Multiple departments read through their own website page by page for weeks, collect statements, match them with evidence, and hand the result over to the legal department or an external law firm. Depending on company size, total costs can quickly reach five figures, and significantly more for large corporations.',
    de: 'Ein vollständiger EmpCo- oder UWG-Audit ist für die meisten Unternehmen kostspielig und ressourcenintensiv. Mehrere Abteilungen lesen wochenlang die eigene Website Seite für Seite, sammeln Aussagen, gleichen sie mit Belegen ab und übergeben das Ergebnis an die Rechtsabteilung oder eine Kanzlei. Die Gesamtkosten können dabei je nach Unternehmensgröße schnell einen fünfstelligen Betrag erreichen, bei großen Konzernen auch deutlich mehr.'
  },
  'empco.what.p2': {
    en: 'The EmpCo Audit does not replace your lawyers. It replaces the work that comes before them. Instead of reading through the entire website, your team gets a pre-prioritized list on the table — with every critical statement, every source location, every regulatory reference. The legal review then runs only on the passages that actually require legal judgment.',
    de: 'Der EmpCo Audit ersetzt nicht Ihre Juristen. Er ersetzt die Arbeit davor. Statt sich durch die gesamte Website zu lesen, bekommt Ihr Team eine fertig priorisierte Liste auf den Tisch. Mit jeder kritischen Aussage, jeder Fundstelle, jedem Regelverweis. Die juristische Letztprüfung läuft anschließend gezielt auf den Stellen, die wirklich juristische Bewertung benötigen.'
  },

  // Section 3c: Example finding (fictitious demo data from the tool screenshot)
  'empco.toolImage.alt': {
    en: 'EmpCo Audit interface: list of findings with risk levels, verbatim quotes, locations and second review',
    de: 'Oberfläche des EmpCo Audit: Befundliste mit Risikostufen, Zitaten, Fundstellen und Zweitbewertung'
  },
  'empco.example.title': {
    en: 'What a finding looks like',
    de: 'So sieht ein Befund aus'
  },
  'empco.example.lead': {
    en: 'An example from our demo website “Grünwald Naturkost”, a fictitious company. Every finding in the report follows this structure.',
    de: 'Ein Beispiel aus unserer Demo-Website „Grünwald Naturkost“, einem fiktiven Unternehmen. Jeder Befund im Bericht folgt diesem Aufbau.'
  },
  'empco.example.quote.label': { en: 'Verbatim quote', de: 'Wörtliches Zitat' },
  'empco.example.quote.value': {
    en: '“Our products are 100% climate-neutral. We fully offset every emission from cultivation, production and transport through certified climate protection projects.”',
    de: '„Unsere Produkte sind zu 100 % klimaneutral. Jede Emission, die bei Anbau, Herstellung und Transport entsteht, gleichen wir vollständig durch zertifizierte Klimaschutzprojekte aus.“'
  },
  'empco.example.location.label': { en: 'Location', de: 'Fundstelle' },
  'empco.example.location.value': {
    en: '/de/nachhaltigkeit/, section “Unser Versprechen an die Umwelt” (our promise to the environment)',
    de: '/de/nachhaltigkeit/, Abschnitt „Unser Versprechen an die Umwelt“'
  },
  'empco.example.risk.label': { en: 'Risk level', de: 'Risikostufe' },
  'empco.example.risk.value': { en: 'Level 5 of 5: prohibited per se (Annex I clearly met)', de: 'Stufe 5 von 5: per se verboten (Anhang I eindeutig erfüllt)' },
  'empco.example.rule.label': { en: 'Legal reference', de: 'Regelverweis' },
  'empco.example.rule.value': {
    en: 'Section 5 UWG (German Federal Court of Justice, judgment of 27 June 2024, I ZR 98/23, Katjes); Annex I No. 4c Unfair Commercial Practices Directive (inserted by Directive (EU) 2024/825)',
    de: '§ 5 UWG (BGH, Urteil vom 27.06.2024, I ZR 98/23, Katjes); Anhang I Nr. 4c UGP-Richtlinie (eingefügt durch Richtlinie (EU) 2024/825)'
  },
  'empco.example.reason.label': { en: 'Reasoning', de: 'Begründung' },
  'empco.example.reason.value': {
    en: '“Climate-neutral” is applied explicitly to the products and rests entirely on offsetting through climate protection projects. This is already misleading under Section 5 UWG (Federal Court of Justice, Katjes) and has been prohibited per se since 27 Sep 2026 (Annex I No. 4c). Project name, standard and independent verification are missing.',
    de: '„Klimaneutral“ wird ausdrücklich auf die Produkte bezogen und beruht vollständig auf Kompensation durch Klimaschutzprojekte. Das ist bereits nach § 5 UWG irreführend (BGH Katjes) und seit dem 27.09.2026 per se verboten (Anhang I Nr. 4c). Projektname, Standard und unabhängige Verifizierung fehlen.'
  },
  'empco.example.review.label': { en: 'Second review', de: 'Zweitprüfung' },
  'empco.example.review.value': {
    en: 'Confirmed by the sceptical counter-check (level 5 → 5).',
    de: 'Von der skeptischen Gegenprüfung bestätigt (Stufe 5 → 5).'
  },
  'empco.example.action.label': { en: 'Action', de: 'Maßnahme' },
  'empco.example.action.value': {
    en: 'Revise the content and have it reviewed by legal.',
    de: 'Inhaltlich überarbeiten und juristisch prüfen lassen.'
  },
  'empco.example.note': {
    en: 'Example with fictitious data. The assessment does not replace legal advice.',
    de: 'Beispiel mit fiktiven Daten. Die Einordnung ersetzt keine Rechtsberatung.'
  },

  // Section 4: Features
  'empco.features.title': {
    en: 'Not a screenshot in ChatGPT. An audit tool with built-in quality assurance.',
    de: 'Kein Screenshot in ChatGPT. Ein Audit-Werkzeug mit eingebauter Qualitätssicherung.'
  },
  'empco.features.lead': {
    en: 'Most AI checks on the market work on one principle: one prompt, one run, one result that gets taken at face value. That isn\'t reliable. The same page can produce a different finding on every run. What gets flagged once is missed the next time.\n\nWe do the opposite. For us, an AI result is never the finished finding but a hypothesis that has to be proven. Every page is analysed in several independent runs and the results are merged. Critical statements go through a sceptical counter-check, and text and visual rendering are evaluated together. The result is an audit that is considerably more stable and complete than a single AI call.',
    de: 'Die meisten KI-Prüfungen am Markt funktionieren nach einem Prinzip: ein Prompt, ein Durchlauf, ein Ergebnis, das ungeprüft übernommen wird. Das ist nicht verlässlich. Dieselbe Seite kann bei jedem Lauf zu einem anderen Befund führen. Was einmal auffällt, geht beim nächsten Mal unter.\n\nWir machen das Gegenteil. Bei uns ist ein KI-Ergebnis nie der fertige Befund, sondern eine Vermutung, die belegt werden muss. Jede Seite wird in mehreren unabhängigen Durchläufen analysiert und die Ergebnisse werden zusammengeführt. Kritische Aussagen durchlaufen eine skeptische Gegenprüfung, Text und visuelle Darstellung werden gemeinsam ausgewertet. So entsteht ein Audit, der deutlich stabiler und vollständiger ist als ein einzelner KI-Aufruf.'
  },
  'empco.feature1.title': {
    en: 'Complete coverage',
    de: 'Vollständige Sicht'
  },
  'empco.feature1.desc': {
    en: 'The audit reads every page, every PDF, every annual report. Long documents are analysed in full — not just the first few paragraphs. What is online is seen.',
    de: 'Der Audit liest jede Seite, jedes PDF, jeden Geschäftsbericht. Auch lange Dokumente werden komplett analysiert, nicht nur die ersten Absätze. Was online steht, wird gesehen.'
  },
  'empco.feature2.title': {
    en: 'A second look at critical findings',
    de: 'Doppelter Blick auf kritische Aussagen'
  },
  'empco.feature2.desc': {
    en: 'Every high-risk statement is reviewed a second time by a deliberately sceptical counter-check. If the two assessments differ significantly, the passage is flagged for manual review. Single opinions get caught.',
    de: 'Jede Aussage mit hohem Risiko wird ein zweites Mal geprüft, von einer bewusst skeptischen Gegenprüfung. Weichen beide Bewertungen deutlich ab, wird die Stelle für die manuelle Nachsicht markiert. Einzelmeinungen werden so abgefangen.'
  },
  'empco.feature3.title': {
    en: 'Evidence required for every finding',
    de: 'Belegpflicht für jeden Befund'
  },
  'empco.feature3.desc': {
    en: 'Every flagged passage is documented with the verbatim quote from the source. If a quote cannot be found in the text of the page or document, the finding is automatically filtered out and does not appear in your list. This is how invented findings are caught.',
    de: 'Jede beanstandete Textstelle ist mit dem wörtlichen Zitat aus der Quelle dokumentiert. Findet sich ein Zitat nicht im Text der Seite oder des Dokuments, wird der Befund automatisch aussortiert und erscheint nicht in Ihrer Liste. So werden erfundene Befunde abgefangen.'
  },
  'empco.feature4.title': {
    en: 'Aligned with actual law',
    de: 'An echten Gesetzen ausgerichtet'
  },
  'empco.feature4.desc': {
    en: 'The rulebook is based on the EmpCo Directive (EU) 2024/825, its transposition into the German Act against Unfair Competition (UWG, in force since 27 September 2026) and relevant case law. Every assessment cites a specific provision or ruling. No free model interpretation. For labels, the audit checks whether they are based on a recognised certification scheme, such as the EU Ecolabel or Type I environmental labels under ISO 14024. You can always see why something is marked as problematic.',
    de: 'Das Regelwerk basiert auf der EmpCo-Richtlinie (EU) 2024/825, ihrer Umsetzung im UWG (gilt seit 27.09.2026) und der einschlägigen Rechtsprechung. Jede Bewertung verweist auf eine konkrete Vorschrift oder ein Urteil. Keine freie Modell-Interpretation. Bei Siegeln prüft der Audit, ob sie auf einem anerkannten Zertifizierungssystem beruhen, etwa dem EU Ecolabel oder Typ-I-Umweltzeichen nach ISO 14024. Sie sehen immer, warum etwas als problematisch markiert ist.'
  },
  'empco.feature5.title': {
    en: 'Context awareness',
    de: 'Kontextverständnis'
  },
  'empco.feature5.desc': {
    en: 'Statements are evaluated in their full context, with the surrounding paragraphs and the visual rendering of the page. No isolated keyword search, but reading that understands what the page actually says.',
    de: 'Aussagen werden im vollen Kontext bewertet, mit umliegenden Absätzen und der visuellen Darstellung der Seite. Keine isolierte Stichwortsuche, sondern Lesen, das versteht, was die Seite tatsächlich sagt.'
  },
  'empco.feature6.title': {
    en: 'Traceable down to the last line',
    de: 'Nachvollziehbar bis zur letzten Zeile'
  },
  'empco.feature6.desc': {
    en: 'Every status change and every comment is documented with a timestamp and the person responsible, and can be exported as an audit trail. Compatible with your compliance processes.',
    de: 'Jede Statusänderung und jeder Kommentar ist mit Zeitstempel und Bearbeiter dokumentiert und als Audit-Trail exportierbar. Anschlussfähig an Ihre Compliance-Prozesse.'
  },

  // Section 5a: Test first
  'empco.test.title': {
    en: 'See what the audit finds. Before you pay.',
    de: 'Sehen, was der Audit findet. Bevor Sie zahlen.'
  },
  'empco.test.intro': {
    en: 'Before commissioning a full review of your website, let us analyse a single page of your choice. Free of charge, no obligation, using the same methodology as the paid audit.',
    de: 'Bevor Sie eine vollständige Prüfung Ihrer Website beauftragen, lassen Sie uns eine einzelne Seite Ihrer Wahl analysieren. Kostenlos, ohne Verpflichtung, mit derselben Methodik wie der bezahlte Audit.'
  },
  'empco.test.processTitle': {
    en: 'How it works',
    de: 'Ablauf'
  },
  'empco.test.step1.title': {
    en: 'You send us a URL',
    de: 'Sie nennen uns eine URL'
  },
  'empco.test.step1.desc': {
    en: 'Pick any URL from your domain. Sustainability landing page, product page, press release. You decide.',
    de: 'Eine Seite aus Ihrer Domain. Sustainability-Landingpage, Produktseite, Pressemeldung. Sie entscheiden.'
  },
  'empco.test.step2.title': {
    en: 'You get the full report within 24 hours',
    de: 'Befund innerhalb von 24 Stunden'
  },
  'empco.test.step2.desc': {
    en: 'You receive your finding as a protected online report, with quotes, legal references and prioritisation.',
    de: 'Sie erhalten Ihren Befund als geschützten Online-Bericht, mit Zitaten, Regelverweisen und Priorisierung.'
  },
  'empco.test.step3.title': {
    en: 'You decide whether to commission the full audit',
    de: 'Sie entscheiden über den vollen Audit'
  },
  'empco.test.step3.desc': {
    en: 'If the result is convincing, you commission the audit for the entire website. Fixed price, transparent cost preview before order placement.',
    de: 'Überzeugt das Ergebnis, beauftragen Sie den Audit für die gesamte Website. Festpreis, transparente Kostenvorschau vor Auftragserteilung.'
  },
  'empco.test.closing': {
    en: 'The perfect lead-in for your legal team: the EmpCo Audit surfaces greenwashing risks up front and prepares your claims optimally for the legal review.',
    de: 'Die perfekte Steilvorlage für die Rechtsabteilung: Unser EmpCo Audit liefert Greenwashing-Risiken vorab heraus und bereitet Ihre Claims optimal für die juristische Prüfung auf.'
  },
  'empco.test.cta': {
    en: 'Request a free sample page',
    de: 'Kostenlose Probeseite anfordern'
  },

  // EmpCo Audit – Form section
  'empco.anchor.form': {
    en: 'Request audit',
    de: 'Probeseite anfordern'
  },
  'empco.form.title': {
    en: 'Request your free sample audit',
    de: 'Kostenlose Probeseite anfordern'
  },
  'empco.form.intro': {
    en: 'Tell us which page we should audit. We will get back to you with a sample report within a few business days.',
    de: 'Sagen Sie uns, welche Seite wir prüfen sollen. Wir melden uns innerhalb weniger Werktage mit einem Beispielbericht.'
  },
  'empco.form.name': {
    en: 'Name',
    de: 'Name'
  },
  'empco.form.company': {
    en: 'Company (optional)',
    de: 'Unternehmen (optional)'
  },
  'empco.form.email': {
    en: 'Email address',
    de: 'E-Mail-Adresse'
  },
  'empco.form.url': {
    en: 'URL of the page to audit',
    de: 'URL der zu prüfenden Seite'
  },
  'empco.form.urlHint': {
    en: 'Best a page or landing page that talks about sustainability.',
    de: 'Am besten eine Seite/Landingpage, auf der über Nachhaltigkeit gesprochen wird.'
  },
  'empco.form.submit': {
    en: 'Request sample audit',
    de: 'Probeseite anfordern'
  },
  'empco.form.required': {
    en: 'required',
    de: 'Pflichtfeld'
  },
  'form.recaptchaError': {
    en: 'Please complete the reCAPTCHA before submitting.',
    de: 'Bitte bestätige zuerst das reCAPTCHA, bevor du absendest.'
  },
  'form.submitError': {
    en: 'Something went wrong while sending your request. Please try again.',
    de: 'Beim Senden ist etwas schiefgelaufen. Bitte versuche es erneut.'
  },
  // RecaptchaField: the note in the form while reCAPTCHA is not loaded (it loads only after consent).
  'form.recaptcha.notice': {
    en: 'Before you send, we use reCAPTCHA by Google to check that no program is filling in the form. This sends data to Google, for example your IP address.',
    de: 'Bevor du absendest, prüfen wir mit reCAPTCHA von Google, dass kein Programm das Formular ausfüllt. Dabei gehen Daten an Google, zum Beispiel deine IP-Adresse.'
  },
  'form.recaptcha.more': {
    en: 'More in the privacy policy',
    de: 'Mehr dazu in der Datenschutzerklärung'
  },
  'form.recaptcha.load': {
    en: 'Load reCAPTCHA',
    de: 'reCAPTCHA laden'
  },
  'form.recaptcha.alternative.before': {
    en: 'Without reCAPTCHA you can reach us by email at ',
    de: 'Ohne reCAPTCHA erreichst du uns per E-Mail an '
  },
  'form.recaptcha.alternative.between': {
    en: ' or by phone at ',
    de: ' oder telefonisch unter '
  },
  'form.recaptcha.alternative.after': {
    en: '.',
    de: '.'
  },
  'form.recaptcha.blocked': {
    en: 'reCAPTCHA cannot be loaded right now, for example because your browser blocks it.',
    de: 'reCAPTCHA lässt sich gerade nicht laden, zum Beispiel weil dein Browser es blockiert.'
  },
  'form.recaptcha.loadFirst': {
    en: 'Please load reCAPTCHA first and complete it.',
    de: 'Bitte lade zuerst reCAPTCHA und bestätige es.'
  },
  // Field errors of the redesigned forms (FormField State=error), approved
  // 01.10.2026; also in Figma (Content-Guidelines → Formulare).
  'form.error.required': { en: 'Please fill in this field.', de: 'Bitte fülle dieses Feld aus.' },
  'form.error.email': {
    en: 'Please enter a valid email address.',
    de: 'Bitte gib eine gültige E-Mail-Adresse ein.'
  },
  'form.error.url': { en: 'Please enter a valid web address.', de: 'Bitte gib eine gültige Webadresse ein.' },
  'form.error.consent': { en: 'Please give your consent.', de: 'Bitte bestätige deine Einwilligung.' },
  'empco.form.disclaimer': {
    en: 'Note: the EmpCo Audit is an initial technical assessment and does not replace qualified legal advice. We accept no liability for the accuracy, completeness or timeliness of the results. For the final legal evaluation of your claims, please discuss the audit results with your legal department or a qualified lawyer.',
    de: 'Hinweis: Der EmpCo Audit ist eine erste technische Bestandsaufnahme und ersetzt keine qualifizierte Rechtsberatung. Für die Richtigkeit, Vollständigkeit und Aktualität der Ergebnisse übernehmen wir keine Haftung. Für die finale rechtliche Bewertung Ihrer Claims besprechen Sie die Audit-Ergebnisse bitte mit Ihrer Rechtsabteilung oder einem Rechtsanwalt bzw. einer Rechtsanwältin.'
  },
  'empco.form.consent': {
    en: 'I have read the privacy policy and agree to my data being processed for the purpose of creating the audit.',
    de: 'Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Daten zur Erstellung des Audits zu.'
  },
  'empco.form.privacyNotice': {
    en: 'We process your details (name, email, company, URL) solely to create the audit. Processors: Anthropic/USA, Cloudflare/USA (SCCs). Deletion any time via email to info@icompetence.de.',
    de: 'Wir verarbeiten Ihre Angaben (Name, Mail, Firma, URL) ausschließlich zur Audit-Erstellung. Auftragsverarbeiter: Anthropic/USA, Cloudflare/USA (SCCs). Löschung jederzeit per Mail an info@icompetence.de.'
  },
  'empco.form.privacyLink': {
    en: 'Full privacy policy',
    de: 'Vollständige Datenschutzerklärung'
  },

  // EmpCo Audit – SEO / knowledge section (explainer, facts, banned, steps, comparison, FAQ)
  'empco.seo.section.title': {
    en: 'The EmpCo Directive explained: what applies since 27 Sep 2026',
    de: 'EmpCo-Richtlinie erklärt: Was seit dem 27.09.2026 gilt'
  },
  'empco.seo.explainer.title': {
    en: 'The EmpCo Directive explained',
    de: 'EmpCo-Richtlinie einfach erklärt'
  },
  'empco.seo.explainer.lead': {
    en: 'The EmpCo Directive (Directive (EU) 2024/825, “Empowering Consumers for the Green Transition”) is the EU’s new law against greenwashing. It bans misleading environmental claims and unverified sustainability labels in advertising to consumers – and has applied bindingly since 27 September 2026.',
    de: 'Die EmpCo-Richtlinie (Directive (EU) 2024/825, „Empowering Consumers for the Green Transition“) ist das neue EU-Gesetz gegen Greenwashing. Sie verbietet irreführende Umweltaussagen und unbelegte Nachhaltigkeitssiegel in der Werbung gegenüber Verbraucherinnen und Verbrauchern – und gilt seit dem 27. September 2026 verbindlich.'
  },

  // Key facts (concise values for the statistics cards)
  'empco.seo.fact1.label': { en: 'Legal act', de: 'Rechtsakt' },
  'empco.seo.fact1.value': { en: 'EU 2024/825', de: 'EU 2024/825' },
  'empco.seo.fact2.label': { en: 'In force since', de: 'In Kraft seit' },
  'empco.seo.fact2.value': { en: 'March 2024', de: 'März 2024' },
  'empco.seo.fact3.label': { en: 'Transposition by', de: 'Umsetzung bis' },
  'empco.seo.fact3.value': { en: '27 Mar 2026', de: '27.03.2026' },
  'empco.seo.fact4.label': { en: 'Applies since', de: 'Gilt seit' },
  'empco.seo.fact4.value': { en: '27 Sep 2026', de: '27.09.2026' },
  'empco.seo.fact5.label': { en: 'Fines', de: 'Bußgeld' },
  'empco.seo.fact5.value': { en: 'up to 4% of turnover (EU-wide infringements)', de: 'bis 4 % des Umsatzes (EU-weite Verstöße)' },
  'empco.seo.fact6.label': { en: 'Who is affected', de: 'Betroffen' },
  'empco.seo.fact6.value': { en: 'All EU B2C sellers', de: 'Alle B2C-Anbieter' },

  // What it bans
  'empco.seo.banned.title': {
    en: 'What the EmpCo Directive bans',
    de: 'Das verbietet die EmpCo'
  },
  'empco.seo.banned.item1': {
    en: 'Generic environmental claims such as “eco-friendly”, “sustainable”, “green” or “ecological” that are neither specifically explained nor backed by recognised excellent environmental performance.',
    de: 'Pauschale Umweltaussagen wie „umweltfreundlich“, „nachhaltig“, „grün“ oder „ökologisch“, die weder konkret erläutert noch durch eine anerkannte hervorragende Umweltleistung belegt sind.'
  },
  'empco.seo.banned.item2': {
    en: 'Climate claims such as “climate-neutral”, “CO₂-reduced” or “climate-positive” that are based on carbon offsetting.',
    de: 'Klimaaussagen wie „klimaneutral“, „CO₂-reduziert“ oder „klimapositiv“, die auf CO₂-Kompensation (Offsetting) beruhen.'
  },
  'empco.seo.banned.item3': {
    en: 'Sustainability labels without independent certification or a public-authority basis.',
    de: 'Nachhaltigkeitssiegel ohne unabhängige Zertifizierung oder behördliche Grundlage.'
  },
  'empco.seo.banned.item4': {
    en: 'Promises about future environmental performance without a realistic implementation plan with verifiable interim targets that is independently reviewed and publicly available.',
    de: 'Versprechen über künftige Umweltleistung ohne realistischen Umsetzungsplan mit überprüfbaren Zwischenzielen, der unabhängig geprüft und öffentlich einsehbar ist.'
  },

  // Allowed vs. banned examples
  'empco.seo.examples.title': {
    en: 'Allowed or banned? Typical claims at a glance',
    de: 'Erlaubt oder verboten? Typische Aussagen im Überblick'
  },
  'empco.seo.examples.content': {
    en: 'Since 27 Sep 2026, the following applies to advertising aimed at consumers:\n- Banned: “climate-neutral”, “CO₂-reduced” or “climate-positive” if the claim is based on carbon offsetting.\n- Banned: “eco-friendly”, “sustainable” or “green” without a specific explanation and without recognised excellent environmental performance.\n- Banned: self-designed labels without a certification scheme or public-authority basis.\n- Banned: an environmental claim about the whole product or company that only concerns one aspect.\n- Not permitted: “climate-neutral by 2040” without a realistic implementation plan with verifiable interim targets that is independently reviewed and publicly available.\n- Allowed with proof: specific statements such as “packaging made from 80% recycled plastic”.\n- Allowed with proof: “CO₂ emissions in production cut by 30% since 2020”, if measurement and base year are documented.\n- Allowed: labels from public or independently certified schemes, such as the EU Ecolabel.',
    de: 'Seit dem 27.09.2026 gilt für Werbung gegenüber Verbraucherinnen und Verbrauchern:\n- Verboten: „klimaneutral“, „CO₂-reduziert“ oder „klimapositiv“, wenn die Aussage auf CO₂-Ausgleich beruht.\n- Verboten: „umweltfreundlich“, „nachhaltig“ oder „grün“ ohne konkrete Erläuterung und ohne anerkannte hervorragende Umweltleistung.\n- Verboten: selbst entworfene Siegel ohne Zertifizierungssystem oder behördliche Grundlage.\n- Verboten: eine Umweltaussage über das ganze Produkt oder Unternehmen, die nur einen Teilaspekt betrifft.\n- Unzulässig: „klimaneutral bis 2040“ ohne realistischen Umsetzungsplan mit überprüfbaren Zwischenzielen, der unabhängig geprüft und öffentlich einsehbar ist.\n- Erlaubt mit Nachweis: konkrete Angaben wie „Verpackung zu 80 % aus recyceltem Kunststoff“.\n- Erlaubt mit Nachweis: „CO₂-Emissionen in der Produktion seit 2020 um 30 % gesenkt“, wenn Messung und Bezugsjahr belegt sind.\n- Erlaubt: Siegel aus staatlichen oder unabhängig zertifizierten Systemen, etwa das EU Ecolabel.'
  },

  // 5 steps
  'empco.seo.steps.title': {
    en: 'Becoming EmpCo-compliant in 5 steps',
    de: 'In 5 Schritten EmpCo-konform werden'
  },
  'empco.seo.step1.label': { en: 'Take inventory', de: 'Bestandsaufnahme' },
  'empco.seo.step1.desc': {
    en: 'Capture every environmental claim on your website, packaging, online shop and advertising.',
    de: 'Alle Umweltaussagen auf Website, Verpackung, Online-Shop und in Werbung erfassen.'
  },
  'empco.seo.step2.label': { en: 'Remove or substantiate generic claims', de: 'Pauschalclaims streichen oder belegen' },
  'empco.seo.step2.desc': {
    en: 'Drop “sustainable”, “climate-neutral” & co. or back them with robust evidence.',
    de: '„nachhaltig“, „klimaneutral“ & Co. entfernen oder mit belastbaren Nachweisen unterlegen.'
  },
  'empco.seo.step3.label': { en: 'Review labels', de: 'Siegel prüfen' },
  'empco.seo.step3.desc': {
    en: 'Remove self-created seals without an independent, certified basis.',
    de: 'Nicht zertifizierte Eigen-Siegel ohne unabhängige Grundlage entfernen.'
  },
  'empco.seo.step4.label': { en: 'Revise climate claims', de: 'Klimaaussagen überarbeiten' },
  'empco.seo.step4.desc': {
    en: 'Replace offsetting-based “climate-neutral” claims with genuine reduction evidence.',
    de: 'Kompensationsbasierte „klimaneutral“-Claims durch echte Reduktionsnachweise ersetzen.'
  },
  'empco.seo.step5.label': { en: 'Establish an approval process', de: 'Freigabeprozess etablieren' },
  'empco.seo.step5.desc': {
    en: 'Have every green claim signed off jointly by marketing, legal and sustainability.',
    de: 'Jede grüne Aussage gemeinsam von Marketing, Recht und Nachhaltigkeit freigeben lassen.'
  },

  // EmpCo vs. GCD comparison
  'empco.seo.compare.title': {
    en: 'EmpCo vs. the Green Claims Directive',
    de: 'EmpCo und Green Claims Directive im Vergleich'
  },
  'empco.seo.compare.colAspect': { en: 'Aspect', de: 'Aspekt' },
  'empco.seo.compare.colEmpco': { en: 'EmpCo Directive', de: 'EmpCo-Richtlinie' },
  'empco.seo.compare.colGcd': { en: 'Green Claims Directive (GCD)', de: 'Green Claims Directive (GCD)' },
  'empco.seo.compare.r1.aspect': { en: 'Status', de: 'Status' },
  'empco.seo.compare.r1.empco': { en: 'In force, applies since 27 Sep 2026', de: 'In Kraft, gilt seit 27.09.2026' },
  'empco.seo.compare.r1.gcd': { en: 'Stalled / announced for withdrawal in 2025', de: '2025 gestoppt / zur Rücknahme angekündigt' },
  'empco.seo.compare.r2.aspect': { en: 'Approach', de: 'Ansatz' },
  'empco.seo.compare.r2.empco': { en: 'Minimum standard: bans misleading claims in general', de: 'Mindeststandard: verbietet irreführende Aussagen generell' },
  'empco.seo.compare.r2.gcd': { en: 'Detailed prior verification of every green claim (“ex ante”)', de: 'Detaillierte Vorab-Prüfung jeder grünen Aussage („ex ante“)' },
  'empco.seo.compare.r3.aspect': { en: 'Verification', de: 'Prüfung' },
  'empco.seo.compare.r3.empco': { en: 'Proof in case of dispute; added to the UCPD blacklist', de: 'Nachweis im Streitfall, Aufnahme in UWG-Schwarzliste' },
  'empco.seo.compare.r3.gcd': { en: 'Mandatory external verification before use', de: 'Verpflichtende externe Verifizierung vor Nutzung' },

  // FAQ
  'empco.seo.faq.title': {
    en: 'Frequently asked questions about the EmpCo Directive',
    de: 'Häufige Fragen zur EmpCo-Richtlinie'
  },
  'empco.seo.faq.q1': { en: 'What is the EmpCo Directive?', de: 'Was ist die EmpCo-Richtlinie?' },
  'empco.seo.faq.a1': {
    en: 'The EmpCo Directive (Directive (EU) 2024/825, “Empowering Consumers for the Green Transition”) is an EU law against greenwashing. It amends the Unfair Commercial Practices Directive (2005/29/EC) and the Consumer Rights Directive (2011/83/EU) and bans misleading environmental claims and unsubstantiated sustainability labels in advertising to consumers. The directive has been in force since March 2024.',
    de: 'Die EmpCo-Richtlinie (Directive (EU) 2024/825, „Empowering Consumers for the Green Transition“) ist ein EU-Gesetz gegen Greenwashing. Sie ändert die UGP-Richtlinie (2005/29/EG) und die Verbraucherrechte-Richtlinie (2011/83/EU) und verbietet irreführende Umweltaussagen sowie unbelegte Nachhaltigkeitssiegel in der Werbung gegenüber Verbraucherinnen und Verbrauchern. Die Richtlinie ist seit März 2024 in Kraft.'
  },
  'empco.seo.faq.q2': { en: 'When does the EmpCo Directive apply?', de: 'Ab wann gilt die EmpCo-Richtlinie?' },
  'empco.seo.faq.a2': {
    en: 'The EmpCo Directive has applied bindingly since 27 September 2026. EU member states had to transpose it into national law by 27 March 2026; Germany did so via the Act against Unfair Competition (UWG). There is no transition period for products already on the market – since the cut-off date, all commercial claims must comply with the new rules.',
    de: 'Die EmpCo-Richtlinie gilt seit dem 27. September 2026 verbindlich. Die EU-Mitgliedstaaten mussten sie bis zum 27. März 2026 in nationales Recht umsetzen, Deutschland hat das über das UWG getan. Eine Übergangsfrist für bereits im Markt befindliche Produkte gibt es nicht – seit dem Stichtag müssen alle kommerziellen Aussagen den neuen Regeln entsprechen.'
  },
  'empco.seo.faq.q3': { en: 'Which companies are affected by EmpCo?', de: 'Welche Unternehmen betrifft die EmpCo?' },
  'empco.seo.faq.a3': {
    en: 'EmpCo affects all companies that market products or services to consumers in the EU – regardless of sector, company size or place of establishment. SMEs and providers from third countries are also covered as soon as they address EU consumers. Pure B2B communication is not directly covered, but is often affected in practice.',
    de: 'Die EmpCo betrifft alle Unternehmen, die Produkte oder Dienstleistungen an Verbraucher in der EU vermarkten – unabhängig von Branche, Unternehmensgröße oder Firmensitz. Auch kleine und mittlere Unternehmen sowie Anbieter aus Drittländern fallen darunter, sobald sie EU-Konsumenten ansprechen. Reine B2B-Kommunikation ist nicht direkt erfasst, faktisch aber oft mitbetroffen.'
  },
  'empco.seo.faq.q4': { en: 'What are green claims?', de: 'Was sind Green Claims?' },
  'empco.seo.faq.a4': {
    en: 'Green claims are environmental advertising statements – claims that attribute an ecological benefit to a product, service or company, such as “climate-neutral”, “made from recycled material” or “plastic-free”. The EmpCo Directive governs the conditions under which such green claims to consumers are permitted and which generic claims are banned.',
    de: 'Green Claims sind umweltbezogene Werbeaussagen – also Angaben, die einem Produkt, einer Dienstleistung oder einem Unternehmen einen ökologischen Vorteil zuschreiben, etwa „klimaneutral“, „aus recyceltem Material“ oder „plastikfrei“. Die EmpCo-Richtlinie regelt, unter welchen Bedingungen solche Green Claims gegenüber Verbrauchern zulässig sind und welche pauschalen Aussagen verboten werden.'
  },
  'empco.seo.faq.q5': { en: 'Which environmental claims does EmpCo ban?', de: 'Welche Umweltaussagen verbietet die EmpCo?' },
  'empco.seo.faq.a5': {
    en: 'Banned are generic environmental claims such as “eco-friendly”, “sustainable”, “green” or “ecological” that are neither specifically explained nor backed by recognised excellent environmental performance. Also prohibited are climate claims such as “climate-neutral”, “CO₂-reduced” or “climate-positive” that are based on carbon offsetting, sustainability labels without independent certification, and promises about future environmental performance without a realistic, independently reviewed implementation plan.',
    de: 'Verboten sind pauschale Umweltaussagen wie „umweltfreundlich“, „nachhaltig“, „grün“ oder „ökologisch“, die weder konkret erläutert noch durch eine anerkannte hervorragende Umweltleistung belegt sind. Ebenfalls unzulässig sind Klimaaussagen wie „klimaneutral“, „CO₂-reduziert“ oder „klimapositiv“, die auf CO₂-Kompensation beruhen, Nachhaltigkeitssiegel ohne unabhängige Zertifizierung sowie Versprechen über künftige Umweltleistung ohne realistischen, unabhängig geprüften Umsetzungsplan.'
  },
  'empco.seo.faq.q6': { en: 'Is “climate-neutral” still allowed?', de: 'Ist „klimaneutral“ noch erlaubt?' },
  'empco.seo.faq.a6': {
    en: 'Only with genuine reduction evidence. “Climate-neutral” remains permitted if the claim is based on actual emission reductions, is robustly substantiated and is explained directly in the advertising. Advertising climate neutrality that relies solely or mainly on carbon offsetting is prohibited. Claims such as “climate-neutral through offsetting” have no longer been allowed since 27 September 2026.',
    de: 'Nur mit echtem Reduktionsnachweis. „Klimaneutral“ bleibt zulässig, wenn die Aussage auf tatsächlicher Emissionsminderung beruht, belastbar belegt ist und direkt in der Werbung erläutert wird. Verboten ist Werbung mit Klimaneutralität, die ausschließlich oder überwiegend auf CO₂-Kompensation (Offsetting) gestützt wird. Aussagen wie „klimaneutral durch Kompensation“ sind seit dem 27. September 2026 nicht mehr erlaubt.'
  },
  'empco.seo.faq.q7': { en: 'What happens to sustainability labels?', de: 'Was passiert mit Nachhaltigkeitssiegeln?' },
  'empco.seo.faq.a7': {
    en: 'Since 27 September 2026, sustainability labels may only be used with a certified, independently verified basis – or if they were established by a public authority. Self-created logos and labels without transparent, audited criteria must be removed from advertising, packaging and websites.',
    de: 'Nachhaltigkeitssiegel dürfen seit dem 27. September 2026 nur noch mit zertifizierter, unabhängig geprüfter Grundlage verwendet werden – oder wenn sie von einer Behörde eingeführt wurden. Selbst erstellte Logos und Siegel ohne transparente, geprüfte Kriterien müssen aus Werbung, Verpackung und Website entfernt werden.'
  },
  'empco.seo.faq.q8': { en: 'What is the difference between EmpCo and the Green Claims Directive?', de: 'Was ist der Unterschied zwischen EmpCo und der Green Claims Directive?' },
  'empco.seo.faq.a8': {
    en: 'EmpCo sets a minimum standard and bans misleading environmental claims in general; it has applied since 27 September 2026. The Green Claims Directive (GCD) was planned as a more detailed framework that would have required mandatory external prior verification (“ex ante”) of every green claim. The GCD was stalled in 2025 – EmpCo applies independently of it.',
    de: 'Die EmpCo setzt einen Mindeststandard und verbietet irreführende Umweltaussagen generell; sie gilt seit dem 27. September 2026. Die Green Claims Directive (GCD) war als detaillierteres Regelwerk geplant, das eine verpflichtende externe Vorab-Prüfung („ex ante“) jeder grünen Aussage gefordert hätte. Die GCD wurde 2025 gestoppt – die EmpCo gilt davon unabhängig weiter.'
  },
  'empco.seo.faq.q9': { en: 'Was the Green Claims Directive withdrawn – what applies now?', de: 'Wurde die Green Claims Directive zurückgezogen – was gilt jetzt?' },
  'empco.seo.faq.a9': {
    en: 'Yes – in June 2025 the European Commission announced its intention to withdraw the GCD, mainly because of the high verification burden for companies. In practice this changes little: the EmpCo Directive still applies and has required every environmental claim to be substantiated since 27 September 2026.',
    de: 'Ja – die EU-Kommission hat die GCD im Juni 2025 zur Rücknahme angekündigt, vor allem wegen des hohen Prüfaufwands für Unternehmen. Für die Praxis ändert das wenig: Die EmpCo-Richtlinie gilt weiterhin und verpflichtet seit dem 27. September 2026 dazu, jede Umweltaussage belegen zu können.'
  },
  'empco.seo.faq.q10': { en: 'What penalties apply for breaching EmpCo?', de: 'Welche Strafen drohen bei Verstößen gegen die EmpCo?' },
  'empco.seo.faq.a10': {
    en: 'The main risk is cease-and-desist warnings and injunctions from competitors and associations. For widespread infringements with an EU dimension, fines of up to 4% of annual turnover are also possible. Real cases show the scale: the Italian competition authority AGCM fined Shein €1 million for misleading environmental claims, and a German court banned Apple’s “carbon neutral” advertising for the Apple Watch at first instance. Reputational damage and the obligation to correct or withdraw the contested advertising add to this.',
    de: 'Das Hauptrisiko sind Abmahnungen und Unterlassungsklagen durch Wettbewerber und Verbände. Bei weitverbreiteten Verstößen mit EU-Dimension sind zudem Bußgelder von bis zu 4 % des Jahresumsatzes möglich. Reale Beispiele zeigen die Größenordnung: Die italienische Wettbewerbsbehörde AGCM verhängte gegen Shein 1 Mio. € Bußgeld wegen irreführender Umweltaussagen, und Apple wurde die „CO₂-neutral“-Werbung für die Apple Watch in Deutschland erstinstanzlich untersagt. Hinzu kommen Reputationsschäden und die Pflicht, beanstandete Werbung zu korrigieren oder zurückzuziehen.'
  },
  'empco.seo.faq.q11': { en: 'How is EmpCo implemented in Germany?', de: 'Wie wird die EmpCo in Deutschland umgesetzt?' },
  'empco.seo.faq.a11': {
    en: 'Via the Third Act Amending the Act against Unfair Competition (UWG), published in the Federal Law Gazette on 19 February 2026. It essentially entered into force on 27 September 2026, in step with the EU-wide start of application. The banned practices were added to the “blacklist” of commercial practices that are always unfair. A general transition period for existing claims is not provided – all sustainability communication must comply since then.',
    de: 'Über das Dritte Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb (UWG), im Bundesgesetzblatt verkündet am 19. Februar 2026. Es ist im Wesentlichen am 27. September 2026 in Kraft getreten – zeitgleich mit dem EU-weiten Geltungsbeginn. Die verbotenen Praktiken wurden in die „schwarze Liste“ stets unzulässiger Geschäftspraktiken aufgenommen. Eine allgemeine Übergangsfrist für Bestandsaussagen ist nicht vorgesehen – die gesamte Nachhaltigkeitskommunikation muss seitdem den neuen Regeln entsprechen.'
  },
  'empco.seo.faq.q12': { en: 'Is there a transition period for existing products?', de: 'Gibt es eine Übergangsfrist für Bestandsprodukte?' },
  'empco.seo.faq.a12': {
    en: 'No, there is no transition period. Since 27 September 2026, all environmental claims – on packaging, websites, in advertising and in online shops – must meet the new requirements. Companies that have not yet reviewed stock and communication materials should do so now.',
    de: 'Nein, eine Übergangsfrist gibt es nicht. Seit dem 27. September 2026 müssen sämtliche Umweltaussagen – auf Verpackungen, Websites, in Werbung und im Online-Shop – den neuen Anforderungen entsprechen. Wer Bestände und Kommunikationsmittel noch nicht geprüft hat, sollte das jetzt nachholen.'
  },
  'empco.seo.faq.q13': { en: 'What should companies do now?', de: 'Was müssen Unternehmen jetzt konkret tun?' },
  'empco.seo.faq.a13': {
    en: 'Inventory all environmental claims and review them without delay – the 27 Sep 2026 cut-off date has already passed. Remove generic claims or back them with evidence, drop non-certified labels, and revise offsetting-based climate claims. A fixed approval process between marketing, legal and sustainability, plus an audit of external communication, is recommended – the 5 steps above summarise the approach.',
    de: 'Alle Umweltaussagen inventarisieren und umgehend prüfen – der Stichtag 27.09.2026 ist bereits verstrichen. Pauschale Claims streichen oder mit Nachweisen unterlegen, nicht zertifizierte Siegel entfernen und kompensationsbasierte Klimaaussagen überarbeiten. Sinnvoll sind ein fester Freigabeprozess zwischen Marketing, Recht und Nachhaltigkeit sowie ein Audit der Außenkommunikation – die 5 Schritte oben fassen das Vorgehen zusammen.'
  },
  'empco.seo.faq.q14': { en: 'Are carbon offsets a scam?', de: 'Sind CO₂-Kompensationen (Carbon Offsets) Betrug?' },
  'empco.seo.faq.a14': {
    en: 'Not per se, but they are under heavy criticism because their actual climate impact is often hard to measure and sometimes overstated. That is exactly why, since 27 September 2026, the EmpCo Directive has banned advertising a product as “climate-neutral” based solely on offsetting. For companies this means: offsetting can be part of a strategy, but it is no longer sufficient as the sole basis for an environmental claim.',
    de: 'Pauschal nein, aber sie stehen massiv in der Kritik, weil ihre tatsächliche Klimawirkung oft schwer messbar und teils überschätzt ist. Genau deshalb verbietet die EmpCo-Richtlinie seit dem 27. September 2026, ein Produkt allein auf Basis von Kompensation als „klimaneutral“ zu bewerben. Für Unternehmen heißt das: Offsetting kann Teil einer Strategie sein, taugt aber nicht mehr als alleinige Grundlage einer Umweltwerbung.'
  },
  'empco.seo.faq.q15': { en: 'Can I be sued or receive a cease-and-desist warning for an “eco-friendly” claim?', de: 'Kann ich für eine „umweltfreundlich“-Aussage abgemahnt oder verklagt werden?' },
  'empco.seo.faq.a15': {
    en: 'Yes. Unsubstantiated or generic environmental claims are already actionable as misleading under Section 5 UWG (German Act against Unfair Competition) – through competitors and associations. Since 27 September 2026, the EmpCo transposition in the UWG has tightened this further. Evidence must be in place before the claim goes online.',
    de: 'Ja. Unbelegte oder pauschale Umweltaussagen sind schon heute nach § 5 UWG als Irreführung abmahnfähig – durch Wettbewerber und Verbände. Seit dem 27.09.2026 verschärft die EmpCo-Umsetzung im UWG dies zusätzlich. Belege müssen vorliegen, bevor die Aussage online geht.'
  },
  'empco.seo.faq.q16': { en: 'Do I also have to review old website pages and legacy content?', de: 'Muss ich alte Website-Seiten und Bestandsinhalte auch prüfen?' },
  'empco.seo.faq.a16': {
    en: 'Yes. The rules apply to all claims that are public since the cut-off date (27 Sep 2026) – including legacy pages, product copy and landing pages that have grown over years. This is exactly the core problem: most companies do not know what is written on hundreds of their own pages. An automated audit provides a complete overview within hours.',
    de: 'Ja. Die Regeln gelten für alle Aussagen, die seit dem Stichtag (27.09.2026) öffentlich sind – auch für über Jahre gewachsene Bestandsseiten, Produkttexte und Landingpages. Genau hier liegt das Hauptproblem: Die meisten Unternehmen wissen nicht, was auf hunderten eigenen Seiten steht. Ein automatisierter Audit verschafft hier in Stunden einen vollständigen Überblick.'
  },
  'empco.seo.faq.q17': { en: 'How do I check my website for green-claims risks?', de: 'Wie prüfe ich meine Website auf Green-Claims-Risiken?' },
  'empco.seo.faq.a17': {
    en: 'Manually, several departments read the website page by page, collect claims and match them against evidence – an effort that can quickly reach five figures. An automated EmpCo audit takes over this groundwork: it identifies critical claims with their exact location and rule reference and delivers a prioritised list on which the final legal review can build.',
    de: 'Manuell lesen mehrere Abteilungen die Website Seite für Seite, sammeln Aussagen und gleichen sie mit Belegen ab – ein Aufwand, der schnell einen fünfstelligen Betrag erreichen kann. Ein automatisierter EmpCo-Audit übernimmt diese Vorarbeit: Er identifiziert kritische Aussagen mit Fundstelle und Regelverweis und liefert eine priorisierte Liste, auf der die juristische Letztprüfung gezielt aufsetzt.'
  },
  'empco.seo.faq.q18': { en: 'Isn’t it enough to show ChatGPT a screenshot?', de: 'Reicht es nicht, ChatGPT einen Screenshot zu zeigen?' },
  'empco.seo.faq.a18': {
    en: 'No. A single AI pass is not reproducible – the same page can produce a different result on every run. A robust audit checks every page in several runs, subjects critical claims to a sceptical counter-check and evaluates text and visual presentation together. Only that makes the findings complete and traceable.',
    de: 'Nein. Ein einzelner KI-Durchlauf ist nicht reproduzierbar – dieselbe Seite kann bei jedem Lauf zu einem anderen Befund führen. Ein belastbarer Audit prüft jede Seite in mehreren Durchläufen, unterzieht kritische Aussagen einer skeptischen Gegenprüfung und wertet Text und visuelle Darstellung gemeinsam aus. Erst das macht den Befund vollständig und nachvollziehbar.'
  },
  'empco.seo.faq.q19': { en: 'Who is liable for greenwashing – marketing, legal or sustainability?', de: 'Wer haftet im Unternehmen für Greenwashing – Marketing, Recht oder Nachhaltigkeit?' },
  'empco.seo.faq.a19': {
    en: 'Legally, the company is liable; internally, the problem usually sits in the gap between departments working in separate tools. Marketing writes the copy, sustainability supplies the data, legal reviews – but nobody has the full overview of the website. A shared audit as a single source of truth closes exactly this gap.',
    de: 'Rechtlich haftet das Unternehmen; intern liegt das Problem meist in der Lücke zwischen den Abteilungen, die in getrennten Tools arbeiten. Marketing formuliert, Nachhaltigkeit liefert Daten, Recht prüft – aber niemand hat den Gesamtüberblick über die Website. Ein gemeinsamer Audit als „Single Source of Truth“ schließt genau diese Lücke.'
  },

  // EmpCo knowledge hub (cluster page links)
  'empco.knowledge.title': {
    en: 'EmpCo knowledge: further reading',
    de: 'EmpCo Wissen: weiterführende Beiträge'
  },
  'empco.knowledge.lead': {
    en: 'In-depth guides on green claims, cease-and-desist warnings and fines around the EmpCo Directive.',
    de: 'Vertiefende Beiträge zu Green Claims, Abmahnungen und Bußgeldern rund um die EmpCo-Richtlinie.'
  },
  'empco.cluster.kicker': {
    en: 'EmpCo Knowledge',
    de: 'EmpCo Wissen'
  },

  // Sources & last update (visible freshness / trust signal)
  'empco.guides.title': {
    en: 'Guides on the EmpCo Directive',
    de: 'Ratgeber zur EmpCo-Richtlinie'
  },
  'empco.sources.title': {
    en: 'Sources & last update',
    de: 'Quellen & Stand'
  },
  'empco.sources.updated': {
    en: 'Last updated: 26 October 2026',
    de: 'Zuletzt aktualisiert: 26.10.2026'
  },
  'empco.sources.eurlex': {
    en: 'Directive (EU) 2024/825 in the Official Journal of the EU (EUR-Lex)',
    de: 'Richtlinie (EU) 2024/825 im Amtsblatt der EU (EUR-Lex)'
  },
  'empco.sources.agcm': {
    en: 'Italian competition authority AGCM: fine against Shein (press release, 2025)',
    de: 'Italienische Wettbewerbsbehörde AGCM: Bußgeld gegen Shein (Pressemitteilung, 2025)'
  },
  'empco.sources.disclaimer': {
    en: 'The content on this page is for information purposes and does not replace legal advice.',
    de: 'Die Inhalte dieser Seite dienen der Information und ersetzen keine Rechtsberatung.'
  },

  // EmpCo page CTA (formal address, on-topic instead of the generic site CTA)
  'empco.cta.headline': {
    en: 'Ready for the EmpCo audit of your website?',
    de: 'Bereit für den EmpCo Audit Ihrer Website?'
  },
  'empco.cta.button': {
    en: 'Book an initial consultation',
    de: 'Erstgespräch vereinbaren'
  },

  // Analytics Agent Page
  'analyticsAgent.hero.subtitle': {
    en: 'Your data. Your questions. Instant answers.',
    de: 'Ihre Daten. Ihre Fragen. Sofortige Antworten.'
  },
  'analyticsAgent.anchor.intro': {
    en: 'Intro',
    de: 'Intro'
  },
  'analyticsAgent.anchor.challenge': {
    en: 'The Challenge',
    de: 'Die Herausforderung'
  },
  'analyticsAgent.anchor.whatIs': {
    en: 'About Analytics Agent',
    de: 'Über den Analytics Agent'
  },
  'analyticsAgent.anchor.features': {
    en: 'Capabilities',
    de: 'Fähigkeiten'
  },
  'analyticsAgent.anchor.inAction': {
    en: 'In Action',
    de: 'In Aktion'
  },
  'analyticsAgent.anchor.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },
  'analyticsAgent.intro.quote': {
    en: '"Without data, you\'re just another person with an opinion."',
    de: '"Without data, you\'re just another person with an opinion."'
  },
  'analyticsAgent.intro.quoteAuthor': {
    en: ' – W. Edwards Deming',
    de: ' – W. Edwards Deming'
  },
  'analyticsAgent.intro.p1': {
    en: 'Your company collects vast amounts of data every day – from web analytics and CRM systems to databases and spreadsheets. But accessing meaningful insights still requires technical expertise, complex queries, and hours of manual analysis.',
    de: 'Ihr Unternehmen sammelt jeden Tag riesige Datenmengen – von Web-Analytics über CRM-Systeme bis hin zu Datenbanken und Tabellen. Doch um aussagekräftige Erkenntnisse zu gewinnen, braucht es technisches Know-how, komplexe Abfragen und stundenlange manuelle Analyse.'
  },
  'analyticsAgent.intro.p2': {
    en: 'What if anyone in your organization could simply ask questions in plain language and get instant, visual answers? No SQL, no dashboards to configure, no waiting for the data team.',
    de: 'Was wäre, wenn jeder in Ihrem Unternehmen einfach Fragen in natürlicher Sprache stellen und sofort visuelle Antworten erhalten könnte? Kein SQL, keine Dashboards konfigurieren, kein Warten auf das Data-Team.'
  },
  'analyticsAgent.intro.p3': {
    en: 'That\'s exactly what the Analytics Agent does:',
    de: 'Genau das macht der Analytics Agent:'
  },
  'analyticsAgent.what.title': {
    en: 'What is the Analytics Agent?',
    de: 'Was ist der Analytics Agent?'
  },
  'analyticsAgent.what.p1': {
    en: 'The Analytics Agent is a standalone AI agent that connects to any data source you have. It understands your data, your business context, and your questions – all in natural language.',
    de: 'Der Analytics Agent ist ein eigenständiger KI-Agent, der sich mit jeder beliebigen Datenquelle verbinden lässt. Er versteht Ihre Daten, Ihren Business-Kontext und Ihre Fragen – alles in natürlicher Sprache.'
  },
  'analyticsAgent.what.p2': {
    en: 'One of the most popular use cases: Google Analytics 4. The agent connects directly to the GA4 API and lets you interact with your web analytics data through conversation. Ask anything – from simple traffic questions to complex funnel analyses.',
    de: 'Einer der beliebtesten Anwendungsfälle: Google Analytics 4. Der Agent verbindet sich direkt mit der GA4-API und ermöglicht die Interaktion mit Ihren Web-Analytics-Daten im Dialog. Fragen Sie alles – von einfachen Traffic-Fragen bis zu komplexen Funnel-Analysen.'
  },
  'analyticsAgent.what.p3': {
    en: 'But GA4 is just the beginning. The Analytics Agent can be connected to any data source imaginable – databases, APIs, spreadsheets, data warehouses. A knowledge base underneath brings in the semantic understanding of your data in the relevant business context.',
    de: 'Aber GA4 ist nur der Anfang. Der Analytics Agent kann mit jeder erdenklichen Datenquelle verbunden werden – Datenbanken, APIs, Spreadsheets, Data Warehouses. Eine darunterliegende Wissensbasis bringt das semantische Verständnis Ihrer Daten im relevanten Business-Kontext.'
  },
  'analyticsAgent.what.p4': {
    en: '\u2192 The Analytics Agent transforms raw data into actionable insights – instantly, visually, and in the language you speak.',
    de: '\u2192 Der Analytics Agent verwandelt Rohdaten in handlungsrelevante Erkenntnisse – sofort, visuell und in Ihrer Sprache.'
  },
  'analyticsAgent.features.title': {
    en: 'What you can expect',
    de: 'Das können Sie erwarten'
  },
  'analyticsAgent.card1.title': {
    en: 'Any data source, one agent',
    de: 'Jede Datenquelle, ein Agent'
  },
  'analyticsAgent.card1.description': {
    en: 'The Analytics Agent connects to Google Analytics 4, databases, CRM systems, spreadsheets, APIs, and data warehouses. All your data sources – accessible through a single conversational interface.',
    de: 'Der Analytics Agent verbindet sich mit Google Analytics 4, Datenbanken, CRM-Systemen, Spreadsheets, APIs und Data Warehouses. Alle Ihre Datenquellen – zugänglich über eine einzige Konversationsschnittstelle.'
  },
  'analyticsAgent.card2.title': {
    en: 'Ask in natural language',
    de: 'Fragen in natürlicher Sprache'
  },
  'analyticsAgent.card2.description': {
    en: 'No SQL, no query builders, no technical knowledge required. Simply ask your question the way you\'d ask a colleague: "What were our top landing pages last month?" or "Compare conversion rates across channels."',
    de: 'Kein SQL, keine Query-Builder, kein technisches Wissen nötig. Stellen Sie Ihre Frage einfach so, wie Sie einen Kollegen fragen würden: „Was waren unsere Top-Landingpages letzten Monat?" oder „Vergleiche die Conversion-Raten über alle Kanäle."'
  },
  'analyticsAgent.card3.title': {
    en: 'Visual analytics on the fly',
    de: 'Visuelle Analysen in Echtzeit'
  },
  'analyticsAgent.card3.description': {
    en: 'The agent doesn\'t just answer – it visualizes. Statistical graphs, comparison tables, trend charts, and custom dashboards are generated instantly as part of the conversation.',
    de: 'Der Agent antwortet nicht nur – er visualisiert. Statistische Grafiken, Vergleichstabellen, Trenddiagramme und individuelle Dashboards werden sofort als Teil der Konversation generiert.'
  },
  'analyticsAgent.card4.title': {
    en: 'Contextual knowledge base',
    de: 'Kontextuelle Wissensbasis'
  },
  'analyticsAgent.card4.description': {
    en: 'A knowledge base underneath the agent brings semantic understanding of your data in context. It knows what your metrics mean, how your business works, and delivers insights that actually make sense.',
    de: 'Eine Wissensbasis unter dem Agenten bringt semantisches Verständnis Ihrer Daten im Kontext. Sie weiß, was Ihre Metriken bedeuten, wie Ihr Business funktioniert, und liefert Erkenntnisse, die wirklich Sinn ergeben.'
  },
  'analyticsAgent.card5.title': {
    en: 'Google Analytics 4 – ready to go',
    de: 'Google Analytics 4 – sofort einsatzbereit'
  },
  'analyticsAgent.card5.description': {
    en: 'The GA4 integration is one of the most popular use cases. Connect directly to the GA4 API and start asking questions about your website traffic, user behavior, conversions, and more – no dashboard setup needed.',
    de: 'Die GA4-Integration ist einer der beliebtesten Anwendungsfälle. Verbinden Sie sich direkt mit der GA4-API und stellen Sie Fragen zu Ihrem Website-Traffic, Nutzerverhalten, Conversions und mehr – kein Dashboard-Setup nötig.'
  },
  'analyticsAgent.card6.title': {
    en: 'Built for your enterprise',
    de: 'Für Ihr Unternehmen gebaut'
  },
  'analyticsAgent.card6.description': {
    en: 'The Analytics Agent runs as a standalone solution that integrates into your existing infrastructure. Secure, scalable, and designed to grow with your data landscape.',
    de: 'Der Analytics Agent läuft als eigenständige Lösung, die sich in Ihre bestehende Infrastruktur integriert. Sicher, skalierbar und darauf ausgelegt, mit Ihrer Datenlandschaft zu wachsen.'
  },
  'analyticsAgent.howItWorks.title': {
    en: 'See the Analytics Agent in action',
    de: 'Sehen Sie den Analytics Agent in Aktion'
  },
  'analyticsAgent.howItWorks.p1': {
    en: 'The question is not whether you have data. It\'s whether you can use it.',
    de: 'Die Frage ist nicht, ob Sie Daten haben. Sondern ob Sie sie nutzen können.'
  },
  'analyticsAgent.howItWorks.p2': {
    en: 'With the Analytics Agent, every team member becomes a data analyst. Decisions are no longer based on gut feeling – but on real-time insights from your actual data.',
    de: 'Mit dem Analytics Agent wird jedes Teammitglied zum Datenanalysten. Entscheidungen basieren nicht mehr auf Bauchgefühl – sondern auf Echtzeit-Erkenntnissen aus Ihren tatsächlichen Daten.'
  },

  // Privacy-Led Section
  'privacyLed.title': {
    en: 'Privacy-Led Setups',
    de: 'Privacy-Led Setups'
  },
  'privacyLed.copy': {
    en: 'You wouldn\'t share the secret ingredients of your company\'s most successful product? Why share your customer data or strategies? With a privacy-led setup you can keep your data to yourself without a foreign company or government getting the better of you. Contact us to learn more about privacy-led setups and how to excel with AI.',
    de: 'Sie würden die geheimen Zutaten Ihres erfolgreichsten Produkts nicht teilen – warum also Ihre Kundendaten oder Strategien? Mit einem Privacy-Led Setup behalten Sie Ihre Daten bei sich, ohne dass ausländische Unternehmen oder Regierungen Zugriff erhalten. Kontaktieren Sie uns, um mehr über Privacy-Led Setups und KI-Exzellenz zu erfahren.'
  },
  'privacyLed.description1': {
    en: 'GDPR‑compliant setups, consent flows & data minimisation',
    de: 'DSGVO-konforme Setups, Consent Flows & Datenminimierung'
  },
  'privacyLed.description2': {
    en: 'Security & access concepts',
    de: 'Sicherheits- & Zugriffskonzepte'
  },
  'privacyLed.description3': {
    en: 'Vendor‑agnostic consulting',
    de: 'Anbieterunabhängige Beratung'
  },
  'privacyLed.cta': {
    en: 'See more',
    de: 'Mehr erfahren'
  },

  // Brand Banner
  'brandBanner.title': {
    en: 'iCompetence is featured in:',
    de: 'iCompetence ist vertreten in:'
  },

  // FAQ
  'faq.title': {
    en: 'FAQ',
    de: 'FAQ'
  },
  'faq.question1.title': {
    en: 'How do I know whether my data is correct?',
    de: 'Wie weiß ich, ob meine Daten korrekt sind?'
  },
  'faq.question1.content': {
    en: 'Most companies don\'t. Over 90% of AI projects fail largely because key datasets are incomplete, inconsistent, or misleading.\n\nWe start every collaboration with a quick but thorough audit of your tracking setup, data layer, campaign parameters, and analytics systems. You receive a clear report on data quality, gaps, risks, and immediate opportunities.\n\nOutcome: measurable data quality, fewer silos, reliable KPIs, and a solid foundation for AI agents.',
    de: 'Die meisten Unternehmen wissen es nicht. Über 90% der KI-Projekte scheitern - und meist liegt es an unvollständigen, inkonsistenten oder irreführenden Datensätzen.\n\nMit uns steht Ihr Tracking von Anfang an auf sicheren Beinen:  Vom Audit Ihres Trackings und Data Layers, bis zu den Kampagnenparameter und Ihrer Analytics-Systeme. Sie erhalten einen klaren Bericht über Datenqualität, Lücken, Risiken und sofortige Chancen.\n\nIhr Vorteil: messbare Datenqualität, weniger Silos, verlässliche KPIs und ein stabiles Fundament für KI-Agenten.'
  },
  'faq.question2.title': {
    en: 'Do you offer special packages for first-time customers?',
    de: 'Bieten Sie spezielle Pakete für Erstkunden an?'
  },
  'faq.question2.content': {
    en: 'Yes. For new clients, we offer streamlined starter packages – from a compact Context Data Audit to a fast-track Agentic Readiness check. These packages give you quick clarity on your data situation and a prioritized roadmap for your first AI use cases.\n\nIdeal if you want to start fast without committing to large projects.',
    de: 'Ja. Für neue Kund:innen bieten wir schlanke Einstiegspakete an – vom kompakten Context Data Audit bis hin zum Fast-Track Agentic Readiness Check. Diese Pakete geben Ihnen schnell Klarheit über Ihre Datensituation und eine priorisierte Roadmap für Ihre ersten KI-Use-Cases. Ideal für alle, die schnell starten möchten, ohne sich direkt zu großen Projekten zu verpflichten.'
  },
  'faq.question3.title': {
    en: 'How much ROI?',
    de: 'Wie viel ROI?'
  },
  'faq.question3.content': {
    en: 'Our setups are designed for measurable impact. Clients typically see:\n- up to 40% uplift in data coverage & data quality\n- faster and more reliable decision-making\n- shorter campaign cycles\n- AI workflows that pay back within weeks, not months. With productive Agentic workflows, time-to-value is usually < 6 weeks for your first efficient AI agent.',
    de: 'Unsere Setups sind auf messbaren Impact ausgelegt. Kund:innen sehen typischerweise:\n- bis zu 40% mehr Datenabdeckung & -qualität\n- schnellere und verlässlichere Entscheidungen\n- kürzere Kampagnenzyklen\n- KI-Workflows, die sich in Wochen statt Monaten auszahlen\n\nMit produktiven Agentic Workflows liegt die Time-to-Value meist unter 6 Wochen für Ihren ersten effizienten KI-Agenten.'
  },
  'faq.question4.title': {
    en: 'Do I have to start with Context Data Accuracy?',
    de: 'Was wäre ein sinnvoller Einstieg?'
  },
  'faq.question4.content': {
    en: 'Not necessarily – but it is the most effective starting point.\n\nAI without high-quality context data delivers unreliable results. If your dataset is fragmented or incomplete, even the best AI model won\'t perform.\n\nWe recommend beginning with a data quality or context audit, but we can also start with strategy, AI use cases, or tool integration if your foundation is already solid.',
    de: 'Wenn Sie eine zuverlässige, innovative KI erhalten wollen, wäre die Genauigkeit Ihrer Kontextdaten (Context-Data-Accuracy) ein sinnvoller Ausgangspunkt d +KI ohne hochwertige Context Data liefert unzuverlässige Ergebnisse. Wenn Ihre Datensätze fragmentiert oder unvollständig sind, kann selbst das beste KI-Modell nicht gut performen.\n\nWir empfehlen daher einen Datenqualitäts- oder Context-Audit, können aber auch mit Strategie, Use Cases oder Tool-Integration beginnen, wenn Ihre Basis bereits solide ist.'
  },
  'faq.question5.title': {
    en: 'Do I need new tools?',
    de: 'Brauche ich neue Tools?'
  },
  'faq.question5.content': {
    en: 'Only if they solve real problems for you.\n\nWe work vendor-agnostic and can optimize your existing stack (Adobe, GA4, CRM, CDPs, BI tools, CMS, etc.).\n\nIf needed, we offer privacy-led, high-impact tools – like the Customer Journey Explorer (ICU), Intelligentic Search, or our Context Data solutions – that integrate seamlessly into your existing systems.\n\nYour setup stays as simple as possible, as powerful as necessary.',
    de: 'Nur, wenn sie echte Probleme für Sie lösen.\n\nWir arbeiten anbieterunabhängig und optimieren Ihren bestehenden Stack (Adobe, GA4, CRM, CDPs, BI-Tools, CMS etc.).\n\nFalls nötig, bieten wir Ihnen privacy-led High-Impact-Tools wie den Customer Journey Explorer (ICU), Intelligentic Search oder unsere Context-Data-Lösungen – nahtlos integrierbar in Ihre bestehenden Systeme unabhängig vom Provider und skalierbar nach Bedarf. Ihr Setup bleibt dabei so einfach wie möglich und so leistungsstark wie nötig.'
  },
  'faq.question6.title': {
    en: 'How long until first results?',
    de: 'Wie lange dauert es bis zu den ersten Ergebnissen?'
  },
  'faq.question6.content': {
    en: 'Fast.\n\nWith our Assess → Align → Build → Scale framework, most clients see first measurable improvements within 2-6 weeks – whether in data quality, analytics reliability, or productive AI workflows.\n\nYour first automated agent can typically be deployed in under six weeks.',
    de: 'Die ersten Ergebnisse erhalten Sie schnell. Mit unserem Assess → Align → Build → Scale Framework sehen die meisten Kund:innen erste messbare Verbesserungen innerhalb von 2–6 Wochen – sei es bei Datenqualität, Analytics-Zuverlässigkeit oder produktiven KI-Workflows. Ihr erster automatisierter Agent kann meist in unter sechs Wochen live gehen.'
  },
  'faq.question7.title': {
    en: 'How do you handle privacy?',
    de: 'Wie gehen Sie mit Datenschutz um?'
  },
  'faq.question7.content': {
    en: 'Privacy isn\'t a checkbox – it\'s part of our architecture.\n\nWe build privacy-led, GDPR-compliant setups that minimize data exposure and keep your customer data where it belongs: with you.\n\nOur approach includes:\n- GDPR-compliant consent flows and data minimization\n- secure access concepts\n- privacy-first agents and tools\n- no unnecessary sharing with external vendors\n- You keep full control over your data – no foreign companies, no hidden data transfers, no surprises.',
    de: 'Datenschutz ist für uns kein Häkchen – er ist Teil der Architektur.\n\nWir bauen privacy-led, DSGVO-konforme Setups, die Datenexposure minimieren und Ihre Kundendaten dort halten, wo sie hingehören: bei Ihnen.\n\nUnser Ansatz umfasst:\n- DSGVO-konforme Consent Flows & Datenminimierung\n- sichere Zugriffskonzepte\n- privacy-first Agenten und Tools\n- kein unnötiges Teilen mit externen Anbietern\n\nSie behalten die volle Kontrolle über Ihre Daten – keine ausländischen Unternehmen, keine versteckten Transfers, keine Überraschungen.'
  },

  // CTA Footer
  'cta.headline': {
    en: 'Ready to enable your company for the Agentic Era?',
    de: 'Bereit, dein Unternehmen für die Agentic Era zu befähigen?'
  },
  'cta.button': {
    en: 'Book your initial consultation',
    de: 'Buche dein Erstgespräch'
  },

  // Footer
  'footer.tagline': {
    en: 'Separate the signal from the noise.',
    de: 'Separate the signal from the noise.'
  },
  'footer.inquiries': {
    en: '(Inquiries)',
    de: '(Anfragen)'
  },
  'footer.phone': {
    en: '(Phone)',
    de: '(Telefon)'
  },
  'footer.imprint': {
    en: 'Imprint',
    de: 'Impressum'
  },
  'footer.privacy': {
    en: 'Privacy',
    de: 'Datenschutz'
  },
  'footer.backToTop': {
    en: 'Back to top',
    de: 'Nach oben'
  },

  // Top navigation (new design system) — section anchors + primary CTA
  'topNav.services': {
    en: 'Services',
    de: 'Leistungen'
  },
  'topNav.products': {
    en: 'Products',
    de: 'Produkte'
  },
  'topNav.process': {
    en: 'Process',
    de: 'Vorgehen'
  },
  'topNav.privacyLed': {
    en: 'Privacy-led AI',
    de: 'Privacy-led AI'
  },
  'topNav.letsTalk': {
    en: "Let's talk",
    de: 'Kontakt aufnehmen'
  },
  'topNav.menu': {
    en: 'Menu',
    de: 'Menü'
  },
  'topNav.switchToGerman': {
    en: 'Switch to German',
    de: 'Auf Deutsch umschalten'
  },
  'topNav.switchToEnglish': {
    en: 'Switch to English',
    de: 'Auf Englisch umschalten'
  },

  // Burger Menu
  'burgerMenu.home': {
    en: 'Home',
    de: 'Home'
  },
  'burgerMenu.privacyLed': {
    en: 'Privacy-led AI',
    de: 'Privacy-led AI'
  },
  'burgerMenu.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },
  'burgerMenu.products': {
    en: 'Products & Tools',
    de: 'Produkte & Tools'
  },
  // Redesign: own group for the principles page (2026-10-02).
  'burgerMenu.principles': {
    en: 'Principles',
    de: 'Prinzipien'
  },
  'burgerMenu.analyticsAgent': {
    en: 'Analytics Agent',
    de: 'Analytics Agent'
  },
  'burgerMenu.analyticsAgent.desc': {
    en: 'AI agent for your data',
    de: 'KI-Agent für Ihre Daten'
  },
  'burgerMenu.iknow': {
    en: 'iKnow',
    de: 'iKnow'
  },
  'burgerMenu.iknow.desc': {
    en: 'Enterprise knowledge platform',
    de: 'Wissensplattform für Unternehmen'
  },
  'burgerMenu.empcoAudit': {
    en: 'EmpCo Audit',
    de: 'EmpCo Audit'
  },
  'burgerMenu.empcoAudit.desc': {
    en: 'Protects your website against greenwashing risks',
    de: 'Schützt Ihre Website vor Greenwashing-Risiken'
  },
  'burgerMenu.intelligenticSearch': {
    en: 'Intelligentic Search',
    de: 'Intelligentic Search'
  },
  'burgerMenu.intelligenticSearch.desc': {
    en: 'AI-powered search',
    de: 'KI-gestützte Suche'
  },
  'burgerMenu.privacyLedAi': {
    en: 'Privacy-Led AI',
    de: 'Privacy-Led AI'
  },
  'burgerMenu.privacyLedAi.desc': {
    en: 'GDPR-compliant AI',
    de: 'DSGVO-konforme KI'
  },
  'burgerMenu.aiWorkshop': {
    en: 'AI Workshop',
    de: 'KI-Workshop'
  },
  'burgerMenu.aiWorkshop.desc': {
    en: 'AI introduction workshop',
    de: 'KI-Einführungsworkshop'
  },
  'burgerMenu.campaignTool': {
    en: 'Campaign Parameters',
    de: 'Campaign Parameters'
  },
  'burgerMenu.campaignTool.desc': {
    en: 'UTM management tool',
    de: 'UTM-Management-Tool'
  },
  'burgerMenu.userJourney': {
    en: 'User Journey Explorer',
    de: 'User Journey Explorer'
  },
  'burgerMenu.userJourney.desc': {
    en: 'Customer journey insights',
    de: 'Customer-Journey-Insights'
  },

  // Imprint Page
  'imprint.hero.title': {
    en: 'Legal Disclosure & Privacy',
    de: 'Impressum & Datenschutz'
  },
  'imprint.section1.title': {
    en: 'Information according to § 5 TMG (German Telemedia Act)',
    de: 'Angaben gemäß § 5 TMG'
  },
  'imprint.section1.subtitle': {
    en: '',
    de: ''
  },
  'imprint.section1.company': {
    en: 'iCompetence GmbH',
    de: 'iCompetence GmbH'
  },
  'imprint.section1.director': {
    en: 'Managing Director:',
    de: 'Geschäftsführer:'
  },
  'imprint.section2.title': {
    en: 'Register Entry',
    de: 'Registereintrag'
  },
  'imprint.section2.content': {
    en: 'Entry in the Handelsregister (Commercial Register).',
    de: 'Eintragung im Handelsregister.'
  },
  'imprint.section2.court': {
    en: 'Register Court: Amtsgericht Hamburg (District Court of Hamburg)',
    de: 'Registergericht: Amtsgericht Hamburg'
  },
  'imprint.section2.number': {
    en: 'Registration Number: HRB 110059',
    de: 'Registernummer: HRB 110059'
  },
  'imprint.section2.taxNumber': {
    en: 'Tax Number: 42/733/00396',
    de: 'Umsatzsteuer-Nr: 42/733/00396'
  },
  'imprint.section2.vatId': {
    en: 'VAT ID (Umsatzsteuer-Identifikationsnummer): DE 265 683 841',
    de: 'Umsatzsteuer-ID: DE 265 683 841'
  },
  'imprint.section3.title': {
    en: 'Image Credits',
    de: 'Bildnachweise'
  },
  'imprint.section4.title': {
    en: 'Disclaimer',
    de: 'Haftungsausschluss'
  },
  'imprint.section4.content.title': {
    en: 'Liability for Content',
    de: 'Haftung für Inhalte'
  },
  'imprint.section4.content.text': {
    en: 'The contents of our pages were created with the greatest care. However, we cannot guarantee the accuracy, completeness, or topicality of the content. As a service provider, we are responsible for our own content on these pages in accordance with § 7 Para. 1 TMG under general law. According to §§ 8 to 10 TMG, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity. Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the time of knowledge of a specific infringement. Upon notification of such violations, we will remove this content immediately.',
    de: 'Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.'
  },
  'imprint.section4.links.title': {
    en: 'Liability for Links',
    de: 'Haftung für Links'
  },
  'imprint.section4.links.text': {
    en: 'Our offer contains links to external websites of third parties, the content of which we have no influence over. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the content of the linked pages. The linked pages were checked for possible legal violations at the time of linking. Illegal content was not recognizable at the time of linking. However, permanent monitoring of the content of the linked pages is not reasonable without concrete evidence of an infringement. Upon notification of violations, we will remove such links immediately.',
    de: 'Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.'
  },
  'imprint.section4.copyright.title': {
    en: 'Copyright',
    de: 'Urheberrecht'
  },
  'imprint.section4.copyright.text': {
    en: 'The content and works created by the site operators on these pages are subject to German copyright law. Duplication, processing, distribution, and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator. Downloads and copies of this site are only permitted for private, non-commercial use. Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is identified as such. Should you nevertheless become aware of a copyright infringement, please inform us accordingly. Upon notification of violations, we will remove such content immediately.',
    de: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.'
  },
  'imprint.section4.privacy.title': {
    en: 'Data Protection',
    de: 'Datenschutz'
  },
  'imprint.section4.privacy.text1': {
    en: 'The use of our website is generally possible without providing personal data. Insofar as personal data (e.g., name, address, or email addresses) is collected on our pages, this is always done on a voluntary basis as far as possible. This data will not be passed on to third parties without your express consent.',
    de: 'Die Nutzung unserer Webseite ist in der Regel ohne Angabe personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder eMail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets auf freiwilliger Basis. Diese Daten werden ohne Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben.'
  },
  'imprint.section4.privacy.text2': {
    en: 'We point out that data transmission over the Internet (e.g., when communicating by email) can have security gaps. Complete protection of data against access by third parties is not possible.',
    de: 'Wir weisen darauf hin, dass die Datenübertragung im Internet (z.B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.'
  },
  'imprint.section4.privacy.text3': {
    en: 'The use of contact data published within the scope of the imprint obligation by third parties for the purpose of sending unsolicited advertising and information materials is hereby expressly prohibited. The operators of the pages expressly reserve the right to take legal action in the event of unsolicited sending of advertising information, such as spam emails.',
    de: 'Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten durch Dritte zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit ausdrücklich widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch Spam-Mails, vor.'
  },
  'imprint.empco.title': {
    en: 'EmpCo Audit (Greenwashing Check)',
    de: 'EmpCo-Audit (Greenwashing-Prüfung)'
  },
  'imprint.empco.intro': {
    en: 'Via the EmpCo audit form on this website, you can request a free, AI-supported review of your website for sustainability/greenwashing claims. In addition to the general information, the following applies to this processing.',
    de: 'Über das EmpCo-Audit-Formular auf dieser Website können Sie eine kostenlose, KI-gestützte Prüfung Ihrer Website auf Nachhaltigkeits-/Greenwashing-Aussagen anfordern. Für diese Verarbeitung gelten ergänzend zu den allgemeinen Hinweisen die folgenden Angaben.'
  },
  'imprint.empco.dataCollected.label': {
    en: 'Data collected:',
    de: 'Erhobene Daten:'
  },
  'imprint.empco.dataCollected.value': {
    en: 'Name, email address, company, URL of the website to be audited.',
    de: 'Name, E-Mail-Adresse, Unternehmen, URL der zu auditierenden Website.'
  },
  'imprint.empco.purpose.label': {
    en: 'Purpose:',
    de: 'Zweck:'
  },
  'imprint.empco.purpose.value': {
    en: 'Creation of a free EmpCo audit of your website as a non-binding marketing service by iCompetence GmbH.',
    de: 'Erstellung eines kostenlosen EmpCo-Audits Ihrer Website als unverbindliche Marketing-Leistung der iCompetence GmbH.'
  },
  'imprint.empco.legalBasis.label': {
    en: 'Legal basis:',
    de: 'Rechtsgrundlage:'
  },
  'imprint.empco.legalBasis.value': {
    en: 'Art. 6 (1) (b) GDPR (taking pre-contractual steps at your request).',
    de: 'Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage hin).'
  },
  'imprint.empco.retention.label': {
    en: 'Retention period:',
    de: 'Speicherdauer:'
  },
  'imprint.empco.retention.value': {
    en: 'Until the request is completed, no longer than 12 months after initial contact. Deletion is possible at any time on request by email to info@icompetence.de.',
    de: 'Bis zum Abschluss der Anfrage, längstens 12 Monate nach Erstkontakt. Auf Wunsch jederzeit Löschung per Mail an info@icompetence.de.'
  },
  'imprint.empco.recipients.label': {
    en: 'Recipients / processors:',
    de: 'Empfänger / Auftragsverarbeiter:'
  },
  'imprint.empco.recipients.col.provider': {
    en: 'Provider',
    de: 'Anbieter'
  },
  'imprint.empco.recipients.col.location': {
    en: 'Location',
    de: 'Sitz'
  },
  'imprint.empco.recipients.col.purpose': {
    en: 'Purpose',
    de: 'Zweck'
  },
  'imprint.empco.recipients.col.transfer': {
    en: 'Transfer mechanism',
    de: 'Transfermechanismus'
  },
  'imprint.empco.recipients.anthropic.purpose': {
    en: 'AI-supported text analysis for the EmpCo audit',
    de: 'KI-gestützte Textanalyse für das EmpCo-Audit'
  },
  'imprint.empco.recipients.anthropic.transfer': {
    en: 'EU Standard Contractual Clauses (Art. 46 (2) (c) GDPR)',
    de: 'EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO)'
  },
  'imprint.empco.recipients.cloudflare.purpose': {
    en: 'Hosting of the finished audit page (password-protected)',
    de: 'Hosting der fertigen Audit-Seite (passwortgeschützt)'
  },
  'imprint.empco.recipients.cloudflare.transfer': {
    en: 'EU Standard Contractual Clauses',
    de: 'EU-Standardvertragsklauseln'
  },
  'imprint.empco.recipients.netlify.purpose': {
    en: 'Processing of the form submission',
    de: 'Verarbeitung der Form-Submission'
  },
  'imprint.empco.recipients.netlify.transfer': {
    en: 'EU Standard Contractual Clauses',
    de: 'EU-Standardvertragsklauseln'
  },
  'imprint.empco.recipients.google.provider': {
    en: 'Google Ireland Ltd. / Google LLC (Google Workspace)',
    de: 'Google Ireland Ltd. / Google LLC (Google Workspace)'
  },
  'imprint.empco.recipients.google.location': {
    en: 'Ireland / USA',
    de: 'Irland / USA'
  },
  'imprint.empco.recipients.google.purpose': {
    en: 'Sending and receiving emails',
    de: 'Versand und Empfang von E-Mails'
  },
  'imprint.empco.recipients.google.transfer': {
    en: 'EU-US Data Privacy Framework (EU Commission adequacy decision of 10 July 2023) and EU Standard Contractual Clauses',
    de: 'EU-US Data Privacy Framework (Angemessenheitsbeschluss der EU-Kommission vom 10.07.2023) sowie EU-Standardvertragsklauseln'
  },
  'imprint.empco.dpa': {
    en: 'Data processing agreements pursuant to Art. 28 GDPR are in place with all providers listed. A copy of the Standard Contractual Clauses is available on request.',
    de: 'Mit allen genannten Anbietern bestehen Auftragsverarbeitungsverträge nach Art. 28 DSGVO. Eine Kopie der Standardvertragsklauseln stellen wir auf Anfrage zur Verfügung.'
  },
  'imprint.empco.thirdCountry.label': {
    en: 'Third-country transfer:',
    de: 'Drittlandtransfer:'
  },
  'imprint.empco.thirdCountry.value': {
    en: 'Processing takes place in part in the USA. An EU Commission adequacy decision does not currently exist for Anthropic; the transfer is safeguarded by EU Standard Contractual Clauses pursuant to Art. 46 (2) (c) GDPR.',
    de: 'Die Verarbeitung erfolgt teilweise in den USA. Ein Angemessenheitsbeschluss der EU-Kommission besteht für Anthropic derzeit nicht; der Transfer ist über EU-Standardvertragsklauseln nach Art. 46 Abs. 2 lit. c DSGVO abgesichert.'
  },
  'imprint.empco.pseudonymization.label': {
    en: 'Pseudonymization before AI processing:',
    de: 'Pseudonymisierung vor KI-Verarbeitung:'
  },
  'imprint.empco.pseudonymization.value': {
    en: 'Before being transmitted to Anthropic, personal data contained in the analyzed website content (names, email addresses, phone numbers, IBANs) is automatically replaced by placeholders. Anthropic does not process any clear names or contact data from the analyzed website content. Before the audit is delivered to you, the original content is reinserted.',
    de: 'Vor Übermittlung an Anthropic werden in den analysierten Website-Inhalten enthaltene personenbezogene Daten (Namen, E-Mail-Adressen, Telefonnummern, IBANs) automatisiert durch Platzhalter ersetzt. Anthropic verarbeitet keine Klarnamen oder Kontaktdaten aus den analysierten Website-Inhalten. Vor Auslieferung des Audits an Sie werden die ursprünglichen Inhalte wieder eingefügt.'
  },
  'imprint.empco.noAutomatedDecision.label': {
    en: 'No automated decision-making within the meaning of Art. 22 GDPR:',
    de: 'Keine automatisierte Entscheidung im Sinne Art. 22 DSGVO:'
  },
  'imprint.empco.noAutomatedDecision.value': {
    en: 'The audit is created with AI support. All results are editorially reviewed before being sent. No profiling or automated decision-making with legal effect concerning you takes place.',
    de: 'Das Audit wird KI-gestützt erstellt. Alle Ergebnisse werden vor Versand redaktionell geprüft. Es findet kein Profiling und keine automatisierte Entscheidung mit rechtlicher Wirkung Ihnen gegenüber statt.'
  },
  'imprint.mediaMonitoring.title': {
    en: 'App "iCompetence Media Monitoring"',
    de: 'App „iCompetence Media Monitoring“'
  },
  'imprint.mediaMonitoring.text': {
    en: 'Separate information applies to our media monitoring app:',
    de: 'Für unsere App zur Medienbeobachtung gelten eigene Hinweise:'
  },
  'imprint.mediaMonitoring.privacy': {
    en: 'Privacy policy',
    de: 'Datenschutzhinweise'
  },
  'imprint.mediaMonitoring.deletion': {
    en: 'Data deletion',
    de: 'Datenlöschung'
  },
  'imprint.mediaMonitoring.terms': {
    en: 'Terms of use',
    de: 'Nutzungsbedingungen'
  },
  'imprint.source': {
    en: 'Source: eRecht24 (Attorney-at-Law Sören Siebert)',
    de: 'Quelle: eRecht24 (Rechtsanwalt Sören Siebert)'
  },

  // Contact Page
  'contact.hero.title': {
    en: 'Contact',
    de: 'Kontakt'
  },
  'contact.form.name': {
    en: 'Name',
    de: 'Name'
  },
  'contact.form.namePlaceholder': {
    en: 'Your name',
    de: 'Ihr Name'
  },
  'contact.form.email': {
    en: 'Email Address',
    de: 'Email Adresse'
  },
  'contact.form.emailPlaceholder': {
    en: 'name@example.com',
    de: 'name@beispiel.de'
  },
  'contact.form.message': {
    en: 'Message',
    de: 'Anliegen'
  },
  'contact.form.honeypot': {
    en: 'Do not fill this out',
    de: 'Nicht ausfüllen'
  },
  'contact.form.submit': {
    en: 'Send Request',
    de: 'Anfrage absenden'
  },
  'contact.form.submitting': {
    en: 'Sending...',
    de: 'Wird gesendet...'
  },
  'contact.success.title': {
    en: 'Thank you!',
    de: 'Vielen Dank!'
  },
  'contact.success.message': {
    en: 'Your message has been sent successfully. We will get back to you as soon as possible.',
    de: 'Ihre Nachricht wurde erfolgreich gesendet. Wir werden uns schnellstmöglich bei Ihnen melden.'
  },
  'contact.error.message': {
    en: 'An error occurred while sending your message. Please try again later.',
    de: 'Beim Senden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.'
  },

  // Intelligentic Search Page
  'is.hero.title': {
    en: 'Intelligentic Search',
    de: 'Intelligentic Search'
  },
  'is.hero.subline': {
    en: 'Search made effective: Less effort, better results',
    de: 'Suche effektiv gemacht: Weniger Aufwand, bessere Ergebnisse'
  },
  'is.anchor.intro': {
    en: 'Intro',
    de: 'Intro'
  },
  'is.anchor.statusQuo': {
    en: 'Status Quo',
    de: 'Status Quo'
  },
  'is.anchor.features': {
    en: 'Features',
    de: 'Features'
  },
  'is.anchor.howItWorks': {
    en: 'How it Works',
    de: 'Funktionsweise'
  },
  'is.anchor.benefits': {
    en: 'Benefits',
    de: 'Vorteile'
  },
  'is.anchor.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },
  'is.quote.text': {
    en: 'Product search has entered the AI Era: From OpenAI and ChatGPT to Amazon and Google: AI Search and AI Shopping is the thing.\n\nWith Intelligentic Search you can be part of this: More features than Amazons Rufus and a data-safe approach at an affordable price that will easily pay off.\nWe offer next level search for small and medium businesses. Don\'t leave your customers to the big techs.',
    de: 'Die Produktsuche ist im KI-Zeitalter angekommen: Von OpenAI und ChatGPT bis Amazon und Google: KI-Suche und KI-Shopping sind das Thema.\n\nMit Intelligentic Search können Sie Teil davon sein: Mehr Features als Amazons Rufus und ein datensicherer Ansatz zu einem erschwinglichen Preis, der sich schnell auszahlt.\nWir bieten Next-Level-Suche für kleine und mittlere Unternehmen. Überlassen Sie Ihre Kunden nicht den großen Tech-Konzernen.'
  },
  'is.quote.conclusion': {
    en: 'We know you can do it. Intelligentic search.',
    de: 'Wir wissen, dass Sie es können. Intelligentic Search.'
  },
  'is.features.title': {
    en: 'It\'s a match!',
    de: 'It\'s a match!'
  },
  'is.features.subline1': {
    en: 'Forget what you knew about filters - experience the flexibility and hyper personalization only AI can offer\n\nIntelligentic Search is a modern form of product and information search. It automatically captures and transforms a company\'s product data and makes it searchable in natural language within milliseconds.',
    de: 'Vergessen Sie, was Sie über Filter wussten - erleben Sie die Flexibilität und Hyper-Personalisierung, die nur KI bieten kann\n\nIntelligentic Search ist eine moderne Form der Produkt- und Informationssuche. Sie erfasst und transformiert die Produktdaten eines Unternehmens automatisch und macht sie in natürlicher Sprache in Millisekunden durchsuchbar.'
  },
  'is.features.subline2': {
    en: 'Users can freely formulate their requirements – from "I need a lightweight jacket for 10-degree drizzle" to a screenshot from social media. They receive precise results instantly. And when there are questions about shipping, products, or company knowledge, the AI delivers answers just as quickly.\n\nIntelligentic Search combines NLP, Computer Vision, and Machine Learning into a user experience where searching becomes finding.',
    de: 'Nutzer können ihre Anforderungen frei formulieren – von „Ich brauche eine leichte Jacke für 10 Grad Nieselregen" bis hin zu einem Screenshot aus Social Media. Sie erhalten sofort präzise Ergebnisse. Und wenn es Fragen zu Versand, Produkten oder Unternehmenswissen gibt, liefert die KI ebenso schnell Antworten.\n\nIntelligentic Search kombiniert NLP, Computer Vision und Machine Learning zu einer Nutzererfahrung, in der Suchen zu Finden wird.'
  },
  'is.features.subline3': {
    en: 'Rigid filters? Thousands of "results" to click through? So yesterday!\n\nBe up to date with Intelligentic Search. It\'s a match!',
    de: 'Starre Filter? Tausende von „Ergebnissen" zum Durchklicken? So gestern!\n\nSeien Sie auf dem neuesten Stand mit Intelligentic Search. It\'s a match!'
  },
  'is.features.step1.label': {
    en: 'Intelligentic Search is more precise than conventional AI searches',
    de: 'Intelligentic Search ist präziser als herkömmliche KI-Suchen'
  },
  'is.features.step1.description': {
    en: 'We vectorize all product information, not just titles or short excerpts (like ChatGPT does).',
    de: 'Wir vektorisieren alle Produktinformationen, nicht nur Titel oder kurze Auszüge (wie z.B. bei ChatGPT).'
  },
  'is.features.step2.label': {
    en: 'Integrated Image Search',
    de: 'Integrierte Bildsuche'
  },
  'is.features.step2.description': {
    en: 'Users can upload images - matching results appear within seconds',
    de: 'Nutzer können Bilder hochladen - passende Ergebnisse erscheinen innerhalb von Sekunden'
  },
  'is.features.step3.label': {
    en: 'Intelligentic Search is the Real AI',
    de: 'Intelligentic Search ist die echte KI'
  },
  'is.features.step3.description': {
    en: 'It puts away with static logic, keyword filters and hard-wired dialog trees. Dynamic interpretation of needs.',
    de: 'Sie räumt auf mit statischer Logik, Keyword-Filtern und fest verdrahteten Dialogbäumen. Dynamische Interpretation von Bedürfnissen.'
  },
  'is.features.step4.label': {
    en: 'Millisecond response times',
    de: 'Millisekunden-Antwortzeiten'
  },
  'is.features.step4.description': {
    en: 'Quick as yet unseen through highly efficient vector search and locally hosted models.',
    de: 'Schnell wie nie zuvor durch hocheffiziente Vektorsuche und lokal gehostete Modelle.'
  },
  'is.modular.title': {
    en: 'Modular and dynamic.',
    de: 'Modular und dynamisch.'
  },
  'is.modular.text1': {
    en: 'Our mission is to find the perfectly tailored solution for everyone. Intelligentic Search is a modular system that can be extended with custom features and adapted to your company\'s characteristics.',
    de: 'Unsere Mission ist es für jeden die perfekt zugeschnittene Lösung zu finden. Die Intelligentic Search ist ein Modulares System, das um eigene Wünsche und Funktionen erweitert und auf die Eigenschaften Ihres Unternehmens angepasst werden kann.'
  },
  'is.modular.text2': {
    en: 'The same applies to the interface through which users operate the search. We offer various integration and design options or can simply connect Intelligentic Search to your existing design.',
    de: 'Das gilt ebenso für das Interface, über das Nutzer die Suche bedienen können. Wir bieten diverse Integrations- und Designmöglichkeiten oder können die Intelligentic Search ganz einfach an ihr bestehendes Design anbinden.'
  },
  'is.howItWorks.title': {
    en: 'Under the hood: How the Intelligentic Search Engine works',
    de: 'Unter der Haube: Wie die Intelligentic Search Engine funktioniert'
  },
  'is.howItWorks.description': {
    en: 'The Intelligentic Search is primarily the engine in the background.',
    de: 'Die Intelligentic Search ist primär die Engine im Hintergrund.'
  },
  'is.stats.title': {
    en: 'Straight to the product',
    de: 'Ohne Umweg zum Produkt'
  },
  'is.stats.description': {
    en: 'In typical online purchases, users today need an average of 10 to 30 minutes to find the ideal product. The Intelligentic Search finds the right product in milliseconds. The Intelligentic Search also prevents the well-known frustration of zero results, as it always finds the closest possible match. Users reach their ideal product faster and the likelihood of abandonment decreases significantly.',
    de: 'Bei typischen Online-Käufen brauchen Nutzer heute durchschnittlich zwischen 10 und 30 Minuten um das ideale Produkt zu finden. Die Intelligentic Search findet das passende Produkt in Millisekunden. Die Intelligentic Search verhindert zudem bekannte Enttäuschungen über 0 Treffer, zumal sie immer einen möglichst ähnlichen Treffer landet. Die Nutzer kommen schneller zum idealen Produkt und die Wahrscheinlichkeit eines Abbruchs sinkt signifikant.'
  },
  'is.stats.value': {
    en: '< 1 Sec',
    de: '< 1 Sek'
  },
  'is.stats.label': {
    en: 'Average search time with Intelligentic Search',
    de: 'Durchschnittliche Suchzeit mit Intelligentic Search'
  },
  'is.comparison.title': {
    en: 'The benefits for you',
    de: 'Die Vorteile für Sie'
  },
  'is.comparison.primaryHeader': {
    en: 'Intelligentic Search',
    de: 'Intelligentic Search'
  },
  'is.comparison.secondaryHeader': {
    en: 'Traditional Search',
    de: 'Traditionelle Suche'
  },
  'is.comparison.row1.feature': {
    en: 'Time to Product',
    de: 'Zeit bis zum Produkt'
  },
  'is.comparison.row1.primary': {
    en: '< 3 minutes',
    de: '< 3 Minuten'
  },
  'is.comparison.row1.secondary': {
    en: '20-30 minutes',
    de: '20-30 Minuten'
  },
  'is.comparison.row2.feature': {
    en: 'Search Style',
    de: 'Suchstil'
  },
  'is.comparison.row2.primary': {
    en: 'Natural language + images',
    de: 'Natürliche Sprache + Bilder'
  },
  'is.comparison.row2.secondary': {
    en: 'Keyword search, complex filters and tags',
    de: 'Stichwortsuche, komplexe Filter und Tags'
  },
  'is.comparison.row3.feature': {
    en: 'Recommended Products',
    de: 'Empfohlene Produkte'
  },
  'is.comparison.row3.primary': {
    en: 'Only 3-5 ideal products',
    de: 'Nur 3-5 ideale Produkte'
  },
  'is.comparison.row3.secondary': {
    en: 'Up to thousands of products',
    de: 'Bis zu tausende Produkte'
  },
  'is.benefits.title': {
    en: 'Straight to the product',
    de: 'Ohne Umweg zum Produkt'
  },
  'is.benefits.text1': {
    en: 'In typical online purchases, users today need an average of 10 to 30 minutes to find the ideal product. The Intelligentic Search finds the right product in milliseconds. It also prevents the well-known frustration of zero results, as it always finds the closest possible match. Users reach their ideal product faster and the likelihood of abandonment decreases significantly.',
    de: 'Bei typischen Online-Käufen brauchen Nutzer heute durchschnittlich zwischen 10 und 30 Minuten um das ideale Produkt zu finden. Die Intelligentic Search findet das passende Produkt in Millisekunden. Sie verhindert zudem die bekannte Enttäuschung über 0 Treffer, da sie immer den ähnlichsten Treffer findet. Die Nutzer kommen schneller zum idealen Produkt und die Wahrscheinlichkeit eines Abbruchs sinkt signifikant.'
  },
  'is.benefits.text2': {
    en: 'Intelligentic Search is not just a technical search function. For users, it\'s the feeling of being supported and advised, rather than being left on their own.',
    de: 'Die Intelligentic Search ist nicht nur eine technische Suchfunktion. Für die Nutzer ist es das Gefühl, unterstützt und beraten zu werden und nicht auf sich allein gestellt zu sein.'
  },

  // ICU User Journey Explorer Page
  'icu.hero.title': {
    en: 'ICU – User Journey Explorer',
    de: 'ICU – User Journey Explorer'
  },
  'icu.hero.subline': {
    en: 'Real user journeys, automatically revealed',
    de: 'Echte User Journeys, automatisch sichtbar gemacht'
  },
  'icu.intro.text': {
    en: 'Most analytics tools show the journeys you presume your users take. ICU shows the ones they actually took. The AI driven tool reconstructs every real path across your website or product in real time — every step, every return, every drop-off — and turns it into a visual map anyone can understand. No setup, no dashboards to configure, no analyst degree required.',
    de: 'Die meisten Analytics-Tools zeigen die Journeys, die Sie bei Ihren Nutzern vermuten. ICU zeigt die, die tatsächlich stattgefunden haben. Das KI-gestützte Tool rekonstruiert jeden echten Pfad durch Ihre Website oder Ihr Produkt in Echtzeit — jeden Schritt, jede Rückkehr, jeden Abbruch — und verwandelt ihn in eine visuelle Karte, die jeder verstehen kann. Kein Setup, keine Dashboards zu konfigurieren, kein Analyst-Studium erforderlich.'
  },
  'icu.carousel.title': {
    en: "We bring clarity to your user's behaviour. In an instant.",
    de: 'Wir bringen Klarheit in das Verhalten Ihrer Nutzer. Sofort.'
  },
  'icu.carousel.subline': {
    en: 'ICU is built for the people who make decisions and for everybody else. ICU automatically - effortlessly - reveals the real journeys your users take. No dashboards to configure, no filters to master, no IT course to take — just clear, visual behaviour anyone on your team can understand intuitively.',
    de: 'ICU wurde für Entscheider entwickelt — und für alle anderen. ICU enthüllt automatisch und mühelos die echten Journeys Ihrer Nutzer. Keine Dashboards zu konfigurieren, keine Filter zu beherrschen, kein IT-Kurs nötig — nur klares, visuelles Verhalten, das jeder in Ihrem Team intuitiv versteht.'
  },
  'icu.carousel.item1.title': {
    en: 'Real journeys, not assumptions',
    de: 'Echte Journeys, keine Annahmen'
  },
  'icu.carousel.item1.description': {
    en: 'ICU uncovers every real path your users take — including loops, returns, and silent drop-offs — reconstructed automatically from your full dataset. No setup. No stitching. No guesswork.',
    de: 'ICU deckt jeden echten Pfad Ihrer Nutzer auf — einschließlich Schleifen, Rückkehrern und stillen Abbrüchen — automatisch aus Ihrem vollständigen Datensatz rekonstruiert. Kein Setup. Kein Zusammenstückeln. Kein Rätselraten.'
  },
  'icu.carousel.item2.title': {
    en: 'Made for non-analysts',
    de: 'Für Nicht-Analysten gemacht'
  },
  'icu.carousel.item2.description': {
    en: 'Marketing managers, product teams, and growth leads can explore behaviour without relying on technical analysts. ICU removes the complexity and turns raw activity into understandable, actionable insights.',
    de: 'Marketing-Manager, Produktteams und Growth Leads können Verhalten erkunden, ohne auf technische Analysten angewiesen zu sein. ICU beseitigt die Komplexität und verwandelt rohe Aktivitäten in verständliche, umsetzbare Erkenntnisse.'
  },
  'icu.carousel.item3.title': {
    en: 'Insights in natural language',
    de: 'Erkenntnisse in natürlicher Sprache'
  },
  'icu.carousel.item3.description': {
    en: "Ask ICU in plain language —\n\"Where did most users drop last week?\"\n\"How did returning users behave differently from new ones?\"\nThe system runs the analysis for you and visualises the result instantly.",
    de: 'Fragen Sie ICU in einfacher Sprache —\n„Wo sind letzte Woche die meisten Nutzer abgesprungen?"\n„Wie haben sich wiederkehrende Nutzer anders verhalten als neue?"\nDas System führt die Analyse für Sie durch und visualisiert das Ergebnis sofort.'
  },
  'icu.guidance.title': {
    en: 'How ICU turns complexity into clarity',
    de: 'Wie ICU Komplexität in Klarheit verwandelt'
  },
  'icu.guidance.subline': {
    en: 'Explore real user journeys through visual maps you can navigate — or simply ask for the insights you need.',
    de: 'Erkunden Sie echte User Journeys durch visuelle Karten, die Sie navigieren können — oder fragen Sie einfach nach den Erkenntnissen, die Sie brauchen.'
  },
  'icu.card1.title': {
    en: 'From general overview down to the smallest detail',
    de: 'Vom allgemeinen Überblick bis ins kleinste Detail'
  },
  'icu.card1.description': {
    en: 'ICU reconstructs every real journey end-to-end — every phase, step, loop, and event. Everything is linked automatically, so you can spot dominant patterns and understand behaviour at both macro and micro levels.',
    de: 'ICU rekonstruiert jede echte Journey von Anfang bis Ende — jede Phase, jeden Schritt, jede Schleife und jedes Event. Alles ist automatisch verknüpft, sodass Sie dominante Muster erkennen und Verhalten sowohl auf Makro- als auch auf Mikroebene verstehen können.'
  },
  'icu.card2.title': {
    en: 'Complexity, simplified',
    de: 'Komplexität, vereinfacht'
  },
  'icu.card2.description': {
    en: 'ICU visualizes transitions and paths that traditional analytics bury in tables. Even the most tangled journeys become readable: Clear structure, clean flows, no clutter — so you can focus on what matters, not on deciphering dashboards.',
    de: 'ICU visualisiert Übergänge und Pfade, die traditionelle Analytics in Tabellen verstecken. Selbst die verwirrensten Journeys werden lesbar: Klare Struktur, saubere Abläufe, kein Durcheinander — damit Sie sich auf das Wesentliche konzentrieren können, nicht auf das Entschlüsseln von Dashboards.'
  },
  'icu.card3.title': {
    en: 'This is how users actually reach conversion',
    de: 'So erreichen Nutzer tatsächlich die Conversion'
  },
  'icu.card3.description': {
    en: 'ICU traces all relevant user paths leading to a conversion. You immediately see which touchpoints drive progress, which detours unexpectedly work, and where friction slows people down. Conversion journeys become transparent — and optimizable.',
    de: 'ICU verfolgt alle relevanten Nutzerpfade, die zu einer Conversion führen. Sie sehen sofort, welche Touchpoints den Fortschritt vorantreiben, welche Umwege unerwartet funktionieren und wo Reibung die Menschen ausbremst. Conversion-Journeys werden transparent — und optimierbar.'
  },
  'icu.card4.title': {
    en: 'Answers instead of questions — powered by AI',
    de: 'Antworten statt Fragen — mit KI'
  },
  'icu.card4.description': {
    en: "Ask ICU in everyday language and get the analysis instantly.\n\"Where did most users drop off last week?\"\n\"What's the biggest behavioural difference between new and returning users?\"\nICU's agent interprets the question, runs the analysis, and presents the answer in a comprehensible way. No filters, no SQL, no manual setup.",
    de: 'Fragen Sie ICU in Alltagssprache und erhalten Sie die Analyse sofort.\n„Wo sind letzte Woche die meisten Nutzer abgesprungen?"\n„Was ist der größte Verhaltensunterschied zwischen neuen und wiederkehrenden Nutzern?"\nICUs Agent interpretiert die Frage, führt die Analyse durch und präsentiert die Antwort verständlich. Keine Filter, kein SQL, kein manuelles Setup.'
  },
  'icu.card5.title': {
    en: 'Interactive analysis, down to the dot',
    de: 'Interaktive Analyse, bis ins Detail'
  },
  'icu.card5.description': {
    en: 'Every node is clickable, every transition explorable. ICU lets you dive in as deeply as you need: from high-level patterns to single behavioural decisions. Drop-offs, loops, progressions, anomalies — everything becomes visible the moment you explore it.',
    de: 'Jeder Knoten ist anklickbar, jeder Übergang erkundbar. ICU lässt Sie so tief eintauchen, wie Sie möchten: von übergeordneten Mustern bis zu einzelnen Verhaltensentscheidungen. Abbrüche, Schleifen, Fortschritte, Anomalien — alles wird sichtbar, sobald Sie es erkunden.'
  },
  'icu.faq.title': {
    en: 'Frequently Asked Questions',
    de: 'Häufig gestellte Fragen'
  },
  'icu.faq.q1.title': {
    en: 'What makes ICU different from traditional analytics tools?',
    de: 'Was unterscheidet ICU von traditionellen Analytics-Tools?'
  },
  'icu.faq.q1.content': {
    en: "Most analytics platforms let you assemble hypothetical flows.\nICU reconstructs the actual journeys your users take — automatically, from your full dataset. No manual setup, no dashboards to configure, no guesswork.",
    de: 'Die meisten Analytics-Plattformen lassen Sie hypothetische Flows zusammenstellen.\nICU rekonstruiert die tatsächlichen Journeys Ihrer Nutzer — automatisch, aus Ihrem vollständigen Datensatz. Kein manuelles Setup, keine Dashboards zu konfigurieren, kein Rätselraten.'
  },
  'icu.faq.q2.title': {
    en: 'Do I need technical knowledge to use ICU?',
    de: 'Brauche ich technisches Wissen, um ICU zu nutzen?'
  },
  'icu.faq.q2.content': {
    en: "No. ICU is designed for non-analysts.\nMarketing teams, product managers, and growth leads can explore behaviour without filters, segments, event taxonomies, or SQL. Everything is visual, intuitive, and guided.",
    de: 'Nein. ICU ist für Nicht-Analysten konzipiert.\nMarketing-Teams, Produktmanager und Growth Leads können Verhalten ohne Filter, Segmente, Event-Taxonomien oder SQL erkunden. Alles ist visuell, intuitiv und geführt.'
  },
  'icu.faq.q3.title': {
    en: 'How does ICU reconstruct real user journeys?',
    de: 'Wie rekonstruiert ICU echte User Journeys?'
  },
  'icu.faq.q3.content': {
    en: "ICU processes your raw event data and automatically maps every step, loop, return and drop-off. The system links events into complete journeys and visualises them as clean, explorable paths.",
    de: 'ICU verarbeitet Ihre rohen Event-Daten und kartiert automatisch jeden Schritt, jede Schleife, jede Rückkehr und jeden Abbruch. Das System verknüpft Events zu vollständigen Journeys und visualisiert sie als übersichtliche, erkundbare Pfade.'
  },
  'icu.faq.q4.title': {
    en: 'Can I ask ICU questions in natural language?',
    de: 'Kann ich ICU Fragen in natürlicher Sprache stellen?'
  },
  'icu.faq.q4.content': {
    en: "Yes.\nICU includes an intelligent agent that understands plain-language questions like:\n\"Where did most users drop off last week?\"\n\"How do new users behave differently from returning ones?\"\nICU runs the analysis for you and shows the answer visually.",
    de: 'Ja.\nICU enthält einen intelligenten Agenten, der einfache Fragen versteht wie:\n„Wo sind letzte Woche die meisten Nutzer abgesprungen?"\n„Wie verhalten sich neue Nutzer anders als wiederkehrende?"\nICU führt die Analyse für Sie durch und zeigt die Antwort visuell.'
  },
  'icu.faq.q5.title': {
    en: 'Which data sources does ICU support?',
    de: 'Welche Datenquellen unterstützt ICU?'
  },
  'icu.faq.q5.content': {
    en: "ICU integrates seamlessly with common setups:\nTag Managers, event pipelines, backend events, CRM data, and custom tracking.\nIf your system emits behavioural data, ICU can process it.",
    de: 'ICU integriert sich nahtlos mit gängigen Setups:\nTag Manager, Event-Pipelines, Backend-Events, CRM-Daten und Custom Tracking.\nWenn Ihr System Verhaltensdaten ausgibt, kann ICU sie verarbeiten.'
  },
  'icu.faq.q6.title': {
    en: 'How does ICU handle data privacy and security?',
    de: 'Wie geht ICU mit Datenschutz und Sicherheit um?'
  },
  'icu.faq.q6.content': {
    en: "ICU never requires unnecessary personal data.\nAll analyses are based on behavioural signals, handled within secure environments, and processed according to privacy-first principles.\nWe show journeys, not identities.",
    de: 'ICU benötigt niemals unnötige personenbezogene Daten.\nAlle Analysen basieren auf Verhaltenssignalen, werden in sicheren Umgebungen verarbeitet und folgen Privacy-First-Prinzipien.\nWir zeigen Journeys, keine Identitäten.'
  },

  // Campaign Parameter Tool Page
  'ct.hero.headline': {
    en: 'UTM Automation for Marketing, Media & Analytics Teams',
    de: 'UTM-Automatisierung für Marketing, Media & Analytics Teams'
  },
  'ct.hero.subheadline': {
    en: 'The iCompetence Parameter Tool (iCPT) automates your entire UTM parameter management – for consistent campaigns, better data quality, and seamless analytics.',
    de: 'Das iCompetence Parameter Tool (iCPT) automatisiert das gesamte UTM-Parameter-Management – für konsistente Kampagnen, bessere Datenqualität und reibungslose Analysen.'
  },
  'ct.hero.bullet1': {
    en: 'Unified tracking parameters across all campaigns',
    de: 'Einheitliche Tracking-Parameter über alle Kampagnen'
  },
  'ct.hero.bullet2': {
    en: 'No more manual errors',
    de: 'Keine manuellen Fehler mehr'
  },
  'ct.hero.bullet3': {
    en: 'Clean data for Analytics & Attribution',
    de: 'Saubere Daten für Analytics & Attribution'
  },
  'ct.hero.bullet4': {
    en: 'Optimized for Media and Performance Teams',
    de: 'Optimiert für Media- und Performance-Teams'
  },
  'ct.hero.cta1': {
    en: 'Start Trial',
    de: 'Trial starten'
  },
  'ct.hero.cta2': {
    en: 'Learn More',
    de: 'Mehr erfahren'
  },

  // Value Cards
  'ct.values.title': {
    en: 'The Value for Your Team',
    de: 'Der Mehrwert für Ihr Team'
  },
  'ct.values.card1.title': {
    en: 'Consistent UTM Parameters – Across All Channels',
    de: 'Konsistente UTM-Parameter – über alle Channels'
  },
  'ct.values.card1.description': {
    en: 'Define once, use everywhere. Standardized parameter logs prevent sprawl, typos, and unclear campaign names.',
    de: 'Definiert einmal, genutzt überall. Standardisierte Parameterlogs verhindern Wildwuchs, Tippfehler und unklare Kampagnenbezeichnungen.'
  },
  'ct.values.card2.title': {
    en: 'Zero Maintenance – Clear Governance in the Team',
    de: 'Zero Maintenance – klare Governance im Team'
  },
  'ct.values.card2.description': {
    en: 'Workflows and templates ensure campaigns are consistent from setup to delivery – even across multiple teams, brands, or countries.',
    de: 'Workflows und Templates sorgen dafür, dass Kampagnen vom Setup bis zur Aussteuerung einheitlich sind – auch über mehrere Teams, Brands oder Länder hinweg.'
  },
  'ct.values.card3.title': {
    en: 'Less Time Wasted – More Campaigns',
    de: 'Weniger Zeitverlust – mehr Kampagnen'
  },
  'ct.values.card3.description': {
    en: 'No more tedious manual parameter maintenance in Excel sheets or Slack threads. Parameters are automatically generated and documented.',
    de: 'Keine mühsame manuelle Parameterpflege mehr in Excel-Sheets oder Slack-Threads. Parameter werden automatisch generiert und dokumentiert.'
  },
  'ct.values.card4.title': {
    en: 'Clean Analytics & Attribution',
    de: 'Saubere Analytics & Attribution'
  },
  'ct.values.card4.description': {
    en: 'Perfectly prepared for Web Analytics, BI, and MMPs. Consistent naming = better analysis + better decision-making.',
    de: 'Perfekt vorbereitet für Web Analytics, BI und MMPs. Konsistente Benennungen = bessere Auswertung + bessere Entscheidungsgrundlagen.'
  },

  // Demo Preview
  'ct.demo.title': {
    en: 'How the Tool Works',
    de: 'So funktioniert das Tool'
  },
  'ct.demo.description': {
    en: 'In just a few clicks, teams generate the right tracking parameters for new campaigns – including governance, logging, and export.',
    de: 'In wenigen Klicks generieren Teams die passenden Tracking-Parameter für neue Kampagnen – inklusive Governance, Logging und Export.'
  },

  // Testimonials
  'ct.testimonials.title': {
    en: 'Experts Trust Us',
    de: 'Experten vertrauen uns'
  },
  'ct.testimonials.item1.quote': {
    en: 'With iCPT, we finally have our campaign parameters under control. The data quality in our reporting has improved massively – and setting up new campaigns now takes minutes instead of hours.',
    de: 'Mit iCPT haben wir unsere Kampagnen-Parameter endlich im Griff. Die Datenqualität in unserem Reporting hat sich massiv verbessert – und das Setup neuer Kampagnen geht jetzt in Minuten statt Stunden.'
  },
  'ct.testimonials.item1.role': {
    en: 'Marketing Lead',
    de: 'Marketing Lead'
  },
  'ct.testimonials.item1.company': {
    en: 'Freudenberg SE',
    de: 'Freudenberg SE'
  },
  'ct.testimonials.item2.quote': {
    en: 'Finally no more discussions about incorrect UTM parameters. iCPT has standardized our processes and saves us hours of manual work every week.',
    de: 'Endlich keine Diskussionen mehr über falsche UTM-Parameter. iCPT hat unsere Prozesse standardisiert und spart uns jede Woche Stunden an manueller Arbeit.'
  },
  'ct.testimonials.item2.role': {
    en: 'Digital Analytics Manager',
    de: 'Digital Analytics Manager'
  },
  'ct.testimonials.item2.company': {
    en: 'Eventim',
    de: 'Eventim'
  },
  'ct.testimonials.item3.quote': {
    en: 'The combination of automation and clear naming conventions has taken our attribution to a new level. Absolute recommendation for any performance team.',
    de: 'Die Kombination aus Automatisierung und klaren Namenskonventionen hat unsere Attribution auf ein neues Level gehoben. Absolute Empfehlung für jedes Performance-Team.'
  },
  'ct.testimonials.item3.role': {
    en: 'Head of Performance Marketing',
    de: 'Head of Performance Marketing'
  },
  'ct.testimonials.item3.company': {
    en: 'pepXpress',
    de: 'pepXpress'
  },

  // Features
  'ct.features.title': {
    en: 'Everything You Need for Clean Tracking',
    de: 'Alles, was Sie für sauberes Tracking brauchen'
  },
  'ct.features.item1.title': {
    en: 'Automated UTM Generation',
    de: 'Automatisierte UTM-Generierung'
  },
  'ct.features.item1.description': {
    en: 'Define your own naming conventions and parameter structures according to company standards.',
    de: 'Definieren Sie eigene Namenskonventionen und Parameter-Strukturen nach Unternehmensstandards.'
  },
  'ct.features.item2.title': {
    en: 'Parameter Templates & Governance Layer',
    de: 'Parameter Templates & Governance Layer'
  },
  'ct.features.item2.description': {
    en: 'Role-based access control and collaboration features for Marketing, Media and Analytics teams.',
    de: 'Rollenbasierte Zugriffskontrolle und Kollaborations-Features für Marketing, Media und Analytics Teams.'
  },
  'ct.features.item3.title': {
    en: 'Logging & Documentation',
    de: 'Logging & Dokumentation'
  },
  'ct.features.item3.description': {
    en: 'Intuitive interface for fast URL generation with validation and preview.',
    de: 'Intuitive Oberfläche für schnelle URL-Generierung mit Validierung und Vorschau.'
  },
  'ct.features.item4.title': {
    en: 'Multi-User Workflow',
    de: 'Multi-User Workflow'
  },
  'ct.features.item4.description': {
    en: 'Generate hundreds of campaign URLs at once via CSV import or API.',
    de: 'Generieren Sie hunderte Kampagnen-URLs auf einmal via CSV-Import oder API.'
  },
  'ct.features.item5.title': {
    en: 'Channel & Vendor Standardization',
    de: 'Channel & Vendor Standardisierung'
  },
  'ct.features.item5.description': {
    en: 'Native connection to GA4, Adobe Analytics and other analytics platforms.',
    de: 'Native Anbindung an GA4, Adobe Analytics und andere Analytics-Plattformen.'
  },
  'ct.features.item6.title': {
    en: 'Reusable Campaign Structures',
    de: 'Wiederverwendbare Kampagnenstrukturen'
  },
  'ct.features.item6.description': {
    en: 'Automated checks for naming conventions, duplicates and format requirements.',
    de: 'Automatische Prüfung auf Namenskonventionen, Duplikate und Formatvorgaben.'
  },
  'ct.features.item7.title': {
    en: 'Integration into Existing MarTech Stack Workflows',
    de: 'Integration in bestehende MarTech Stack-Workflows'
  },
  'ct.features.item7.description': {
    en: 'Integrated link shortener with custom domains and click tracking.',
    de: 'Integrierter Link-Shortener mit Custom Domains und Klick-Tracking.'
  },
  'ct.features.item8.title': {
    en: 'Export to Analytics & BI Tools',
    de: 'Export in Analytics & BI-Tools'
  },
  'ct.features.item8.description': {
    en: 'Complete history of all changes for compliance and quality assurance.',
    de: 'Vollständige Historie aller Änderungen für Compliance und Qualitätssicherung.'
  },

  // Use Cases
  'ct.useCases.title': {
    en: 'Who is iCPT Made For?',
    de: 'Für wen ist iCPT gemacht?'
  },
  'ct.useCases.description': {
    en: 'From small performance teams to large agencies – iCPT scales with your requirements.',
    de: 'Von kleinen Performance-Teams bis zu großen Agenturen – iCPT skaliert mit Ihren Anforderungen.'
  },
  'ct.useCases.card1.title': {
    en: 'Performance & Media Teams',
    de: 'Performance & Media Teams'
  },
  'ct.useCases.card1.description': {
    en: 'Clean tracking. Faster campaigns. Fewer errors.',
    de: 'Sauberes Tracking. Schnellere Kampagnen. Weniger Fehler.'
  },
  'ct.useCases.card2.title': {
    en: 'Marketing Ops & Analytics',
    de: 'Marketing Ops & Analytics'
  },
  'ct.useCases.card2.description': {
    en: 'Improved data quality for Reporting, Attribution & BI.',
    de: 'Verbesserte Datenqualität für Reporting, Attribution & BI.'
  },
  'ct.useCases.card3.title': {
    en: 'Media Agencies',
    de: 'Media Agencies'
  },
  'ct.useCases.card3.description': {
    en: 'Standardization across clients & brands – even at high volumes.',
    de: 'Standardisierung über Kunden & Brands hinweg – auch bei hohen Volumina.'
  },

  // Problem-Solution
  'ct.why.title': {
    en: 'Why Clean UTM Parameters Are Critical',
    de: 'Warum saubere UTM-Parameter entscheidend sind'
  },
  'ct.why.description': {
    en: 'Campaigns are getting increasingly complex. Touchpoints are multiplying. Without consistent tracking parameters, data gaps, reporting gaps, and inefficient workflows emerge – with direct impact on media spend and performance.',
    de: 'Kampagnen werden immer komplexer. Touchpoints vervielfachen sich. Ohne konsistente Tracking-Parameter entstehen Datenlücken, Reporting-Brüche und ineffiziente Workflows – mit direktem Impact auf Media Spend und Performance.'
  },
  'ct.why.problem.title': {
    en: 'Without Standards',
    de: 'Ohne Standards'
  },
  'ct.why.problem.item1': {
    en: 'Inconsistent campaign naming',
    de: 'Inkonsistente Kampagnenbezeichnungen'
  },
  'ct.why.problem.item2': {
    en: 'Typos in UTM parameters',
    de: 'Tippfehler in UTM-Parametern'
  },
  'ct.why.problem.item3': {
    en: 'Fragmented data in reporting',
    de: 'Fragmentierte Daten im Reporting'
  },
  'ct.why.problem.item4': {
    en: 'Inefficient manual processes',
    de: 'Ineffiziente manuelle Prozesse'
  },
  'ct.why.solution.title': {
    en: 'With iCPT',
    de: 'Mit iCPT'
  },
  'ct.why.solution.item1': {
    en: 'Standardized parameters across all channels',
    de: 'Standardisierte Parameter über alle Channels'
  },
  'ct.why.solution.item2': {
    en: 'Automatic validation & error prevention',
    de: 'Automatische Validierung & Fehlerprävention'
  },
  'ct.why.solution.item3': {
    en: 'Unified reporting & attribution',
    de: 'Einheitliches Reporting & Attribution'
  },
  'ct.why.solution.item4': {
    en: 'Efficient, scalable workflows',
    de: 'Effiziente, skalierbare Workflows'
  },

  // Why Now
  'ct.whyNow.title': {
    en: 'The Time for Clean Tracking is Now',
    de: 'Die Zeit für sauberes Tracking ist jetzt'
  },
  'ct.whyNow.driver1.title': {
    en: 'Third-Party Cookie End',
    de: 'Third-Party Cookie Ende'
  },
  'ct.whyNow.driver1.description': {
    en: 'Traditional tracking methods no longer work',
    de: 'Klassische Tracking-Methoden funktionieren nicht mehr'
  },
  'ct.whyNow.driver2.title': {
    en: 'First-Party Data',
    de: 'First-Party Daten'
  },
  'ct.whyNow.driver2.description': {
    en: 'Own data is becoming the most important asset',
    de: 'Eigene Daten werden zum wichtigsten Asset'
  },
  'ct.whyNow.driver3.title': {
    en: 'ROI Measurability',
    de: 'ROI Messbarkeit'
  },
  'ct.whyNow.driver3.description': {
    en: 'Clean data = better decisions',
    de: 'Saubere Daten = bessere Entscheidungen'
  },
  'ct.whyNow.keyMessage': {
    en: 'The loss of third-party data makes first-party data, zero-party data, and clean tracking structures essential. iCPT ensures that media spend delivers measurability and performance.',
    de: 'Der Verlust von Third-Party-Daten macht First-Party-Daten, Zero-Party-Daten und saubere Tracking-Strukturen essenziell. iCPT stellt sicher, dass Media-Spend Messbarkeit und Performance liefert.'
  },

  // Pricing
  'ct.pricing.title': {
    en: 'Pricing',
    de: 'Pricing'
  },
  'ct.pricing.description': {
    en: 'Our pricing is based exclusively on the number of parameter spaces you need. A parameter space includes individually definable default values that should be used when creating UTM parameters for campaigns, e.g. for a specific language region or domain.',
    de: 'Unser Pricing orientiert sich ausschließlich an der Anzahl der gewünschten Parameter-Räume. Ein Parameter-Raum umfasst individuell definierbare Vorgabewerte, die bei der Erstellung von UTM-Parametern für Kampagnen z.B. eines bestimmten Sprachraums oder einer bestimmten Domain verbindlich genutzt werden sollen.'
  },
  'ct.pricing.perMonth': {
    en: 'Month',
    de: 'Monat'
  },
  'ct.pricing.perUser': {
    en: 'per user',
    de: 'pro User'
  },
  'ct.pricing.yearly': {
    en: 'yearly billing',
    de: 'jährliche Abrechnung'
  },
  'ct.pricing.trialBadge': {
    en: '14 Day Free Trial',
    de: '14 Tage Free Trial'
  },
  'ct.pricing.tier1.name': {
    en: 'Basic',
    de: 'Basic'
  },
  'ct.pricing.tier1.rooms': {
    en: '1 Parameter Space',
    de: '1 Parameter-Raum'
  },
  'ct.pricing.tier1.price': {
    en: '35',
    de: '35'
  },
  'ct.pricing.tier2.name': {
    en: 'Advanced',
    de: 'Advanced'
  },
  'ct.pricing.tier2.rooms': {
    en: '2 to 4 Parameter Spaces per Space',
    de: '2 bis 4 Parameter-Räume je Raum'
  },
  'ct.pricing.tier2.price': {
    en: '30',
    de: '30'
  },
  'ct.pricing.tier2.badge': {
    en: 'Most Popular',
    de: 'Am beliebtesten'
  },
  'ct.pricing.tier3.name': {
    en: 'Premium',
    de: 'Premium'
  },
  'ct.pricing.tier3.rooms': {
    en: '5+ Parameter Spaces per Space',
    de: 'ab 5 Parameter-Räume je Raum'
  },
  'ct.pricing.tier3.price': {
    en: '25',
    de: '25'
  },
  'ct.pricing.cta': {
    en: 'Start Trial',
    de: 'Trial starten'
  },

  // Trial Modal
  'ct.trial.modal.title': {
    en: 'Start Your Free Trial',
    de: 'Starten Sie Ihren Trial'
  },
  'ct.trial.modal.subtitle': {
    en: 'Fill out the form and we\'ll get back to you shortly.',
    de: 'Füllen Sie das Formular aus und wir melden uns in Kürze bei Ihnen.'
  },
  'ct.trial.modal.name': {
    en: 'Name',
    de: 'Name'
  },
  'ct.trial.modal.email': {
    en: 'Email Address',
    de: 'E-Mail-Adresse'
  },
  'ct.trial.modal.company': {
    en: 'Company',
    de: 'Firma'
  },
  'ct.trial.modal.message': {
    en: 'Message',
    de: 'Nachricht'
  },
  'ct.trial.modal.optional': {
    en: 'optional',
    de: 'optional'
  },
  'ct.trial.modal.submit': {
    en: 'Submit Trial Request',
    de: 'Trial-Anfrage abschicken'
  },
  'ct.trial.modal.submitting': {
    en: 'Submitting...',
    de: 'Wird gesendet...'
  },
  'ct.trial.modal.success': {
    en: 'Thank you! We\'ll be in touch soon.',
    de: 'Vielen Dank! Wir melden uns in Kürze bei Ihnen.'
  },

  // Demo Modal
  'ct.demo.modal.title': {
    en: 'Request Your Demo',
    de: 'Fragen Sie Ihre Demo an'
  },
  'ct.demo.modal.subtitle': {
    en: 'Fill out the form and we\'ll schedule a personalized demo.',
    de: 'Füllen Sie das Formular aus und wir vereinbaren eine persönliche Demo.'
  },
  'ct.demo.modal.submit': {
    en: 'Submit Demo Request',
    de: 'Demo-Anfrage abschicken'
  },

  // FAQ
  'ct.faq.title': {
    en: 'Frequently Asked Questions',
    de: 'Häufig gestellte Fragen'
  },
  'ct.faq.item1.question': {
    en: 'Is the tool cloud-based?',
    de: 'Ist das Tool cloudbasiert?'
  },
  'ct.faq.item1.answer': {
    en: 'Yes. iCPT is a modern SaaS solution that runs entirely in the cloud. No local installation required – simply start in your browser.',
    de: 'Ja. iCPT ist eine moderne SaaS-Lösung, die vollständig in der Cloud läuft. Keine lokale Installation erforderlich – einfach im Browser starten.'
  },
  'ct.faq.item2.question': {
    en: 'Can I define my own parameter structures?',
    de: 'Kann ich eigene Parameterstrukturen definieren?'
  },
  'ct.faq.item2.answer': {
    en: 'Yes – fully configurable. You can create your own templates, naming conventions, and validation rules that fit your company structure.',
    de: 'Ja – komplett konfigurierbar. Sie können eigene Templates, Naming Conventions und Validierungsregeln erstellen, die zu Ihrer Unternehmensstruktur passen.'
  },
  'ct.faq.item3.question': {
    en: 'How does team collaboration work?',
    de: 'Wie funktioniert Team-Kollaboration?'
  },
  'ct.faq.item3.answer': {
    en: 'Roles, templates & workflows are fully integrated. Team members can work with different permissions, and all changes are logged.',
    de: 'Roles, Templates & Workflows sind vollständig integriert. Teammitglieder können mit unterschiedlichen Berechtigungen arbeiten, und alle Änderungen werden protokolliert.'
  },
  'ct.faq.item4.question': {
    en: 'How is billing handled?',
    de: 'Wie wird abgerechnet?'
  },
  'ct.faq.item4.answer': {
    en: 'Billing is per seat or per team – depending on the use case. Contact us for a customized offer that fits your requirements.',
    de: 'Die Abrechnung erfolgt pro Seat oder pro Team – je nach Use Case. Kontaktieren Sie uns für ein individuelles Angebot, das zu Ihren Anforderungen passt.'
  },
  'ct.faq.item5.question': {
    en: 'Is there integration with existing tools?',
    de: 'Gibt es eine Integration mit bestehenden Tools?'
  },
  'ct.faq.item5.answer': {
    en: 'Yes, iCPT integrates into existing MarTech stack workflows and offers export functions for common analytics and BI tools.',
    de: 'Ja, iCPT lässt sich in bestehende MarTech Stack-Workflows integrieren und bietet Export-Funktionen für gängige Analytics- und BI-Tools.'
  },

  // CTA Section
  'ct.cta.title': {
    en: 'Experience iCPT in a Live Demo',
    de: 'Erleben Sie iCPT in der Live-Demo'
  },
  'ct.cta.subtitle': {
    en: 'See how iCPT can bring order to your campaign tracking. Book a personalized demo.',
    de: 'Sehen Sie, wie iCPT Ordnung in Ihr Kampagnen-Tracking bringen kann. Buchen Sie eine persönliche Demo.'
  },
  'ct.cta.placeholder': {
    en: 'Your email address',
    de: 'Ihre E-Mail-Adresse'
  },
  'ct.cta.button': {
    en: 'Request Demo',
    de: 'Demo anfragen'
  },
  'ct.cta.success': {
    en: 'Thank you! We will contact you shortly.',
    de: 'Vielen Dank! Wir melden uns in Kürze bei Ihnen.'
  },
  'ct.cta.footer': {
    en: 'Or contact us directly at',
    de: 'Oder kontaktieren Sie uns direkt unter'
  },

  // Anchor Navigation
  'ct.anchor.intro': {
    en: 'Intro',
    de: 'Intro'
  },
  'ct.anchor.values': {
    en: 'Benefits',
    de: 'Mehrwerte'
  },
  'ct.anchor.demo': {
    en: 'Demo',
    de: 'Demo'
  },
  'ct.anchor.howItWorks': {
    en: 'How it works',
    de: "So funktioniert's"
  },
  'ct.anchor.features': {
    en: 'Features',
    de: 'Features'
  },
  'ct.anchor.pricing': {
    en: 'Pricing',
    de: 'Preise'
  },
  'ct.anchor.faq': {
    en: 'FAQ',
    de: 'FAQ'
  },
  'ct.anchor.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },

  // AI Workshop Page
  'aiworkshop.hero.title': {
    en: 'The AI Workshop',
    de: 'Der KI-Workshop'
  },
  'aiworkshop.hero.subline': {
    en: 'Guidance with room for your questions',
    de: 'Orientierungshilfe mit Platz für Ihre Fragen'
  },
  'aiworkshop.intro.makers': {
    en: 'From the creators of the first self-learning, privacy-compliant German data platform "iKnow" and "Intelligentic Search".',
    de: 'Von den Machern der ersten selbständig lernenden datenschutzkonformen deutschen Datenplattform „iKnow" und der „Intelligentic Search".'
  },
  'aiworkshop.intro.text': {
    en: 'AI is now indispensable. Even if companies don\'t use AI for their brand communication and customer engagement — customers already see brand products through the AI on their devices. How can I, as a brand specialist, use AI effectively and safely to build my brand? What are the prerequisites — including data volume and quality? How can I secure my corporate data while preserving the brand despite hyper-personalization? What risks do I need to know, what is the ROI, and what opportunities do I have to strengthen and increase brand visibility? Where are the risks, the costs, and the opportunities? A workshop that gives you an overview, from experts who are at the forefront of German AI development. Insights and room for your questions.',
    de: 'Ohne KI geht heute praktisch nichts mehr. Selbst wenn Unternehmen nicht KI für ihre Markenkommunikation und Kundenansprache nutzen – spätestens die Kunden sehen die Produkte der Marke durch die KI ihrer Endgeräte. Wie kann ich als Markenspezialist KI für den Aufbau meiner Marke effektiv und zugleich sicher nutzen? Was sind die Voraussetzungen – auch hinsichtlich der Datenmenge und Qualität? Wie kann ich für meine Unternehmensdaten Sicherheit schaffen und trotz Hyperpersonalisierung die Marke bewahren? Welche Risiken muss ich kennen, wie hoch ist der ROI und welche Möglichkeiten bieten sich mir, meine Marke zu stärken und sichtbar zu machen? Wo liegen die Risiken, wo die Kosten und wo die Möglichkeiten? Ein Workshop, der Ihnen einen Überblick gibt, von den Experten, die an der Spitze der deutschen KI-Entwicklung mitwirken. Einblicke und Platz für Ihre Fragen.'
  },
  'aiworkshop.intro.cta': {
    en: 'Free. Limited spots only!',
    de: 'Gratis. Nur wenige Plätze!'
  },
  'aiworkshop.dates.title': {
    en: 'Dates',
    de: 'Termine'
  },
  'aiworkshop.dates.text': {
    en: 'For first-time users, we offer the workshop free of charge on 3 days. Custom dates can be booked for a fee.',
    de: 'Für Erstnutzende bieten wir den Workshop an 3 Tagen kostenfrei an, eigene Termine können gegen Gebühr gebucht werden.'
  },
  'aiworkshop.experts.title': {
    en: 'Meet the Experts',
    de: 'Meet the Experts'
  },
  'aiworkshop.expert.dennis.role': {
    en: 'Head of Innovation',
    de: 'Head of Innovation'
  },
  'aiworkshop.expert.marc.role': {
    en: 'Applied Intelligence Lead',
    de: 'Applied Intelligence Lead'
  },
  'aiworkshop.expert.matthias.role': {
    en: 'CEO iCompetence',
    de: 'CEO iCompetence'
  },
  'aiworkshop.expert.lionel.role': {
    en: 'Product Innovation Lead',
    de: 'Product Innovation Lead'
  },
  'aiworkshop.form.title': {
    en: 'Apply Now',
    de: 'Jetzt bewerben'
  },
  'aiworkshop.form.subtitle': {
    en: 'Secure your spot at the AI Workshop.',
    de: 'Sichern Sie sich Ihren Platz beim KI-Workshop.'
  },
  'aiworkshop.form.name': {
    en: 'Name',
    de: 'Name'
  },
  'aiworkshop.form.email': {
    en: 'Email',
    de: 'E-Mail'
  },
  'aiworkshop.form.phone': {
    en: 'Phone (optional)',
    de: 'Telefon (optional)'
  },
  'aiworkshop.form.position': {
    en: 'Position',
    de: 'Position'
  },
  'aiworkshop.form.company': {
    en: 'Company',
    de: 'Firma'
  },
  'aiworkshop.form.date': {
    en: 'Preferred Date(s)',
    de: 'Bevorzugte(r) Termin(e)'
  },
  'aiworkshop.form.date1': {
    en: 'June 17, 2026',
    de: '17. Juni 2026'
  },
  'aiworkshop.form.date2': {
    en: 'September 9, 2026',
    de: '9. September 2026'
  },
  'aiworkshop.form.date3': {
    en: 'November 18, 2026',
    de: '18. November 2026'
  },
  'aiworkshop.form.submit': {
    en: 'Submit Application',
    de: 'Bewerbung absenden'
  },
  'aiworkshop.anchor.intro': {
    en: 'Intro',
    de: 'Intro'
  },
  'aiworkshop.anchor.about': {
    en: 'About the Workshop',
    de: 'Über den Workshop'
  },
  'aiworkshop.anchor.experts': {
    en: 'Experts',
    de: 'Experten'
  },
  'aiworkshop.anchor.apply': {
    en: 'Apply Now',
    de: 'Jetzt bewerben'
  },
  'aiworkshop.anchor.contact': {
    en: 'Contact',
    de: 'Kontakt'
  },

  // What's New Page
  'whatsNew.hero.title': {
    en: "What's New at iCompetence",
    de: 'Neuigkeiten bei iCompetence'
  },
  'whatsNew.hero.subtitle': {
    en: 'Discover our latest products, features and updates.',
    de: 'Entdecken Sie unsere neuesten Produkte, Features und Updates.'
  },
  'whatsNew.march2026.title': {
    en: 'March 2026',
    de: 'März 2026'
  },
  'whatsNew.march2026.item1.title': {
    en: 'Analytics Agent — now generally available',
    de: 'Analytics Agent — jetzt allgemein verfügbar'
  },
  'whatsNew.march2026.item1.description': {
    en: 'Our AI-powered Analytics Agent is now available for all customers. Connect any data source, ask questions in natural language, and get instant visualizations and insights.',
    de: 'Unser KI-gestützter Analytics Agent ist jetzt für alle Kunden verfügbar. Verbinden Sie beliebige Datenquellen, stellen Sie Fragen in natürlicher Sprache und erhalten Sie sofortige Visualisierungen und Insights.'
  },
  'whatsNew.march2026.item1.link': {
    en: 'Learn more',
    de: 'Mehr erfahren'
  },
  'whatsNew.march2026.item2.title': {
    en: 'AI Workshop — new hands-on format',
    de: 'AI Workshop — neues Hands-on Format'
  },
  'whatsNew.march2026.item2.description': {
    en: 'We have redesigned our AI Workshop with an interactive, hands-on approach. Participants now work directly with real-world datasets and AI tools during the session.',
    de: 'Wir haben unseren AI Workshop mit einem interaktiven, praxisnahen Ansatz neu gestaltet. Teilnehmer arbeiten jetzt direkt mit realen Datensätzen und KI-Tools während der Sitzung.'
  },
  'whatsNew.march2026.item2.link': {
    en: 'Learn more',
    de: 'Mehr erfahren'
  },
  'whatsNew.february2026.title': {
    en: 'February 2026',
    de: 'Februar 2026'
  },
  'whatsNew.february2026.item1.title': {
    en: 'iKnow — enhanced knowledge management',
    de: 'iKnow — erweitertes Wissensmanagement'
  },
  'whatsNew.february2026.item1.description': {
    en: 'iKnow now supports multi-language document ingestion and improved semantic search across your entire knowledge base. Find the right information faster than ever.',
    de: 'iKnow unterstützt jetzt die Aufnahme mehrsprachiger Dokumente und eine verbesserte semantische Suche über Ihre gesamte Wissensbasis. Finden Sie die richtigen Informationen schneller als je zuvor.'
  },
  'whatsNew.february2026.item1.link': {
    en: 'Learn more',
    de: 'Mehr erfahren'
  },
  'whatsNew.february2026.item2.title': {
    en: 'Privacy-Led AI — new compliance dashboard',
    de: 'Privacy-Led AI — neues Compliance-Dashboard'
  },
  'whatsNew.february2026.item2.description': {
    en: 'Monitor your AI data processing in real-time with our new compliance dashboard. Track consent status, data flows, and audit trails all in one place.',
    de: 'Überwachen Sie Ihre KI-Datenverarbeitung in Echtzeit mit unserem neuen Compliance-Dashboard. Verfolgen Sie den Einwilligungsstatus, Datenflüsse und Audit-Trails an einem Ort.'
  },
  'whatsNew.february2026.item2.link': {
    en: 'Learn more',
    de: 'Mehr erfahren'
  },
  'whatsNew.january2026.title': {
    en: 'January 2026',
    de: 'Januar 2026'
  },
  'whatsNew.january2026.item1.title': {
    en: 'Intelligentic Search — smarter results with context',
    de: 'Intelligentic Search — intelligentere Ergebnisse mit Kontext'
  },
  'whatsNew.january2026.item1.description': {
    en: 'Our search solution now understands context and intent, delivering more relevant results by analyzing user behavior patterns and content relationships.',
    de: 'Unsere Suchlösung versteht jetzt Kontext und Absicht und liefert relevantere Ergebnisse durch die Analyse von Nutzerverhaltensmustern und Inhaltsbeziehungen.'
  },
  'whatsNew.january2026.item1.link': {
    en: 'Learn more',
    de: 'Mehr erfahren'
  },
  'whatsNew.january2026.item2.title': {
    en: 'Campaign Parameter Tool — UTM template library',
    de: 'Campaign Parameter Tool — UTM-Vorlagenbibliothek'
  },
  'whatsNew.january2026.item2.description': {
    en: 'Save and reuse your most common UTM parameter configurations with our new template library. Share templates across your team for consistent campaign tracking.',
    de: 'Speichern und verwenden Sie Ihre häufigsten UTM-Parameter-Konfigurationen mit unserer neuen Vorlagenbibliothek. Teilen Sie Vorlagen im Team für konsistentes Kampagnen-Tracking.'
  },
  'whatsNew.january2026.item2.link': {
    en: 'Learn more',
    de: 'Mehr erfahren'
  },
  'burgerMenu.whatsNew': {
    en: "What's New",
    de: 'Neuigkeiten'
  },
  'burgerMenu.whatsNew.desc': {
    en: 'Latest product updates',
    de: 'Neueste Produkt-Updates'
  },

  // ---------------------------------------------------------------- //
  // Lavender page (new design). "Separate the signal from the noise."
  // is the brand headline and stays English in both languages.
  // ---------------------------------------------------------------- //
  // \n is the desktop line break (rendered with whitespace-pre-line);
  // compact viewports collapse it to a space.
  'lavender.hero.headline': {
    en: 'Separate the signal\nfrom the noise.',
    de: 'Separate the signal\nfrom the noise.'
  },
  'lavender.hero.subline': {
    en: 'We help ambitious teams cut through complexity by turning scattered data into clear decisions and AI into the products & automated processes that deliver lasting results.',
    de: 'Mit uns bekommen Teams den Überblick: So werden verstreute Daten zu klaren Entscheidungen, KI zu Produkten und Automatisierung liefert zuverlässige Ergebnisse.'
  },
  'lavender.hero.seeServices': {
    en: 'See our services',
    de: 'Unsere Leistungen ansehen'
  },
  'lavender.statement': {
    en: 'We help ambitious teams turn data and AI into real business outcomes.',
    de: 'Wir verwandeln Daten und KI in echte Geschäftsergebnisse\u00a0– für sichtbare Erfolge.'
  },
  'lavender.services.title': {
    en: 'Our Services',
    de: 'Unsere Leistungen'
  },

  // Services — Data
  'lavender.services.data.title': { en: 'Data', de: 'Daten' },
  'lavender.services.data.strategy.label': { en: 'Data Strategy', de: 'Datenstrategie' },
  'lavender.services.data.strategy.desc': {
    en: 'Build a clear data foundation: assess sources, prioritize use cases, and align teams on outcomes.',
    de: 'Ein klares Datenfundament schaffen: Quellen bewerten, Use Cases priorisieren und Teams auf gemeinsame Ziele ausrichten.'
  },
  'lavender.services.data.engineering.label': { en: 'Data Engineering', de: 'Data Engineering' },
  'lavender.services.data.engineering.desc': {
    en: 'Reliable pipelines, governed warehouses, and the plumbing that makes analytics and AI dependable.',
    de: 'Stabile Pipelines, Data Warehouses mit klarer Governance und die Infrastruktur, die Analytics und KI verlässlich macht.'
  },
  'lavender.services.data.analytics.label': { en: 'Analytics', de: 'Analytics' },
  'lavender.services.data.analytics.desc': {
    en: 'Turn raw events into decision-grade metrics: instrumentation, modelling, and trustworthy reporting.',
    de: 'Aus Rohdaten entscheidungsreife Kennzahlen machen: Tracking, Modellierung und belastbares Reporting.'
  },
  'lavender.services.data.visualization.label': { en: 'Visualization', de: 'Visualisierung' },
  'lavender.services.data.visualization.desc': {
    en: 'Self-explanatory dashboards for executives, operators, and analysts alike.',
    de: 'Selbsterklärende Dashboards – für Führungskräfte, Fachbereiche und Analysten gleichermaßen.'
  },

  // Services — AI
  'lavender.services.ai.title': { en: 'AI', de: 'KI' },
  'lavender.services.ai.strategy.label': { en: 'AI Strategy', de: 'KI-Strategie' },
  'lavender.services.ai.strategy.desc': {
    en: 'Identify where AI makes the difference and design the path from quick wins to durable capability.',
    de: 'Erkennen, wo KI den Unterschied macht – und den Weg von schnellen Erfolgen zu dauerhafter Leistungsfähigkeit gestalten.'
  },
  'lavender.services.ai.genai.label': { en: 'Generative AI', de: 'Generative KI' },
  'lavender.services.ai.genai.desc': {
    en: 'Ship production-grade GenAI features with the safety, evaluation, and ops to back them.',
    de: 'Produktionsreife GenAI-Funktionen, die sicher laufen und deren Ergebnisse geprüft sind. Auf Wunsch übernehmen wir auch den Betrieb.'
  },
  'lavender.services.ai.agentic.label': { en: 'Agentic Systems', de: 'Agentische Systeme' },
  'lavender.services.ai.agentic.desc': {
    en: 'Multi-step agents that take action with your tools, data, and workflows. Always by keeping humans in the lead.',
    de: 'Mehrstufige Agenten, die mit deinen Tools, Daten und Workflows handeln – stets unter menschlicher Führung.'
  },
  'lavender.services.ai.llm.label': { en: 'LLM Integration', de: 'LLM-Integration' },
  'lavender.services.ai.llm.desc': {
    en: 'Integrate the right model into the right surface: assistants, copilots, and end-to-end automations, tailored to your needs.',
    de: 'Das richtige Modell an der richtigen Stelle integrieren: Assistenten, Copilots und End-to-End-Automatisierungen, zugeschnitten auf deinen Bedarf.'
  },

  // Services — Workshops
  'lavender.services.workshops.title': { en: 'Workshops', de: 'Workshops' },
  'lavender.services.workshops.ai.label': { en: 'AI Workshops', de: 'KI-Workshops' },
  'lavender.services.workshops.ai.desc': {
    en: 'A focused day of hands-on prototyping. Your team leaves with a working AI use case, not slides.',
    de: 'Ein fokussierter Tag praktisches Prototyping. Praxis statt PowerPoint: Du gehst mit einem einsatzbereiten, funktionierenden KI-Use-Case nach Hause.'
  },
  'lavender.services.workshops.enablement.label': { en: 'Team Enablement', de: 'Team-Enablement' },
  'lavender.services.workshops.enablement.desc': {
    en: 'Practical skill-building so your team can build, evaluate, and operate AI products themselves.',
    de: 'Praxisnaher Kompetenzaufbau, damit dein Team KI-Produkte selbst entwickeln, bewerten und betreiben kann.'
  },
  'lavender.services.workshops.briefings.label': { en: 'Executive Briefings', de: 'Executive Briefings' },
  'lavender.services.workshops.briefings.desc': {
    en: "A clear-eyed look at where AI changes your business for the better and where it won't.",
    de: 'Ein nüchterner Blick darauf, wo KI dein Geschäft messbar voranbringt und echten ROI stiftet.'
  },
  'lavender.services.workshops.trainings.label': { en: 'Hands-on Trainings', de: 'Hands-on-Trainings' },
  'lavender.services.workshops.trainings.desc': {
    en: 'Practice over theory: modular training on data, GenAI, and agentic systems.',
    de: 'Praxis vor Theorie: modulare Trainings zu Daten, GenAI und agentischen Systemen.'
  },

  // Products / highlight
  'lavender.products.featuredEyebrow': {
    en: 'Featured Product',
    de: 'Empfohlenes Produkt'
  },
  'lavender.products.eyebrow': { en: 'Product', de: 'Produkt' },
  // Shared by the redesigned product pages
  'lavender.products.moreTitle': { en: 'Products & tools', de: 'Produkte & Tools' },
  'lavender.common.breadcrumb': { en: 'Breadcrumb', de: 'Brotkrumen-Navigation' },
  'lavender.common.onThisPage': { en: 'On this page', de: 'Auf dieser Seite' },
  // Guide pages ("Ratgeber", ContentArticleLavender) from the Content-Tool.
  'article.sources.title': { en: 'Sources', de: 'Quellen' },
  'article.sources.retrieved': { en: 'retrieved on', de: 'abgerufen am' },
  'article.sources.ref': { en: 'Source', de: 'Quelle' },
  'article.disclaimer': {
    en: 'The content on this page is for information purposes and does not replace legal advice.',
    de: 'Die Inhalte dieser Seite dienen der Information und ersetzen keine Rechtsberatung.',
  },
  'article.aiNotice': {
    en: 'This text was created and revised with the support of AI.',
    de: 'Dieser Text wurde mit Unterstützung von KI erstellt und überarbeitet.',
  },
  'lavender.common.showImage': { en: 'Show image', de: 'Bild anzeigen' },
  // Lightbox trigger (ZoomImage), content team 11/2026 G-2.
  'lavender.common.zoomImage': { en: 'Enlarge image', de: 'Bild vergrößern' },
  // Alt texts that describe what the screenshot shows (content team 11/2026,
  // G-3); were hard-coded and English, e.g. "How it works", "iKnow Chat".
  'lavender.alt.cpt.hero': {
    en: 'Campaign Parameter Tool — campaign fields with the generated URL and a passed validation',
    de: 'Campaign Parameter Tool — Kampagnenfelder mit generierter URL und bestandener Validierung',
  },
  'lavender.alt.cpt.howItWorks': {
    en: 'Campaign Parameter Tool — campaign from a template, with the generated UTM URL and its validation',
    de: 'Campaign Parameter Tool — Kampagne aus einer Vorlage, mit generierter UTM-URL und Validierung',
  },
  'lavender.alt.is.demo': {
    en: 'Intelligentic Search — chat with the travel advisor and matching hotel offers with a match score',
    de: 'Intelligentic Search — Chat mit dem Reiseberater und passende Hotelangebote mit Match-Wert',
  },
  'lavender.alt.aa.dashboard': {
    en: 'Analytics Agent — dashboard with users, sessions, pageviews and other metrics compared with the previous period',
    de: 'Analytics Agent — Dashboard mit Nutzern, Sitzungen, Seitenaufrufen und weiteren Kennzahlen im Vergleich zum Vorzeitraum',
  },
  'lavender.alt.aa.chat': {
    en: 'Analytics Agent — answer in the chat: last week\'s KPI overview with an interpretation',
    de: 'Analytics Agent — Antwort im Chat: KPI-Übersicht der letzten Woche mit Einordnung',
  },
  'lavender.alt.aa.visualization': {
    en: 'Analytics Agent — 28-day sessions trend as a chart, in answer to a question in the chat',
    de: 'Analytics Agent — Verlauf der Sitzungen über 28 Tage als Diagramm, als Antwort auf eine Frage im Chat',
  },
  'lavender.alt.aa.connectors': {
    en: 'Analytics Agent — connecting a new data source, here a Google Analytics 4 property',
    de: 'Analytics Agent — neue Datenquelle anbinden, hier eine Google-Analytics-4-Property',
  },
  'lavender.alt.iknow.chat': {
    en: 'iKnow — chat with the knowledge base: an answer with its search queries and the sources it is based on',
    de: 'iKnow — Chat mit der Wissensbasis: Antwort mit Suchanfragen und den Quellen, auf die sie sich stützt',
  },
  'lavender.alt.iknow.connectors': {
    en: 'iKnow — connectors: Google Drive connected, with status, configuration and sync history',
    de: 'iKnow — Connectoren: Google Drive verbunden, mit Status, Konfiguration und Sync-Verlauf',
  },
  'lavender.alt.iknow.visualization': {
    en: 'iKnow — the knowledge base as a vector space, with the details of one text chunk on the right',
    de: 'iKnow — Wissensbasis als Vektorraum, rechts die Details zu einem Textabschnitt',
  },
  'lavender.alt.iknow.meeting': {
    en: 'iKnow — meeting recording with transcript, summary and transfer to the knowledge base',
    de: 'iKnow — Meeting-Aufnahme mit Transkript, Zusammenfassung und Übernahme in die Wissensbasis',
  },
  'lavender.alt.iknow.interviewCreate': {
    en: 'iKnow — creating an interview: putting together the questions for a knowledge interview',
    de: 'iKnow — Interview anlegen: Fragen für ein Wissensinterview zusammenstellen',
  },
  'lavender.alt.iknow.interviewRun': {
    en: 'iKnow — conducting an interview: question by question with voice recording',
    de: 'iKnow — Interview durchführen: Frage für Frage mit Sprachaufnahme',
  },
  'lavender.common.close': { en: 'Close', de: 'Schließen' },
  // Label before the mail address in the imprint (was hard-coded "Email:").
  'lavender.common.email': { en: 'Email', de: 'E-Mail' },
  'lavender.common.moreInfo': { en: 'More information', de: 'Mehr Informationen' },
  // Second line under a quote whose author is not verified (Analytics Agent: Deming).
  'lavender.quote.attributed': { en: 'Attributed', de: 'Zugeschrieben' },
  // ConsultModal ("Book your initial consultation"), 2026-10-02.
  'lavender.consult.topic': { en: 'Topic', de: 'Thema' },
  // Under the shortened opening statement (content team 11/2026, U-3).
  'lavender.icu.intro.point1': { en: 'Real paths from your data, reconstructed in real time', de: 'Echte Pfade aus deinen Daten, in Echtzeit rekonstruiert' },
  'lavender.icu.intro.point2': { en: 'Returns and drop-offs at a glance', de: 'Rückkehrer und Abbrüche auf einen Blick' },
  'lavender.icu.intro.point3': { en: 'No dashboard setup and no data science skills needed', de: 'Ohne Dashboard-Konfiguration und ohne Data-Science-Wissen' },
  'lavender.icu.anchor.statusQuo': { en: 'Status quo', de: 'Status quo' },
  'lavender.icu.anchor.benefits': { en: 'Benefits', de: 'Vorteile' },
  'lavender.icu.anchor.more': { en: 'More about ICU', de: 'Mehr über ICU' },
  'lavender.icu.anchor.faq': { en: 'FAQ', de: 'FAQ' },
  'lavender.icu.anchor.contact': { en: 'Contact', de: 'Kontakt' },
  // Alt texts: EN as hard-coded on the live page, DE per docs/i18n-luecken.md §3.
  'lavender.icu.layersAlt': { en: 'From overview to every detail', de: 'Vom Überblick bis ins Detail' },
  'lavender.icu.agentAlt': { en: 'iCU Agent chat interface', de: 'Chat-Oberfläche des ICU-Agenten' },
  // Thank-you and 404 pages — hard-coded on the live site; DE in "du" and the
  // 404 DE draft from docs/i18n-luecken.md §9, as in Figma.
  'thankYou.title': { en: 'Thank you!', de: 'Vielen Dank!' },
  'thankYou.message': {
    en: 'Your message has been sent successfully. We will get back to you as soon as possible.',
    de: 'Deine Nachricht wurde erfolgreich gesendet. Wir werden uns schnellstmöglich bei dir melden.'
  },
  'thankYou.backToHome': { en: 'Back to home', de: 'Zurück zur Startseite' },
  // 404 sends visitors on instead of only back home (content team 11/2026, F-1);
  // "404" itself is the eyebrow above the title.
  'notFound.title': { en: 'Sorry, this is a dead end.', de: 'Hier geht es leider nicht weiter.' },
  'notFound.message': {
    en: "The page you're looking for no longer exists or has been moved. Take a look at our products or get in touch.",
    de: 'Die Seite, die du suchst, gibt es nicht mehr oder sie wurde verschoben. Schau dir unsere Produkte an oder schreib uns.'
  },
  'notFound.products': { en: 'View products', de: 'Produkte ansehen' },
  // Shell: skip link and the LinkedIn icon link (live hard-coded in English).
  'lavender.common.skipToContent': { en: 'Skip to content', de: 'Zum Inhalt springen' },
  // Privacy-led AI: the hero's button jumps to the principles (the nav has the contact button).
  'lavender.privacy.seePrinciples': { en: 'See the principles', de: 'Prinzipien ansehen' },
  'lavender.common.linkedin': { en: 'iCompetence on LinkedIn', de: 'iCompetence auf LinkedIn' },
  // Privacy policy page — new in the redesign (live, the privacy text sits on
  // the imprint page); title as in Figma. The soft hyphen breaks the word where
  // Figma does once it is wider than a phone at display size.
  'privacyPolicy.title': { en: 'Privacy policy', de: 'Datenschutz\u00ADerklärung' },
  // Privacy-led AI — the live page is hard-coded English; DE = drafts from
  // docs/i18n-luecken.md §1 (as in Figma), EN with US spelling and sentence case.
  'privacy.hero.title': { en: 'Privacy-led AI', de: 'Privacy-led AI' },
  'privacy.hero.subline': { en: 'Intelligence without exposure', de: 'Intelligenz ohne Datenpreisgabe' },
  'privacy.intro.line1': { en: 'AI is ready. Your data is not.', de: 'KI ist bereit. Deine Daten sind es nicht.' },
  'privacy.intro.text': {
    en: 'AI is becoming a fundamental driver of efficiency and competitiveness. But every organization working with sensitive data faces the same barrier: AI cannot go where the data lives \u2014 and the data cannot go where the AI runs.',
    de: 'KI wird zum grundlegenden Treiber für Effizienz und Wettbewerbsfähigkeit. Doch jede Organisation, die mit sensiblen Daten arbeitet, stößt auf dieselbe Hürde: Die KI kann nicht dorthin, wo die Daten liegen \u2013 und die Daten können nicht dorthin, wo die KI läuft.'
  },
  'privacy.intro.solution': { en: 'The solution: Bring AI to your data.', de: 'Die Lösung: Bring die KI zu deinen Daten.' },
  'privacy.guidance.title': {
    en: "If you're unsure where to start, we're here to guide you.",
    de: 'Wenn du unsicher bist, wo du anfangen sollst, begleiten wir dich.'
  },
  'privacy.guidance.subline': {
    en: "AI in sensitive environments raises questions. We help you understand what's possible, what's safe, and what creates real value in your organization.",
    de: 'KI in sensiblen Umgebungen wirft Fragen auf. Wir helfen dir herauszufinden, was in deiner Organisation sicher machbar ist und sich wirklich lohnt.'
  },
  'privacy.guidance.step1.label': { en: 'Clarity', de: 'Klarheit' },
  'privacy.guidance.step1.desc': {
    en: "AI raises big questions \u2014 and clarity is where everything starts. We help you understand what's possible, what's safe and what truly drives value, so you can move forward without uncertainty.",
    de: 'Bevor wir etwas bauen, klären wir mit dir, welche Daten betroffen sind und welche Anwendungsfälle sich mit ihnen sicher umsetzen lassen. So entscheidest du auf Grundlage von Fakten, wo sich KI für dich lohnt.'
  },
  'privacy.guidance.step2.label': { en: 'Responsibility', de: 'Verantwortung' },
  'privacy.guidance.step2.desc': {
    en: 'AI should serve your organization, not undermine its principles. We design internal AI systems that respect your governance, your data boundaries and your responsibility toward customers and employees.',
    de: 'Interne KI-Systeme müssen sich an dieselben Regeln halten wie dein Team. Wir bauen sie so, dass sie deine Governance und deine Datengrenzen einhalten. Gegenüber Kunden und Mitarbeitenden kannst du dann jede Verarbeitung begründen.'
  },
  'privacy.guidance.step3.label': { en: 'Transparency', de: 'Transparenz' },
  'privacy.guidance.step3.desc': {
    en: 'Understanding how AI works is essential \u2014 especially in sensitive environments. We make architectures, data flows and decision paths visible, so you always know what happens, where and why.',
    de: 'Gerade bei sensiblen Daten willst du wissen, was mit ihnen passiert. Wir dokumentieren Architektur und Datenflüsse so, dass du jederzeit nachvollziehen kannst, welches System welche Daten verarbeitet und warum.'
  },
  'privacy.guidance.step4.label': { en: 'Security', de: 'Sicherheit' },
  'privacy.guidance.step4.desc': {
    en: 'Your data never leaves your environment. We implement AI inside your infrastructure \u2014 secure, compliant, auditable \u2014 giving you the confidence and control you need to innovate safely.',
    de: 'Deine Daten bleiben in deiner Umgebung. Wir setzen die KI direkt in deiner Infrastruktur auf, sodass Datenschutz und Prüfbarkeit gewahrt bleiben und du die Kontrolle behältst.'
  },
  // AI Workshop — the live page is hard-coded German; these keys carry the
  // DE copy (in "du") and the EN drafts from docs/i18n-luecken.md §2 as in Figma.
  'workshop.hero.title': { en: 'The AI Workshop', de: 'Der KI-Workshop' },
  'workshop.hero.subline': { en: 'An AI boost for brands', de: 'KI-Boost für Marken' },
  'workshop.anchor.about': { en: 'About the workshop', de: 'Über den Workshop' },
  'workshop.anchor.experts': { en: 'Experts', de: 'Experten' },
  'workshop.anchor.apply': { en: 'Apply now', de: 'Jetzt bewerben' },
  'workshop.anchor.contact': { en: 'Contact', de: 'Kontakt' },
  // Copy of the print ad (11/2026), du form like the rest of the redesign.
  'workshop.intro.run1': {
    en: 'The AI workshop with the minds behind the EmpCo Audit and the iKnow enterprise knowledge base. Learn from the experts.',
    de: 'Der KI-Workshop mit den Köpfen hinter dem EmpCo Audit und der Unternehmenswissensbasis iKnow. Lernen von den Experten.'
  },
  'workshop.intro.run2': {
    en: 'In the race for the top spots in the market, AI plays a decisive role. The question is no longer whether brands use AI. How safe is AI? What can I use it for, and how much AI does my brand really benefit from?',
    de: 'Im Rennen um die vorderen Plätze im Markt spielt KI eine entscheidende Rolle. Doch es ist längst keine Frage mehr, ob Marken KI einsetzen. Wie sicher ist KI? Wofür kann ich sie einsetzen und wie viel KI nützt meiner Marke?'
  },
  'workshop.intro.run3': {
    en: 'Find out how to put AI to profitable use, how to use it safely and how much AI your brand really needs. With real use cases and room for your questions.',
    de: 'Hier erfährst du, wie du KI gewinnbringend einsetzen kannst, wie du KI sicher nutzen kannst und wie viel KI deine Marke wirklich braucht. Mit echten Use Cases und Platz für deine Fragen.'
  },
  'workshop.experts.title': { en: 'Our experts', de: 'Unsere Experten' },
  'workshop.experts.photoCredit': { en: 'Source: Frank Krems', de: 'Foto: Frank Krems' },
  'workshop.form.title': { en: 'Apply now', de: 'Jetzt bewerben' },
  // Without seats and dates (26.11.2026): the page names no run of the workshop.
  'workshop.form.intro': {
    en: 'Apply for the AI workshop. We will get back to you and sort out the details.',
    de: 'Bewirb dich für den KI-Workshop. Wir melden uns bei dir und klären alles Weitere.'
  },
  'workshop.form.name': { en: 'Name', de: 'Name' },
  'workshop.form.email': { en: 'Email', de: 'E-Mail' },
  'workshop.form.phone': { en: 'Phone (optional)', de: 'Telefon (optional)' },
  'workshop.form.position': { en: 'Position', de: 'Position' },
  'workshop.form.company': { en: 'Company', de: 'Firma' },
  'workshop.form.submit': { en: 'Submit application', de: 'Bewerbung absenden' },
  // Brand note in the footer strip; English in both languages, like the tagline.
  'lavender.footer.basedIn': { en: 'Based in Hamburg.', de: 'Based in Hamburg.' },
  'lavender.products.learnMore': { en: 'Learn more', de: 'Mehr erfahren' },
  'lavender.products.iknow.cta': { en: 'Explore iKnow', de: 'iKnow entdecken' },
  'lavender.products.analyticsAgent.cta': { en: 'Explore Analytics Agent', de: 'Analytics Agent entdecken' },
  'lavender.products.intelligenticSearch.cta': { en: 'Explore Intelligentic Search', de: 'Intelligentic Search entdecken' },
  // Buttons that jump to a section of the same page. Verb in the infinitive like every
  // button; keys of their own, because the anchors' keys are also the nav's section names.
  'lavender.jump.empco': { en: 'See how it works', de: 'Funktionsweise ansehen' },
  'lavender.jump.iknow': { en: 'Look inside the tool', de: 'Ins Tool schauen' },
  'lavender.jump.analyticsAgent': { en: 'See it in action', de: 'In Aktion sehen' },
  'lavender.jump.search': { en: 'See how it works', de: 'Funktionsweise ansehen' },
  'lavender.jump.icu': { en: 'Learn more about ICU', de: 'Mehr über ICU erfahren' },
  'lavender.jump.workshop': { en: 'Learn more about the workshop', de: 'Mehr zum Workshop erfahren' },
  'lavender.thankYou.home': { en: 'Go to the homepage', de: 'Startseite aufrufen' },
  'lavender.products.empco.title': { en: 'EmpCo Audit', de: 'EmpCo Audit' },
  'lavender.products.empco.desc': {
    en: 'The automated audit that protects you from EmpCo violations on your website. Within a few hours you know which sustainability claims are defensible — and which are becoming a risk.',
    de: 'Der automatisierte Audit, der dich vor EmpCo-Verstößen auf deiner Website schützt. Innerhalb weniger Stunden weißt du, welche Nachhaltigkeitsaussagen belegbar sind und wo Handlungsbedarf besteht.'
  },
  'lavender.products.empco.cta': {
    en: 'Explore EmpCo Audit',
    de: 'EmpCo Audit entdecken'
  },
  'lavender.products.empco.imageAlt': {
    en: 'EmpCo Audit — automated audit of the sustainability claims on your website',
    de: 'EmpCo Audit — automatisierter Audit der Nachhaltigkeitsaussagen auf deiner Website'
  },
  'lavender.products.iknow.desc': {
    en: 'The central knowledge platform for enterprises. AI-based, secure, local – turn scattered information into a structured knowledge base.',
    de: 'Die zentrale Wissensplattform für Unternehmen. KI-basiert, sicher, lokal – verwandle verteilte Informationen in eine strukturierte Wissensgrundlage.'
  },
  'lavender.products.iknow.imageAlt': {
    en: 'iKnow — AI knowledge platform interface',
    de: 'iKnow — Oberfläche der KI-Wissensplattform'
  },
  'lavender.products.analyticsAgent.desc': {
    en: 'The AI agent for your data. Connect any data source and interact in natural language – analyses, visualizations and insights at the touch of a button.',
    de: 'Der KI-Agent für deine Daten. Verbinde beliebige Datenquellen und interagiere in natürlicher Sprache – Analysen, Visualisierungen und Insights auf Knopfdruck.'
  },
  'lavender.products.analyticsAgent.imageAlt': {
    en: 'Analytics Agent — conversational data analytics interface',
    de: 'Analytics Agent — Oberfläche für dialogbasierte Datenanalyse'
  },
  // ProductGlimpse: the UI pieces of the product rows, taken from the real
  // product screens (EmpCo audit of a demo shop, iKnow chat, Analytics Agent
  // on GA4, the Intelligentic Search travel demo).
  'lavender.glimpse.empco.level': { en: 'Level', de: 'Stufe' },
  'lavender.glimpse.empco.claim5': {
    en: '“Our products are 100 % climate neutral.”',
    de: '„Unsere Produkte sind zu 100 % klimaneutral.“'
  },
  'lavender.glimpse.empco.claim2': {
    en: '“Every Grünwald product is environmentally friendly …”',
    de: '„Jedes Grünwald-Produkt ist umweltfreundlich …“'
  },
  'lavender.glimpse.empco.critic': {
    en: 'Second review confirmed: level 5 · Annex I No. 4c',
    de: 'Zweitbewertung bestätigt: Stufe 5 · Anhang I Nr. 4c'
  },
  'lavender.glimpse.iknow.question': {
    en: 'Should we host our language models ourselves in the EU?',
    de: 'Sollten wir unsere Sprachmodelle in der EU selbst hosten?'
  },
  'lavender.glimpse.iknow.answerLead': { en: 'We follow the principle of', de: 'Wir folgen dem Prinzip' },
  'lavender.glimpse.iknow.answerRest': {
    en: ': sensitive data stays under your own control and in line with the GDPR.',
    de: ': Sensible Daten bleiben unter eigener Kontrolle und im Einklang mit der DSGVO.'
  },
  'lavender.glimpse.iknow.answerMeta': { en: '10 sources · vector search', de: '10 Quellen · Vektorsuche' },
  'lavender.glimpse.iknow.sources': { en: 'Sources · 10 found', de: 'Quellen · 10 gefunden' },
  'lavender.glimpse.iknow.sourceText': {
    en: 'Privacy-compliant efficiency through artificial intelligence',
    de: 'Datenschutzkonforme Effizienz durch Künstliche Intelligenz'
  },
  'lavender.glimpse.iknow.page': { en: 'Page 1/1', de: 'Seite 1/1' },
  'lavender.glimpse.analytics.question': {
    en: 'How many new users came in February, and through which pages?',
    de: 'Wie viele neue Nutzer kamen im Februar, und über welche Seiten?'
  },
  'lavender.glimpse.analytics.chartTitle': { en: 'New users by landing page', de: 'Neue Nutzer nach Einstiegsseite' },
  'lavender.glimpse.analytics.period': { en: '1–28 Feb 2026', de: '1.–28. Feb 2026' },
  'lavender.glimpse.analytics.confidence': { en: 'High confidence', de: 'Hohe Konfidenz' },
  'lavender.glimpse.is.label': {
    en: 'Intelligentic Search — a travel advisor chat with matching hotel offers',
    de: 'Intelligentic Search — Chat mit dem Reiseberater und passenden Hotelangeboten'
  },
  'lavender.glimpse.is.user': {
    en: 'Central, with breakfast. Up to €1,200 per person.',
    de: 'Zentral, mit Frühstück. So bis 1.200 € pro Person.'
  },
  'lavender.glimpse.is.agent': {
    en: 'Here are several hotels that fit your search perfectly.',
    de: 'Hier sind mehrere Hotels, die perfekt zu deiner Suche passen.'
  },
  'lavender.glimpse.is.features.a': { en: 'Breakfast · Deluxe room · 7 nights', de: 'Frühstück · Deluxe Room · 7 Nächte' },
  'lavender.glimpse.is.features.b': { en: 'Breakfast · Superior room · 7 nights', de: 'Frühstück · Superior Room · 7 Nächte' },
  'lavender.glimpse.is.matchA': { en: '100% match', de: '100 % Match' },
  'lavender.glimpse.is.matchB': { en: '97% match', de: '97 % Match' },
  'lavender.glimpse.is.priceA': { en: 'from €1,095 p.p.', de: 'ab 1.095 € p. P.' },
  'lavender.glimpse.is.priceB': { en: 'from €1,132 p.p.', de: 'ab 1.132 € p. P.' },

  // Testimonials
  'lavender.testimonials.title': {
    en: 'What our clients say',
    de: 'Was unsere Kunden sagen'
  },
  'lavender.testimonials.prev': { en: 'Previous testimonial', de: 'Vorheriges Zitat' },
  'lavender.testimonials.next': { en: 'Next testimonial', de: 'Nächstes Zitat' },
  'lavender.testimonials.kosyrev.quote': {
    en: '“iCompetence supported us professionally & efficiently in setting up our analytics infrastructure. Needs-based, competent consulting was followed by a fast & reliable implementation, with the corresponding reporting. In iCompetence we have a partner at eye level, with whom we get to work both operationally and strategically.”',
    de: '“iCompetence hat uns professionell & effizient beim Setup unserer Analytics Infrastruktur unterstützt. Auf eine bedarfsgerechte & kompetente Beratung folgte eine schnelle & zuverlässige Umsetzung der Maßnahmen mit entsprechendem Reporting. Mit iCompetence haben wir einen Partner auf Augenhöhe, mit dem wir sowohl operativ als auch strategisch zusammenarbeiten dürfen.”'
  },
  'lavender.testimonials.kosyrev.role': {
    en: 'Head of E-Commerce & Online Marketing, Lucky Bike.de GmbH',
    de: 'Leitung E-Commerce & Online-Marketing, Lucky Bike.de GmbH'
  },
  'lavender.testimonials.schneider.quote': {
    en: '“iCompetence played a decisive role in our migration to Google Analytics 360: from conception through implementation to training. It was of great value to us that the team was familiar with the widest range of web analytics and tag management tool providers. We have always known iCompetence as an independent expert and can only recommend the company as a competent sparring partner. At the same time, we look forward to continuing to work together!”',
    de: '“iCompetence hat uns bei der Migration zu Google Analytics 360 entscheidend unterstützt: von der Konzeption über die Implementierung bis hin zu Trainings. Für uns war es von großem Nutzen, dass sich das Team mit den unterschiedlichsten Webanalyse- und Tag Management-Toolanbietern auskannte. Wir haben iCompetence stets als unabhängigen Experten kennengelernt und können das Unternehmen als kompetenten Sparringpartner nur weiterempfehlen. Gleichzeitig freuen wir uns auf die weitere Zusammenarbeit!”'
  },
  'lavender.testimonials.schneider.role': {
    en: 'Head of Web Analytics, Tracking & Targeting, CTS EVENTIM AG & Co. KGaA',
    de: 'Head of Web Analytics, Tracking & Targeting, CTS EVENTIM AG & Co. KGaA'
  },
  'lavender.testimonials.leparoux.quote': {
    en: '“iCompetence engaged intensively with our requirements as a financial institution and supported us as a professional and technical advisor in implementing a tailored solution. This laid the foundation for using our analytics data in a way that supports and streamlines decision-making across many levels of the company. Thank you for what is by now a long-standing partnership at eye level.”',
    de: '“iCompetence hat sich intensiv mit unseren Anforderungen als Finanzinstitut auseinandergesetzt und uns bei der Umsetzung einer individuellen Lösung als fachlicher und technischer Berater unterstützt. Dabei wurde die Basis für eine Nutzung unserer Analytics-Daten geschaffen, die auf vielen Ebenen des Unternehmens den Entscheidungsprozess unterstützt und effizienter macht. Vielen Dank für eine inzwischen langjährige Partnerschaft auf Augenhöhe.”'
  },
  'lavender.testimonials.leparoux.role': {
    en: 'Head of User Experience Management, comdirect bank AG',
    de: 'Head of User Experience Management, comdirect bank AG'
  },
  'lavender.testimonials.devries.quote': {
    en: '“For years, I have relied on iCompetence for operational and, above all, strategic analytics projects. Their profound expertise and highly focused, professional project management impress me time and again!”',
    de: '“Seit Jahren setze ich bei Fragen operativer und vor allem auch strategischer Analytics Projekte auf iCompetence. Die profunde Kompetenz und das sehr zielstrebige und professionelle Projektmanagement überzeugen mich immer wieder!”'
  },
  'lavender.testimonials.devries.role': {
    en: 'Managing Director & Partner, pepXpress Touristik & Marketing GmbH',
    de: 'Managing Director & Partner, pepXpress Touristik & Marketing GmbH'
  },
  'lavender.testimonials.loewe.quote': {
    en: '“I greatly value the iCompetence team for their expertise & know-how as well as their strategic foresight. iCompetence not only supports us with competent advice on all digital questions, but is also a reliable partner in achieving our strategic goals.”',
    de: '“Ich schätze das Team von iCompetence hinsichtlich Ihrer Expertise & Fachwissen, sowie strategischen Weitblicks sehr. iCompetence unterstützt uns nicht nur mit Ihrer kompetenten Beratung bei allen digitalen Fragestellungen, sondern begegnet uns auch als verlässlicher Partner in der Erreichung unserer strategischen Ziele.”'
  },
  'lavender.testimonials.loewe.role': {
    en: 'Team Lead Online Marketing, Küche&Co GmbH – a member of the otto group',
    de: 'Teamleiter Online Marketing, Küche&Co GmbH – a member of the otto group'
  },
  'lavender.testimonials.kroesser.quote': {
    en: '“Many thanks for the excellent, collaborative partnership. Over the past two years you have definitely helped us take the next step each time and freed us from many “pain points” in day-to-day operations as well. We look forward to more joint projects.”',
    de: '“Vielen Dank für die sehr gute partnerschaftliche Zusammenarbeit, ihr habt uns in den letzten zwei Jahren definitiv geholfen, den jeweils nächsten Schritt zu machen und uns auch im operativen Geschäft von vielen „pain points“ befreit. Wir freuen uns auf weitere gemeinsame Projekte.”'
  },
  'lavender.testimonials.kroesser.role': {
    en: 'Director Media & Analytics, Career Partner GmbH',
    de: 'Director Media & Analytics, Career Partner GmbH'
  },
  'lavender.testimonials.buettner.quote': {
    en: '“iCompetence has been an important partner for us for years, both on strategic questions and for the operational implementation around Digital Intelligence – from data collection and preparation to the interpretation and visualization of data. The personable relationship and an always open ear greatly enrich the professional collaboration and make it fun.”',
    de: '“iCompetence ist seit Jahren ein wichtiger Partner für uns, sowohl in strategischen Fragen als auch für die operative Umsetzung rund um Digital Intelligence – von der Erhebung über die Aufbereitung bis zur Interpretation und Visualisierung von Daten. Der familiäre Umgang und ein immer offenes Ohr bereichern die professionelle Zusammenarbeit sehr und machen Spaß.”'
  },
  'lavender.testimonials.buettner.role': {
    en: 'Senior Data Analyst Digital Customer Interaction, Deutsche Post DHL Group',
    de: 'Senior Data Analyst Digital Customer Interaction, Deutsche Post DHL Group'
  },

  // Process
  'lavender.process.title': {
    en: 'This is how we work',
    de: 'So arbeiten wir'
  },
  'lavender.process.ideation.title': { en: 'Ideation Workshop', de: 'Ideation Workshop' },
  'lavender.process.ideation.desc': {
    en: 'With you, we identify the problem to be solved. In a focused workshop, we map your goals, constraints, and data. Then walk away with a sharp use case and a clear next step.',
    de: 'Gemeinsam mit dir identifizieren wir das zu lösende Problem. In einem fokussierten Workshop erfassen wir deine Ziele, Rahmenbedingungen und Daten – und gehen mit einem klaren Use Case und einem konkreten nächsten Schritt heraus.'
  },
  'lavender.process.poc.title': { en: 'Proof of Concept', de: 'Proof of Concept' },
  'lavender.process.poc.desc': {
    en: 'We build a tangible prototype together – focused, fast, and grounded in your real data. Within weeks, you see whether the idea holds up in practice, what to refine, and what to scale.',
    de: 'Gemeinsam bauen wir einen greifbaren Prototyp – fokussiert, schnell und auf Basis deiner echten Daten. Innerhalb weniger Wochen siehst du, ob die Idee in der Praxis trägt, was zu verfeinern und was zu skalieren ist.'
  },
  'lavender.process.rollout.title': { en: 'Rollout', de: 'Rollout' },
  'lavender.process.rollout.desc': {
    en: 'We harden the proof into a production-ready system, integrated, monitored, and owned by your team. Enablement, documentation, and handover are part of the package.',
    de: 'Wir überführen den Proof of Concept in ein produktionsreifes System – integriert, überwacht und in der Hand deines Teams. Enablement, Dokumentation und Übergabe gehören selbstverständlich dazu.'
  },

  // Privacy-led + closing CTA
  'lavender.privacyLed.title': {
    en: 'Privacy-led setups',
    de: 'Privacy-led-Setups'
  },
  'lavender.privacyLed.desc': {
    en: 'Why share your customer data or strategies with foreign infrastructure? A privacy-led setup keeps your data — and your competitive edge — exactly where it belongs: with you.',
    de: 'Warum solltest du deine Kundendaten oder Strategien fremder Infrastruktur anvertrauen? Ein Privacy-led-Setup hält deine Daten – und deinen Wettbewerbsvorteil – genau dort, wo sie hingehören: bei dir.'
  },
  'lavender.privacyLed.cta': {
    en: 'Explore Privacy-led AI',
    de: 'Privacy-led AI entdecken'
  },
  'lavender.cta.heading': {
    en: 'Ready to turn ambition into outcomes?',
    de: 'Bereit, Anspruch in Ergebnisse zu verwandeln?'
  }
};

export const LanguageProvider = ({
  children,
  initialLanguage,
  variant,
}: {
  children: ReactNode;
  initialLanguage?: Language;
  /**
   * 'lavender' = the redesigned pages: copy overrides from
   * lavender-overrides.ts win over the shared strings, so the live pages keep
   * their wording while both designs exist side by side.
   */
  variant?: 'lavender';
}) => {
  // When the route provides a language (URL is /de/… or /en/…) it is the single
  // source of truth — this keeps the server-rendered (statically exported) HTML
  // in sync with the URL so Google indexes the right language per URL.
  const [language, setLanguage] = useState<Language>(initialLanguage ?? 'de');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Only fall back to a stored preference when the route does NOT dictate a
    // language (legacy / un-prefixed usage). With a URL language, never override.
    if (!initialLanguage) {
      const savedLanguage = localStorage.getItem('preferredLanguage') as Language | null;
      if (savedLanguage === 'en' || savedLanguage === 'de') {
        setLanguage(savedLanguage);
      }
    }
  }, [initialLanguage]);

  // Dev-only: re-render when the text jig changes an override.
  const [, setDevTextVersion] = useState(0);
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    const bump = () => setDevTextVersion((v) => v + 1);
    window.addEventListener('icdev:text', bump);
    return () => window.removeEventListener('icdev:text', bump);
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLanguage', lang);
    }
  };

  const t = (key: string): string => {
    if (process.env.NODE_ENV !== 'production') {
      // Dev-only text jig: the design/text panel writes overrides here so copy
      // can be edited live on the page. Statically removed in production.
      const dev = (globalThis as Record<string, unknown>).__ICDEV_TEXT__ as
        | Record<string, Record<string, string>>
        | undefined;
      const override = dev?.[language]?.[key];
      if (override !== undefined) return override;
    }
    if (variant === 'lavender') {
      const override =
        lavenderOverrides[key]?.[language] ?? lavenderSeo[key]?.[language] ?? lavenderLegal[key]?.[language];
      if (override !== undefined) return override;
    }
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};