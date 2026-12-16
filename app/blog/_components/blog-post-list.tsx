import Link from "next/link";
import type { BlogPostSummary } from "../_lib/blog-post-types";
import { blogPostPath } from "../_lib/blog-posts";
import { formatPostDate } from "../_lib/format-post-date";
import styles from "./blog.module.css";

export function BlogPostList({ posts }: { posts: BlogPostSummary[] }) {
  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug} className={styles.row}>
          <time dateTime={post.dates.publishedOn} className={styles.rowDate}>
            {formatPostDate(post.dates.publishedOn)}
          </time>
          <div className={styles.rowBody}>
            <h3 className={styles.rowTitle}>
              <Link href={blogPostPath(post.slug)} className={styles.cardLink}>
                {post.title}
              </Link>
            </h3>
            <p className={styles.rowDescription}>{post.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
