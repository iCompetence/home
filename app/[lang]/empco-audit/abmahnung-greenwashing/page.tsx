import type { Metadata } from 'next'
import ContentArticleLavender from '@/components/lavender/ContentArticleLavender'
import { articleNode, toPlainText, type ContentArticleContent } from '@/lib/content-article'
import { pageMetadata, toLang } from '@/lib/i18n-meta'
import { JsonLd, faqPage, pageGraph } from '@/lib/structured-data'

// Guide page "abmahnung" (iCompetence Content-Tool, projects/empco-audit/pages/abmahnung).
// Generated from page.yaml + claims.yaml by tools/build_site_pages.py – do not edit by hand.
// Every [^n] references the source of a verified claim. German only.
// Primary keyword: "greenwashing abmahnung"

const meta = {
  title: "Greenwashing-Abmahnung: Ablauf, Kostenersatz | iCompetence",
  description: "Greenwashing-Abmahnung nach dem UWG: wer abmahnen darf, Pflichtangaben, Kostenersatz, Vertragsstrafe, Verjährung – mit Gesetzesquellen.",
}

const content: ContentArticleContent = {
  "route": "empco-audit/abmahnung-greenwashing",
  "title": "Greenwashing-Abmahnung: Ablauf, Kostenersatz und Fristen nach dem UWG",
  "kicker": "Überblick",
  "pillar": {
    "label": "EmpCo Audit",
    "route": "/empco-audit/"
  },
  "intro": [
    "**Bei einer Greenwashing-Abmahnung fordert ein nach dem Gesetz gegen den unlauteren Wettbewerb (UWG) Berechtigter, etwa ein Mitbewerber oder ein qualifizierter Verband, ein Unternehmen auf, eine aus seiner Sicht unzulässige Umweltaussage zu unterlassen.** [^1] Nach § 13 Abs. 1 UWG soll die Abmahnung einem gerichtlichen Verfahren vorausgehen und Gelegenheit geben, den Streit durch eine mit einer angemessenen Vertragsstrafe bewehrte Unterlassungsverpflichtung beizulegen. [^2]",
    "Seit dem 27. September 2026 enthält der Anhang des UWG neue Verbote für Umweltaussagen und Nachhaltigkeitssiegel gegenüber Verbrauchern. [^3,4] Diese Seite beschreibt, wer abmahnen darf, was eine Abmahnung enthalten muss, wie das Gesetz Kostenersatz und Vertragsstrafen regelt und welche Fristen gelten. Sie ersetzt keine Rechtsberatung im Einzelfall."
  ],
  "keyFacts": [
    "Die Ansprüche auf Beseitigung und Unterlassung stehen nach § 8 Abs. 3 UWG nur bestimmten Berechtigten zu. [^1] Dazu gehören Mitbewerber, die Waren oder Dienstleistungen in nicht unerheblichem Maße und nicht nur gelegentlich vertreiben oder nachfragen, sowie unter weiteren Voraussetzungen eingetragene Wirtschaftsverbände, qualifizierte Verbraucherverbände und Kammern im Rahmen ihrer Aufgaben. [^1]",
    "Eine Abmahnung muss nach § 13 Abs. 2 UWG unter anderem den Abmahnenden, seine Anspruchsberechtigung, die Höhe eines verlangten Aufwendungsersatzes und die Rechtsverletzung angeben. [^2]",
    "Soweit die Abmahnung berechtigt ist und den Anforderungen des § 13 Abs. 2 UWG entspricht, kann der Abmahnende Ersatz der erforderlichen Aufwendungen verlangen. [^2]",
    "Vertragsstrafen sind nach § 13a Abs. 3 UWG auf 1 000 Euro begrenzt, wenn der Verstoß die Interessen von Verbrauchern, Mitbewerbern und sonstigen Marktteilnehmern nur unerheblich beeinträchtigt und der Abgemahnte in der Regel weniger als 100 Mitarbeiter beschäftigt. [^5]",
    "Die Ansprüche aus § 8 UWG verjähren nach § 11 Abs. 1 UWG in sechs Monaten; die Frist beginnt nach § 11 Abs. 2 UWG erst, wenn der Anspruch entstanden ist und der Gläubiger von den anspruchsbegründenden Umständen und der Person des Schuldners Kenntnis erlangt oder ohne grobe Fahrlässigkeit erlangen müsste. [^6]"
  ],
  "sections": [
    {
      "id": "warum-umweltaussagen-abgemahnt-werden",
      "heading": "Warum Umweltaussagen abgemahnt werden können",
      "paragraphs": [
        "Nach § 3 Abs. 3 UWG sind die im Anhang des Gesetzes aufgeführten geschäftlichen Handlungen gegenüber Verbrauchern stets unzulässig. [^4] Seit dem 27. September 2026 gehören dazu unter anderem allgemeine Umweltaussagen, wenn der Unternehmer keine zugrunde liegende anerkannte hervorragende Umweltleistung nachweisen kann (Nr. 4a), auf Kompensation gestützte Aussagen über neutrale, verringerte oder positive Treibhausgas-Auswirkungen eines Produkts (Nr. 4c) und das Anbringen von Nachhaltigkeitssiegeln ohne Zertifizierungssystem oder staatliche Festsetzung (Nr. 2a). [^3,7]",
        "Daneben handelt nach § 5 Abs. 1 UWG unlauter, wer eine irreführende geschäftliche Handlung vornimmt, die geeignet ist, Verbraucher oder sonstige Marktteilnehmer zu einer geschäftlichen Entscheidung zu veranlassen, die sie andernfalls nicht getroffen hätten. [^8] Wer eine nach § 3 UWG unzulässige geschäftliche Handlung vornimmt, kann nach § 8 Abs. 1 UWG auf Beseitigung und bei Wiederholungsgefahr auf Unterlassung in Anspruch genommen werden; der Unterlassungsanspruch besteht bereits, wenn eine solche Zuwiderhandlung droht. [^1]",
        "Welche Umweltaussagen im Einzelnen betroffen sind, beschreibt die Seite [Klimaneutral werben verboten?](/empco-audit/klimaneutral-werben-verboten/)."
      ]
    },
    {
      "id": "wer-abmahnen-darf",
      "heading": "Wer abmahnen darf",
      "paragraphs": [
        "Die Ansprüche auf Beseitigung und Unterlassung stehen nach § 8 Abs. 3 UWG nur bestimmten Berechtigten zu: [^1]"
      ],
      "bullets": [
        "Mitbewerbern, die Waren oder Dienstleistungen in nicht unerheblichem Maße und nicht nur gelegentlich vertreiben oder nachfragen (Nr. 1). [^1]",
        "Rechtsfähigen Wirtschaftsverbänden, die in der Liste der qualifizierten Wirtschaftsverbände nach § 8b eingetragen sind, soweit ihnen eine erhebliche Zahl von Unternehmern angehört, die Waren oder Dienstleistungen gleicher oder verwandter Art auf demselben Markt vertreiben, und die Zuwiderhandlung die Interessen ihrer Mitglieder berührt (Nr. 2). [^1]",
        "Qualifizierten Verbraucherverbänden, die in der Liste nach § 4 des Unterlassungsklagengesetzes eingetragen sind, sowie bestimmten qualifizierten Einrichtungen aus anderen EU-Mitgliedstaaten (Nr. 3). [^1]",
        "Industrie- und Handelskammern, Organisationen nach der Handwerksordnung und anderen berufsständischen Körperschaften des öffentlichen Rechts im Rahmen ihrer Aufgaben sowie Gewerkschaften im Rahmen ihrer Aufgaben bei der Vertretung selbstständiger beruflicher Interessen (Nr. 4). [^1]"
      ],
      "subsections": [
        {
          "heading": "Missbräuchliche Abmahnung",
          "paragraphs": [
            "Nach § 8c Abs. 1 UWG ist die Geltendmachung der Ansprüche aus § 8 Abs. 1 UWG unzulässig, wenn sie unter Berücksichtigung der gesamten Umstände missbräuchlich ist. [^9] In diesem Fall kann der Anspruchsgegner (bei einer Abmahnung der Abgemahnte) nach § 8c Abs. 3 UWG vom Anspruchsteller Ersatz der für seine Rechtsverteidigung erforderlichen Aufwendungen fordern; weitergehende Ersatzansprüche bleiben unberührt. [^9]"
          ]
        }
      ]
    },
    {
      "id": "inhalt-einer-abmahnung",
      "heading": "Was eine Abmahnung enthalten muss",
      "paragraphs": [
        "Nach § 13 Abs. 1 UWG sollen die Anspruchsberechtigten den Schuldner (den Abgemahnten) vor einem gerichtlichen Verfahren abmahnen und ihm Gelegenheit geben, den Streit durch eine mit einer angemessenen Vertragsstrafe bewehrte Unterlassungsverpflichtung beizulegen. [^2] In der Abmahnung müssen nach § 13 Abs. 2 UWG unter anderem klar und verständlich angegeben werden: [^2]"
      ],
      "bullets": [
        "Name oder Firma des Abmahnenden, bei Vertretung auch des Vertreters. [^2]",
        "Die Voraussetzungen der Anspruchsberechtigung nach § 8 Abs. 3 UWG. [^2]",
        "Ob und in welcher Höhe Aufwendungsersatz verlangt wird und wie er sich berechnet. [^2]",
        "Die Rechtsverletzung unter Angabe der tatsächlichen Umstände. [^2]"
      ]
    },
    {
      "id": "kosten-der-abmahnung",
      "heading": "Kosten: Aufwendungsersatz und Gegenanspruch",
      "paragraphs": [
        "Soweit die Abmahnung berechtigt ist und den Anforderungen des § 13 Abs. 2 UWG entspricht, kann der Abmahnende nach § 13 Abs. 3 UWG Ersatz der erforderlichen Aufwendungen verlangen. [^2] Die Abmahnung muss angeben, ob und in welcher Höhe dieser Ersatz verlangt wird und wie er sich berechnet. [^2] Für Mitbewerber ist der Aufwendungsersatz nach § 13 Abs. 4 UWG unter anderem bei Verstößen gegen gesetzliche Informations- und Kennzeichnungspflichten ausgeschlossen, die im elektronischen Geschäftsverkehr oder in digitalen Diensten begangen werden. [^2]",
        "Soweit die Abmahnung unberechtigt ist oder nicht den Anforderungen des § 13 Abs. 2 UWG entspricht, hat umgekehrt der Abgemahnte nach § 13 Abs. 5 UWG einen Anspruch auf Ersatz der für seine Rechtsverteidigung erforderlichen Aufwendungen. [^2] Dieser Anspruch ist auf die Höhe des vom Abmahnenden geltend gemachten Aufwendungsersatzes beschränkt und bei einer unberechtigten Abmahnung ausgeschlossen, wenn die fehlende Berechtigung für den Abmahnenden zum Zeitpunkt der Abmahnung nicht erkennbar war. [^2] Weitergehende Ersatzansprüche bleiben nach § 13 Abs. 5 UWG unberührt. [^2] Zu behördlichen Bußgeldern siehe [Greenwashing: Bußgelder und Verfahren](/empco-audit/greenwashing-strafe/)."
      ]
    },
    {
      "id": "unterlassungserklaerung-und-vertragsstrafe",
      "heading": "Unterlassungserklärung und Vertragsstrafe",
      "paragraphs": [
        "Nach § 13 Abs. 1 UWG soll die Abmahnung Gelegenheit geben, den Streit durch eine mit einer angemessenen Vertragsstrafe bewehrte Unterlassungsverpflichtung beizulegen. [^2] Bei der Festlegung einer angemessenen Vertragsstrafe sind nach § 13a Abs. 1 UWG Art, Ausmaß und Folgen der Zuwiderhandlung, das Verschulden, Größe, Marktstärke und Wettbewerbsfähigkeit des Abgemahnten sowie sein wirtschaftliches Interesse an den Verstößen zu berücksichtigen. [^5]",
        "Für Mitbewerber ist die Vereinbarung einer Vertragsstrafe nach § 13a Abs. 2 UWG bei einer erstmaligen Abmahnung wegen Verstößen nach § 13 Abs. 4 UWG ausgeschlossen, wenn der Abgemahnte in der Regel weniger als 100 Mitarbeiter beschäftigt. [^5] Vertragsstrafen dürfen nach § 13a Abs. 3 UWG 1 000 Euro nicht überschreiten, wenn die Zuwiderhandlung die Interessen von Verbrauchern, Mitbewerbern und sonstigen Marktteilnehmern nur in unerheblichem Maße beeinträchtigt und der Abgemahnte in der Regel weniger als 100 Mitarbeiter beschäftigt. [^5] Verspricht der Abgemahnte auf Verlangen des Abmahnenden eine unangemessen hohe Vertragsstrafe, schuldet er nach § 13a Abs. 4 UWG lediglich eine Vertragsstrafe in angemessener Höhe. [^5]",
        "Ob, in welcher Form und mit welchem Inhalt eine Unterlassungserklärung abgegeben wird, ist eine Frage der rechtlichen Beratung im Einzelfall."
      ]
    },
    {
      "id": "einstweilige-verfuegung-und-verjaehrung",
      "heading": "Einstweilige Verfügung, Urteilsveröffentlichung und Verjährung",
      "paragraphs": [
        "Zur Sicherung von Unterlassungsansprüchen nach dem UWG können einstweilige Verfügungen nach § 12 Abs. 1 UWG (einstweiliger Rechtsschutz) auch ohne Darlegung und Glaubhaftmachung der in §§ 935 und 940 der Zivilprozessordnung bezeichneten Voraussetzungen erlassen werden. [^10] Nach § 12 Abs. 2 UWG kann das Gericht der obsiegenden Partei einer Unterlassungsklage die Befugnis zusprechen, das Urteil auf Kosten der unterliegenden Partei öffentlich bekannt zu machen, wenn sie ein berechtigtes Interesse dartut. [^10]",
        "Die Ansprüche aus § 8 und § 13 Abs. 3 UWG verjähren nach § 11 Abs. 1 UWG in sechs Monaten. [^6] Die Frist beginnt nach § 11 Abs. 2 UWG, wenn der Anspruch entstanden ist und der Gläubiger (hier der Abmahnende) von den anspruchsbegründenden Umständen und der Person des Schuldners (des Abgemahnten) Kenntnis erlangt oder ohne grobe Fahrlässigkeit erlangen müsste. [^6] Bei einer weiterhin veröffentlichten Aussage ist der Beginn der Frist eine Frage der rechtlichen Beratung im Einzelfall."
      ]
    },
    {
      "id": "beispiel-bgh-klimaneutral",
      "heading": "Beispiel: das Verfahren vor dem Bundesgerichtshof zu „klimaneutral“",
      "paragraphs": [
        "Klägerin im Verfahren, das der Bundesgerichtshof am 27. Juni 2024 entschied (I ZR 98/23), war die Zentrale zur Bekämpfung unlauteren Wettbewerbs. [^11] Sie verlangte Unterlassung und Ersatz vorgerichtlicher Abmahnkosten. [^11] Das Landgericht hatte die Klage abgewiesen, die Berufung der Klägerin blieb ohne Erfolg. [^11] Der Bundesgerichtshof verurteilte die Beklagte zur Unterlassung der Werbung und zur Erstattung vorgerichtlicher Abmahnkosten. [^11]",
        "Das Gericht stufte die Werbung als irreführend im Sinne von § 5 Abs. 1 UWG ein. [^11] Die Entscheidung erging vor Inkrafttreten der neuen Verbote im UWG-Anhang am 27. September 2026. [^3,11]"
      ]
    },
    {
      "id": "pruefpunkte-nach-erhalt",
      "heading": "Prüfpunkte nach Erhalt einer Abmahnung",
      "paragraphs": [
        "Aus den gesetzlichen Vorgaben ergeben sich Fragen, die sich nach Erhalt einer Abmahnung stellen lassen; ihre Beantwortung im konkreten Fall ist eine Frage der rechtlichen Beratung im Einzelfall."
      ],
      "bullets": [
        "Ist in der Abmahnung eine Frist gesetzt? Zur Sicherung von Unterlassungsansprüchen nach dem UWG können einstweilige Verfügungen nach § 12 Abs. 1 UWG auch ohne Darlegung und Glaubhaftmachung der in §§ 935 und 940 der Zivilprozessordnung bezeichneten Voraussetzungen erlassen werden. [^10]",
        "Enthält die Abmahnung die Angaben nach § 13 Abs. 2 UWG, darunter die Rechtsverletzung mit den tatsächlichen Umständen? [^2]",
        "Gehört der Abmahnende zu den Anspruchsberechtigten nach § 8 Abs. 3 UWG, und legt er diese Berechtigung dar? [^1,2]",
        "Wird Aufwendungsersatz verlangt, und sind Höhe und Berechnung angegeben? [^2]",
        "Falls eine Unterlassungserklärung vorformuliert ist: Welche Vertragsstrafe sieht sie vor, gemessen an den Kriterien des § 13a Abs. 1 UWG? [^5]",
        "Gibt es Anhaltspunkte dafür, dass die Geltendmachung unter Berücksichtigung der gesamten Umstände missbräuchlich im Sinne von § 8c Abs. 1 UWG ist? [^9]",
        "Seit wann ist die beanstandete Aussage veröffentlicht, und ist sie weiterhin abrufbar? Die Ansprüche aus § 8 UWG verjähren nach § 11 Abs. 1 UWG in sechs Monaten; zum Fristbeginn nach § 11 Abs. 2 UWG siehe [Einstweilige Verfügung, Urteilsveröffentlichung und Verjährung](/empco-audit/abmahnung-greenwashing/#einstweilige-verfuegung-und-verjaehrung). [^6] Bei einer weiterhin veröffentlichten Aussage ist der Beginn der Frist eine Frage der rechtlichen Beratung im Einzelfall."
      ]
    }
  ],
  "faqTitle": "Häufige Fragen zur Greenwashing-Abmahnung",
  "faq": [
    {
      "q": "Wer darf wegen Greenwashing abmahnen?",
      "a": "Nach § 8 Abs. 3 UWG Mitbewerber, die Waren oder Dienstleistungen in nicht unerheblichem Maße und nicht nur gelegentlich vertreiben oder nachfragen, eingetragene qualifizierte Wirtschaftsverbände unter weiteren Voraussetzungen, qualifizierte Verbraucherverbände und bestimmte qualifizierte Einrichtungen aus anderen EU-Mitgliedstaaten, Industrie- und Handelskammern, Organisationen nach der Handwerksordnung und berufsständische Körperschaften im Rahmen ihrer Aufgaben sowie Gewerkschaften im Rahmen ihrer Aufgaben bei der Vertretung selbstständiger beruflicher Interessen. [^1]"
    },
    {
      "q": "Wer trägt die Kosten einer Greenwashing-Abmahnung?",
      "a": "Das UWG regelt, wer unter welchen Voraussetzungen Ersatz von Aufwendungen verlangen kann. [^2] Soweit die Abmahnung berechtigt ist und den Anforderungen des § 13 Abs. 2 UWG entspricht, kann der Abmahnende Ersatz der erforderlichen Aufwendungen verlangen, sofern kein Ausschluss nach § 13 Abs. 4 UWG greift. [^2] Zum Gegenanspruch des Abgemahnten siehe die Frage „Was passiert, wenn eine Abmahnung unberechtigt ist?“. Für die Höhe von Vertragsstrafen gelten die Vorgaben des § 13a UWG. [^5]"
    },
    {
      "q": "Was regelt das UWG zur Unterlassungserklärung?",
      "a": "Nach § 13 Abs. 1 UWG soll die Abmahnung Gelegenheit geben, den Streit durch eine mit einer angemessenen Vertragsstrafe bewehrte Unterlassungsverpflichtung beizulegen. [^2] Für die Höhe der Vertragsstrafe gelten die Kriterien und Grenzen des § 13a UWG. [^5] Ob, in welcher Form und mit welchem Inhalt eine Unterlassungserklärung abgegeben wird, ist eine Frage der rechtlichen Beratung im Einzelfall."
    },
    {
      "q": "Was passiert, wenn eine Abmahnung unberechtigt ist?",
      "a": "Soweit die Abmahnung unberechtigt ist oder nicht den Anforderungen des § 13 Abs. 2 UWG entspricht, hat der Abgemahnte nach § 13 Abs. 5 UWG einen Anspruch auf Ersatz der für seine Rechtsverteidigung erforderlichen Aufwendungen, beschränkt auf die Höhe des vom Abmahnenden geltend gemachten Aufwendungsersatzes. [^2] Bei einer unberechtigten Abmahnung entfällt der Anspruch, wenn die fehlende Berechtigung für den Abmahnenden zum Zeitpunkt der Abmahnung nicht erkennbar war. [^2] Weitergehende Ersatzansprüche bleiben unberührt. [^2] Zu den Anforderungen gehören unter anderem Angaben zur Anspruchsberechtigung und zur Rechtsverletzung unter Angabe der tatsächlichen Umstände. [^2]"
    },
    {
      "q": "Wann verjähren Unterlassungsansprüche wegen irreführender Umweltwerbung?",
      "a": "Die Ansprüche aus § 8 UWG verjähren nach § 11 Abs. 1 UWG in sechs Monaten. [^6] Die Frist beginnt, wenn der Anspruch entstanden ist und der Gläubiger von den anspruchsbegründenden Umständen und der Person des Schuldners Kenntnis erlangt oder ohne grobe Fahrlässigkeit erlangen müsste. [^6] Bei einer weiterhin veröffentlichten Aussage ist der Beginn der Frist eine Frage der rechtlichen Beratung im Einzelfall."
    },
    {
      "q": "Gilt die Grenze von 1 000 Euro für Vertragsstrafen für alle kleinen Unternehmen?",
      "a": "Nein, sie hat zwei Voraussetzungen, die zusammen erfüllt sein müssen: Der Abgemahnte beschäftigt in der Regel weniger als 100 Mitarbeiter, und die Zuwiderhandlung beeinträchtigt die Interessen von Verbrauchern, Mitbewerbern und sonstigen Marktteilnehmern nur in unerheblichem Maße. [^5] Im Übrigen richtet sich die Angemessenheit nach den Kriterien des § 13a Abs. 1 UWG. [^5]"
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
      "label": "Greenwashing: Bußgelder und Verfahren",
      "route": "/empco-audit/greenwashing-strafe/"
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
  "ctaIdPrefix": "empco_abmahnung",
  "sources": [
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
      "title": "Drittes Gesetz zur Änderung des Gesetzes gegen den unlauteren Wettbewerb, Regelungstext",
      "url": "https://www.recht.bund.de/bgbl/1/2026/43/regelungstext.pdf?__blob=publicationFile&v=1",
      "publisher": "Bundesgesetzblatt (recht.bund.de)",
      "published": "2026-02-19",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 3 Verbot unlauterer geschäftlicher Handlungen",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__3.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 13a Vertragsstrafe",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__13a.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-04"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 11 Verjährung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__11.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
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
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 8c Verbot der missbräuchlichen Geltendmachung von Ansprüchen; Haftung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__8c.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
      "retrieved": "2026-11-05"
    },
    {
      "title": "Gesetz gegen den unlauteren Wettbewerb (UWG), § 12 Einstweiliger Rechtsschutz; Veröffentlichungsbefugnis; Streitwertminderung",
      "url": "https://www.gesetze-im-internet.de/uwg_2004/__12.html",
      "publisher": "Bundesministerium der Justiz und für Verbraucherschutz (gesetze-im-internet.de)",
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
