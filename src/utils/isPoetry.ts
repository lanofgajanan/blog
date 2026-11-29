import type { CollectionEntry } from "astro:content";
import { BLOG_PATH } from "@/content.config";

/**
 * Poems live in `src/content/posts/poetry/`. They are regular posts (so search,
 * tags, RSS and comments keep working) but are listed in their own section.
 */
export function isPoetry(entry: CollectionEntry<"posts">) {
  return entry.filePath?.startsWith(`${BLOG_PATH}/poetry/`) ?? false;
}
