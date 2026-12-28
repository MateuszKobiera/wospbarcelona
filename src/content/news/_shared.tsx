import React from 'react';
import type { BlogPostI18n } from '@/content/blog-i18n';
import { InstagramReel } from '@/components/SocialEmbeds';

/**
 * Shared types + renderer for data-driven blog articles in `src/content/news/`.
 * Each article is a plain `NewsSource` object; `buildPost` turns it into a `BlogPostI18n`.
 * Paragraph/list text supports **bold** markup.
 */

export type Locale = 'pl' | 'en' | 'es' | 'ca';

export type NewsImage = {
    src: string;
    alt: string;
    caption?: string;
    /** Attribution for third-party (e.g. Wikimedia Commons) photos */
    credit?: { author: string; license: string; url: string };
    /** Show the whole image without cropping (e.g. posters) */
    fit?: 'contain';
};

export type NewsSection = {
    title?: string;
    p?: string[];
    ul?: string[];
    ol?: string[];
    /** Highlighted box with a key number */
    highlight?: { value: string; label: string };
    /** Infographic tiles with big numbers */
    stats?: { value: string; label: string }[];
    /** Horizontal bar chart comparing two series (e.g. declared vs final amount) */
    bars?: { legend: [string, string]; rows: { label: string; a: number; b: number; aText: string; bText: string }[] };
    /** Pull quote */
    quote?: { text: string; author: string };
    /** Embedded Instagram post/reel (iframe), shown after the image; `url` is the post URL, e.g. https://www.instagram.com/reel/XYZ/ */
    embed?: { url: string; title: string };
    /** Image shown after the text of the section (or inside the text, see `imageAfter`) */
    image?: NewsImage;
    /** 0-based index of the paragraph in `p` after which the image is placed (default: after all the text) */
    imageAfter?: number;
    /** Cards for businesses/organisations (logo, name, short text, external link) */
    cards?: NewsCard[];
    /** Internal call-to-action link; `href` is locale-less, e.g. '/sponsors/34-final' */
    cta?: { label: string; href: string };
    /** Files to download (e.g. colouring pages); `file` is a public path, `thumb` defaults to `file` */
    downloads?: NewsDownload[];
    /** Instagram reel shortcode, embedded after the text (loads only after consent) */
    reel?: string;
};

export type NewsDownload = {
    title: string;
    file: string;
    thumb?: string;
    /** Short description under the title, e.g. "A4, JPG" */
    note?: string;
};

export type NewsCard = {
    name: string;
    logo?: string;
    /** Short label above the name, e.g. "Cukiernia" */
    kind?: string;
    text: string;
    url?: string;
    linkLabel?: string;
    /** Extra links shown under the main one, e.g. social media profiles */
    links?: { label: string; url: string }[];
};

export type NewsLocalized = {
    title: string;
    excerpt: string;
    sections: NewsSection[];
};

export type NewsSource = {
    slug: string;
    date: string;
    coverImage: string;
    /** Show the header image whole (posters, logos) instead of cropping it. */
    coverFit?: 'contain';
    thumbnailImage?: string;
    tags: string[];
    /** Require 18+ confirmation before the article body is shown */
    ageGate?: boolean;
    sources?: { label: string; url: string }[];
    content: Record<Locale, NewsLocalized>;
};

const sourcesLabel: Record<Locale, string> = { pl: 'Źródła', en: 'Sources', es: 'Fuentes', ca: 'Fonts' };
const downloadLabel: Record<Locale, string> = { pl: 'Pobierz', en: 'Download', es: 'Descargar', ca: 'Descarrega' };
const photoLabel: Record<Locale, string> = { pl: 'Fot.', en: 'Photo:', es: 'Foto:', ca: 'Foto:' };

function renderInline(text: string): React.ReactNode {
    return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <React.Fragment key={i}>{part}</React.Fragment>
    );
}

function renderImage(img: NewsImage, locale: Locale) {
    return (
        <figure className="my-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} loading="lazy" className={img.fit === 'contain' ? 'mx-auto w-full max-w-xl h-auto rounded-xl shadow-md' : 'w-full max-h-[480px] object-cover rounded-xl shadow-md'} />
            {(img.caption || img.credit) && (
                <figcaption className="mt-2 text-sm text-gray-500">
                    {img.caption}
                    {img.credit && (
                        <span className="block text-xs">
                            {photoLabel[locale]} {img.credit.author},{' '}
                            <a href={img.credit.url} target="_blank" rel="noopener noreferrer">
                                {img.credit.license}
                            </a>
                            , Wikimedia Commons
                        </span>
                    )}
                </figcaption>
            )}
        </figure>
    );
}

function renderSection(section: NewsSection, locale: Locale): React.ReactNode {
    return (
        <div className="space-y-3">
            {section.highlight && (
                <div className="bg-gradient-to-r from-red-50 via-pink-50 to-orange-50 rounded-xl p-6 border border-red-200 text-center shadow-sm">
                    <div className="text-3xl md:text-4xl font-extrabold text-red-600 mb-1">{section.highlight.value}</div>
                    <p className="text-gray-700 font-medium">{section.highlight.label}</p>
                </div>
            )}
            {section.stats && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 not-prose">
                    {section.stats.map((st) => (
                        <div key={st.label} className="rounded-xl border border-red-200 bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 p-4 text-center shadow-sm">
                            <div className="text-3xl md:text-4xl font-extrabold leading-tight text-red-600">{st.value}</div>
                            <p className="mt-1 text-sm font-medium text-gray-700">{st.label}</p>
                        </div>
                    ))}
                </div>
            )}
            {section.bars && (
                <div className="not-prose rounded-xl border border-red-100 bg-white p-4 shadow-sm">
                    <div className="mb-3 flex flex-wrap gap-4 text-xs font-semibold text-gray-600">
                        <span className="inline-flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-pink-300" />{section.bars.legend[0]}</span>
                        <span className="inline-flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-red-600" />{section.bars.legend[1]}</span>
                    </div>
                    {(() => {
                        const max = Math.max(...section.bars.rows.map((r) => Math.max(r.a, r.b)));
                        return section.bars.rows.map((r) => (
                            <div key={r.label} className="mb-3 last:mb-0">
                                <div className="mb-1 text-sm font-bold text-gray-900">{r.label}</div>
                                <div className="flex items-center gap-2">
                                    <div className="h-4 rounded bg-pink-300" style={{ width: `${(r.a / max) * 100}%` }} />
                                    <span className="text-xs text-gray-600 whitespace-nowrap">{r.aText}</span>
                                </div>
                                <div className="mt-1 flex items-center gap-2">
                                    <div className="h-4 rounded bg-red-600" style={{ width: `${(r.b / max) * 100}%` }} />
                                    <span className="text-xs font-semibold text-gray-900 whitespace-nowrap">{r.bText}</span>
                                </div>
                            </div>
                        ));
                    })()}
                </div>
            )}
            {section.p?.map((para, i) => (
                <React.Fragment key={i}>
                    <p>{renderInline(para)}</p>
                    {section.image && section.imageAfter === i && renderImage(section.image, locale)}
                </React.Fragment>
            ))}
            {section.ul && (
                <ul className="space-y-1">
                    {section.ul.map((li, i) => (
                        <li key={i}>{renderInline(li)}</li>
                    ))}
                </ul>
            )}
            {section.ol && (
                <ol className="space-y-1">
                    {section.ol.map((li, i) => (
                        <li key={i}>{renderInline(li)}</li>
                    ))}
                </ol>
            )}
            {section.reel && <InstagramReel id={section.reel} />}
            {section.quote && (
                <blockquote className="border-l-4 border-red-500 bg-red-50/60 rounded-r-lg px-5 py-4 italic">
                    <p>„{section.quote.text}”</p>
                    <footer className="mt-2 text-sm not-italic font-semibold text-red-700">— {section.quote.author}</footer>
                </blockquote>
            )}
            {section.cards && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
                    {section.cards.map((card) => (
                        <div key={card.name} className="flex gap-4 rounded-xl border border-red-100 bg-white p-4 shadow-sm">
                            {card.logo && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={card.logo} alt={`${card.name} logo`} loading="lazy" className="h-16 w-16 flex-none rounded-lg object-contain bg-white border-0" />
                            )}
                            <div className="min-w-0">
                                {card.kind && <div className="text-xs font-semibold uppercase tracking-wide text-red-600">{card.kind}</div>}
                                <div className="font-bold text-gray-900">{card.name}</div>
                                <p className="mt-1 text-sm text-gray-700">{renderInline(card.text)}</p>
                                {card.url && (
                                    <a href={card.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold">
                                        {card.linkLabel ?? card.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} →
                                    </a>
                                )}
                                {card.links && card.links.length > 0 && (
                                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                                        {card.links.map((l) => (
                                            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold">
                                                {l.label} →
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {section.downloads && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
                    {section.downloads.map((d) => (
                        <div key={d.file} className="flex flex-col rounded-xl border border-red-100 bg-white p-3 shadow-sm">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={d.thumb ?? d.file} alt={d.title} loading="lazy" className="w-full h-64 object-contain rounded-lg bg-white border border-gray-100" />
                            <div className="mt-3 font-bold text-gray-900">{d.title}</div>
                            {d.note && <p className="text-sm text-gray-600">{d.note}</p>}
                            <a
                                href={d.file}
                                download
                                className="mt-3 inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 font-semibold no-underline! hover:bg-red-700 text-white!"
                            >
                                {downloadLabel[locale]} ↓
                            </a>
                        </div>
                    ))}
                </div>
            )}
            {section.image && section.imageAfter === undefined && renderImage(section.image, locale)}
            {section.embed && (
                <div className="flex justify-center my-4">
                    <iframe
                        src={`${section.embed.url.replace(/\/$/, '')}/embed`}
                        title={section.embed.title}
                        loading="lazy"
                        allowFullScreen
                        className="w-full max-w-[400px] h-[720px] rounded-xl border border-gray-200 bg-white shadow-md"
                    />
                </div>
            )}
            {section.cta && (
                <p>
                    <a href={`/${locale}${section.cta.href}`} className="inline-flex items-center rounded-lg bg-red-600 px-5 py-2.5 font-semibold no-underline! hover:bg-red-700 text-white!">
                        {section.cta.label} →
                    </a>
                </p>
            )}
        </div>
    );
}

export function buildPost(src: NewsSource): BlogPostI18n {
    const build = (locale: Locale) => {
        const c = src.content[locale];
        const sections: { title?: string; body: React.ReactNode }[] = c.sections.map((s) => ({ title: s.title, body: renderSection(s, locale) }));
        if (src.sources && src.sources.length > 0) {
            sections.push({
                body: (
                    <p className="text-sm text-gray-500 border-t pt-4">
                        {sourcesLabel[locale]}:{' '}
                        {src.sources.map((s, i) => (
                            <React.Fragment key={s.url}>
                                {i > 0 && ', '}
                                <a href={s.url} target="_blank" rel="noopener noreferrer">
                                    {s.label}
                                </a>
                            </React.Fragment>
                        ))}
                    </p>
                ),
            });
        }
        return { title: c.title, excerpt: c.excerpt, sections };
    };

    return {
        slug: src.slug,
        date: src.date,
        coverImage: src.coverImage,
        coverFit: src.coverFit,
        thumbnailImage: src.thumbnailImage,
        tags: src.tags,
        ageGate: src.ageGate,
        social: {
            facebook: 'https://www.facebook.com/sztabWOSPBarcelona',
            instagram: 'https://www.instagram.com/wospbarcelona/',
        },
        content: { pl: build('pl'), en: build('en'), es: build('es'), ca: build('ca') },
    };
}
