import { getServiceBySlug } from "@/lib/data/services";
import type { BlogPostSummary } from "../_lib/blog-post-types";

export function postTopics(post: BlogPostSummary) {
  return post.serviceSlugs.flatMap((slug) => {
    const service = getServiceBySlug(slug);
    return service ? [service.title] : [];
  });
}
