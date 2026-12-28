import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getPostBySlugAndLocale } from '@/content/blog-i18n';
import { Facebook, Instagram } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { RelatedPosts } from '@/components/RelatedPosts';
import { PostNavigation } from '@/components/PostNavigation';
import { AgeGate } from '@/components/AgeGate';

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlugAndLocale(slug, locale);

  if (!post) {
    return { title: 'Post not found' };
  }

  return {
    title: post.title,
    description: post.excerpt || post.title,
    openGraph: {
      title: post.title,
      description: post.excerpt || post.title,
      type: 'article',
      publishedTime: post.date,
      // Social networks don't render SVG: use the PNG twin of an SVG cover
      images: post.coverImage ? [{ url: post.coverImage.replace(/\.svg$/, '.png') }] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations('blog');
  const post = getPostBySlugAndLocale(slug, locale);
  if (!post) return notFound();

  return (
    <main className="py-16 bg-gradient-to-br from-white via-red-50 to-pink-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href={`/${locale}/news`} className="text-red-600 hover:underline">
            {t('backToBlog')}
          </Link>
        </div>
        {/* Hero cover */}
        {post.coverImage && (
          <div className="mb-6 overflow-hidden rounded-xl border border-red-100 shadow-sm bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverImage} alt={post.title} className={post.coverFit === 'contain' ? 'w-full h-56 md:h-72 object-contain' : 'w-full h-56 md:h-72 object-cover'} />
          </div>
        )}

        <Card className="bg-white border border-red-100 shadow-sm">
          <CardContent className="p-6 md:p-8 space-y-6">
            <header className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{post.title}</h1>
              <div className="text-sm text-gray-500">{post.date}</div>
            </header>

            {/* Excerpt hidden on single post per request */}

            {(() => {
              const body = post.sections.map((s, i) => (
              <section key={i} className="space-y-3">
                {s.title && (
                  <h2 className="text-xl font-semibold text-gray-900">{s.title}</h2>
                )}
                <div className="max-w-none leading-relaxed text-gray-900 [&_p:not(.text-white):not(.text-white\/90)]:text-gray-900 [&_h1:not(.text-white)]:text-gray-900 [&_h2:not(.text-white)]:text-gray-900 [&_h3:not(.text-white)]:text-gray-900 [&_li]:text-gray-900 [&_strong:not(.text-white)]:text-gray-900 [&_em]:text-gray-900/90 [&_a]:text-red-700 [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:marker:text-gray-500 [&_img]:rounded-lg [&_img]:border">
                  {s.body}
                </div>
              </section>
              ));
              return post.ageGate ? <AgeGate locale={locale}>{body}</AgeGate> : <>{body}</>;
            })()}

            {/* removed original source link per request */}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="pt-4 border-t">
                <div className="text-sm font-semibold text-gray-900 mb-2">{t('tags')}</div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center rounded-full bg-gray-100 text-gray-700 px-3 py-1 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Social links */}
            {(post.social?.facebook || post.social?.instagram) && (
              <div className="pt-4 border-t">
                <div className="text-sm font-semibold text-gray-900 mb-2">{t('followUs')}</div>
                <div className="flex gap-3">
                  {post.social?.facebook && (
                    <Button asChild variant="outline">
                      <Link href={post.social.facebook} target="_blank" rel="noopener noreferrer">
                        <Facebook className="w-4 h-4 mr-2" /> Facebook
                      </Link>
                    </Button>
                  )}
                  {post.social?.instagram && (
                    <Button asChild variant="outline">
                      <Link href={post.social.instagram} target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-4 h-4 mr-2" /> Instagram
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <PostNavigation
          locale={locale}
          currentSlug={post.slug}
          labels={{ navigation: t('postNavigation'), newer: t('newerPost'), older: t('olderPost') }}
        />

        <RelatedPosts locale={locale} currentSlug={post.slug} title={t('relatedTitle')} readMoreLabel={t('readMore')} />
      </div>
    </main>
  );
}
