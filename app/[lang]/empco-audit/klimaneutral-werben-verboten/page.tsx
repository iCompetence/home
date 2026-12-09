import type { Metadata } from 'next'
import ContentArticleLavender from '@/components/lavender/ContentArticleLavender'
import { articleNode, toPlainText, type ContentArticleContent } from '@/lib/content-article'
import { pageMetadata, toLang } from '@/lib/i18n-meta'
import { JsonLd, faqPage, pageGraph } from '@/lib/structured-data'

// Guide page "klimaneutral" (iCompetence Content-Tool, projects/empco-audit/pages/klimaneutral).
// Generated from page.yaml + claims.yaml by tools/build_site_pages.py – do not edit by hand.
// Every [^n] references the source of a verified claim. German only.
// Primary keyword: "klimaneutral werben verboten"

const meta = {
  title: "Klimaneutral werben verboten? Regeln nach UWG | iCompetence",
  description: "Was gegenüber Verbrauchern seit dem 27.09.2026 für Umweltwerbung gilt: „klimaneutral“ durch Kompensation, allgemeine Begriffe, Siegel. Mit Quellen.",
}

const content: ContentArticleContent = {
  "route": "empco-audit/klimaneutral-werben-verboten",
  "title": "Klimaneutral werben verboten? Was nach UWG und EmpCo-Richtlinie gilt",
  "kicker": "Ratgeber",
  "pillar": {
    "label": "EmpCo Audit",
    "route": "/empco-audit/"
  },
  "intro": [
    "**Mit „klimaneutral“ für ein Produkt zu werben, ist gegenüber Verbrauchern verboten, wenn die Aussage auf der Kompensation von Treibhausgasemissionen beruht.** [^1,2] Das Verbot steht in Nr. 4c des Anhangs zum Gesetz gegen den unlauteren Wettbewerb (UWG) und gilt seit dem 27. September 2026. [^2,3]",
    "Das „Dritte Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb“ wurde im Februar 2026 verkündet und dient der Umsetzung der Richtlinie (EU) 2024/825 (EmpCo-Richtlinie). [^3,4] Diese Seite fasst die seit dem 27. September 2026 geltenden Verbote für Umweltaussagen und Siegel sowie das Urteil des Bundesgerichtshofs (BGH) von 2024 zu „klimaneutral“ zusammen. [^2,3,5] Sie ersetzt keine Rechtsberatung."
  ],
  "keyFacts": [
    "Das Dritte Gesetz zur Änderung des UWG ist im Wesentlichen am 27. September 2026 in Kraft getreten. [^3,4]",
    "Auf Kompensation gestützte Aussagen wie „klimaneutral“, nach denen ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat, sind gegenüber Verbrauchern nach Nr. 4c des UWG-Anhangs stets unzulässig. [^1,2]",
    "Allgemeine Umweltaussagen wie „umweltfreundlich“ oder „grün“ sind gegenüber Verbrauchern nach Nr. 4a unzulässig, wenn keine anerkannte hervorragende Umweltleistung nachgewiesen werden kann. [^1,2]",
    "Das Anbringen eines Nachhaltigkeitssiegels ohne Zertifizierungssystem und ohne staatliche Festsetzung ist gegenüber Verbrauchern nach Nr. 2a unzulässig. [^2]",
    "Der BGH hat am 27. Juni 2024 auf Grundlage von § 5 Abs. 1 UWG in der damals geltenden Fassung entschieden, dass ein mehrdeutiger umweltbezogener Begriff wie „klimaneutral“ regelmäßig in der Werbung selbst erläutert werden muss. [^3,5] Für Aussagen wie „klimaneutral“, die sich für ein Produkt auf Kompensation stützen, gilt gegenüber Verbrauchern seit dem 27. September 2026 Nr. 4c: Sie sind stets unzulässig, auch mit Erläuterung. [^1,2,3]"
  ],
  "sections": [
    {
      "id": "verbotene-umweltaussagen",
      "heading": "Welche Umweltaussagen das UWG verbietet",
      "paragraphs": [
        "Der Anhang des UWG listet geschäftliche Handlungen auf, die gegenüber Verbrauchern stets unzulässig sind. [^2] Als Umweltaussage gilt nach § 2 Abs. 2 Nr. 5 UWG jede rechtlich nicht verpflichtende Aussage oder Darstellung im Kontext einer geschäftlichen Handlung, die ausdrücklich oder stillschweigend angibt, dass ein Produkt, eine Produktkategorie, eine Marke oder ein Unternehmer eine positive oder keine Auswirkung auf die Umwelt hat oder weniger schädlich für die Umwelt ist als andere. [^6] Ebenso gilt die Angabe als Umweltaussage, dass die Umweltauswirkung im Laufe der Zeit verbessert wurde. [^6] Das können neben Texten auch Bilder, grafische Elemente und Symbole wie Etiketten, Markennamen, Firmennamen oder Produktbezeichnungen sein. [^6] Für Umweltaussagen und Nachhaltigkeitssiegel enthält der Anhang unter anderem diese Verbote:"
      ],
      "bullets": [
        "Nr. 4a: allgemeine Umweltaussagen, wenn der Unternehmer keine zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann. [^2]",
        "Nr. 4b: Umweltaussagen zum gesamten Produkt oder zur gesamten Geschäftstätigkeit, die sich nur auf einen bestimmten Aspekt oder eine bestimmte Aktivität beziehen. [^2]",
        "Nr. 4c: Aussagen, die sich auf die Kompensation von Treibhausgasemissionen gründen und nach denen ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat. [^2]",
        "Nr. 2a: Nachhaltigkeitssiegel, die weder auf einem Zertifizierungssystem beruhen noch von staatlichen Stellen festgesetzt wurden. [^2]"
      ]
    },
    {
      "id": "klimaneutral-kompensation",
      "heading": "„Klimaneutral“ durch Kompensation: das Verbot im UWG-Anhang",
      "paragraphs": [
        "Nr. 4c erfasst Aussagen, nach denen ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat, wenn sich die Aussage auf Kompensation gründet. [^2] Produkt meint laut Erwägungsgrund 12 der Richtlinie eine Ware oder eine Dienstleistung. [^1] Als Beispiele nennt die Richtlinie dort „klimaneutral“, „zertifiziert CO₂-neutral“, „CO₂-positiv“, „mit Klimaausgleich“, „klimaschonend“ und „mit reduziertem CO₂-Fußabdruck“. [^1] Für Umweltaussagen zur gesamten Geschäftstätigkeit gilt unter anderem Nr. 4b des UWG-Anhangs. [^2]",
        "Zulässig sollen solche Aussagen laut Erwägungsgrund 12 nur sein, wenn sie auf den tatsächlichen Auswirkungen im Lebenszyklus des Produkts beruhen und nicht auf Kompensation außerhalb seiner Wertschöpfungskette. [^1] Auch dann gilt das Irreführungsverbot nach § 5 Abs. 1 UWG. [^7]"
      ]
    },
    {
      "id": "bgh-urteil-klimaneutral",
      "heading": "Was der Bundesgerichtshof zu „klimaneutral“ entschieden hat",
      "paragraphs": [
        "Der Bundesgerichtshof (BGH) hat mit Urteil vom 27. Juni 2024 (I ZR 98/23) entschieden, dass Werbung mit einem mehrdeutigen umweltbezogenen Begriff wie „klimaneutral“ regelmäßig nur zulässig ist, wenn in der Werbung selbst erläutert wird, welche konkrete Bedeutung der Begriff hat. [^5] Für diese Erläuterung reichen aufklärende Hinweise außerhalb der umweltbezogenen Werbung nach dem Urteil nicht aus. [^5] Die Werbung war in einer Fachzeitung der Lebensmittelbranche erschienen. [^5]",
        "Erforderlich war die Erläuterung laut BGH insbesondere, weil Reduktion und Kompensation von CO₂-Emissionen keine gleichwertigen Maßnahmen zur Herstellung von Klimaneutralität sind und die Reduktion unter dem Gesichtspunkt des Klimaschutzes vorrangig ist. [^5] Das Gericht stufte die Werbung als irreführend im Sinne von § 5 Abs. 1 UWG in der damals geltenden Fassung ein; das Urteil erging vor Inkrafttreten der neuen Verbote im UWG-Anhang. [^3,5] § 5 Abs. 1 UWG erfasst irreführende geschäftliche Handlungen gegenüber Verbrauchern und sonstigen Marktteilnehmern. [^7]",
        "Für Produktwerbung gegenüber Verbrauchern ändert eine solche Erläuterung seit dem 27. September 2026 nichts am Verbot nach Nr. 4c des UWG-Anhangs: Eine auf Kompensation gestützte Aussage, nach der ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat, ist danach stets unzulässig, auch wenn sie erläutert wird. [^1,2,3]"
      ]
    },
    {
      "id": "allgemeine-umweltaussagen",
      "heading": "Allgemeine Umweltaussagen: welche Begriffe betroffen sind",
      "paragraphs": [
        "Eine allgemeine Umweltaussage ist nach § 2 Abs. 2 Nr. 1 UWG eine schriftlich oder mündlich, auch über audiovisuelle Medien, getätigte Umweltaussage, die nicht auf einem Nachhaltigkeitssiegel steht und deren Spezifizierung nicht klar und in hervorgehobener Weise auf demselben Medium angegeben ist. [^6] Als Beispiele nennt die Richtlinie in Erwägungsgrund 9 unter anderem „umweltfreundlich“, „umweltschonend“, „grün“, „naturfreundlich“, „ökologisch“, „umweltgerecht“, „klimafreundlich“, „umweltverträglich“, „CO₂-freundlich“, „energieeffizient“, „biologisch abbaubar“ und „biobasiert“. [^1]",
        "Solche Aussagen sind gegenüber Verbrauchern nach Nr. 4a des UWG-Anhangs unzulässig, wenn der Unternehmer keine zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann. [^2] Eine anerkannte hervorragende Umweltleistung ist nach § 2 Abs. 2 Nr. 2 UWG eine Umweltleistung im Einklang mit der Verordnung (EG) Nr. 66/2010 über das EU-Umweltzeichen, mit nationalen oder regionalen Umweltkennzeichenregelungen nach DIN EN ISO 14024 Typ I, Ausgabe Juni 2018, die in den Mitgliedstaaten der Europäischen Union offiziell anerkannt sind, oder mit Umwelthöchstleistungen nach sonstigem geltenden Unionsrecht. [^1,6]",
        "Begriffe wie „nachhaltig“, „bewusst“ oder „verantwortungsbewusst“ sollen laut Erwägungsgrund 10 nicht allein auf eine anerkannte hervorragende Umweltleistung gestützt werden, weil sie sich auch auf andere, etwa soziale Merkmale beziehen. [^1]"
      ]
    },
    {
      "id": "nachhaltigkeitssiegel",
      "heading": "Nachhaltigkeitssiegel: Zertifizierungssystem oder staatliche Festsetzung",
      "paragraphs": [
        "Nachhaltigkeitssiegel sind nach § 2 Abs. 2 Nr. 4 UWG freiwillige Vertrauenssiegel, Gütezeichen oder Ähnliches, die ökologische oder soziale Merkmale oder beides hervorheben sollen; verpflichtende Kennzeichnungen sind ausgenommen. [^6] Nach Nr. 2a des UWG-Anhangs ist gegenüber Verbrauchern das Anbringen eines Nachhaltigkeitssiegels unzulässig, das weder auf einem Zertifizierungssystem beruht noch von staatlichen Stellen festgesetzt wurde. [^2] Ein Zertifizierungssystem ist nach § 2 Abs. 2 Nr. 6 UWG ein System der Überprüfung durch Dritte, das bestätigt, dass ein Produkt, ein Verfahren oder eine Geschäftstätigkeit bestimmte Anforderungen erfüllt, die Verwendung eines Nachhaltigkeitssiegels ermöglicht und öffentlich einsehbare Bedingungen hat. [^6]",
        "Ein Zertifizierungssystem muss zusätzlich weitere gesetzliche Kriterien erfüllen. [^6] Dazu gehört, dass die Überwachung der Einhaltung einem objektiven Verfahren unterliegt und von einem Dritten durchgeführt wird, dessen Kompetenz und Unabhängigkeit vom Systeminhaber und vom Unternehmer auf internationalen, unionsweiten oder mitgliedstaatlichen Normen und Verfahren beruhen. [^6]"
      ]
    },
    {
      "id": "kuenftige-umweltleistung",
      "heading": "Aussagen über künftige Umweltleistungen",
      "paragraphs": [
        "Eine Umweltaussage gegenüber Verbrauchern über die künftige Umweltleistung ist nach § 5 Abs. 3 Nr. 4 UWG irreführend, wenn sie nicht auf klaren, objektiven, öffentlich einsehbaren und überprüfbaren Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan beruht. [^7] Der Umsetzungsplan muss unter anderem messbare und zeitgebundene Ziele enthalten und regelmäßig von einem unabhängigen externen Sachverständigen überprüft werden, dessen Erkenntnisse Verbrauchern zur Verfügung gestellt werden. [^7]"
      ]
    },
    {
      "id": "rechtsrahmen",
      "heading": "Rechtsrahmen und Daten",
      "bullets": [
        "Richtlinie (EU) 2024/825: Umsetzung durch die Mitgliedstaaten bis zum 27. März 2026, Anwendung ab dem 27. September 2026. [^1]",
        "Deutsche Umsetzung: Drittes Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb, Bundesgesetzblatt (BGBl.) 2026 I Nr. 43 vom 19.02.2026, im Wesentlichen in Kraft seit dem 27. September 2026. [^3,4]"
      ]
    },
    {
      "id": "bestehende-aussagen-pruefen",
      "heading": "Bestehende Umweltaussagen prüfen",
      "paragraphs": [
        "Aus den Verboten ergeben sich Prüfschritte für bestehende Werbung, Verpackungen und Websites, die sich an Verbraucher richten:"
      ],
      "bullets": [
        "Umweltaussagen vollständig erfassen, einschließlich Bildern, Symbolen, Siegeln, Markennamen und Produktbezeichnungen. [^6]",
        "Auf Kompensation gestützte Aussagen markieren, nach denen ein Produkt (Ware oder Dienstleistung) hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen hat, etwa „klimaneutral“ oder „mit Klimaausgleich“; gegenüber Verbrauchern macht eine Erläuterung sie nicht zulässig. [^1,2]",
        "Für allgemeine Umweltaussagen den Nachweis einer anerkannten hervorragenden Umweltleistung prüfen oder die Aussage auf demselben Medium klar und hervorgehoben spezifizieren. [^2,6] Auch spezifische Aussagen unterliegen weiter etwa Nr. 4b des UWG-Anhangs und § 5 Abs. 1 UWG. [^1,2,7]",
        "Siegel daraufhin prüfen, ob sie auf einem Zertifizierungssystem beruhen oder staatlich festgesetzt sind. [^2]",
        "Umweltaussagen über künftige Umweltleistungen daraufhin prüfen, ob ihnen ein detaillierter und realistischer Umsetzungsplan nach § 5 Abs. 3 Nr. 4 UWG mit messbaren und zeitgebundenen Zielen zugrunde liegt, der regelmäßig von einem unabhängigen externen Sachverständigen überprüft wird. [^7]"
      ]
    }
  ],
  "faqTitle": "Häufige Fragen zu „klimaneutral“ und verbotenen Umweltaussagen",
  "faq": [
    {
      "q": "Darf man noch mit „klimaneutral“ werben?",
      "a": "Für Produkte gegenüber Verbrauchern nicht, wenn die Aussage auf der Kompensation von Treibhausgasemissionen beruht: Das ist nach Nr. 4c des UWG-Anhangs stets unzulässig, auch mit Erläuterung. [^1,2] Zulässig sollen solche Aussagen laut Erwägungsgrund 12 der Richtlinie nur sein, wenn sie auf den tatsächlichen Auswirkungen im Lebenszyklus des Produkts beruhen und nicht auf Kompensation außerhalb seiner Wertschöpfungskette. [^1] Bereits 2024 hatte der Bundesgerichtshof auf Grundlage von § 5 Abs. 1 UWG in der damals geltenden Fassung entschieden, dass ein mehrdeutiger umweltbezogener Begriff wie „klimaneutral“ regelmäßig in der Werbung selbst erläutert werden muss; das Urteil betraf eine Anzeige in einer Fachzeitung. [^5]"
    },
    {
      "q": "Seit wann gelten die neuen Verbote für Umweltaussagen?",
      "a": "Die neuen Verbote gelten seit dem 27. September 2026, dem Tag, an dem das Dritte Gesetz zur Änderung des UWG im Wesentlichen in Kraft getreten ist. [^3,4] Die Richtlinie (EU) 2024/825 hatte den Mitgliedstaaten die Umsetzung bis zum 27. März 2026 und die Anwendung ab dem 27. September 2026 vorgegeben. [^1]"
    },
    {
      "q": "Welche Begriffe gelten als allgemeine Umweltaussagen?",
      "a": "Die Richtlinie nennt in Erwägungsgrund 9 unter anderem „umweltfreundlich“, „grün“, „ökologisch“, „klimafreundlich“, „energieeffizient“ und „biologisch abbaubar“. [^1] Eine allgemeine Umweltaussage liegt nach § 2 Abs. 2 Nr. 1 UWG vor, wenn eine schriftlich oder mündlich getätigte Umweltaussage nicht auf einem Nachhaltigkeitssiegel steht und ihre Spezifizierung nicht klar und in hervorgehobener Weise auf demselben Medium angegeben ist. [^6]"
    },
    {
      "q": "Ist das Wort „nachhaltig“ in der Werbung verboten?",
      "a": "Als allgemeine Umweltaussage gegenüber Verbrauchern ist „nachhaltig“ nach Nr. 4a des UWG-Anhangs unzulässig, wenn der Unternehmer keine zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann. [^2] Ein solcher Nachweis allein soll für Aussagen wie „nachhaltig“, „bewusst“ oder „verantwortungsbewusst“ laut Erwägungsgrund 10 der Richtlinie aber nicht genügen, weil sich diese Begriffe neben Umweltmerkmalen auch auf andere, etwa soziale Merkmale beziehen. [^1]"
    },
    {
      "q": "Welche Anforderungen gelten für Nachhaltigkeitssiegel?",
      "a": "Gegenüber Verbrauchern ist nach Nr. 2a des UWG-Anhangs das Anbringen eines Nachhaltigkeitssiegels unzulässig, das weder auf einem Zertifizierungssystem beruht noch von staatlichen Stellen festgesetzt wurde. [^2] Erfasst sind nach § 2 Abs. 2 Nr. 4 UWG freiwillige Siegel für ökologische oder soziale Merkmale oder beides. [^6]"
    },
    {
      "q": "Darf ein Unternehmen über seine Klimaschutzprojekte informieren?",
      "a": "Erwägungsgrund 12 der Richtlinie sieht vor, dass das Kompensationsverbot Unternehmen nicht daran hindern soll, für Investitionen in Umweltinitiativen, etwa in Projekte für Emissionsgutschriften, zu werben, sofern die Information nicht irreführend ist und dem Unionsrecht genügt. [^1] Gegenüber Verbrauchern unzulässig bleibt eine auf Kompensation gestützte Aussage, nach der ein Produkt hinsichtlich der Treibhausgasemissionen neutrale, verringerte oder positive Auswirkungen auf die Umwelt hat. [^2]"
    },
    {
      "q": "Welche Anforderungen gelten für Klimaziele in der Werbung?",
      "a": "Eine Umweltaussage gegenüber Verbrauchern über die künftige Umweltleistung braucht nach § 5 Abs. 3 Nr. 4 UWG klare, objektive, öffentlich einsehbare und überprüfbare Verpflichtungen in einem detaillierten und realistischen Umsetzungsplan. [^7] Der Plan muss unter anderem messbare und zeitgebundene Ziele enthalten und regelmäßig von einem unabhängigen externen Sachverständigen überprüft werden. [^7]"
    }
  ],
  "relatedTitle": "Weiterlesen",
  "related": [
    {
      "label": "EmpCo Audit: Website auf Greenwashing prüfen",
      "route": "/empco-audit/"
    },
    {
      "label": "Green Claims formulieren: Anforderungen und Beispiele",
      "route": "/empco-audit/green-claims-formulieren/"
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
    "headline": "Umweltaussagen auf der eigenen Website prüfen",
    "button": "Zum EmpCo Audit",
    "route": "/empco-audit/"
  },
  "navCta": {
    "label": "Kostenlose Probeseite anfordern",
    "shortLabel": "Probeseite anfordern",
    "route": "/empco-audit/#form"
  },
  "ctaIdPrefix": "empco_klimaneutral",
  "sources": [
    {
      "title": "Richtlinie (EU) 2024/825 des Europäischen Parlaments und des Rates vom 28. Februar 2024 (EmpCo)",
      "url": "http://publications.europa.eu/resource/cellar/1391c6b2-db63-11ee-b9d9-01aa75ed71a1.0004.03/DOC_1",
      "publisher": "Amtsblatt der Europäischen Union (Amt für Veröffentlichungen der EU)",
      "published": "2024-03-06",
      "retrieved": "2026-11-04"
    },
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
      "title": "Drittes Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb (BGBl. 2026 I Nr. 43)",
      "url": "https://www.recht.bund.de/bgbl/1/2026/43/VO.html",
      "publisher": "Bundesgesetzblatt (recht.bund.de)",
      "published": "2026-02-19",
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
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 2 Begriffsbestimmungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__2.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 5 Irreführende geschäftliche Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__5.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    }
  ],
  "published": "2026-11-04",
  "updated": "2026-11-04"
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
