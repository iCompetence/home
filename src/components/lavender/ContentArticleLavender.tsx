'use client';

import { Fragment, type ReactNode } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  ANCHOR_SCROLL_MARGIN,
  Breadcrumb,
  Button,
  DataTable,
  Eyebrow,
  FaqSection,
  Section,
  SplitBlock,
  siteHref,
  useInline,
} from '@/design-system';
import { cn } from '@/components/ui/utils';
import { trackCtaClick } from '@/lib/tracking';
import {
  SOURCE_REF_PATTERN,
  formatArticleDate,
  parseSourceRef,
  type ContentArticleContent,
} from '@/lib/content-article';
import { NightClosing } from './NightFooter';
import { NightNav } from './NightNav';
import { NightPage } from './NightPage';

/*
 * Guide page ("Ratgeber") in the night design, composed of the design
 * system's parts only: the text page frame of the legal pages (NightPage,
 * NightNav with the page's sections, SplitBlock per h2), the breadcrumb of the
 * product heads, the FAQ accordion (answers stay in the HTML), DataTable, the
 * "Zuletzt aktualisiert" line and the closing call to action of the product
 * pages. Content and sources come from the Content-Tool (src/lib/content-article.ts).
 */

const body = 'lav-body font-normal text-lav-navy/80';
const list = cn(body, 'm-0 flex list-disc flex-col gap-3 pl-5 marker:text-lav-navy/50');
const small = 'lav-small font-normal text-lav-navy/70';

/** Inline text (bold, links as in RichText) with the source numbers as superscript jump links. */
function useArticleInline() {
  const { t } = useLanguage();
  const inline = useInline();
  return (text: string): ReactNode[] =>
    text.split(SOURCE_REF_PATTERN).map((part, i) => {
      const refs = parseSourceRef(part);
      if (!refs) return <Fragment key={i}>{inline(part)}</Fragment>;
      return (
        <sup key={i} className="lav-small ml-0.5 font-medium text-lav-navy/70">
          {refs.map((n, j) => (
            <Fragment key={n}>
              {j > 0 && ','}
              <a
                href={`#quelle-${n}`}
                aria-label={`${t('article.sources.ref')} ${n}`}
                className="text-inherit underline! underline-offset-2"
              >
                {n}
              </a>
            </Fragment>
          ))}
        </sup>
      );
    });
}

function Paragraphs({ items, render }: { items?: string[]; render: (t: string) => ReactNode[] }) {
  return (
    <>
      {items?.map((p, i) => (
        <p key={i} className={body}>
          {render(p)}
        </p>
      ))}
    </>
  );
}

function Bullets({ items, render }: { items?: string[]; render: (t: string) => ReactNode[] }) {
  if (!items?.length) return null;
  return (
    <ul className={list}>
      {items.map((b, i) => (
        <li key={i}>{render(b)}</li>
      ))}
    </ul>
  );
}

export default function ContentArticleLavender({ content }: { content: ContentArticleContent }) {
  const { t, language } = useLanguage();
  const render = useArticleInline();
  const home = siteHref(language, '/');
  const ctaId = `${content.ctaIdPrefix}_cta`;

  // The page's own sections: the bar names the one the reader is in, the menu
  // lists them all (the table of contents).
  const sections = [
    ...content.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: 'faq', label: content.faqTitle },
    { id: 'quellen', label: t('article.sources.title') },
  ];

  return (
    <NightPage
      nav={
        <NightNav
          logoHref={home}
          bar="always"
          sections={sections}
          action={
            content.navCta && {
              label: content.navCta.label,
              shortLabel: content.navCta.shortLabel,
              href: siteHref(language, content.navCta.route),
              onClick: () => trackCtaClick(`${content.ctaIdPrefix}_nav_cta`, content.navCta!.label),
            }
          }
        />
      }
      footer={
        <NightClosing
          heading={content.cta.headline}
          action={
            <Button variant="solid" asChild>
              <a
                href={siteHref(language, content.cta.route)}
                data-cta={ctaId}
                onClick={() => trackCtaClick(ctaId, content.cta.button)}
              >
                {content.cta.button}
              </a>
            </Button>
          }
        />
      }
    >
      {/* Head: breadcrumb, kicker, h1, the answer first, the key facts. */}
      <section id="top" data-ds="ArticleHead" className="relative w-full">
        <div className="mx-auto flex w-full max-w-frame flex-col gap-8 px-[var(--section-pad-h)] pb-[var(--section-pad-v)] pt-6 md:gap-10 md:pt-8">
          <Breadcrumb
            label={t('lavender.common.breadcrumb')}
            items={[
              { label: t('topNav.products'), href: siteHref(language, '/#products') },
              { label: content.pillar.label, href: siteHref(language, content.pillar.route) },
              { label: content.title },
            ]}
          />
          <div className="flex flex-col gap-4">
            <Eyebrow>{content.kicker}</Eyebrow>
            <h1 className="lav-h1 max-w-[var(--container-measure-wide)] text-lav-navy">{content.title}</h1>
          </div>
          <div className="flex max-w-[var(--container-measure-lead)] flex-col gap-6 break-words">
            <Paragraphs items={content.intro} render={render} />
            <Bullets items={content.keyFacts} render={render} />
          </div>
        </div>
      </section>

      {/* One block per h2, as on the text pages: the heading left from desktop up. */}
      <Section dsName="ArticleBody" innerClassName="flex flex-col">
        {content.sections.map((s) => (
          <SplitBlock key={s.id} id={s.id} title={s.heading} className={ANCHOR_SCROLL_MARGIN}>
            <div className="flex max-w-[var(--container-measure-lead)] flex-col gap-6 break-words">
              <Paragraphs items={s.paragraphs} render={render} />
              <Bullets items={s.bullets} render={render} />
              {s.subsections?.map((sub) => (
                <div key={sub.heading} className="flex flex-col gap-6">
                  <h3 className="lav-h3 text-lav-navy">{sub.heading}</h3>
                  <Paragraphs items={sub.paragraphs} render={render} />
                  <Bullets items={sub.bullets} render={render} />
                </div>
              ))}
              {s.table && (
                <DataTable head={s.table.head} rows={s.table.rows} renderCell={(c) => render(c)} />
              )}
            </div>
          </SplitBlock>
        ))}
      </Section>

      <FaqSection
        id="faq"
        className={ANCHOR_SCROLL_MARGIN}
        title={content.faqTitle}
        items={content.faq.map((f) => ({ question: f.q, answer: render(f.a) }))}
      />

      {/* Further reading, sources and date, then the notes every guide carries. */}
      <Section dsName="ArticleSources" innerClassName="flex flex-col">
        {content.related.length > 0 && (
          <SplitBlock title={content.relatedTitle}>
            <ul className={list}>
              {content.related.map((r) => (
                <li key={r.route}>
                  <a href={siteHref(language, r.route)} className="text-inherit underline! underline-offset-2">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </SplitBlock>
        )}
        <SplitBlock id="quellen" title={t('article.sources.title')} className={ANCHOR_SCROLL_MARGIN}>
          <ol className={cn(list, 'list-decimal')}>
            {content.sources.map((s, i) => (
              <li key={s.url} id={`quelle-${i + 1}`} className={cn(ANCHOR_SCROLL_MARGIN, 'break-words')}>
                <a href={s.url} target="_blank" rel="noopener" className="text-inherit underline! underline-offset-2">
                  {s.title}
                </a>
                {s.publisher && <>, {s.publisher}</>}
                {s.published && <>, {formatArticleDate(s.published, language)}</>}
                {s.retrieved && (
                  <>
                    {' '}
                    ({t('article.sources.retrieved')} {formatArticleDate(s.retrieved, language)})
                  </>
                )}
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3 border-t border-lav-navy/20 pt-6">
            <p className={small}>
              {t('lavender.common.updated')}:{' '}
              <time dateTime={content.updated}>{formatArticleDate(content.updated, language)}</time>
            </p>
            <p className={small}>{t('article.disclaimer')}</p>
            <p className={small}>{t('article.aiNotice')}</p>
          </div>
        </SplitBlock>
      </Section>
    </NightPage>
  );
}
