import type { Post } from "../data/posts";

const WORDS_PER_MINUTE = 200;

/** Reading time in whole minutes. Code is skimmed, so it is not counted. */
export function readingMinutes(post: Post): number {
  const words = post.blocks.reduce((total, block) => {
    switch (block.type) {
      case "p":
      case "h2":
      case "note":
        return total + block.text.split(/\s+/).filter(Boolean).length;
      case "list":
        return (
          total +
          block.items.join(" ").split(/\s+/).filter(Boolean).length
        );
      default:
        return total;
    }
  }, 0);

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}
