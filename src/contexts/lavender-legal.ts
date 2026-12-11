/**
 * Privacy policy of the redesigned site: the sections around the EmpCo part
 * and the list of services (drafted 26.11.2026 for go-live, to be checked by
 * someone with legal training before it counts as final).
 *
 * What it states is what the site does: hosted by Netlify, forms through
 * Netlify Forms with reCAPTCHA (loaded only after consent, RecaptchaField.tsx),
 * consent through Usercentrics. The services
 * themselves are not listed here: the page reads them live from Usercentrics
 * (ConsentServices.tsx, settings gRxSmB1lD), with the snapshot of the last
 * build where Usercentrics cannot load. {services} and {essential} in the
 * consent section are filled from that snapshot: the services that need
 * consent and those filed as essential. The text names no category, so the
 * services can be regrouped in Usercentrics without a change here (11.12.2026:
 * "Statistik", "Funktional" with reCAPTCHA, "Essenziell"; the entry "Google
 * Ads" and its category "Marketing" left that day, the site fires no Ads
 * tag). Change the text when hosting, forms or consent change.
 *
 * What reCAPTCHA loads besides its own script is named in the forms section,
 * measured on 10.12.2026 in its frame (www.google.com/recaptcha/api2/anchor):
 * script and styles from www.gstatic.com/recaptcha/, the font Roboto from
 * fonts.gstatic.com. Usercentrics had "gstatic.com" and "Google Fonts" as
 * entries of their own until then; the site uses neither apart from reCAPTCHA.
 *
 * Same lookup as lavender-seo.ts (variant "lavender"), RichText format
 * (src/design-system/RichText.tsx).
 */
export const lavenderLegal: Record<string, { en: string; de: string }> = {
  'privacyPolicy.controller.title': { de: `Verantwortlicher`, en: `Controller` },
  'privacyPolicy.controller.body': {
    de: `Verantwortlich für die Verarbeitung deiner Daten auf dieser Website ist:

**iCompetence GmbH**
Weidenallee 10c
20357 Hamburg

Telefon: [+49 40 22636380](tel:+494022636380)
E-Mail: [info@icompetence.de](mailto:info@icompetence.de)

Wenn du Fragen zum Datenschutz hast oder eines deiner Rechte ausüben möchtest, schreib uns an diese Adresse.`,
    en: `The controller responsible for processing your data on this website is:

**iCompetence GmbH**
Weidenallee 10c
20357 Hamburg, Germany

Phone: [+49 40 22636380](tel:+494022636380)
Email: [info@icompetence.de](mailto:info@icompetence.de)

If you have questions about data protection or want to exercise one of your rights, write to us at this address.`,
  },

  'privacyPolicy.general.title': { de: `Allgemeine Hinweise`, en: `General information` },

  'privacyPolicy.hosting.title': { de: `Hosting`, en: `Hosting` },
  'privacyPolicy.hosting.body': {
    de: `Diese Website liegt bei Netlify Inc. (USA). Wenn du eine Seite aufrufst, verarbeitet Netlify die Daten, die dein Browser dabei überträgt: IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite sowie Angaben zu Browser und Betriebssystem. Ohne diese Daten lässt sich die Seite nicht ausliefern und nicht gegen Angriffe schützen.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren und stabilen Betrieb der Website. Die Übermittlung in die USA ist über EU-Standardvertragsklauseln abgesichert.

Netlify hält die Zugriffsprotokolle 30 Tage lang abrufbar und bewahrt sie danach bis zu 13 Monate im Archiv auf. Protokolle zu Sicherheitsvorfällen und Missbrauch bleiben länger gespeichert: 365 Tage abrufbar und bis zu 6 Jahre im Archiv. Die Fristen stammen aus Netlifys Vertrag zur Auftragsverarbeitung (Stand 4. Dezember 2026).`,
    en: `This website is hosted by Netlify Inc. (USA). When you open a page, Netlify processes the data your browser transmits: IP address, date and time, the page requested, and details of your browser and operating system. The page cannot be delivered or protected against attacks without this data.

The legal basis is Art. 6 (1) (f) GDPR. Our legitimate interest is the secure and stable operation of the website. The transfer to the USA is safeguarded by EU Standard Contractual Clauses.

Netlify keeps access logs online for 30 days and then in archival storage for up to 13 months. Logs on security incidents and abuse are kept longer: 365 days online and up to 6 years in archival storage. These periods are taken from Netlify's Data Processing Agreement (last updated December 4, 2026).`,
  },

  'privacyPolicy.forms.title': { de: `Formulare und Anfragen`, en: `Forms and inquiries` },
  'privacyPolicy.forms.body': {
    de: `Über unsere Formulare kannst du Kontakt aufnehmen, ein Erstgespräch buchen, dich für den KI-Workshop bewerben oder einen Testzugang zum Campaign Parameter Tool anfragen. Wir verarbeiten dabei die Angaben, die du einträgst:

- Name und E-Mail-Adresse
- je nach Formular Unternehmen, Position und Telefonnummer
- dein Anliegen, also Thema, Nachricht oder Wunschtermin

Wir nutzen diese Angaben, um deine Anfrage zu bearbeiten und dir zu antworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn deine Anfrage auf einen Vertrag zielt, sonst Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt darin, Anfragen zu beantworten.

Die Formulare laufen technisch über unseren Hoster Netlify. Netlify nimmt deine Einsendung entgegen und schickt sie uns per E-Mail. Unsere Postfächer liegen bei Google Workspace (Google Ireland Ltd. / Google LLC). Beide Anbieter verarbeiten die Daten in unserem Auftrag. Die Übermittlung in die USA ist bei Netlify über EU-Standardvertragsklauseln abgesichert, bei Google über das EU-US Data Privacy Framework und EU-Standardvertragsklauseln.

Zum Schutz vor automatisierten Einsendungen setzen wir reCAPTCHA von Google ein. reCAPTCHA lädt erst, wenn du zugestimmt hast, im Einwilligungsfenster oder über die Schaltfläche direkt am Formular. reCAPTCHA holt dann selbst weitere Dateien von Google: Programm- und Stildateien von gstatic.com und die Schrift Roboto von Google Fonts (fonts.gstatic.com). Beides gehört zu reCAPTCHA und lädt ebenfalls erst nach deiner Zustimmung. Sonst bindet die Website weder gstatic.com noch Google Fonts ein. Rechtsgrundlage ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Ohne reCAPTCHA lässt sich ein Formular nicht absenden. Du erreichst uns dann per E-Mail oder Telefon. Details zu reCAPTCHA stehen unten bei den eingesetzten Diensten.

Wir löschen deine Angaben, sobald deine Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Für das EmpCo-Audit-Formular gelten zusätzlich die Angaben im nächsten Abschnitt.`,
    en: `You can use our forms to get in touch, book an initial consultation, apply for the AI workshop or request trial access to the Campaign Parameter Tool. We process the details you enter:

- name and email address
- depending on the form: company, position and phone number
- your request, meaning topic, message or preferred date

We use these details to handle your request and to reply to you. The legal basis is Art. 6 (1) (b) GDPR where your request aims at a contract, otherwise Art. 6 (1) (f) GDPR. Our legitimate interest is answering inquiries.

Technically, the forms run through our hosting provider Netlify. Netlify receives your submission and sends it to us by email. Our mailboxes are hosted by Google Workspace (Google Ireland Ltd. / Google LLC). Both providers process the data on our behalf. The transfer to the USA is safeguarded by EU Standard Contractual Clauses for Netlify, and by the EU-US Data Privacy Framework and EU Standard Contractual Clauses for Google.

To protect against automated submissions we use reCAPTCHA by Google. reCAPTCHA only loads once you have agreed, in the consent window or with the button at the form. reCAPTCHA then loads further files from Google itself: program and style files from gstatic.com and the Roboto font from Google Fonts (fonts.gstatic.com). Both are part of reCAPTCHA and likewise only load after your consent. Apart from that, the website uses neither gstatic.com nor Google Fonts. The legal basis is your consent under Art. 6 (1) (a) GDPR and Section 25 (1) TDDDG. A form cannot be sent without reCAPTCHA. In that case you can reach us by email or phone. Details on reCAPTCHA are listed below under the services we use.

We delete your details once your request has been dealt with and no statutory retention periods apply. For the EmpCo audit form, the information in the next section applies in addition.`,
  },

  'privacyPolicy.consent.title': { de: `Einwilligung und Cookies`, en: `Consent and cookies` },
  'privacyPolicy.consent.body': {
    de: `Beim ersten Besuch fragen wir dich über ein Einwilligungsfenster von Usercentrics, welche Dienste wir einsetzen dürfen. Diese Dienste laden erst, wenn du zugestimmt hast: {services}. Rechtsgrundlage ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG.

Ohne Einwilligung lädt nur, was nötig ist, damit die Website funktioniert. Das Einwilligungsfenster nennt als essenziell derzeit {essential}. Welche Daten die einzelnen Dienste verarbeiten, steht unter „Eingesetzte Dienste“.

Deine Auswahl kannst du jederzeit ändern oder widerrufen. Der Widerruf gilt für die Zukunft. Auf den meisten Seiten gibt es dafür die Schaltfläche mit dem Fingerabdruck am unteren Bildschirmrand, auf dieser Seite die Schaltfläche unter diesem Absatz.`,
    en: `On your first visit, a consent window by Usercentrics asks which services we may use. These services only load once you have agreed: {services}. The legal basis is your consent under Art. 6 (1) (a) GDPR and Section 25 (1) TDDDG.

Without consent, only what the website needs in order to work is loaded. The consent window currently lists {essential} as essential. The section “Services we use” shows which data each service processes.

You can change or withdraw your choice at any time. Withdrawal applies to the future. On most pages you do this with the fingerprint button at the bottom of the screen, on this page with the button below this paragraph.`,
  },

  // The button below the consent section (ConsentSettingsButton) and its line when Usercentrics is blocked.
  'privacyPolicy.consent.open': { de: `Einstellungen öffnen`, en: `Open settings` },
  'privacyPolicy.consent.blocked': {
    de: `Die Einstellungen lassen sich gerade nicht öffnen, zum Beispiel weil dein Browser Usercentrics blockiert.`,
    en: `The settings cannot be opened right now, for example because your browser blocks Usercentrics.`,
  },

  // Server-side tag management (point 7 of the feedback of 09.12.2026): the
  // tag manager comes through our own address, from a server-side container
  // at Addingwell, which replaced Stape on 09.12.2026. The text is Stefan's
  // (09.12.2026), put into "du" and the wording of the other sections; the
  // facts in it are his: processor agreement, server in Germany, Google Cloud
  // EMEA as sub-processor, legal basis. Read at the source the same day: seat
  // and legal form of Addingwell, Didomi, Google Cloud (addingwell.com,
  // trust.addingwell.com, French company register).
  // Since the evening of 09.12.2026 the container loads only after consent:
  // app/[lang]/layout.tsx waits for the consent of the Usercentrics service
  // "Google Tag Manager", which moved into the consent category, and the
  // Conversion Linker that had set a cookie before consent left the container
  // (version 40). Two passages of Stefan's text described the earlier setup
  // (container at every page view, on legitimate interest) and follow the
  // site now: how the container loads, and the legal basis (consent). Checked
  // on the live site on 10.12.2026: without consent no request to
  // tpol.icompetence.de or Google, no cookie. The old pages under
  // public/blog/ loaded the container directly until 10.12.2026; they carry
  // no tag manager any more (Stefan: they exist for search engines only).
  // What the services list does not say (11.12.2026): the Usercentrics
  // entries are templates that cannot be edited there (Stefan). PostHog
  // starts without a persistence option (container version 40), so its
  // default holds: a cookie of 365 days plus local storage
  // (posthog.com/docs/libraries/js/persistence, read 11.12.2026). Its entry
  // names neither (point 6 of the feedback), hence the sentence here. Change
  // it when PostHog's setup changes.
  // GA4 keeps user and event data for 14 months (Stefan, 11.12.2026), while
  // its entry only says "bis zu 50 Monate" (point 4). The setting covers
  // user-level and event-level data, not the aggregated reports
  // (support.google.com/analytics/answer/7667196, read 11.12.2026), so the
  // sentence names the setting and promises no deletion of everything.
  // Stefan's sentence on the way the usage data takes ("gefiltert über
  // unseren Server bei Addingwell an den jeweiligen Anbieter") is gone since
  // 11.12.2026, on his wish: only GA4 goes through the server today, that
  // may change, and a sentence that names the services would not stay true.
  'privacyPolicy.tagManager.title': {
    de: `Serverseitiges Tag-Management`,
    en: `Server-side tag management`,
  },
  'privacyPolicy.tagManager.body': {
    de: `Wir setzen ein serverseitiges Tag-Management ein. Es läuft auf europäischen Servern unseres Auftragsverarbeiters Addingwell SAS (165 Avenue de Bretagne, 59000 Lille, Frankreich), einem Unternehmen der Didomi-Gruppe. Die Datenschutzhinweise von Addingwell stehen unter [addingwell.com/privacy-policy](https://www.addingwell.com/privacy-policy).

**Funktionsweise und Zweck:** Der Tag-Container (Google Tag Manager) lädt erst, wenn du ihm im Einwilligungsfenster zugestimmt hast. Dein Browser holt ihn dann über unsere eigene Adresse tpol.icompetence.de von einem Server, den Addingwell in der Europäischen Union betreibt. Ohne deine Einwilligung wird der Container nicht geladen. Das Tag-Management selbst setzt keine Cookies und wertet dein Verhalten nicht aus. Es liest die Auswahl, die du im Einwilligungsfenster getroffen hast, und gibt Analyse- und Marketing-Dienste danach frei oder hält sie zurück.

Die Tags eines Dienstes lösen nur aus, wenn du auch diesem Dienst zugestimmt hast. PostHog speichert nach deiner Einwilligung ein Cookie mit einer Laufzeit von 365 Tagen und legt weitere Daten im lokalen Speicher deines Browsers ab. In Google Analytics haben wir die Aufbewahrung von Daten zu einzelnen Nutzern und Ereignissen auf 14 Monate eingestellt.

**Daten beim Laden des Containers:** Um die Container-Datei auszuliefern, verarbeiten die Server von Addingwell kurzzeitig Verbindungsdaten: IP-Adresse, Zeitpunkt, die angeforderte Datei und technische Angaben deines Browsers wie den User-Agent. Ohne deine Einwilligung gehen diese Verbindungsdaten nicht an Dritte wie Google.

**Rechtsgrundlage:** Der Tag-Container lädt nur mit deiner vorherigen Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Dasselbe gilt für jedes Analyse- und Marketing-Tag und für alles, was dabei auf deinem Gerät gespeichert oder von dort ausgelesen wird. Deine Einwilligung kannst du jederzeit widerrufen, siehe „Einwilligung und Cookies“.

**Auftragsverarbeitung und Infrastruktur:** Mit Addingwell haben wir einen Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO geschlossen. Addingwell verarbeitet die Verbindungsdaten nur nach unseren Weisungen.

Die Server stellt Addingwell über die Google Cloud Platform bereit. Unterauftragsverarbeiter ist die Google Cloud EMEA Limited (70 Sir John Rogerson’s Quay, Dublin 2, Irland). Ihre Muttergesellschaft ist die Google LLC (1600 Amphitheatre Parkway, Mountain View, CA 94043, USA). Als Serverstandort ist vertraglich ein Rechenzentrum in Deutschland festgelegt.

Bei Wartung und Support lässt sich ein Zugriff der Google LLC aus den USA nicht ganz ausschließen. Für diesen Fall besteht ein angemessenes Datenschutzniveau nach Art. 45 DSGVO, weil Google LLC unter dem EU-US Data Privacy Framework zertifiziert ist. Zusätzlich haben die beteiligten Dienstleister die Standardvertragsklauseln der Europäischen Kommission vereinbart (Art. 46 Abs. 2 lit. c DSGVO).`,
    en: `We use server-side tag management. It runs on European servers of our processor Addingwell SAS (165 Avenue de Bretagne, 59000 Lille, France), a company of the Didomi group. Addingwell's privacy information is available at [addingwell.com/privacy-policy](https://www.addingwell.com/privacy-policy).

**How it works and what it is for:** The tag container (Google Tag Manager) only loads once you have agreed to it in the consent window. Your browser then fetches it through our own address tpol.icompetence.de from a server that Addingwell operates in the European Union. Without your consent the container is not loaded. The tag management itself does not set cookies and does not analyze your behavior. It reads the choice you made in the consent window and releases or holds back analytics and marketing services accordingly.

The tags of a service only fire if you have agreed to that service as well. Once you have consented, PostHog stores a cookie that lasts 365 days and keeps further data in your browser's local storage. In Google Analytics we have set the retention of data on individual users and events to 14 months.

**Data when the container loads:** To deliver the container file, Addingwell's servers briefly process connection data: IP address, time, the file requested, and technical details of your browser such as the user agent. Without your consent, this connection data is not passed on to third parties such as Google.

**Legal basis:** The tag container only loads with your prior consent under Section 25 (1) TDDDG and Art. 6 (1) (a) GDPR. The same applies to every analytics and marketing tag and to anything that is stored on or read from your device in the process. You can withdraw your consent at any time, see “Consent and cookies”.

**Processing on our behalf and infrastructure:** We have concluded a data processing agreement with Addingwell under Art. 28 GDPR. Addingwell processes the connection data only on our instructions.

Addingwell provides the servers through Google Cloud Platform. The sub-processor is Google Cloud EMEA Limited (70 Sir John Rogerson’s Quay, Dublin 2, Ireland). Its parent company is Google LLC (1600 Amphitheatre Parkway, Mountain View, CA 94043, USA). A data center in Germany is contractually set as the server location.

During maintenance and support, access by Google LLC from the USA cannot be ruled out entirely. For this case an adequate level of data protection exists under Art. 45 GDPR, because Google LLC is certified under the EU-US Data Privacy Framework. In addition, the service providers involved have agreed the European Commission's Standard Contractual Clauses (Art. 46 (2) (c) GDPR).`,
  },

  'privacyPolicy.services.title': { de: `Eingesetzte Dienste`, en: `Services we use` },

  'privacyPolicy.rights.title': { de: `Deine Rechte`, en: `Your rights` },
  'privacyPolicy.rights.body': {
    de: `Du hast uns gegenüber folgende Rechte in Bezug auf deine personenbezogenen Daten:

- Auskunft: Du kannst erfahren, welche Daten wir über dich verarbeiten (Art. 15 DSGVO).
- Berichtigung: Du kannst falsche Daten korrigieren lassen (Art. 16 DSGVO).
- Löschung: Du kannst verlangen, dass wir deine Daten löschen (Art. 17 DSGVO).
- Einschränkung: Du kannst verlangen, dass wir die Verarbeitung einschränken (Art. 18 DSGVO).
- Datenübertragbarkeit: Du kannst deine Daten in einem gängigen Format erhalten (Art. 20 DSGVO).
- Widerspruch: Du kannst einer Verarbeitung widersprechen, die auf Art. 6 Abs. 1 lit. f DSGVO beruht (Art. 21 DSGVO).
- Widerruf: Eine Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO).

Schreib uns dafür an [info@icompetence.de](mailto:info@icompetence.de).

Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit, [datenschutz-hamburg.de](https://datenschutz-hamburg.de).`,
    en: `You have the following rights towards us regarding your personal data:

- Access: you can find out which data we process about you (Art. 15 GDPR).
- Rectification: you can have incorrect data corrected (Art. 16 GDPR).
- Erasure: you can ask us to delete your data (Art. 17 GDPR).
- Restriction: you can ask us to restrict the processing (Art. 18 GDPR).
- Data portability: you can receive your data in a common format (Art. 20 GDPR).
- Objection: you can object to processing based on Art. 6 (1) (f) GDPR (Art. 21 GDPR).
- Withdrawal: you can withdraw consent at any time with effect for the future (Art. 7 (3) GDPR).

To do so, write to us at [info@icompetence.de](mailto:info@icompetence.de).

You can also lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). The authority responsible for us is the Hamburg Commissioner for Data Protection and Freedom of Information, [datenschutz-hamburg.de](https://datenschutz-hamburg.de).`,
  },
};
