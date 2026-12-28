'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useLocale, useTranslations } from 'next-intl';
import { ExternalLink, ChevronDown, Lightbulb, HelpCircle, Heart, HeartHandshakeIcon, StoreIcon, UsersIcon, FlagIcon, ArrowRight, Baby, Calendar, Users } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPhotoGallery } from '@/components/BlogPhotoGallery';
import { final34GalleryPhotos } from '@/content/final34Gallery';
import { siFacebook, siInstagram, siYoutube } from 'simple-icons/icons';
import { getAboutContent, type AboutTab, type AboutTabKey } from '@/content/about-i18n';
import { getAboutPhotos, type LocalizedPhoto } from '@/content/about-photos';
import { getAboutExtra, type AboutExtraLocale } from '@/content/about-extra-i18n';

const TAB_ORDER: AboutTabKey[] = ['wosp', 'scale', 'support', 'world', 'staffs', 'barcelona'];

function isTabKey(value: string): value is AboutTabKey {
    return (TAB_ORDER as string[]).includes(value);
}

function PhotoFigure({ photo, label }: { photo: LocalizedPhoto; label: string }) {
    return (
        <figure className="rounded-xl bg-white border border-red-100 shadow-sm overflow-hidden">
            <div className="relative aspect-[4/3] bg-gray-100">
                <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(min-width: 768px) 520px, 100vw"
                    className={photo.fit === 'contain' ? 'object-contain' : 'object-cover'}
                />
            </div>
            <figcaption className="p-4">
                <p className="text-sm text-gray-800 leading-relaxed">{photo.caption}</p>
                <p className="text-xs text-gray-500 mt-2">
                    {label}:{' '}
                    <a href={photo.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-red-600">
                        {photo.author}
                    </a>
                    , {photo.license}, Wikimedia Commons
                </p>
            </figcaption>
        </figure>
    );
}

function JoinCta({ extra, locale }: { extra: AboutExtraLocale; locale: string }) {
    return (
        <div className="mt-10 rounded-2xl bg-gradient-to-br from-red-600 to-pink-600 text-white p-8 text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-2">{extra.cta.title}</h3>
            <p className="max-w-2xl mx-auto mb-6 text-red-50">{extra.cta.text}</p>
            <div className="flex flex-wrap justify-center gap-3">
                <Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 bg-white text-red-700 hover:bg-red-50 font-semibold px-5 py-2.5 rounded-lg transition-colors">
                    {extra.cta.join}
                    <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href={`/${locale}/donate`} className="inline-flex items-center gap-2 bg-red-800 hover:bg-red-900 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors">
                    <Heart className="w-4 h-4" />
                    {extra.cta.donate}
                </Link>
                <Link href={`/${locale}/news`} className="inline-flex items-center gap-2 border border-white/70 text-white hover:bg-white/10 font-semibold px-5 py-2.5 rounded-lg transition-colors">
                    {extra.cta.news}
                </Link>
            </div>
        </div>
    );
}

function TabPanel({ tab, tabKey, extra, locale }: { tab: AboutTab; tabKey: AboutTabKey; extra: AboutExtraLocale; locale: string }) {
    const photos = getAboutPhotos(tabKey, locale);
    const chartMax = tab.chart ? Math.max(...tab.chart.items.map((i) => i.value)) : 1;
    return (
        <div>
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{tab.title}</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">{tab.intro}</p>
            </div>

            {tab.stats && (
                <div className={`grid grid-cols-2 ${tab.stats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-4 mb-10`}>
                    {tab.stats.map((stat) => (
                        <div key={stat.label} className="rounded-xl bg-white border border-red-100 shadow-sm p-5 text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-700">{stat.label}</div>
                        </div>
                    ))}
                </div>
            )}

            <div className="rounded-lg p-6 md:p-8 bg-white border border-red-100 shadow-sm mb-8 space-y-10">
                {tab.sections.map((section, index) => {
                    const sectionPhotos = photos[index] ?? [];
                    const text = (
                        <section>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{section.title}</h3>
                            <div className="space-y-3 text-gray-700 leading-relaxed">
                                {section.paragraphs.map((p, i) => (
                                    <p key={i}>{p}</p>
                                ))}
                            </div>
                        </section>
                    );
                    if (sectionPhotos.length === 0) return <div key={section.title}>{text}</div>;
                    if (sectionPhotos.length === 1) {
                        return (
                            <div key={section.title} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
                                <div className={index % 2 === 1 ? 'md:order-2' : ''}>{text}</div>
                                <PhotoFigure photo={sectionPhotos[0]} label={extra.labels.photo} />
                            </div>
                        );
                    }
                    return (
                        <div key={section.title}>
                            {text}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                                {sectionPhotos.map((ph) => (
                                    <PhotoFigure key={ph.src} photo={ph} label={extra.labels.photo} />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {tab.facts && (
                <div className="mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Lightbulb className="w-6 h-6 text-amber-500 mr-2" />
                        {extra.labels.facts}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {tab.facts.map((fact, i) => (
                            <div key={i} className="rounded-xl bg-amber-50 border border-amber-200 p-5 text-gray-800 text-sm leading-relaxed">
                                {fact}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {tab.chart && (
                <div className="rounded-lg p-6 md:p-8 bg-white border border-red-100 shadow-sm mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-5">{tab.chart.title}</h3>
                    <div className="space-y-3">
                        {tab.chart.items.map((item) => (
                            <div key={item.label} className="flex items-center gap-3">
                                <div className="w-12 text-sm font-semibold text-gray-700">{item.label}</div>
                                <div className="flex-1 bg-red-50 rounded-full h-7 overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full"
                                        style={{ width: `${Math.max((item.value / chartMax) * 100, 1.5)}%` }}
                                    />
                                </div>
                                <div className="w-24 text-right text-sm font-bold text-red-600">
                                    {item.value.toLocaleString(locale)} {tab.chart!.unit}
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-4">{extra.labels.chartNote}</p>
                </div>
            )}

            {tab.compare && (
                <div className="rounded-lg p-6 md:p-8 bg-white border border-red-100 shadow-sm mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-5">{tab.compare.title}</h3>
                    <div className="mb-4">
                        <div className="text-sm font-semibold text-gray-700 mb-1">{tab.compare.big}</div>
                        <div className="h-8 rounded bg-gray-300 w-full" />
                    </div>
                    <div className="mb-4">
                        <div className="text-sm font-semibold text-gray-700 mb-1">{tab.compare.small}</div>
                        <div className="h-8 rounded bg-gray-100 w-full relative">
                            <div className="absolute left-0 top-0 h-8 bg-red-600 rounded-l" style={{ width: '4px' }} />
                        </div>
                    </div>
                    <p className="text-gray-700">{tab.compare.note}</p>
                </div>
            )}

            {tab.timeline && (
                <div className="rounded-lg p-6 md:p-8 bg-white border border-red-100 shadow-sm mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-5">{tab.timeline.title}</h3>
                    <ol className="relative border-l-2 border-red-200 ml-2 space-y-5">
                        {tab.timeline.items.map((item) => (
                            <li key={item.year + item.text} className="pl-6 relative">
                                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-red-500 border-2 border-white" aria-hidden />
                                <div className="text-sm font-bold text-red-600">{item.year}</div>
                                <p className="text-gray-700">{item.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            )}

            {tab.callout && (
                <div className="bg-red-50 p-6 rounded-lg mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                        <Heart className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" />
                        {tab.callout.title}
                    </h3>
                    {tab.callout.paragraphs.map((p, i) => (
                        <p key={i} className="text-gray-700">{p}</p>
                    ))}
                </div>
            )}

            {tab.faq && (
                <div className="mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <HelpCircle className="w-6 h-6 text-red-600 mr-2" />
                        {extra.labels.faq}
                    </h3>
                    <div className="space-y-3">
                        {tab.faq.map((item) => (
                            <details key={item.q} className="group rounded-lg bg-white border border-red-100 shadow-sm">
                                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-4 font-semibold text-gray-900">
                                    {item.q}
                                    <ChevronDown className="w-5 h-5 text-red-600 flex-shrink-0 transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="px-4 pb-4 text-gray-700 leading-relaxed">{item.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            )}

            {tab.sourceNote && <p className="text-xs text-gray-500 text-center">{tab.sourceNote}</p>}
        </div>
    );
}

export default function AboutPageClient() {
    const t = useTranslations('about');
    const locale = useLocale();
    const content = getAboutContent(locale);
    const extra = getAboutExtra(locale);
    const [active, setActive] = useState<AboutTabKey>('wosp');

    // Deep-link tabs through the URL hash (e.g. /pl/about#sztaby).
    useEffect(() => {
        const read = () => {
            const hash = window.location.hash.replace('#', '');
            if (isTabKey(hash)) {
                setActive(hash);
                document.getElementById('about-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        read();
        window.addEventListener('hashchange', read);
        return () => window.removeEventListener('hashchange', read);
    }, []);

    const selectTab = useCallback((key: AboutTabKey) => {
        setActive(key);
        window.history.replaceState(null, '', `#${key}`);
    }, []);

    const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = TAB_ORDER[(index + (e.key === 'ArrowRight' ? 1 : TAB_ORDER.length - 1)) % TAB_ORDER.length];
        selectTab(next);
        document.getElementById(`about-tab-${next}`)?.focus();
    };

    return (
        <div className="min-h-screen">
            <main className="py-12 bg-gradient-to-br from-white via-red-50 to-pink-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <h1 id="about-tabs" className="text-4xl font-bold text-gray-900 text-center mb-8 scroll-mt-24">{t('title')}</h1>

                    {/* Tab bar */}
                    <div className="mb-10 -mx-4 px-4 overflow-x-auto">
                        <div role="tablist" aria-label={t('title')} className="flex md:justify-center gap-2 min-w-max mx-auto">
                            {TAB_ORDER.map((key, index) => {
                                const selected = key === active;
                                return (
                                    <button
                                        key={key}
                                        id={`about-tab-${key}`}
                                        role="tab"
                                        type="button"
                                        aria-selected={selected}
                                        aria-controls={`about-panel-${key}`}
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => selectTab(key)}
                                        onKeyDown={(e) => onTabKeyDown(e, index)}
                                        className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors ${
                                            selected
                                                ? 'bg-red-600 text-white border-red-600 shadow-md'
                                                : 'bg-white text-gray-800 border-red-200 hover:bg-red-50'
                                        }`}
                                    >
                                        {content.tabs[key]}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {TAB_ORDER.map((key) => (
                        <div
                            key={key}
                            id={`about-panel-${key}`}
                            role="tabpanel"
                            aria-labelledby={`about-tab-${key}`}
                            hidden={key !== active}
                        >
                            {key !== active ? null : key === 'barcelona' ? (
                                <BarcelonaTab />
                            ) : (
                                <>
                                    {key === 'wosp' && (
                                        <WospExtras />
                                    )}
                                    <TabPanel tab={content.tabContent[key]} tabKey={key} extra={extra} locale={locale} />
                                    {key === 'wosp' && <WospFooter />}
                                </>
                            )}
                            {key === active && <JoinCta extra={extra} locale={locale} />}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );

    function WospExtras() {
        return (
            <div className="mb-10">
                        {/* YouTube Video */}
                        <div className="mb-8">
                            <div className="aspect-video w-full max-w-4xl mx-auto">
                                <iframe
                                    className="w-full h-full rounded-lg shadow-lg border-0"
                                    src="https://www.youtube.com/embed/nBXar_Xr5lU"
                                    title="Wielka Orkiestra Świątecznej Pomocy"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
            </div>
        );
    }

    function WospFooter() {
        return (
            <div>
                            {/* 35th Finale goal */}
                            <div className="border-l-4 border-red-500 bg-white pl-5 pr-4 py-4 rounded-r-lg mb-8 not-prose">
                                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center">
                                    <Baby className="w-5 h-5 text-red-600 mr-2 flex-shrink-0" />
                                    {t('page.wospSection.nextFinale.title')}
                                </h3>
                                <p className="text-base text-gray-700 mb-3">{t('page.wospSection.nextFinale.text')}</p>
                                <Link
                                    href={`/${locale}/news/35-final-wosp-zagramy-dla-noworodkow`}
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 hover:underline"
                                >
                                    {t('page.wospSection.nextFinale.link')}
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                <div className="text-center mt-8">
                                <a
                                    href="https://www.wosp.org.pl"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg"
                                >
                                    <span>{t('page.wospSection.visitLink')}</span>
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                </div>
            </div>
        );
    }

    function BarcelonaTab() {
        return (
            <div>
                    {/* WOŚP Barcelona Section */}
                    <div className="mb-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('page.barcelonaSection.title')}</h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                {t('page.barcelonaSection.subtitle')}
                            </p>
                        </div>

                        {/* Mission Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            {t.raw('missionCards').map((card: { title: string; description: string; icon: string }, index: number) => {
                                type IconMapType = { [key: string]: React.ReactNode };
                                const iconMap: IconMapType = {
                                    'heart': <HeartHandshakeIcon className="w-5 h-5 text-red-600" />,
                                    'store': <StoreIcon className="w-5 h-5 text-amber-600" />,
                                    'users': <UsersIcon className="w-5 h-5 text-blue-700" />,
                                    'flag': <FlagIcon className="w-5 h-5 text-green-600" />
                                };
                                const bgColorMap: { [key: string]: string } = {
                                    'heart': 'bg-red-100',
                                    'store': 'bg-amber-100',
                                    'users': 'bg-blue-100',
                                    'flag': 'bg-green-100'
                                };

                                return (
                                    <div key={index} className="group rounded-2xl p-[1px] bg-gradient-to-br from-red-500 via-pink-500 to-orange-400 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
                                        <Card className="rounded-2xl bg-white border border-gray-200/60 shadow-sm transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5 cursor-default h-full">
                                            <CardContent className="p-6 md:p-7 h-full flex flex-col">
                                                <div className="flex items-center mb-3">
                                                    <div className={`w-10 h-10 rounded-full ${bgColorMap[card.icon] || 'bg-gray-100'} flex items-center justify-center mr-3`}>
                                                        {iconMap[card.icon] || <Heart className="w-5 h-5 text-gray-600" />}
                                                    </div>
                                                    <h3 className="text-sm font-semibold text-gray-900">{card.title}</h3>
                                                </div>
                                                <p className="text-sm text-gray-700 flex-grow">{card.description}</p>
                                            </CardContent>
                                        </Card>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* How We Work Section */}
                    <div className="rounded-lg p-8 bg-white border border-red-100 shadow-sm mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('page.workSection.title')}</h2>

                        <div className="prose prose-lg text-gray-700 max-w-none">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                        <Calendar className="w-6 h-6 text-red-600 mr-2" />
                                        {t('page.workSection.seasonTitle')}
                                    </h3>
                                    <p className="mb-4">{t('page.workSection.paragraphs.season1')}</p>
                                    <p className="mb-4">{t('page.workSection.paragraphs.season2')}</p>
                                    <p className="mb-4">{t('page.workSection.paragraphs.season3')}</p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                        <Users className="w-6 h-6 text-red-600 mr-2" />
                                        {t('page.workSection.volunteersTitle')}
                                    </h3>
                                    <p className="mb-4">{t('page.workSection.paragraphs.volunteers1')}</p>
                                    <p className="mb-4">{t('page.workSection.paragraphs.volunteers2')}</p>
                                    <p className="mb-4">{t('page.workSection.paragraphs.volunteers3')}</p>
                                </div>
                            </div>

                            <div className="bg-red-50 p-6 rounded-lg mb-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                    <Heart className="w-6 h-6 text-red-600 mr-2" />
                                    {t('page.workSection.partnersTitle')}
                                </h3>
                                <p className="mb-4">{t('page.workSection.paragraphs.partners1')}</p>
                                <p className="mb-4">{t('page.workSection.paragraphs.partners2')}</p>
                                <p className="mb-4">{t('page.workSection.paragraphs.partners3')}</p>
                                <p>{t('page.workSection.paragraphs.partners4')}</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Section */}
                    <div className="mb-16">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('page.socialsSection.followTitle')}</h2>
                            <p className="text-gray-600">{t('page.socialsSection.description')}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <Link href="https://facebook.com/sztabWOSPBarcelona" target="_blank" rel="noopener noreferrer" className="block">
                                <Card className="border-gray-200/80 transition hover:shadow-md hover:-translate-y-0.5 cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                            <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                                                <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 text-blue-600 fill-current" aria-hidden>
                                                    <path d={siFacebook.path} />
                                                </svg>
                                            </div>
                                            <div className="text-sm font-semibold text-gray-900">Facebook</div>
                                        </div>
                                        <p className="text-sm text-gray-700">{t('page.socialsSection.facebookDesc')}</p>
                                    </CardContent>
                                </Card>
                            </Link>

                            <Link href="https://instagram.com/wospbarcelona" target="_blank" rel="noopener noreferrer" className="block">
                                <Card className="border-gray-200/80 transition hover:shadow-md hover:-translate-y-0.5 cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                            <div className="w-9 h-9 rounded-full bg-pink-100 flex items-center justify-center mr-2">
                                                <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 text-pink-600 fill-current" aria-hidden>
                                                    <path d={siInstagram.path} />
                                                </svg>
                                            </div>
                                            <div className="text-sm font-semibold text-gray-900">Instagram</div>
                                        </div>
                                        <p className="text-sm text-gray-700">{t('page.socialsSection.instagramDesc')}</p>
                                    </CardContent>
                                </Card>
                            </Link>


                            <Link href="https://www.youtube.com/@sztabwospbarcelona3771" target="_blank" rel="noopener noreferrer" className="block">
                                <Card className="border-gray-200/80 transition hover:shadow-md hover:-translate-y-0.5 cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                            <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center mr-2">
                                                <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 text-red-600 fill-current" aria-hidden>
                                                    <path d={siYoutube.path} />
                                                </svg>
                                            </div>
                                            <div className="text-sm font-semibold text-gray-900">YouTube</div>
                                        </div>
                                        <p className="text-sm text-gray-700">{t('page.socialsSection.youtubeDesc')}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </div>
                    </div>

                    {/* 34th Final Section */}
                    <div className="rounded-lg p-8 bg-white border border-red-100 shadow-sm">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('page.final34Section.title')}</h2>

                        <div className="prose prose-lg text-gray-700 max-w-none mb-8">
                            <p className="text-center text-xl mb-6">{t('page.final34Section.intro')}</p>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">{t('page.final34Section.resultsTitle')}</h3>
                                    <div className="bg-red-50 p-6 rounded-lg">
                                        <div className="text-center">
                                            <div className="text-4xl font-bold text-red-600 mb-2">12 408 €</div>
                                            <div className="text-lg text-gray-700">{t('page.final34Section.collectedDesc')}</div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">{t('page.final34Section.medicalTitle')}</h3>
                                    <p>{t('page.final34Section.medicalDesc')}</p>
                                </div>
                            </div>

                            <div className="text-center mt-8 not-prose">
                                <Link
                                    href={`/${locale}/news/dziekujemy-za-34-final-wosp-w-barcelonie`}
                                    className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg"
                                >
                                    <span>{t('page.final34Section.readArticle')}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Photo Gallery */}
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">{t('page.final34Section.galleryTitle')}</h3>
                            <BlogPhotoGallery photos={final34GalleryPhotos} altPrefix={t('page.final34Section.photoAlt')} />
                        </div>
                    </div>

                    {/* 33rd Final Summary */}
                    <div className="rounded-lg p-6 md:p-8 bg-white border border-red-100 shadow-sm mt-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{t('page.final33Summary.title')}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                            <div className="bg-red-50 p-5 rounded-lg text-center">
                                <div className="text-3xl font-bold text-red-600 mb-1">13 881,91 €</div>
                                <div className="text-gray-700">{t('page.final33Summary.collectedDesc')}</div>
                            </div>
                            <p className="md:col-span-2 text-gray-700">{t('page.final33Summary.medicalDesc')}</p>
                        </div>
                        <div className="text-center mt-6">
                            <Link
                                href={`/${locale}/news/tak-wygladal-33-final-wosp-w-barcelonie`}
                                className="inline-flex items-center space-x-2 border border-red-200 text-red-700 hover:bg-red-50 font-semibold px-6 py-3 rounded-lg transition-colors"
                            >
                                <span>{t('page.final33Summary.readArticle')}</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
            </div>
        );
    }
}
