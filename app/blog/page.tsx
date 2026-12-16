import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCta, Frame, PageHero, SiteShell, TwoTone } from "@/components/site-light";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { BLOG_INDEX_DESCRIPTION, BLOG_INDEX_TITLE, BLOG_SHARE_CARD_ALT } from "./_lib/blog-content";
import { BLOG_INDEX_PATH, publishedBlogPosts } from "./_lib/blog-posts";
import { blogIndexStructuredDataNodes } from "./_lib/blog-structured-data";
import { BlogPostList } from "./_components/blog-post-list";
import { FeaturedPost } from "./_components/featured-post";
import styles from "./_components/blog.module.css";

export const metadata: Metadata = {
  title: BLOG_INDEX_TITLE,
  description: BLOG_INDEX_DESCRIPTION,
  alternates: { canonical: BLOG_INDEX_PATH },
  ...buildSocialShareMetadata({
    title: `${BLOG_INDEX_TITLE} | Falcore`,
    description: BLOG_INDEX_DESCRIPTION,
    path: BLOG_INDEX_PATH,
    image: generatedShareCard("blog", BLOG_SHARE_CARD_ALT),
  }),
};

export default function BlogIndexPage() {
  const posts = publishedBlogPosts();
  if (posts.length === 0) notFound();
  const [featured, ...earlier] = posts;

  return (
    <>
      <JsonLd nodes={blogIndexStructuredDataNodes(posts)} />
      <SiteShell>
        <PageHero
          title="Blog."
          soft="Notes from projects I’ve built."
          lead="What worked, what didn’t, and what I’d do again for the next client."
          actions={false}
        />
        <Frame tone="soft" aria-label="Latest post">
          <div className={styles.featuredWrap}>
            <FeaturedPost post={featured} />
          </div>
        </Frame>
        {earlier.length > 0 ? (
          <Frame aria-labelledby="earlier-posts">
            <div className={styles.listHead}>
              <TwoTone id="earlier-posts" size="small">
                Earlier posts
              </TwoTone>
            </div>
            <div className={styles.listWrap}>
              <BlogPostList posts={earlier} />
            </div>
          </Frame>
        ) : null}
        <ClosingCta />
      </SiteShell>
    </>
  );
}
