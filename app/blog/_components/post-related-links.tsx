import Link from "next/link";
import { caseStudyPath, findCaseStudy } from "@/app/work/_lib/case-study-index";
import { getServiceBySlug } from "@/lib/data/services";
import type { BlogPostSummary } from "../_lib/blog-post-types";
import styles from "./blog.module.css";

type RelatedLink = { kind: string; label: string; href: string };

function relatedLinks(post: BlogPostSummary): RelatedLink[] {
  const serviceLinks = post.serviceSlugs.flatMap((slug) => {
    const service = getServiceBySlug(slug);
    return service ? [{ kind: "Service", label: service.title, href: `/services/${service.slug}` }] : [];
  });
  const caseStudyLinks = post.caseStudySlugs.flatMap((slug) => {
    const caseStudy = findCaseStudy(slug);
    return caseStudy ? [{ kind: "Case study", label: caseStudy.clientName, href: caseStudyPath(caseStudy.slug) }] : [];
  });
  return [...serviceLinks, ...caseStudyLinks];
}

export function PostRelatedLinks({ post }: { post: BlogPostSummary }) {
  const links = relatedLinks(post);
  if (links.length === 0) return null;

  return (
    <aside aria-labelledby="related-heading" className={styles.related}>
      <h2 id="related-heading" className={styles.relatedHeading}>
        Related
      </h2>
      <ul className={styles.relatedGrid}>
        {links.map((link) => (
          <li key={link.href} className={styles.relatedCard}>
            <span className={styles.relatedKind}>{link.kind}</span>
            <Link href={link.href} className={styles.cardLink}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
