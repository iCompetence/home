import type { Metadata } from 'next'
import ContentArticleLavender from '@/components/lavender/ContentArticleLavender'
import { articleNode, toPlainText, type ContentArticleContent } from '@/lib/content-article'
import { pageMetadata, toLang } from '@/lib/i18n-meta'
import { JsonLd, faqPage, pageGraph } from '@/lib/structured-data'

// Guide page "formulieren" (iCompetence Content-Tool, projects/empco-audit/pages/formulieren).
// Generated from page.yaml + claims.yaml by tools/build_site_pages.py – do not edit by hand.
// Every [^n] references the source of a verified claim. German only.
// Primary keyword: "green claims formulieren"

const meta = {
  title: "Green Claims formulieren: Regeln und Beispiele | iCompetence",
  description: "Green Claims formulieren nach EmpCo und UWG: Spezifizierung, anerkannte Umweltleistung, Reichweite, Klimaziele – mit Beispielen aus der Richtlinie.",
}

const content: ContentArticleContent = {
  "route": "empco-audit/green-claims-formulieren",
  "title": "Green Claims formulieren: Anforderungen und Beispiele",
  "kicker": "Ratgeber",
  "pillar": {
    "label": "EmpCo Audit",
    "route": "/empco-audit/"
  },
  "intro": [
    "**Wer Green Claims (im Gesetz: Umweltaussagen) formulieren will, findet im Gesetz gegen den unlauteren Wettbewerb (UWG) seit dem 27. September 2026 unter anderem diese Regel: Eine allgemeine Umweltaussage ist gegenüber Verbrauchern unzulässig, wenn der Unternehmer keine ihr zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann.** [^1,2] Eine Umweltaussage ist unter anderem dann nicht allgemein, wenn ihre Spezifizierung klar und in hervorgehobener Weise auf demselben Medium angegeben ist. [^3]",
    "Die Regeln gehen auf die Richtlinie (EU) 2024/825 zur Stärkung der Verbraucher für den ökologischen Wandel zurück, kurz EmpCo-Richtlinie; ihrer Umsetzung dient das „Dritte Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb“. [^2,4,5] Diese Seite ersetzt keine Rechtsberatung im Einzelfall."
  ],
  "keyFacts": [
    "Nach § 2 Abs. 2 Nr. 1 UWG ist eine Umweltaussage nicht allgemein, wenn ihre Spezifizierung klar und in hervorgehobener Weise auf demselben Medium angegeben ist; als Beispiele nennt Erwägungsgrund 9 der Richtlinie die Produktverpackung und die Online-Verkaufsoberfläche. [^3,5]",
    "Laut Erwägungsgrund 10 kann eine anerkannte hervorragende Umweltleistung unter anderem über Umwelthöchstleistungen für ein bestimmtes ökologisches Merkmal nach anderem Unionsrecht nachgewiesen werden, etwa Klasse A im Sinne der Verordnung (EU) 2017/1369 zum Rahmen für die Energieverbrauchskennzeichnung; auf Grundlage einer solchen Leistung könnte eine allgemeine Umweltaussage wie „energieeffizient“ getroffen werden. [^5]",
    "Eine Umweltaussage zum gesamten Produkt ist gegenüber Verbrauchern unzulässig, wenn sie sich nur auf einen bestimmten Aspekt bezieht (Nr. 4b UWG-Anhang). [^1]",
    "Aussagen, nach denen ein Produkt neutrale, verringerte oder positive Auswirkungen hinsichtlich der Treibhausgasemissionen hat, sollen laut Erwägungsgrund 12 nur zulässig sein, wenn sie auf den tatsächlichen Auswirkungen im Lebenszyklus des Produkts beruhen und nicht auf Kompensation außerhalb seiner Wertschöpfungskette. [^1,5]"
  ],
  "sections": [
    {
      "id": "was-ist-eine-umweltaussage",
      "heading": "Was als Umweltaussage gilt",
      "paragraphs": [
        "Als Umweltaussage gilt nach § 2 Abs. 2 Nr. 5 UWG jede rechtlich nicht verpflichtende Aussage oder Darstellung im Kontext einer geschäftlichen Handlung, die ausdrücklich oder stillschweigend angibt, dass ein Produkt, eine Produktkategorie, eine Marke oder ein Unternehmer eine positive oder keine Auswirkung auf die Umwelt hat oder weniger schädlich für die Umwelt ist als andere. [^3] Ebenso erfasst ist die Angabe, dass seine Umweltauswirkung im Laufe der Zeit verbessert wurde. [^3] Auch Darstellungen durch Bilder, grafische Elemente und Symbole wie Etiketten, Markennamen, Firmennamen oder Produktbezeichnungen können eine Umweltaussage sein, wenn sie eine solche Angabe enthalten. [^3]",
        "Laut Erwägungsgrund 9 der Richtlinie könnte auch eine schriftliche oder mündliche Aussage in Kombination mit impliziten Aussagen wie Farben oder Bildern eine allgemeine Umweltaussage darstellen. [^5]"
      ]
    },
    {
      "id": "spezifisch-statt-allgemein",
      "heading": "Spezifisch statt allgemein formulieren",
      "paragraphs": [
        "Eine allgemeine Umweltaussage ist nach § 2 Abs. 2 Nr. 1 UWG eine schriftlich oder mündlich – einschließlich über audiovisuelle Medien – getätigte Umweltaussage, die nicht auf einem Nachhaltigkeitssiegel enthalten ist und deren Spezifizierung nicht klar und in hervorgehobener Weise auf demselben Medium angegeben ist. [^3] Nach Nr. 4a des UWG-Anhangs ist eine solche Aussage gegenüber Verbrauchern unzulässig, wenn der Unternehmer keine zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann. [^1]",
        "Als Beispiel nennt Erwägungsgrund 9 der Richtlinie die allgemeine Aussage „klimafreundliche Verpackungen“ und als spezifische Aussage die Angabe, dass die gesamte für die Herstellung dieser Verpackungen verwendete Energie aus erneuerbaren Quellen stammt. [^5] Die spezifische Aussage fiele nicht unter das Verbot allgemeiner Umweltaussagen ohne nachgewiesene anerkannte hervorragende Umweltleistung; für sie gelten aber die übrigen Bestimmungen der Richtlinie 2005/29/EG über unlautere Geschäftspraktiken weiter. [^5]"
      ]
    },
    {
      "id": "anerkannte-umweltleistung",
      "heading": "Anerkannte hervorragende Umweltleistung als Grundlage allgemeiner Aussagen",
      "paragraphs": [
        "Eine anerkannte hervorragende Umweltleistung ist nach § 2 Abs. 2 Nr. 2 UWG eine Umweltleistung im Einklang mit der Verordnung (EG) Nr. 66/2010 über das EU-Umweltzeichen, mit in den EU-Mitgliedstaaten offiziell anerkannten nationalen oder regionalen Umweltkennzeichenregelungen nach DIN EN ISO 14024 Typ I (Ausgabe Juni 2018) oder mit Umwelthöchstleistungen nach sonstigem geltenden Unionsrecht. [^3,5]",
        "Laut Erwägungsgrund 10 sollte sich die betreffende anerkannte hervorragende Umweltleistung auf die gesamte Aussage beziehen. [^5] Als Beispiel für eine Umwelthöchstleistung für ein bestimmtes ökologisches Merkmal nennt der Erwägungsgrund Klasse A im Sinne der Verordnung (EU) 2017/1369; eine allgemeine Umweltaussage wie „energieeffizient“ könnte auf Grundlage einer anerkannten hervorragenden Umweltleistung nach dieser Verordnung getroffen werden. [^5] Eine allgemeine Umweltaussage wie „biologisch abbaubar“ könnte dagegen nicht auf der Grundlage einer anerkannten hervorragenden Umweltleistung nach der Verordnung (EG) Nr. 66/2010 getroffen werden, soweit die spezifischen Kriterien für das EU-Umweltzeichen für das betreffende Produkt keine Anforderungen an die biologische Abbaubarkeit festlegen. [^5]",
        "Für Begriffe wie „nachhaltig“, „bewusst“ oder „verantwortungsbewusst“ sieht Erwägungsgrund 10 eine Besonderheit vor: Sie sollen nicht allein auf eine anerkannte hervorragende Umweltleistung gestützt werden, weil sie sich auch auf andere, etwa soziale Merkmale beziehen. [^5]"
      ]
    },
    {
      "id": "reichweite-der-aussage",
      "heading": "Reichweite: ganzes Produkt oder einzelner Aspekt",
      "paragraphs": [
        "Nach Nr. 4b des UWG-Anhangs ist gegenüber Verbrauchern eine Umweltaussage zum gesamten Produkt oder zur gesamten Geschäftstätigkeit unzulässig, wenn sie sich nur auf einen bestimmten Aspekt des Produkts oder eine bestimmte Aktivität der Geschäftstätigkeit bezieht. [^1] Laut Erwägungsgrund 11 fände dieses Verbot beispielsweise Anwendung, wenn ein Produkt als „mit Recyclingmaterial hergestellt“ vermarktet wird, um den Eindruck zu erwecken, dass das gesamte Produkt aus Recyclingmaterial besteht, obwohl tatsächlich nur die Verpackung aus Recyclingmaterial besteht. [^5]"
      ]
    },
    {
      "id": "klimaaussagen",
      "heading": "Klimaaussagen: tatsächliche Auswirkungen statt Kompensation",
      "paragraphs": [
        "Gegenüber Verbrauchern ist nach Nr. 4c des UWG-Anhangs eine Aussage unzulässig, die sich auf die Kompensation von Treibhausgasemissionen gründet und nach der ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat. [^1] Aussagen über neutrale, verringerte oder positive Auswirkungen eines Produkts hinsichtlich der Treibhausgasemissionen sollen laut Erwägungsgrund 12 nur zulässig sein, wenn sie auf den tatsächlichen Auswirkungen im Lebenszyklus des Produkts beruhen und nicht auf Kompensation außerhalb seiner Wertschöpfungskette. [^1,5]",
        "Werbung von Unternehmen für ihre Investitionen in Umweltinitiativen, etwa in Projekte für Emissionsgutschriften, soll das Verbot laut Erwägungsgrund 12 nicht ausschließen, sofern die Information nicht irreführend ist und dem Unionsrecht genügt. [^5] Bereits mit Urteil vom 27. Juni 2024 (I ZR 98/23) hatte der Bundesgerichtshof auf Grundlage von § 5 Abs. 1 UWG in der 2024 geltenden Fassung entschieden, dass Werbung mit einem mehrdeutigen umweltbezogenen Begriff wie „klimaneutral“ regelmäßig nur zulässig ist, wenn in der Werbung selbst erläutert wird, welche konkrete Bedeutung der Begriff hat. [^6] Für diese Erläuterung reichen aufklärende Hinweise außerhalb der umweltbezogenen Werbung nach dem Urteil nicht aus. [^6] Für Klimaaussagen zu Produkten, die sich auf Kompensation gründen, gilt seit dem 27. September 2026 zusätzlich Nr. 4c des UWG-Anhangs: Sie sind gegenüber Verbrauchern stets unzulässig. [^1,2] Einzelheiten: [Klimaneutral werben verboten?](/empco-audit/klimaneutral-werben-verboten/)."
      ]
    },
    {
      "id": "siegel-und-zukunftsaussagen",
      "heading": "Siegel und Aussagen über künftige Umweltleistungen",
      "paragraphs": [
        "Gegenüber Verbrauchern ist nach Nr. 2a des UWG-Anhangs das Anbringen eines Nachhaltigkeitssiegels unzulässig, das weder auf einem Zertifizierungssystem beruht noch von staatlichen Stellen festgesetzt wurde. [^1] Ein Zertifizierungssystem ist nach § 2 Abs. 2 Nr. 6 UWG ein System der Überprüfung durch Dritte, dessen Bedingungen öffentlich einsehbar sind und das weitere gesetzlich festgelegte Kriterien erfüllen muss. [^3]",
        "Eine Umweltaussage gegenüber Verbrauchern über die künftige Umweltleistung ist nach § 5 Abs. 3 Nr. 4 UWG irreführend, wenn sie nicht auf klaren, objektiven, öffentlich einsehbaren und überprüfbaren Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan beruht. [^7] Der Plan muss unter anderem messbare und zeitgebundene Ziele enthalten und regelmäßig von einem unabhängigen externen Sachverständigen überprüft werden, dessen Erkenntnisse Verbrauchern zur Verfügung gestellt werden. [^7]"
      ]
    },
    {
      "id": "formulierungsbeispiele",
      "heading": "Formulierungsbeispiele aus Richtlinie und Gesetz",
      "paragraphs": [
        "Die folgende Übersicht stellt Formulierungen und die zugehörigen Anforderungen aus den Erwägungsgründen der Richtlinie und dem UWG gegenüber. Sie ersetzt keine Prüfung im Einzelfall."
      ],
      "table": {
        "head": [
          "Ausgangsformulierung",
          "Rechtsfolge oder Anforderung",
          "Grundlage"
        ],
        "rows": [
          [
            "„klimafreundliche Verpackungen“ (allgemeine Aussage)",
            "Spezifische Angabe, etwa dass die gesamte für die Herstellung der Verpackungen verwendete Energie aus erneuerbaren Quellen stammt",
            "Erwägungsgrund 9 [^5]"
          ],
          [
            "„energieeffizient“",
            "Laut Erwägungsgrund 10 könnte die Aussage auf Grundlage einer anerkannten hervorragenden Umweltleistung nach der Verordnung (EU) 2017/1369 getroffen werden; als Beispiel für eine solche Umwelthöchstleistung nennt er Klasse A [^5]",
            "Erwägungsgrund 10 [^5]"
          ],
          [
            "„biologisch abbaubar“",
            "Nicht über das EU-Umweltzeichen begründbar, soweit dessen Kriterien für das Produkt keine Anforderungen an die biologische Abbaubarkeit festlegen",
            "Erwägungsgrund 10 [^5]"
          ],
          [
            "„klimaneutral“ für ein Produkt, gestützt auf Kompensation",
            "Gegenüber Verbrauchern stets unzulässig [^1]; zulässig sein sollen solche Aussagen laut Erwägungsgrund 12 nur, wenn sie auf den tatsächlichen Auswirkungen im Lebenszyklus des Produkts beruhen [^5]",
            "Nr. 4c UWG-Anhang, Erwägungsgrund 12 [^1,5]"
          ],
          [
            "Umweltaussage zum gesamten Produkt, die nur einen Aspekt betrifft",
            "Gegenüber Verbrauchern unzulässig; Beispiel aus Erwägungsgrund 11: „mit Recyclingmaterial hergestellt“, obwohl nur die Verpackung aus Recyclingmaterial besteht [^1,5]",
            "Nr. 4b UWG-Anhang, Erwägungsgrund 11 [^1,5]"
          ],
          [
            "Klimaziel ohne Umsetzungsplan",
            "Klare, objektive, öffentlich einsehbare und überprüfbare Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan; weitere Anforderungen an den Plan im Abschnitt zu künftigen Umweltleistungen",
            "§ 5 Abs. 3 Nr. 4 UWG [^7]"
          ]
        ]
      }
    },
    {
      "id": "empco-und-green-claims-directive",
      "heading": "EmpCo-Richtlinie und Green Claims Directive: der Unterschied",
      "paragraphs": [
        "Die EmpCo-Richtlinie (EU) 2024/825 stammt vom 28. Februar 2024; das Dritte Gesetz zur Änderung des UWG, das ihrer Umsetzung dient, ist im Wesentlichen am 27. September 2026 in Kraft getreten. [^2] Die Green Claims Directive ist ein gesonderter Vorschlag zur Begründung und Kommunikation ausdrücklicher Umweltaussagen, den die EU-Kommission am 22. März 2023 veröffentlicht hat (COM(2023)0166). [^8]",
        "Das Europäische Parlament hat seine Position in erster Lesung am 12. März 2024 beschlossen. [^8] Beim Abruf der Legislativ-Beobachtungsstelle des Europäischen Parlaments am 04.11.2026 lautete die Verfahrensstufe „Awaiting Council's 1st reading position“, also Warten auf den Standpunkt des Rates in erster Lesung. [^8] Als letzten Verfahrensschritt verzeichnete die Beobachtungsstelle die am 16.12.2024 im Plenum angekündigte Entscheidung des Ausschusses, in interinstitutionelle Verhandlungen einzutreten; spätere Schritte waren dort nicht verzeichnet. [^8]"
      ]
    },
    {
      "id": "pruefschritte",
      "heading": "Prüfschritte vor der Veröffentlichung",
      "paragraphs": [
        "Aus den auf dieser Seite dargestellten Regeln ergeben sich unter anderem folgende Prüfschritte für Umweltaussagen gegenüber Verbrauchern; die Liste ist nicht abschließend:"
      ],
      "bullets": [
        "Prüfen, ob die Aussage allgemein ist oder ihre Spezifizierung klar und hervorgehoben auf demselben Medium steht. [^3,5]",
        "Für allgemeine Begriffe den Nachweis einer anerkannten hervorragenden Umweltleistung bereithalten, die sich auf die gesamte Aussage bezieht. [^1,5]",
        "Prüfen, ob sich die Aussage auf das ganze Produkt oder nur auf einen Aspekt bezieht. [^1]",
        "Klimaaussagen zu Produkten daraufhin prüfen, ob sie sich auf Kompensation stützen. [^1]",
        "Bilder, Farben, Symbole und Produktbezeichnungen in die Prüfung einbeziehen. [^3,5]",
        "Prüfen, ob verwendete Nachhaltigkeitssiegel auf einem Zertifizierungssystem im Sinne von § 2 Abs. 2 Nr. 6 UWG beruhen oder von staatlichen Stellen festgesetzt wurden. [^1,3]",
        "Aussagen über künftige Umweltleistungen an allen Anforderungen von § 5 Abs. 3 Nr. 4 UWG messen, darunter klare, objektive, öffentlich einsehbare und überprüfbare Verpflichtungen in einem Umsetzungsplan und die regelmäßige Überprüfung durch einen unabhängigen externen Sachverständigen, dessen Erkenntnisse Verbrauchern zur Verfügung gestellt werden. [^7]"
      ]
    }
  ],
  "faqTitle": "Häufige Fragen zum Formulieren von Green Claims",
  "faq": [
    {
      "q": "Was gilt im UWG als Umweltaussage (Green Claim)?",
      "a": "Das UWG verwendet den Begriff „Umweltaussage“. Darunter fällt nach § 2 Abs. 2 Nr. 5 UWG jede rechtlich nicht verpflichtende Aussage oder Darstellung im Kontext einer geschäftlichen Handlung, die ausdrücklich oder stillschweigend angibt, dass ein Produkt, eine Produktkategorie, eine Marke oder ein Unternehmer eine positive oder keine Auswirkung auf die Umwelt hat, weniger schädlich für die Umwelt ist als andere oder dass seine Umweltauswirkung im Laufe der Zeit verbessert wurde. [^3]"
    },
    {
      "q": "Wann gilt eine Umweltaussage als spezifisch?",
      "a": "Laut Erwägungsgrund 9 der Richtlinie, wenn ihre Spezifizierung auf demselben Medium klar und in hervorgehobener Weise angegeben ist, etwa im selben Werbespot, auf der Produktverpackung oder auf der Online-Verkaufsoberfläche. [^5] Spezifisch wäre danach etwa die Angabe, dass die gesamte für die Herstellung von Verpackungen verwendete Energie aus erneuerbaren Quellen stammt. [^5]"
    },
    {
      "q": "Was gilt nach UWG und EmpCo-Richtlinie für die Aussage „energieeffizient“?",
      "a": "Ohne nachgewiesene anerkannte hervorragende Umweltleistung ist eine allgemeine Umweltaussage wie „energieeffizient“ gegenüber Verbrauchern nach Nr. 4a des UWG-Anhangs unzulässig. [^1,5] Laut Erwägungsgrund 10 kann eine solche Leistung unter anderem durch ein Entsprechen mit Umwelthöchstleistungen für ein bestimmtes ökologisches Merkmal nachgewiesen werden, etwa Klasse A im Sinne der Verordnung (EU) 2017/1369. [^5] Auf dieser Grundlage könnte „energieeffizient“ getroffen werden; die Leistung sollte sich auf die gesamte Aussage beziehen. [^5]"
    },
    {
      "q": "Was gilt nach UWG und EmpCo-Richtlinie für die Aussage „biologisch abbaubar“?",
      "a": "Als allgemeine Umweltaussage ist „biologisch abbaubar“ gegenüber Verbrauchern nach Nr. 4a des UWG-Anhangs unzulässig, wenn der Unternehmer keine zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann. [^1,5] Laut Erwägungsgrund 10 könnte „biologisch abbaubar“ nicht auf Grundlage einer anerkannten hervorragenden Umweltleistung nach der Verordnung (EG) Nr. 66/2010 getroffen werden, soweit die spezifischen Kriterien für das EU-Umweltzeichen für das betreffende Produkt keine Anforderungen an die biologische Abbaubarkeit festlegen. [^5]"
    },
    {
      "q": "Was ist der Unterschied zwischen EmpCo-Richtlinie und Green Claims Directive?",
      "a": "Die EmpCo-Richtlinie ist die Richtlinie (EU) 2024/825 vom 28. Februar 2024; ihrer Umsetzung dient das Dritte Gesetz zur Änderung des UWG, das im Wesentlichen am 27. September 2026 in Kraft getreten ist. [^2] Die Green Claims Directive ist ein gesonderter Vorschlag der EU-Kommission vom 22. März 2023. [^8] Beim Abruf der Legislativ-Beobachtungsstelle des Europäischen Parlaments am 04.11.2026 lautete die Verfahrensstufe „Awaiting Council's 1st reading position“; als letzter Schritt war die am 16.12.2024 angekündigte Entscheidung verzeichnet, in interinstitutionelle Verhandlungen einzutreten. [^8]"
    },
    {
      "q": "Können Bilder oder Farben eine Umweltaussage sein?",
      "a": "Bilder, grafische Elemente und Symbole können nach § 2 Abs. 2 Nr. 5 UWG eine Umweltaussage sein, wenn sie ausdrücklich oder stillschweigend eine positive oder keine Auswirkung auf die Umwelt angeben. [^3] Farben nennt Erwägungsgrund 9 der Richtlinie in Kombination mit einer schriftlichen oder mündlichen Aussage: Eine solche Kombination mit impliziten Aussagen wie Farben oder Bildern könnte eine allgemeine Umweltaussage darstellen. [^5]"
    }
  ],
  "relatedTitle": "Weiterlesen",
  "related": [
    {
      "label": "EmpCo Audit: Website auf Greenwashing prüfen",
      "route": "/empco-audit/"
    },
    {
      "label": "Klimaneutral werben verboten? Was nach EmpCo und UWG gilt",
      "route": "/empco-audit/klimaneutral-werben-verboten/"
    },
    {
      "label": "Greenwashing: Bußgelder und Verfahren",
      "route": "/empco-audit/greenwashing-strafe/"
    },
    {
      "label": "Greenwashing-Abmahnung: Ablauf und Kosten",
      "route": "/empco-audit/abmahnung-greenwashing/"
    },
    {
      "label": "EmpCo-Checkliste: Umweltaussagen auf der Website prüfen",
      "route": "/empco-audit/website-green-claims-pruefen/"
    }
  ],
  "cta": {
    "headline": "Bestehende Umweltaussagen auf der Website prüfen",
    "button": "Zum EmpCo Audit",
    "route": "/empco-audit/"
  },
  "navCta": {
    "label": "Kostenlose Probeseite anfordern",
    "shortLabel": "Probeseite anfordern",
    "route": "/empco-audit/#form"
  },
  "ctaIdPrefix": "empco_formulieren",
  "sources": [
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), Anhang (zu § 3 Absatz 3)",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/anhang.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Drittes Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb, Regelungstext",
      "url": "https://www.recht.bund.de/bgbl/1/2026/43/regelungstext.pdf?__blob=publicationFile&v=1",
      "publisher": "Bundesgesetzblatt (recht.bund.de)",
      "published": "2026-02-19",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 2 Begriffsbestimmungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__2.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Drittes Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb (BGBl. 2026 I Nr. 43)",
      "url": "https://www.recht.bund.de/bgbl/1/2026/43/VO.html",
      "publisher": "Bundesgesetzblatt (recht.bund.de)",
      "published": "2026-02-19",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Richtlinie (EU) 2024/825 des Europäischen Parlaments und des Rates vom 28. Februar 2024 (EmpCo)",
      "url": "http://publications.europa.eu/resource/cellar/1391c6b2-db63-11ee-b9d9-01aa75ed71a1.0004.03/DOC_1",
      "publisher": "Amtsblatt der Europäischen Union (Amt für Veröffentlichungen der EU)",
      "published": "2024-03-06",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Bundesgerichtshof entscheidet zur Zulässigkeit von Werbung mit dem Begriff „klimaneutral“ (Pressemitteilung Nr. 138/2024)",
      "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2024/2024138.html",
      "publisher": "Bundesgerichtshof",
      "published": "2024-06-27",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 5 Irreführende geschäftliche Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__5.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Procedure File 2023/0085(COD): Substantiation and communication of explicit environmental claims (Green Claims Directive)",
      "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2023/0085(COD)",
      "publisher": "Europäisches Parlament, Legislative Observatory (OEIL)",
      "retrieved": "2026-11-04"
    }
  ],
  "published": "2026-11-05",
  "updated": "2026-11-05"
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const lang = toLang((await params).lang)
  return pageMetadata({ path: content.route, lang, ...meta })
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = toLang((await params).lang)
  return (
    <>
      <JsonLd
        data={pageGraph({
          lang,
          path: content.route,
          ...meta,
          dateModified: content.updated,
          breadcrumb: [
            { name: 'Produkte', path: '', hash: 'products' },
            { name: content.pillar.label, path: content.pillar.route.replace(/^\/+|\/+$/g, '') },
            { name: content.title },
          ],
        })}
      />
      <JsonLd data={articleNode(content, lang)} />
      <JsonLd
        data={faqPage({
          lang,
          path: content.route,
          items: content.faq.map((f) => ({ question: f.q, answer: toPlainText(f.a) })),
        })}
      />
      <ContentArticleLavender content={content} />
    </>
  )
}
