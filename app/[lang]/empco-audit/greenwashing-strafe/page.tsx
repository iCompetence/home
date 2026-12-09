import type { Metadata } from 'next'
import ContentArticleLavender from '@/components/lavender/ContentArticleLavender'
import { articleNode, toPlainText, type ContentArticleContent } from '@/lib/content-article'
import { pageMetadata, toLang } from '@/lib/i18n-meta'
import { JsonLd, faqPage, pageGraph } from '@/lib/structured-data'

// Guide page "strafe" (iCompetence Content-Tool, projects/empco-audit/pages/strafe).
// Generated from page.yaml + claims.yaml by tools/build_site_pages.py – do not edit by hand.
// Every [^n] references the source of a verified claim. German only.
// Primary keyword: "greenwashing strafen"

const meta = {
  title: "Greenwashing-Strafen: Bußgelder und Verfahren | iCompetence",
  description: "Greenwashing-Strafen nach dem UWG: Bußgeld, Unterlassung, Schadensersatz, § 16 UWG; dazu ein Zivilurteil zur Apple Watch und ein AGCM-Bußgeld zu Shein.",
}

const content: ContentArticleContent = {
  "route": "empco-audit/greenwashing-strafe",
  "title": "Greenwashing-Strafen: Bußgelder, weitere Rechtsfolgen und zwei Verfahren",
  "kicker": "Ratgeber",
  "pillar": {
    "label": "EmpCo Audit",
    "route": "/empco-audit/"
  },
  "intro": [
    "**Greenwashing-Strafen in Form von Geldbußen sieht das UWG in § 19 vor, allerdings nur bei weitverbreiteten Verstößen gegen Verbraucherinteressen und nur im Rahmen koordinierter Durchsetzungsmaßnahmen nach Artikel 21 der Verordnung (EU) 2017/2394.** [^1,2] Der Rahmen beträgt bis zu fünfzigtausend Euro. [^1] Gegenüber Unternehmen mit mehr als 1,25 Millionen Euro Jahresumsatz sind bis zu 4 Prozent des Jahresumsatzes in den betroffenen EU-Mitgliedstaaten möglich. [^1]",
    "Daneben bestehen zivilrechtliche Ansprüche auf Beseitigung und Unterlassung, die Anspruchsberechtigte mit einer Abmahnung geltend machen können. [^3,4] Unter weiteren Voraussetzungen kommen Schadensersatz und Gewinnabschöpfung hinzu. [^5,6] Diese Seite beschreibt die Rechtsfolgen nach dem UWG; Bußgeldvorschriften außerhalb des UWG behandelt sie nicht. Sie stellt außerdem zwei Verfahren zu Umweltwerbung dar: ein zivilrechtliches Unterlassungsurteil des Landgerichts Frankfurt am Main zur Apple Watch und eine Geldbuße der italienischen Wettbewerbsbehörde im Fall Shein. [^7,8] Sie ersetzt keine Rechtsberatung im Einzelfall."
  ],
  "keyFacts": [
    "Bußgelder nach § 19 UWG setzen eine vorsätzliche oder fahrlässige Verletzung von Verbraucherinteressen nach § 5c Abs. 1 UWG voraus, also einen „weitverbreiteten Verstoß“ oder einen „weitverbreiteten Verstoß mit Unions-Dimension“. [^1,2]",
    "Der Rahmen beträgt bis zu fünfzigtausend Euro, bei mehr als 1,25 Millionen Euro Jahresumsatz bis zu 4 Prozent des Jahresumsatzes in den betroffenen EU-Mitgliedstaaten. [^1]",
    "Zuständige Behörde ist unter anderem das Bundesamt für Justiz; geahndet werden kann nur im Rahmen koordinierter Durchsetzungsmaßnahmen nach Art. 21 der Verordnung (EU) 2017/2394. [^1]",
    "Das Landgericht Frankfurt am Main entschied laut Pressemitteilung vom 26.08.2025 auf eine Klage der Deutschen Umwelthilfe e.V., dass Apple Werbung wie „Die Apple Watch ist unser erstes CO2 neutrales Produkt.“ zu unterlassen hat; eine Geldbuße oder Strafe nennt die Pressemitteilung nicht. [^7] Das Urteil war laut Pressemitteilung nicht rechtskräftig; diese Seite gibt den Stand vom 26.08.2025 wieder. [^7]",
    "Die italienische Wettbewerbsbehörde Autorità Garante della Concorrenza e del Mercato (AGCM) verhängte gegen Infinite Styles Services Co. Ltd, die für die europäischen Shein-Websites verantwortliche Gesellschaft, laut Pressemitteilung vom 4. August 2025 eine Geldbuße von 1 Million Euro wegen irreführender Umweltaussagen. [^8] Angaben zur Bestandskraft enthält die Pressemitteilung nicht. [^8]"
  ],
  "sections": [
    {
      "id": "bussgelder-nach-paragraf-19-uwg",
      "heading": "Bußgelder nach § 19 UWG",
      "paragraphs": [
        "Ordnungswidrig handelt nach § 19 Abs. 1 UWG, wer vorsätzlich oder fahrlässig entgegen § 5c Abs. 1 UWG Verbraucherinteressen verletzt. [^1] Verboten ist danach die Verletzung von Verbraucherinteressen durch einen „weitverbreiteten Verstoß“ oder einen „weitverbreiteten Verstoß mit Unions-Dimension“ im Sinne der Verordnung (EU) 2017/2394. [^2]",
        "Eine solche Verletzung liegt nach § 5c Abs. 2 UWG unter anderem vor, wenn eine unlautere geschäftliche Handlung nach § 3 Abs. 3 in Verbindung mit den Nummern 1 bis 31 des Anhangs oder eine irreführende geschäftliche Handlung nach § 5 Abs. 1 UWG vorgenommen wird. [^2] Die Handlungen des Anhangs sind gegenüber Verbrauchern stets unzulässig; dazu gehören seit dem 27. September 2026 auch allgemeine Umweltaussagen ohne Nachweis einer anerkannten hervorragenden Umweltleistung (Nr. 4a), auf Kompensation gestützte Klimaaussagen zu Produkten (Nr. 4c) und Nachhaltigkeitssiegel ohne Zertifizierungssystem oder staatliche Festsetzung (Nr. 2a). [^9,10,11]"
      ],
      "bullets": [
        "Bußgeldrahmen: bis zu fünfzigtausend Euro (§ 19 Abs. 2 UWG). [^1]",
        "Unternehmen mit mehr als 1,25 Millionen Euro Jahresumsatz: bis zu 4 Prozent des Jahresumsatzes des vorausgegangenen Geschäftsjahres in den vom Verstoß betroffenen EU-Mitgliedstaaten (§ 19 Abs. 3 UWG). [^1]",
        "Ohne Anhaltspunkte für eine Schätzung des Jahresumsatzes: Höchstmaß zwei Millionen Euro (§ 19 Abs. 3 UWG). [^1]",
        "Ahndung nur im Rahmen einer koordinierten Durchsetzungsmaßnahme nach Artikel 21 der Verordnung (EU) 2017/2394 (§ 19 Abs. 5 UWG). [^1]",
        "Zuständige Behörde: unter anderem das Bundesamt für Justiz (§ 19 Abs. 6 UWG). [^1]"
      ]
    },
    {
      "id": "beseitigung-unterlassung-kosten",
      "heading": "Beseitigung, Unterlassung und Kosten",
      "paragraphs": [
        "Wer eine nach § 3 UWG unzulässige geschäftliche Handlung vornimmt, kann nach § 8 Abs. 1 UWG auf Beseitigung und bei Wiederholungsgefahr auf Unterlassung in Anspruch genommen werden. [^3] Die Anspruchsberechtigten sollen den Schuldner nach § 13 Abs. 1 UWG vor einem gerichtlichen Verfahren abmahnen und ihm Gelegenheit geben, den Streit durch eine mit einer angemessenen Vertragsstrafe bewehrte Unterlassungsverpflichtung beizulegen. [^4]",
        "Soweit die Abmahnung berechtigt ist und den gesetzlichen Anforderungen entspricht, kann der Abmahnende Ersatz der erforderlichen Aufwendungen verlangen. [^4] Bei einer Unterlassungsklage nach dem UWG kann das Gericht der obsiegenden Partei die Befugnis zusprechen, das Urteil auf Kosten der unterliegenden Partei öffentlich bekannt zu machen, wenn sie ein berechtigtes Interesse dartut. [^12] Einzelheiten zu Ablauf, Kosten und Fristen stehen auf der Seite [Greenwashing-Abmahnung](/empco-audit/abmahnung-greenwashing/)."
      ]
    },
    {
      "id": "schadensersatz-gewinnabschoepfung-strafbarkeit",
      "heading": "Schadensersatz, Gewinnabschöpfung und strafbare Werbung",
      "paragraphs": [
        "Wer vorsätzlich oder fahrlässig eine nach § 3 oder § 7 UWG unzulässige geschäftliche Handlung vornimmt, ist nach § 9 Abs. 1 UWG den Mitbewerbern zum Ersatz des daraus entstehenden Schadens verpflichtet. [^5] Veranlasst eine solche Handlung nach § 3 UWG Verbraucher zu einer geschäftlichen Entscheidung, die sie andernfalls nicht getroffen hätten, besteht nach § 9 Abs. 2 UWG auch ihnen gegenüber eine Schadensersatzpflicht. [^5] Ausgenommen sind unlautere geschäftliche Handlungen nach §§ 3a, 4 und 6 UWG sowie nach den Nummern 23e und 32 des Anhangs. [^5]",
        "Wer vorsätzlich oder grob fahrlässig eine nach § 3 oder § 7 UWG unzulässige geschäftliche Handlung vornimmt und dadurch zu Lasten einer Vielzahl von Abnehmern einen Gewinn erzielt, kann nach § 10 Abs. 1 UWG von Berechtigten nach § 8 Abs. 3 Nr. 2 bis 4 UWG ([Wer abmahnen darf](/empco-audit/abmahnung-greenwashing/#wer-abmahnen-darf)) auf Herausgabe dieses Gewinns an den Bundeshaushalt in Anspruch genommen werden. [^6]",
        "Eine Strafvorschrift enthält § 16 Abs. 1 UWG: Mit Freiheitsstrafe bis zu zwei Jahren oder mit Geldstrafe wird bestraft, wer in der Absicht, den Anschein eines besonders günstigen Angebots hervorzurufen, in öffentlichen Bekanntmachungen oder in Mitteilungen für einen größeren Personenkreis durch unwahre Angaben irreführend wirbt. [^13] Die Strafbarkeit nach § 16 Abs. 1 UWG setzt damit beides voraus: unwahre Angaben und die Absicht, den Anschein eines besonders günstigen Angebots hervorzurufen. [^13]"
      ]
    },
    {
      "id": "verfahren-apple-watch",
      "heading": "Verfahren: Landgericht Frankfurt am Main zur Apple Watch",
      "paragraphs": [
        "Apple bot die Apple Watch im Internet unter anderem mit der Aussage „Die Apple Watch ist unser erstes CO2 neutrales Produkt.“ an; dagegen klagte die Deutsche Umwelthilfe e.V. vor dem Landgericht Frankfurt am Main. [^7] Die 6. Kammer für Handelssachen entschied laut Pressemitteilung vom 26.08.2025, dass Apple diese Art der Werbung zu unterlassen hat, weil sie irreführend sei und gegen § 5 Abs. 1 UWG verstoße. [^7] Es handelt sich um ein zivilrechtliches Unterlassungsurteil; eine Geldbuße oder Strafe nennt die Pressemitteilung nicht. [^7]",
        "Die Kammer ging laut Pressemitteilung des Gerichts davon aus, dass Verbraucher annahmen, bei der beworbenen Apple Watch sei eine CO2-Kompensation bis etwa in das Jahr 2050 gesichert. [^7] Apple berief sich zum CO2-Ausgleich auf ein Waldprojekt in Paraguay mit Eukalyptus-Plantagen auf angepachteten Grundstücken; laut Pressemitteilung stellte die Kammer fest, dass die Pachtverträge für 75 % der Projektfläche nur bis 2029 bestünden. [^7] Den Verweis von Apple auf ein Verra-Pufferkonto nach VCS-Standards wertete die Kammer laut Pressemitteilung nicht als eine dem Fortbestand des Waldprojekts über das Jahr 2029 hinaus gleich geeignete Maßnahme zur Kompensation von CO2. [^7] Keinen Erfolg hatte die Klage, soweit beanstandet wurde, das Logo „Carbon Neutral“ werde als Gütesiegel missverstanden. [^7]",
        "Das Urteil (Aktenzeichen 3-06 O 8/24) war laut Pressemitteilung des Gerichts nicht rechtskräftig und konnte mit der Berufung zum Oberlandesgericht Frankfurt am Main angefochten werden. [^7] Diese Seite gibt den Verfahrensstand laut dieser Pressemitteilung vom 26.08.2025 wieder. [^7] Es erging vor Inkrafttreten der neuen Verbote im UWG-Anhang am 27. September 2026. [^7,10]"
      ]
    },
    {
      "id": "verfahren-shein-agcm",
      "heading": "Verfahren: Geldbuße der italienischen Wettbewerbsbehörde im Fall Shein",
      "paragraphs": [
        "Die italienische Wettbewerbsbehörde Autorità Garante della Concorrenza e del Mercato (AGCM) verhängte gegen Infinite Styles Services Co. Ltd, die für die europäischen Shein-Websites verantwortliche Gesellschaft, laut Pressemitteilung vom 4. August 2025 eine Geldbuße von 1 Million Euro. [^8] Grund waren laut AGCM irreführende und/oder täuschende Umweltaussagen bei der Bewerbung von Bekleidung der Marke Shein. [^8] Es handelt sich um die Entscheidung einer italienischen Behörde; die Pressemitteilung nennt keine Rechtsgrundlage und enthält keine Angaben zur Bestandskraft. [^8]",
        "Umweltaussagen von Shein in der Rubrik #SHEINTHEKNOW zum „design of a circular system“ beziehungsweise zur Recyclingfähigkeit der Produkte stufte die AGCM als entweder falsch oder zumindest verwirrend ein. [^8] Die Absichtserklärungen von Shein in der Rubrik „Social Responsibility“, die Treibhausgasemissionen bis 2030 um 25 % zu senken und bis 2050 null Emissionen zu erreichen, waren laut AGCM vage und allgemein dargestellt und standen im Widerspruch zu einem tatsächlichen Anstieg der Emissionen von Shein in den Jahren 2023 und 2024. [^8]"
      ]
    },
    {
      "id": "uebersicht-rechtsfolgen",
      "heading": "Übersicht: Rechtsfolgen nach dem UWG (Auswahl)",
      "paragraphs": [
        "Die folgende Übersicht fasst die auf dieser Seite beschriebenen Rechtsfolgen nach dem UWG zusammen."
      ],
      "table": {
        "head": [
          "Rechtsfolge",
          "Wer / Voraussetzungen",
          "Inhalt"
        ],
        "rows": [
          [
            "Geldbuße (§ 19 UWG) [^1]",
            "Unter anderem das Bundesamt für Justiz, nur im Rahmen koordinierter Durchsetzungsmaßnahmen nach Art. 21 der Verordnung (EU) 2017/2394 [^1]",
            "Bis zu fünfzigtausend Euro; bei mehr als 1,25 Millionen Euro Jahresumsatz bis zu 4 Prozent des Jahresumsatzes in den betroffenen EU-Mitgliedstaaten [^1]"
          ],
          [
            "Beseitigung und Unterlassung (§ 8 Abs. 1 UWG) [^3]",
            "Anspruchsberechtigte nach § 8 Abs. 3 UWG, etwa Mitbewerber, die Waren oder Dienstleistungen in nicht unerheblichem Maße und nicht nur gelegentlich vertreiben oder nachfragen; vor einem gerichtlichen Verfahren soll eine Abmahnung stehen [^3,4]",
            "Beseitigung, Unterlassung; Beilegung durch eine mit angemessener Vertragsstrafe bewehrte Unterlassungsverpflichtung möglich; Ersatz der erforderlichen Aufwendungen, soweit die Abmahnung berechtigt ist und den Anforderungen des § 13 Abs. 2 UWG entspricht [^3,4]"
          ],
          [
            "Schadensersatz (§ 9 UWG) [^5]",
            "Mitbewerber; unter weiteren Voraussetzungen Verbraucher [^5]",
            "Ersatz des entstehenden Schadens bei vorsätzlicher oder fahrlässiger Zuwiderhandlung [^5]"
          ],
          [
            "Gewinnabschöpfung (§ 10 UWG) [^6]",
            "Berechtigte nach § 8 Abs. 3 Nr. 2 bis 4 UWG [^6]",
            "Herausgabe des Gewinns an den Bundeshaushalt bei Vorsatz oder grober Fahrlässigkeit und Gewinn zu Lasten einer Vielzahl von Abnehmern [^6]"
          ],
          [
            "Strafbare Werbung (§ 16 Abs. 1 UWG) [^13]",
            "Voraussetzungen: unwahre Angaben in öffentlichen Bekanntmachungen oder Mitteilungen für einen größeren Personenkreis und Absicht, den Anschein eines besonders günstigen Angebots hervorzurufen [^13]",
            "Freiheitsstrafe bis zu zwei Jahren oder Geldstrafe [^13]"
          ],
          [
            "Urteilsveröffentlichung (§ 12 Abs. 2 UWG) [^12]",
            "Gericht zugunsten der obsiegenden Partei bei berechtigtem Interesse [^12]",
            "Befugnis zur öffentlichen Bekanntmachung des Urteils auf Kosten der unterliegenden Partei [^12]"
          ]
        ]
      }
    }
  ],
  "faqTitle": "Häufige Fragen zu Greenwashing-Strafen",
  "faq": [
    {
      "q": "Wie hoch sind Bußgelder bei Greenwashing nach dem UWG?",
      "a": "Nach § 19 UWG beträgt der Rahmen bei weitverbreiteten Verstößen gegen Verbraucherinteressen bis zu fünfzigtausend Euro. [^1] Gegenüber Unternehmen mit mehr als 1,25 Millionen Euro Jahresumsatz sind bis zu 4 Prozent des Jahresumsatzes in den betroffenen EU-Mitgliedstaaten möglich; liegen bei diesen Unternehmen keine Anhaltspunkte für eine Schätzung des Umsatzes vor, beträgt das Höchstmaß zwei Millionen Euro. [^1] Geahndet werden kann nur im Rahmen einer koordinierten Durchsetzungsmaßnahme nach Art. 21 der Verordnung (EU) 2017/2394. [^1]"
    },
    {
      "q": "Wer verhängt Bußgelder nach § 19 UWG?",
      "a": "Zuständige Verwaltungsbehörde ist nach § 19 Abs. 6 UWG unter anderem das Bundesamt für Justiz. [^1] Die Ordnungswidrigkeit kann nach § 19 Abs. 5 UWG nur im Rahmen einer koordinierten Durchsetzungsmaßnahme nach Artikel 21 der Verordnung (EU) 2017/2394 geahndet werden. [^1] Voraussetzung ist zudem eine vorsätzliche oder fahrlässige Verletzung von Verbraucherinteressen nach § 5c Abs. 1 UWG, also ein weitverbreiteter Verstoß oder ein weitverbreiteter Verstoß mit Unions-Dimension. [^1,2]"
    },
    {
      "q": "Welche Rechtsfolgen gibt es außer einem Bußgeld?",
      "a": "Wer eine nach § 3 UWG unzulässige geschäftliche Handlung vornimmt, kann auf Beseitigung und bei Wiederholungsgefahr auf Unterlassung in Anspruch genommen werden; vor einem Gerichtsverfahren soll eine Abmahnung stehen. [^3,4] Soweit die Abmahnung berechtigt ist und den Anforderungen des § 13 Abs. 2 UWG entspricht, kann der Abmahnende Ersatz der erforderlichen Aufwendungen verlangen. [^4] Unter weiteren Voraussetzungen kommen Schadensersatzansprüche von Mitbewerbern und Verbrauchern sowie die Gewinnabschöpfung zugunsten des Bundeshaushalts hinzu. [^5,6] Eine Strafvorschrift enthält § 16 Abs. 1 UWG; sie setzt voraus, dass jemand in der Absicht, den Anschein eines besonders günstigen Angebots hervorzurufen, in öffentlichen Bekanntmachungen oder in Mitteilungen für einen größeren Personenkreis durch unwahre Angaben irreführend wirbt. [^13]"
    },
    {
      "q": "Gelten die Bußgeldregeln auch für die neuen EmpCo-Verbote?",
      "a": "§ 5c Abs. 2 UWG erfasst unter anderem unlautere geschäftliche Handlungen nach § 3 Abs. 3 in Verbindung mit den Nummern 1 bis 31 des Anhangs. [^2] Dazu gehören seit dem 27. September 2026 auch die gegenüber Verbrauchern geltenden Verbote in Nr. 4a (allgemeine Umweltaussagen ohne Nachweis einer anerkannten hervorragenden Umweltleistung), Nr. 4c (auf Kompensation gestützte Klimaaussagen zu Produkten) und Nr. 2a (Nachhaltigkeitssiegel ohne Zertifizierungssystem oder staatliche Festsetzung). [^9,10,11] Ein Bußgeld setzt zusätzlich eine vorsätzliche oder fahrlässige Verletzung von Verbraucherinteressen durch einen weitverbreiteten Verstoß und eine koordinierte Durchsetzungsmaßnahme voraus. [^1,2]"
    },
    {
      "q": "Was ist zum Verfahrensstand im Apple-Verfahren bekannt?",
      "a": "Laut Pressemitteilung des Landgerichts Frankfurt am Main vom 26.08.2025 war das Urteil (Aktenzeichen 3-06 O 8/24) nicht rechtskräftig und konnte mit der Berufung zum Oberlandesgericht Frankfurt am Main angefochten werden. [^7] Diese Seite gibt den Stand laut dieser Pressemitteilung wieder. [^7] In dem zivilrechtlichen Verfahren hatte das Gericht auf die Klage der Deutschen Umwelthilfe e.V. entschieden, dass Apple diese Art der Werbung („Die Apple Watch ist unser erstes CO2 neutrales Produkt.“) zu unterlassen hat; eine Geldbuße oder Strafe nennt die Pressemitteilung nicht. [^7]"
    },
    {
      "q": "Warum hat die AGCM im Fall Shein eine Geldbuße verhängt?",
      "a": "Laut Pressemitteilung vom 4. August 2025 verhängte die italienische Wettbewerbsbehörde AGCM gegen die für die europäischen Shein-Websites verantwortliche Gesellschaft eine Geldbuße von 1 Million Euro wegen irreführender beziehungsweise täuschender Umweltaussagen. [^8] Unter anderem stufte die AGCM Aussagen in der Rubrik #SHEINTHEKNOW zur Recyclingfähigkeit der Produkte als falsch oder zumindest verwirrend ein. [^8] Angaben zur Bestandskraft enthält die Pressemitteilung nicht. [^8]"
    }
  ],
  "relatedTitle": "Weiterlesen",
  "related": [
    {
      "label": "EmpCo Audit: Website auf Greenwashing prüfen",
      "route": "/empco-audit/"
    },
    {
      "label": "Greenwashing-Abmahnung: Ablauf und Kosten",
      "route": "/empco-audit/abmahnung-greenwashing/"
    },
    {
      "label": "Klimaneutral werben verboten? Was nach EmpCo und UWG gilt",
      "route": "/empco-audit/klimaneutral-werben-verboten/"
    },
    {
      "label": "Green Claims formulieren: Anforderungen und Beispiele",
      "route": "/empco-audit/green-claims-formulieren/"
    },
    {
      "label": "EmpCo-Checkliste: Umweltaussagen auf der Website prüfen",
      "route": "/empco-audit/website-green-claims-pruefen/"
    }
  ],
  "cta": {
    "headline": "Umweltaussagen auf der eigenen Website prüfen",
    "button": "Zum EmpCo Audit",
    "route": "/empco-audit/"
  },
  "navCta": {
    "label": "Kostenlose Probeseite anfordern",
    "shortLabel": "Probeseite anfordern",
    "route": "/empco-audit/#form"
  },
  "ctaIdPrefix": "empco_strafe",
  "sources": [
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 19 Bußgeldvorschriften bei einem weitverbreiteten Verstoß und einem weitverbreiteten Verstoß mit Unions-Dimension",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__19.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 5c Verbotene Verletzung von Verbraucherinteressen durch unlautere geschäftliche Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__5c.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 8 Beseitigung und Unterlassung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__8.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 13 Abmahnung; Unterlassungsverpflichtung; Haftung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__13.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 9 Schadensersatz",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__9.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-12-09"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 10 Gewinnabschöpfung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__10.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Landgericht Frankfurt am Main, Pressemitteilung „CO2 neutrales Produkt“ (Urteil 3-06 O 8/24)",
      "url": "https://ordentliche-gerichtsbarkeit.hessen.de/presse/co2-neutrales-produkt",
      "publisher": "Landgericht Frankfurt am Main (ordentliche-gerichtsbarkeit.hessen.de)",
      "published": "2025-08-26",
      "retrieved": "2026-11-04"
    },
    {
      "title": "PS12709 – Italian Competition Authority: 1 million euros fine imposed on Shein for misleading and omissive green claims (englische Fassung der Pressemitteilung)",
      "url": "https://en.agcm.it/en/media/press-releases/2025/8/PS12709",
      "publisher": "Autorità Garante della Concorrenza e del Mercato (AGCM)",
      "published": "2025-08-04",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 3 Verbot unlauterer geschäftlicher Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__3.html",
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
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), Anhang (zu § 3 Absatz 3)",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/anhang.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 12 Einstweiliger Rechtsschutz; Veröffentlichungsbefugnis; Streitwertminderung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__12.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 16 Strafbare Werbung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__16.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    }
  ],
  "published": "2026-12-09",
  "updated": "2026-12-09"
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
