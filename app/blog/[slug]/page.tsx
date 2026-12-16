import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta, Frame, SiteShell, siteStyles } from "@/components/site-light";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { BLOG_SHARE_CARD_ALT } from "../_lib/blog-content";
import { BLOG_INDEX_PATH, blogPostPath, findPublishedBlogPost, publishedBlogPosts } from "../_lib/blog-posts";
import { blogPostStructuredDataNodes } from "../_lib/blog-structured-data";
import { PostByline } from "../_components/post-byline";
import { PostRelatedLinks } from "../_components/post-related-links";
import styles from "../_components/blog.module.css";
import proseStyles from "../_components/prose.module.css";

type BlogPostRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findPublishedBlogPost(slug);
  if (!post) return {};

  const path = blogPostPath(post.slug);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    ...buildSocialShareMetadata({
      title: `${post.title} | Falcore`,
      description: post.description,
      path,
      image: generatedShareCard("blog", BLOG_SHARE_CARD_ALT),
      articleDates: post.dates,
    }),
  };
}

export default async function BlogPostRoute({ params }: BlogPostRouteProps) {
  const { slug } = await params;
  const post = findPublishedBlogPost(slug);
  if (!post) notFound();

  const { default: PostContent } = await post.loadContent();

  return (
    <>
      <JsonLd nodes={blogPostStructuredDataNodes(post)} />
      <SiteShell>
        <Frame as="article" flush aria-labelledby="post-title">
          <header className={styles.postHead}>
            <Link href={BLOG_INDEX_PATH} className={siteStyles.crumb}>
              Blog
            </Link>
            <h1 id="post-title" className={styles.postTitle}>
              {post.title}
            </h1>
            <p className={styles.postLead}>{post.description}</p>
            <div className={styles.postByline}>
              <PostByline dates={post.dates} />
            </div>
          </header>
          <div className={styles.postBody}>
            <div className={proseStyles.prose}>
              <PostContent />
            </div>
            <PostRelatedLinks post={post} />
          </div>
        </Frame>
        <ClosingCta />
      </SiteShell>
    </>
  );
}
