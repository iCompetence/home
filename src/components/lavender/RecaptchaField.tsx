'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button, siteHref } from '@/design-system';

/**
 * reCAPTCHA of the forms, loaded only after consent.
 *
 * It used to load from Google as soon as a page with a form opened, before
 * the visitor had answered the consent window and also when they declined
 * (feedback on the privacy policy, 09.12.2026, point 1). reCAPTCHA stays as
 * the forms' spam protection; what changed is when it loads (the flow Stefan
 * set, 09.12.2026):
 *
 * - Usercentrics holds a consent for the service reCAPTCHA: the widget loads
 *   as before.
 * - It holds none: the form shows a note with a button in the widget's place.
 *   The click loads the widget and gives the service its consent in
 *   Usercentrics, through Usercentrics' browser API.
 *
 * Only the consent of the service itself counts, not "accept all"; see
 * `choiceFrom`. Usercentrics is the one place where the consent is kept, so a
 * withdrawal there takes the widget away again. The widget's answer travels
 * inside the form (`g-recaptcha-response`); `recaptchaAnswer` in
 * src/lib/tracking.ts reads it before a form is sent.
 *
 * Since 10.12.2026 the service sits in Usercentrics' category "Funktional"
 * and needs consent there. The entries "gstatic.com" and "Google Fonts" are
 * gone from Usercentrics: the site uses neither on its own, reCAPTCHA loads
 * both (its files from www.gstatic.com, the font Roboto from
 * fonts.gstatic.com), so its consent covers them. The privacy policy says so
 * (lavender-legal.ts, "Formulare und Anfragen").
 */

const SITE_KEY = '6LdI1S8sAAAAANG9NRRpioS8kVfZgn3wE5tRRY61';
const SCRIPT_SRC = 'https://www.google.com/recaptcha/api.js?render=explicit&onload=__icRecaptchaReady';
/** The service reCAPTCHA in Usercentrics, settings gRxSmB1lD. */
const SERVICE_ID = 'Hko_qNsui-Q';
const EMAIL = 'info@icompetence.de';
const PHONE = '+49 40 22636380';
const PHONE_HREF = 'tel:+494022636380';

type Details = {
  services?: Record<string, { essential?: boolean; consent?: { given?: boolean } }>;
};
type Cmp = {
  isInitialized?: () => Promise<boolean> | boolean;
  getConsentDetails?: () => Promise<Details>;
  updateServicesConsents?: (consents: { id: string; consent: boolean }[]) => Promise<unknown>;
  saveConsents?: () => Promise<unknown>;
};
type Recaptcha = { render: (el: Element, options: { sitekey: string; theme: 'light' }) => number };
type Win = Window & { __ucCmp?: Cmp; grecaptcha?: Recaptcha; __icRecaptchaReady?: () => void };

/** Usercentrics' promises do not always settle: never wait for one without a limit. */
const within = <T,>(value: Promise<T> | T, ms: number) =>
  Promise.race([
    Promise.resolve(value),
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms)),
  ]);

/**
 * What Usercentrics holds for the service reCAPTCHA: the visitor's choice
 * (true or false), or null where they have none.
 * - They have none if the service is filed as essential (as it was until
 *   10.12.2026). Usercentrics then reports "given" for everyone, which is no
 *   consent, and takes none through its API either.
 * - They have none if the service is not listed.
 * Without a choice the button at the form asks, and its click holds until the
 * page is loaded anew.
 */
function choiceFrom(details: Details): boolean | null {
  const service = details.services?.[SERVICE_ID];
  if (!service || service.essential) return null;
  return service.consent?.given === true;
}

/* One state for all forms of a page (a page's own form and the consultation
   window can be open together): null = not known yet. */
let allowed: boolean | null = null;
/* What it is made of: the choice last read from Usercentrics, and whether the
   button at a form was clicked since the page loaded. */
let choice: boolean | null = null;
let clicked = false;
const listeners = new Set<() => void>();
const setAllowed = (next: boolean) => {
  if (allowed === next) return;
  allowed = next;
  listeners.forEach((notify) => notify());
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** Usercentrics is in the page and has finished starting: only then are its methods called. */
async function readyCmp(): Promise<Cmp | null> {
  const cmp = (window as Win).__ucCmp;
  if (!cmp?.isInitialized || !cmp.getConsentDetails) return null;
  try {
    // isInitialized() answers with a promise in this version of Usercentrics (V3), not with a boolean.
    return (await within(cmp.isInitialized(), 1500)) ? cmp : null;
  } catch {
    return null;
  }
}

let watching = false;
/**
 * Reads the consent from Usercentrics and follows its changes. Usercentrics
 * loads after the page, so nothing is called on the off chance: it is read
 * when Usercentrics says it is up (UC_UI_INITIALIZED), when it reports a
 * consent (UC_CONSENT, UC_UI_CMP_EVENT), and at once if it is already up when
 * this runs.
 */
function watchConsent() {
  if (watching) return;
  watching = true;
  const read = async () => {
    const cmp = await readyCmp();
    if (!cmp?.getConsentDetails) return;
    try {
      const next = choiceFrom(await within(cmp.getConsentDetails(), 1500));
      // Withdrawn in Usercentrics: an earlier click at a form no longer holds either.
      if (choice === true && next === false) clicked = false;
      choice = next;
      setAllowed(next === true || clicked);
    } catch {
      // No answer: the timer below decides.
    }
  };
  for (const event of ['UC_UI_INITIALIZED', 'UC_CONSENT', 'UC_UI_CMP_EVENT']) {
    window.addEventListener(event, () => void read());
  }
  // The listeners are in place first, so an event between the two is not lost.
  void read();
  // Usercentrics never comes (blocked by the browser): the button at the form asks.
  // If it comes later after all and holds a consent, the widget still loads.
  setTimeout(() => {
    if (allowed === null) setAllowed(false);
  }, 3000);
}

/** The click at the form: loads the widget and gives reCAPTCHA its consent in Usercentrics. */
function grant() {
  clicked = true;
  setAllowed(true);
  void (async () => {
    const cmp = await readyCmp();
    if (!cmp?.getConsentDetails || !cmp.updateServicesConsents || !cmp.saveConsents) return;
    try {
      // Only a service the visitor can choose takes a consent (see choiceFrom).
      if (choiceFrom(await within(cmp.getConsentDetails(), 1500)) === null) return;
      await within(cmp.updateServicesConsents([{ id: SERVICE_ID, consent: true }]), 1500);
      await within(cmp.saveConsents(), 1500);
    } catch {
      // Usercentrics did not take it: the click holds until the page is loaded anew.
    }
  })();
}

let script: Promise<void> | null = null;
function loadScript() {
  script ??= new Promise<void>((resolve, reject) => {
    const w = window as Win;
    if (w.grecaptcha?.render) return resolve();
    w.__icRecaptchaReady = () => resolve();
    const el = document.createElement('script');
    el.src = SCRIPT_SRC;
    el.async = true;
    el.onerror = () => {
      script = null;
      reject(new Error('reCAPTCHA did not load'));
    };
    document.head.appendChild(el);
  });
  return script;
}

/** Place it inside the form, above <FormError />. */
export function RecaptchaField() {
  const { t, language } = useLanguage();
  const state = useSyncExternalStore(
    subscribe,
    () => allowed,
    () => null,
  );
  const box = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => watchConsent(), []);

  useEffect(() => {
    if (!state) return;
    let cancelled = false;
    loadScript()
      .then(() => {
        const el = box.current;
        const g = (window as Win).grecaptcha;
        if (cancelled || !el || !g?.render || el.childElementCount > 0) return;
        g.render(el, { sitekey: SITE_KEY, theme: 'light' });
      })
      .catch(() => !cancelled && setBlocked(true));
    return () => {
      cancelled = true;
    };
  }, [state]);

  // Nothing before the consent is known, and nothing in the exported HTML:
  // Netlify's deploy-time processing would inject its own widget into a
  // [data-netlify-recaptcha] it finds there and break hydration (React #418).
  if (state === null) return null;

  const contact = (
    <>
      {t('form.recaptcha.alternative.before')}
      <a href={`mailto:${EMAIL}`} className="lav-star-text text-inherit underline underline-offset-2">
        {EMAIL}
      </a>
      {t('form.recaptcha.alternative.between')}
      <a href={PHONE_HREF} className="lav-star-text text-inherit underline underline-offset-2">
        {PHONE}
      </a>
      {t('form.recaptcha.alternative.after')}
    </>
  );

  // The keys keep the two apart: a withdrawn consent must take the widget's
  // own markup out of the page, not reuse its element for the note.
  if (state && !blocked) {
    return <div key="widget" ref={box} data-ds="RecaptchaField" data-netlify-recaptcha="true" />;
  }

  return (
    <div
      key="note"
      data-ds="RecaptchaField"
      className="flex flex-col items-start gap-4 rounded-card-sm border border-lav-navy/50 bg-lav-white p-4"
    >
      {blocked ? (
        <p role="status" className="lav-small m-0 font-normal text-lav-navy/80">
          {t('form.recaptcha.blocked')} {contact}
        </p>
      ) : (
        <>
          <p className="lav-small m-0 font-normal text-lav-navy/80">
            {t('form.recaptcha.notice')}{' '}
            <a
              href={siteHref(language, 'privacy-policy')}
              className="lav-star-text text-inherit underline underline-offset-2"
            >
              {t('form.recaptcha.more')}
            </a>
          </p>
          <Button type="button" variant="soft" onClick={grant}>
            {t('form.recaptcha.load')}
          </Button>
          <p className="lav-small m-0 font-normal text-lav-navy/70">{contact}</p>
        </>
      )}
    </div>
  );
}
