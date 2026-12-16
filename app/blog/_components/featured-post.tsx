import Link from "next/link";
import type { BlogPostSummary } from "../_lib/blog-post-types";
import { blogPostPath } from "../_lib/blog-posts";
import { PostByline } from "./post-byline";
import { postTopics } from "./post-topics";
import styles from "./blog.module.css";

export function FeaturedPost({ post }: { post: BlogPostSummary }) {
  const topics = postTopics(post);

  return (
    <article className={styles.featured}>
      <div className={styles.featuredMain}>
        <span className={styles.chip}>Latest post</span>
        <h2 className={styles.featuredTitle}>
          <Link href={blogPostPath(post.slug)} className={styles.cardLink}>
            {post.title}
          </Link>
        </h2>
        <p className={styles.featuredDescription}>{post.description}</p>
      </div>
      <div className={styles.featuredSide}>
        <PostByline dates={post.dates} linkAuthor={false} showUpdated={false} />
        {topics.length > 0 ? (
          <ul className={styles.topics} aria-label="Topics">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        ) : null}
        <span className={styles.readLabel} aria-hidden>
          Read the post
        </span>
      </div>
    </article>
  );
}
