import type { Metadata } from 'next'
import ContentArticleLavender from '@/components/lavender/ContentArticleLavender'
import { articleNode, toPlainText, type ContentArticleContent } from '@/lib/content-article'
import { pageMetadata, toLang } from '@/lib/i18n-meta'
import { JsonLd, faqPage, pageGraph } from '@/lib/structured-data'

// Guide page "checkliste" (iCompetence Content-Tool, projects/empco-audit/pages/checkliste).
// Generated from page.yaml + claims.yaml by tools/build_site_pages.py – do not edit by hand.
// Every [^n] references the source of a verified claim. German only.
// Primary keyword: "empco checkliste"

const meta = {
  title: "EmpCo-Checkliste: Umweltaussagen prüfen | iCompetence",
  description: "EmpCo-Checkliste: sieben Prüffragen zu Umweltaussagen auf Websites – Spezifizierung, Nachweis, Reichweite, Kompensation, Siegel, Zukunftsaussagen.",
}

const content: ContentArticleContent = {
  "route": "empco-audit/website-green-claims-pruefen",
  "title": "EmpCo-Checkliste: Umweltaussagen auf der Website prüfen",
  "kicker": "Überblick",
  "pillar": {
    "label": "EmpCo Audit",
    "route": "/empco-audit/"
  },
  "intro": [
    "**Mit dieser EmpCo-Checkliste lassen sich Umweltaussagen auf einer Website unter anderem gegen vier Verbote prüfen, die das „Dritte Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb“ in den Anhang des Gesetzes gegen den unlauteren Wettbewerb (UWG) eingefügt hat und die seit dem 27. September 2026 gelten.** [^1] Es geht um allgemeine Umweltaussagen, für die keine zugrunde liegende anerkannte hervorragende Umweltleistung nachgewiesen werden kann (Nr. 4a), Aussagen mit zu großer Reichweite (Nr. 4b), auf Kompensation gestützte Klimaaussagen zu Produkten (Nr. 4c) und Nachhaltigkeitssiegel ohne Zertifizierungssystem oder staatliche Festsetzung (Nr. 2a). [^2] Hinzu kommen die Anforderungen an Umweltaussagen gegenüber Verbrauchern über künftige Umweltleistungen in § 5 Abs. 3 Nr. 4 UWG. [^3]",
    "Die im Anhang des UWG aufgeführten geschäftlichen Handlungen sind gegenüber Verbrauchern stets unzulässig. [^4] Das Gesetz, das der Umsetzung der Richtlinie (EU) 2024/825 (EmpCo-Richtlinie) dient, hat außerdem die Nummern 10a und 23d eingefügt: Nr. 10a zur Darstellung gesetzlicher Produktanforderungen als Besonderheit eines Angebots und Nr. 23d zu irreführenden Angaben über Softwareaktualisierung, Haltbarkeit und Reparierbarkeit. [^1] Diese beiden Nummern behandelt die Checkliste nicht.",
    "Daneben gilt das allgemeine Irreführungsverbot nach § 5 Abs. 1 UWG. [^3] Nach § 5 Abs. 2 Nr. 1 UWG ist eine geschäftliche Handlung auch dann irreführend, wenn sie unwahre oder sonstige zur Täuschung geeignete Angaben über wesentliche Merkmale der Ware oder Dienstleistung enthält, etwa über ökologische oder soziale Merkmale oder Zirkularitätsaspekte wie Haltbarkeit, Reparierbarkeit oder Recyclingfähigkeit. [^3] Irreführend ist nach § 5 Abs. 3 Nr. 3 UWG außerdem, mit Vorteilen für Verbraucher zu werben, die irrelevant sind und sich nicht aus einem Merkmal der Ware, der Dienstleistung oder der Geschäftstätigkeit ergeben. [^3] Die Checkliste ist daher nicht abschließend und ersetzt keine rechtliche Bewertung im Einzelfall."
  ],
  "keyFacts": [
    "Umweltaussage ist nach § 2 Abs. 2 Nr. 5 UWG jede rechtlich nicht verpflichtende Aussage oder Darstellung im Kontext einer geschäftlichen Handlung, die eine positive oder keine Umweltauswirkung, eine geringere Umweltschädlichkeit als andere oder eine Verbesserung im Laufe der Zeit angibt; dazu können auch Bilder, Symbole, Markennamen und Produktbezeichnungen gehören. [^5]",
    "Eine Umweltaussage gilt nicht als allgemein, wenn ihre Spezifizierung klar und in hervorgehobener Weise auf demselben Medium angegeben ist; für spezifische Aussagen gelten laut Erwägungsgrund 9 der Richtlinie (EU) 2024/825 die übrigen Vorschriften der Richtlinie 2005/29/EG über unlautere Geschäftspraktiken weiter. [^5,6]",
    "Allgemeine Umweltaussagen sind gegenüber Verbrauchern unzulässig, wenn keine zugrunde liegende anerkannte hervorragende Umweltleistung nachgewiesen werden kann. [^2]",
    "Auf Kompensation gestützte Aussagen über neutrale, verringerte oder positive Treibhausgas-Auswirkungen eines Produkts sind gegenüber Verbrauchern stets unzulässig. [^2]",
    "Eine Umweltaussage gegenüber Verbrauchern über künftige Umweltleistungen ist nach § 5 Abs. 3 Nr. 4 UWG irreführend, wenn sie nicht auf klaren, objektiven, öffentlich einsehbaren und überprüfbaren Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan beruht. [^3]"
  ],
  "sections": [
    {
      "id": "schritt-1-umweltaussagen-erfassen",
      "heading": "Schritt 1: Umweltaussagen erfassen",
      "paragraphs": [
        "Als Umweltaussage gilt nach § 2 Abs. 2 Nr. 5 UWG jede rechtlich nicht verpflichtende Aussage oder Darstellung im Kontext einer geschäftlichen Handlung, die ausdrücklich oder stillschweigend angibt, dass ein Produkt, eine Produktkategorie, eine Marke oder ein Unternehmer eine positive oder keine Auswirkung auf die Umwelt hat, weniger schädlich für die Umwelt ist als andere oder dass seine Umweltauswirkung im Laufe der Zeit verbessert wurde. [^5] Das können auch Bilder, grafische Elemente und Symbole wie Etiketten, Markennamen, Firmennamen oder Produktbezeichnungen sein. [^5] Laut Erwägungsgrund 9 der Richtlinie (EU) 2024/825 könnte zudem eine schriftliche oder mündliche Aussage in Kombination mit Farben oder Bildern eine allgemeine Umweltaussage darstellen. [^6]",
        "Für die Erfassung bietet sich eine Liste der Seitentypen an, auf denen solche Aussagen stehen können, zum Beispiel:"
      ],
      "bullets": [
        "Startseite, Produkt- und Kategorieseiten, Landingpages",
        "Online-Shop mit Produktbeschreibungen und Produktnamen",
        "Unternehmensseiten wie „Über uns“ oder Nachhaltigkeitsseiten",
        "Blog- und Ratgeberbeiträge",
        "PDF-Dokumente wie Nachhaltigkeits- oder Geschäftsberichte",
        "Logos, Siegel, Badges und Symbole in Bildern und Grafiken"
      ]
    },
    {
      "id": "schritt-2-allgemein-oder-spezifisch",
      "heading": "Schritt 2: Ist die Aussage allgemein oder spezifisch?",
      "paragraphs": [
        "Eine allgemeine Umweltaussage ist nach § 2 Abs. 2 Nr. 1 UWG eine schriftlich oder mündlich, auch über audiovisuelle Medien, getätigte Umweltaussage, die nicht auf einem Nachhaltigkeitssiegel steht und deren Spezifizierung nicht klar und in hervorgehobener Weise auf demselben Medium angegeben ist. [^5] Laut Erwägungsgrund 9 gilt eine Aussage nicht als allgemein, wenn ihre Spezifizierung auf demselben Medium klar und hervorgehoben angegeben ist, beispielsweise auf der Produktverpackung oder der Online-Verkaufsoberfläche. [^6]",
        "Als Beispiele allgemeiner Umweltaussagen nennt die Richtlinie unter anderem „umweltfreundlich“, „umweltschonend“, „grün“, „naturfreundlich“, „ökologisch“, „umweltgerecht“, „klimafreundlich“, „umweltverträglich“, „CO₂-freundlich“, „energieeffizient“, „biologisch abbaubar“ und „biobasiert“. [^6] Als spezifisch nennt sie etwa die Angabe, dass die gesamte für die Herstellung von Verpackungen verwendete Energie aus erneuerbaren Quellen stammt, im Unterschied zu „klimafreundliche Verpackungen“. [^6] Für spezifische Aussagen gelten laut Erwägungsgrund 9 die übrigen Bestimmungen der Richtlinie 2005/29/EG über unlautere Geschäftspraktiken weiter. [^6]"
      ],
      "bullets": [
        "Prüffrage: Steht die Spezifizierung klar und hervorgehoben auf demselben Medium wie die Aussage, etwa auf derselben Online-Verkaufsoberfläche? [^5,6]"
      ]
    },
    {
      "id": "schritt-3-nachweis-umweltleistung",
      "heading": "Schritt 3: Liegt für allgemeine Aussagen ein Nachweis vor?",
      "paragraphs": [
        "Nach Nr. 4a des UWG-Anhangs ist eine allgemeine Umweltaussage gegenüber Verbrauchern unzulässig, wenn der Unternehmer keine ihr zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann. [^2] Eine anerkannte hervorragende Umweltleistung ist nach § 2 Abs. 2 Nr. 2 UWG eine Umweltleistung im Einklang mit a) der Verordnung (EG) Nr. 66/2010, b) in den EU-Mitgliedstaaten offiziell anerkannten nationalen oder regionalen Umweltkennzeichenregelungen nach DIN EN ISO 14024 Typ I (Ausgabe Juni 2018) oder c) Umwelthöchstleistungen nach sonstigem geltenden Unionsrecht. [^5]",
        "Laut Erwägungsgrund 10 sollte sich die anerkannte hervorragende Umweltleistung auf die gesamte Aussage beziehen. [^6] Für Begriffe wie „nachhaltig“, „bewusst“ oder „verantwortungsbewusst“ sieht Erwägungsgrund 10 vor, dass sie nicht allein auf eine anerkannte hervorragende Umweltleistung gestützt werden sollen, weil sie sich auch auf andere, etwa soziale Merkmale beziehen. [^6]"
      ],
      "bullets": [
        "Prüffrage: Lässt sich für jede allgemeine Umweltaussage eine ihr zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen? Bezieht sich diese Leistung, wie es Erwägungsgrund 10 vorsieht, auf die gesamte Aussage? [^2,6]"
      ]
    },
    {
      "id": "schritt-4-reichweite",
      "heading": "Schritt 4: Passt die Reichweite der Aussage?",
      "paragraphs": [
        "Nach Nr. 4b des UWG-Anhangs ist gegenüber Verbrauchern eine Umweltaussage zum gesamten Produkt oder zur gesamten Geschäftstätigkeit unzulässig, wenn sie sich nur auf einen bestimmten Aspekt des Produkts oder eine bestimmte Aktivität der Geschäftstätigkeit bezieht. [^2]"
      ],
      "bullets": [
        "Prüffrage: Bezieht sich die Aussage auf das gesamte Produkt oder die gesamte Geschäftstätigkeit, obwohl sie nur für einen bestimmten Aspekt des Produkts oder eine bestimmte Aktivität der Geschäftstätigkeit gilt? [^2]"
      ]
    },
    {
      "id": "schritt-5-klimaaussagen",
      "heading": "Schritt 5: Stützt sich eine Klimaaussage auf Kompensation?",
      "paragraphs": [
        "Nach Nr. 4c des UWG-Anhangs ist gegenüber Verbrauchern eine Aussage unzulässig, die sich auf die Kompensation von Treibhausgasemissionen gründet und nach der ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat. [^2] Als Beispiele solcher Aussagen nennt Erwägungsgrund 12 der Richtlinie „klimaneutral“, „zertifiziert CO₂-neutral“, „CO₂-positiv“, „mit Klimaausgleich“, „klimaschonend“ und „mit reduziertem CO₂-Fußabdruck“. [^6]",
        "Zulässig sollen solche Aussagen laut Erwägungsgrund 12 nur sein, wenn sie auf den tatsächlichen Auswirkungen im Lebenszyklus des Produkts beruhen und nicht auf Kompensation außerhalb seiner Wertschöpfungskette. [^6] Werbung von Unternehmen für ihre Investitionen in Umweltinitiativen soll das Verbot laut Erwägungsgrund 12 nicht ausschließen, sofern die Information nicht irreführend ist und dem Unionsrecht genügt. [^6]",
        "Die Rechtsprechung des Bundesgerichtshofs zu „klimaneutral“ beschreibt die Seite [Klimaneutral werben verboten?](/empco-audit/klimaneutral-werben-verboten/).",
        "Nr. 4c nennt nach ihrem Wortlaut ein Produkt. [^2] Umweltaussagen können nach § 2 Abs. 2 Nr. 5 UWG aber auch Aussagen über einen Unternehmer sein. [^5]"
      ],
      "bullets": [
        "Prüffrage: Schreibt die Aussage einem Produkt neutrale, verringerte oder positive Treibhausgas-Auswirkungen zu, und beruht das auf Kompensation? [^2]",
        "Prüffrage: Sind auch Klimaaussagen über das Unternehmen erfasst und anhand der übrigen Prüfschritte geprüft? [^5]"
      ]
    },
    {
      "id": "schritt-6-siegel",
      "heading": "Schritt 6: Beruhen Siegel auf einem Zertifizierungssystem?",
      "paragraphs": [
        "Nach Nr. 2a des UWG-Anhangs ist gegenüber Verbrauchern das Anbringen eines Nachhaltigkeitssiegels unzulässig, das weder auf einem Zertifizierungssystem beruht noch von staatlichen Stellen festgesetzt wurde. [^2] Ein Zertifizierungssystem ist nach § 2 Abs. 2 Nr. 6 UWG ein System der Überprüfung durch Dritte, das bestätigt, dass ein Produkt, ein Verfahren oder eine Geschäftstätigkeit bestimmte Anforderungen erfüllt. [^5] Es ermöglicht die Verwendung eines Nachhaltigkeitssiegels und hat öffentlich einsehbare Bedingungen; zusätzlich muss es weitere gesetzliche Kriterien erfüllen. [^5] Dazu gehört, dass die Überwachung der Einhaltung einem objektiven Verfahren unterliegt und von einem Dritten durchgeführt wird, dessen Kompetenz und Unabhängigkeit vom Systeminhaber und vom Unternehmer auf internationalen, unionsweiten oder mitgliedstaatlichen Normen und Verfahren beruhen. [^5]"
      ],
      "bullets": [
        "Prüffrage: Beruht jedes verwendete Nachhaltigkeitssiegel auf einem Zertifizierungssystem im Sinne des § 2 Abs. 2 Nr. 6 UWG, oder wurde es von staatlichen Stellen festgesetzt? [^2,5]"
      ]
    },
    {
      "id": "schritt-7-zukunftsaussagen",
      "heading": "Schritt 7: Sind Aussagen über künftige Umweltleistungen hinterlegt?",
      "paragraphs": [
        "Eine Umweltaussage gegenüber Verbrauchern über die künftige Umweltleistung ist nach § 5 Abs. 3 Nr. 4 UWG irreführend, wenn sie nicht auf klaren, objektiven, öffentlich einsehbaren und überprüfbaren Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan beruht. [^3] Der Plan muss unter anderem messbare und zeitgebundene Ziele enthalten und regelmäßig von einem unabhängigen externen Sachverständigen überprüft werden, dessen Erkenntnisse Verbrauchern zur Verfügung gestellt werden. [^3]"
      ],
      "bullets": [
        "Prüffrage: Gibt es zu jeder Aussage über künftige Umweltleistungen einen solchen Umsetzungsplan mit externer Überprüfung? [^3]"
      ]
    },
    {
      "id": "checkliste-im-ueberblick",
      "heading": "Die Checkliste im Überblick",
      "paragraphs": [
        "Die Übersicht fasst die Prüfschritte dieser Seite und ihre Rechtsgrundlagen zusammen. Sie ist nicht abschließend und ersetzt keine rechtliche Bewertung im Einzelfall."
      ],
      "table": {
        "head": [
          "Prüffrage",
          "Grundlage"
        ],
        "rows": [
          [
            "Sind alle Umweltaussagen erfasst, einschließlich Bildern, Symbolen, Markennamen und Produktbezeichnungen?",
            "§ 2 Abs. 2 Nr. 5 UWG [^5]"
          ],
          [
            "Ist die Aussage allgemein, oder steht ihre Spezifizierung klar und hervorgehoben auf demselben Medium?",
            "§ 2 Abs. 2 Nr. 1 UWG, Erwägungsgrund 9 [^5,6]"
          ],
          [
            "Kann für allgemeine Aussagen eine ihnen zugrunde liegende anerkannte hervorragende Umweltleistung nachgewiesen werden?",
            "Anhang Nr. 4a, § 2 Abs. 2 Nr. 2 UWG [^2,5]"
          ],
          [
            "Gilt eine Aussage zum gesamten Produkt oder zur gesamten Geschäftstätigkeit nur für einen Aspekt oder eine Aktivität?",
            "Anhang Nr. 4b UWG [^2]"
          ],
          [
            "Stützt sich eine Klimaaussage zu einem Produkt auf Kompensation?",
            "Anhang Nr. 4c UWG, Erwägungsgrund 12 [^2,6]"
          ],
          [
            "Beruht jedes Siegel auf einem Zertifizierungssystem oder auf staatlicher Festsetzung?",
            "Anhang Nr. 2a, § 2 Abs. 2 Nr. 6 UWG [^2,5]"
          ],
          [
            "Beruhen Aussagen über künftige Umweltleistungen auf klaren, objektiven, öffentlich einsehbaren und überprüfbaren Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan mit regelmäßiger externer Überprüfung?",
            "§ 5 Abs. 3 Nr. 4 UWG [^3]"
          ]
        ]
      }
    },
    {
      "id": "rechtsfolgen-bei-verstoessen",
      "heading": "Ansprüche bei Verstößen",
      "paragraphs": [
        "Wer eine nach § 3 UWG unzulässige geschäftliche Handlung vornimmt, kann nach § 8 Abs. 1 UWG auf Beseitigung und bei Wiederholungsgefahr auf Unterlassung in Anspruch genommen werden. [^7] Vor einem gerichtlichen Verfahren sollen die Anspruchsberechtigten nach § 13 Abs. 1 UWG abmahnen. [^8] Wer vorsätzlich oder fahrlässig handelt, ist nach § 9 Abs. 1 UWG den Mitbewerbern zum Ersatz des daraus entstehenden Schadens verpflichtet; unter weiteren Voraussetzungen besteht nach § 9 Abs. 2 UWG auch ein Schadensersatzanspruch von Verbrauchern. [^9] Diese Aufzählung ist nicht abschließend. Einzelheiten stehen auf den Seiten [Greenwashing-Abmahnung](/empco-audit/abmahnung-greenwashing/) und [Greenwashing: Bußgelder und Verfahren](/empco-audit/greenwashing-strafe/)."
      ]
    },
    {
      "id": "empco-audit-von-icompetence",
      "heading": "Der EmpCo Audit von iCompetence",
      "paragraphs": [
        "Laut iCompetence ist der EmpCo Audit ein KI-gestütztes Werkzeug, das zu jedem Befund Zitat, Fundstelle und Regelverweis nennt. [^10] Er identifiziert nach Angaben von iCompetence kritische Aussagen mit Fundstelle und Regelverweis und liefert eine priorisierte Liste, auf der die juristische Letztprüfung gezielt aufsetzt. [^10] Laut iCompetence ist der EmpCo Audit eine erste technische Bestandsaufnahme und ersetzt keine qualifizierte Rechtsberatung. [^10] Für die finale rechtliche Bewertung empfiehlt iCompetence, die Ergebnisse mit der Rechtsabteilung oder einer Rechtsanwältin bzw. einem Rechtsanwalt zu besprechen. [^10]"
      ]
    }
  ],
  "faqTitle": "Häufige Fragen zur EmpCo-Checkliste",
  "faq": [
    {
      "q": "Welche Prüfpunkte enthält diese EmpCo-Checkliste?",
      "a": "Die Prüfpunkte dieser Checkliste folgen unter anderem aus den Verboten im Anhang des UWG, die gegenüber Verbrauchern gelten: allgemeine Umweltaussagen ohne Nachweis einer zugrunde liegenden anerkannten hervorragenden Umweltleistung (Nr. 4a), Aussagen mit zu großer Reichweite (Nr. 4b), auf Kompensation gestützte Klimaaussagen zu Produkten (Nr. 4c) und Nachhaltigkeitssiegel ohne Zertifizierungssystem oder staatliche Festsetzung (Nr. 2a). [^2] Hinzu kommt § 5 Abs. 3 Nr. 4 UWG für Umweltaussagen gegenüber Verbrauchern über künftige Umweltleistungen. [^3] Die Checkliste ist nicht abschließend; daneben gelten unter anderem § 5 Abs. 1, Abs. 2 Nr. 1 und Abs. 3 Nr. 3 UWG. [^3]"
    },
    {
      "q": "Können Bilder, Logos und Produktnamen eine Umweltaussage sein?",
      "a": "Ja. Nach § 2 Abs. 2 Nr. 5 UWG können auch Bilder, grafische Elemente und Symbole wie Etiketten, Markennamen, Firmennamen oder Produktbezeichnungen eine Umweltaussage sein, wenn sie rechtlich nicht verpflichtend sind und im Kontext einer geschäftlichen Handlung ausdrücklich oder stillschweigend eine positive oder keine Auswirkung auf die Umwelt, eine geringere Umweltschädlichkeit als andere oder eine Verbesserung im Laufe der Zeit angeben. [^5] Laut Erwägungsgrund 9 der Richtlinie könnte auch eine schriftliche Aussage in Kombination mit Farben oder Bildern eine allgemeine Umweltaussage darstellen. [^6]"
    },
    {
      "q": "Wann ist eine Umweltaussage spezifisch genug?",
      "a": "Laut Erwägungsgrund 9 der Richtlinie gilt eine Umweltaussage nicht als allgemein, wenn ihre Spezifizierung auf demselben Medium klar und in hervorgehobener Weise angegeben ist, etwa auf der Produktverpackung oder der Online-Verkaufsoberfläche. [^6] Als Beispiel nennt die Richtlinie die Angabe, dass die gesamte für die Herstellung von Verpackungen verwendete Energie aus erneuerbaren Quellen stammt, im Unterschied zu „klimafreundliche Verpackungen“. [^6] Für spezifische Aussagen gelten die übrigen Bestimmungen der Richtlinie 2005/29/EG über unlautere Geschäftspraktiken weiter. [^6]"
    },
    {
      "q": "Gelten die Regeln auch für Werbung gegenüber Geschäftskunden?",
      "a": "Das hängt von der Vorschrift ab. Die Verbote im Anhang des UWG gelten nach § 3 Abs. 3 UWG für geschäftliche Handlungen gegenüber Verbrauchern; auch § 5 Abs. 3 Nr. 4 UWG betrifft Umweltaussagen gegenüber Verbrauchern. [^3,4] Das allgemeine Irreführungsverbot nach § 5 Abs. 1 UWG erfasst dagegen irreführende geschäftliche Handlungen, die geeignet sind, Verbraucher oder sonstige Marktteilnehmer zu einer geschäftlichen Entscheidung zu veranlassen, die sie andernfalls nicht getroffen hätten. [^3] Im Verfahren des Bundesgerichtshofs zu „klimaneutral“ (I ZR 98/23) ging es um Werbung in einer Fachzeitung, deren Leser den Begriff nach den Feststellungen nicht anders als Verbraucher verstehen konnten. [^11]"
    },
    {
      "q": "Ersetzt der EmpCo Audit die rechtliche Prüfung?",
      "a": "Nein. Der EmpCo Audit ist laut iCompetence eine erste technische Bestandsaufnahme und ersetzt keine qualifizierte Rechtsberatung. [^10] Nach Angaben von iCompetence liefert er eine priorisierte Liste kritischer Aussagen mit Fundstelle und Regelverweis, auf der die juristische Letztprüfung gezielt aufsetzt. [^10] Für die finale rechtliche Bewertung empfiehlt iCompetence, die Ergebnisse mit der Rechtsabteilung oder einer Rechtsanwältin bzw. einem Rechtsanwalt zu besprechen. [^10]"
    },
    {
      "q": "Welche Ansprüche bestehen, wenn eine Umweltaussage gegen die Regeln verstößt?",
      "a": "Wer eine nach § 3 UWG unzulässige geschäftliche Handlung vornimmt, kann nach § 8 Abs. 1 UWG auf Beseitigung und bei Wiederholungsgefahr auf Unterlassung in Anspruch genommen werden. [^7] Vor einem gerichtlichen Verfahren sollen die Anspruchsberechtigten nach § 13 Abs. 1 UWG abmahnen und Gelegenheit geben, den Streit durch eine mit einer angemessenen Vertragsstrafe bewehrte Unterlassungsverpflichtung beizulegen. [^8] Wer vorsätzlich oder fahrlässig handelt, ist nach § 9 Abs. 1 UWG den Mitbewerbern zum Ersatz des daraus entstehenden Schadens verpflichtet; unter weiteren Voraussetzungen besteht nach § 9 Abs. 2 UWG auch ein Schadensersatzanspruch von Verbrauchern. [^9] Weitere Rechtsfolgen beschreibt die Seite [Greenwashing: Bußgelder und Verfahren](/empco-audit/greenwashing-strafe/)."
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
      "label": "Green Claims formulieren: Anforderungen und Beispiele",
      "route": "/empco-audit/green-claims-formulieren/"
    },
    {
      "label": "Greenwashing-Abmahnung: Ablauf und Kosten",
      "route": "/empco-audit/abmahnung-greenwashing/"
    },
    {
      "label": "Greenwashing: Bußgelder und Verfahren",
      "route": "/empco-audit/greenwashing-strafe/"
    }
  ],
  "cta": {
    "headline": "Informationen zum EmpCo Audit",
    "button": "Zum EmpCo Audit",
    "route": "/empco-audit/"
  },
  "navCta": {
    "label": "Kostenlose Probeseite anfordern",
    "shortLabel": "Probeseite anfordern",
    "route": "/empco-audit/#form"
  },
  "ctaIdPrefix": "empco_checkliste",
  "sources": [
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
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 5 Irreführende geschäftliche Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__5.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 3 Verbot unlauterer geschäftlicher Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__3.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 2 Begriffsbestimmungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__2.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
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
      "title": "EmpCo Audit & Check: Website auf Greenwashing prüfen",
      "url": "https://icompetence.de/de/empco-audit/",
      "publisher": "iCompetence",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Bundesgerichtshof entscheidet zur Zulässigkeit von Werbung mit dem Begriff „klimaneutral“ (Pressemitteilung Nr. 138/2024)",
      "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2024/2024138.html",
      "publisher": "Bundesgerichtshof",
      "published": "2024-06-27",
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
