import type { Post } from "@/app/_types/Post";

const normalize = (text: string) => text.normalize("NFKC").toLowerCase();

export const toKeywords = (query: string) =>
  normalize(query).split(/\s+/).filter(Boolean);

export const PostFilter = (
  posts: Post[],
  query: string,
  categoryId: string | null,
) => {
  const keywords = toKeywords(query);

  return posts.filter((post) => {
    if (
      categoryId &&
      !post.categories.some(({ category }) => category.id === categoryId)
    ) {
      return false;
    }

    const target = normalize(
      [
        post.title,
        post.content.replace(/<[^>]*>/g, ""),
        ...post.categories.map(({ category }) => category.name),
      ].join("\n"),
    );
    return keywords.every((keyword) => target.includes(keyword));
  });
};