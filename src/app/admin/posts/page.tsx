"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Post } from "@/app/_types/Post";
import AdminPostList from "@/app/_components/AdminPostList";
import CategoryFilter from "@/app/_components/CategoryFilter";

const Page: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("投稿記事の取得に失敗しました");
        }

        const data: Post[] = await response.json();

        setPosts(data);
      } catch (error) {
        setFetchError(
          error instanceof Error
            ? error.message
            : "予期せぬエラーが発生しました",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (fetchError) {
    return <p className="text-red-500">{fetchError}</p>;
  }

  return (
    <main>
      <h1 className="mb-4 text-2xl font-bold">
        投稿記事の管理
      </h1>

      <Link href="/admin/posts/new">
        新規作成
      </Link>

      <div className="mt-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="タイトル・本文・カテゴリで検索"
          aria-label="記事を検索"
          className="mb-3 w-full rounded-md border border-slate-400 px-3 py-1.5"
        />
        <CategoryFilter selectedId={categoryId} onChange={setCategoryId} />
          {(query.length > 0 || categoryId) && (
        <p className="mb-2 text-sm text-slate-500">
          {filteredPosts.length}件の記事が見つかりました
        </p>
      )}
      </div>

      <AdminPostList posts={posts} query={query} categoryId={categoryId} />
      
    </main>
  );
};

export default Page;