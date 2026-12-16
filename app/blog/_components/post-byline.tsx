import Image from "next/image";
import Link from "next/link";
import type { ContentDates } from "@/lib/data/page-dates";
import { FOUNDER_NAME } from "@/lib/site-config";
import { formatPostDate } from "../_lib/format-post-date";
import styles from "./blog.module.css";

export function PostByline({
  dates,
  linkAuthor = true,
  showUpdated = true,
}: {
  dates: ContentDates;
  linkAuthor?: boolean;
  showUpdated?: boolean;
}) {
  const wasUpdated = showUpdated && dates.updatedOn !== dates.publishedOn;

  return (
    <div className={styles.byline}>
      <Image
        src="/concepts/portrait-founder-v3.jpg"
        alt=""
        width={64}
        height={64}
        className={styles.avatar}
      />
      <p className={styles.bylineText}>
        {linkAuthor ? (
          <Link href="/about" rel="author" className={styles.author}>
            {FOUNDER_NAME}
          </Link>
        ) : (
          <span className={styles.author}>{FOUNDER_NAME}</span>
        )}
        <span className={styles.bylineMeta}>
          <time dateTime={dates.publishedOn}>{formatPostDate(dates.publishedOn)}</time>
          {wasUpdated ? (
            <>
              <span aria-hidden> · </span>
              Updated <time dateTime={dates.updatedOn}>{formatPostDate(dates.updatedOn)}</time>
            </>
          ) : null}
        </span>
      </p>
    </div>
  );
}
