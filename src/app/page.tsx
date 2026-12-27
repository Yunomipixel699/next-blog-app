"use client";

import { useState, useEffect } from "react";
import type { Post } from "@/app/_types/Post";
import PostSummary from "@/app/_components/PostSummary";
import CategoryFilter from "@/app/_components/CategoryFilter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const Page: React.FC = () => {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `データの取得に失敗しました (${response.status})`,
          );
        }

        const data = await response.json();
        setPosts(data as Post[]);
      } catch (e) {
        setFetchError(
          e instanceof Error ? e.message : "予期せぬエラーが発生しました",
        );
      }
    };

    fetchPosts();
  }, []);

  if (fetchError) {
    return <div>{fetchError}</div>;
  }

  if (!posts) {
    return (
      <div className="text-gray-500">
        <FontAwesomeIcon icon={faSpinner} className="mr-1 animate-spin" />
        Loading...
      </div>
    );
  }

  // 全角/半角・大文字/小文字の違いを無視する
  const normalize = (text: string) => text.normalize("NFKC").toLowerCase();

  // 空白区切りのキーワードをすべて含む記事だけを残す
  const keywords = normalize(query).split(/\s+/).filter(Boolean);
  const filteredPosts = posts.filter((post) => {
    // 選択中のカテゴリを持たない記事は除外する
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

  return (
    <main>
      <div className="mb-2 text-2xl font-bold">投稿記事の一覧</div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="タイトル・本文・カテゴリで検索"
        aria-label="記事を検索"
        className="mb-3 w-full rounded-md border border-slate-400 px-3 py-1.5"
      />
      <CategoryFilter selectedId={categoryId} onChange={setCategoryId} />
      {(keywords.length > 0 || categoryId) && (
        <p className="mb-2 text-sm text-slate-500">
          {filteredPosts.length}件の記事が見つかりました
        </p>
      )}
      <div className="space-y-3">
        {filteredPosts.map((post) => (
          <PostSummary key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
};

export default Page;