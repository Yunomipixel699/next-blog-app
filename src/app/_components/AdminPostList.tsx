"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/app/_types/Post";
import { PostFilter, toKeywords } from "@/app/_components/PostFilter";

type Props = {
  posts: Post[];
  query: string;
  categoryId: string | null;
};

const AdminPostList: React.FC<Props> = ({
  posts: initialPosts,
  query,
  categoryId,
}) => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [error, setError] = useState("");

  const handleDelete = async (id: string) => {
    if (!window.confirm("この記事を削除しますか？")) {
      return;
    }

    setError("");

    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("投稿記事の削除に失敗しました");
      }

      setPosts((prev) =>
        prev.filter((post) => post.id !== id),
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "予期せぬエラーが発生しました",
      );
    }
  };

  const visiblePosts = PostFilter(posts, query, categoryId);
  const isFiltering = toKeywords(query).length > 0 || categoryId !== null;

  return (
    <div className="space-y-3">
      {error && <p className="text-red-500">{error}</p>}

      {isFiltering && (
        <p className="text-sm text-slate-500">
          {visiblePosts.length}件の記事が見つかりました
        </p>
      )}

      {visiblePosts.length === 0 && (
        <p>投稿記事がありません。</p>
      )}

      {visiblePosts.map((post) => (
        <div
          key={post.id}
          className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:gap-4"
        >
                    {post.coverImageURL && (
            <Image
              src={post.coverImageURL}
              alt="" // 装飾扱い (タイトルが隣にあるため)
              width={160}
              height={90}
              unoptimized // remotePatterns にないホストでもエラーにしない
              className="aspect-video w-full shrink-0 rounded-md object-cover sm:w-40"
            />
          )}

          <div className="min-w-0 flex-1 space-y-2">
            <h2 className="break-words text-lg font-bold">

              {post.title}
            </h2>

            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString("ja-JP")}
            </p>

            <div className="flex flex-wrap gap-2">
              {post.categories.map(({ category }) => (
                <span
                  key={category.id}
                  className="rounded border px-2 py-0.5 text-xs"
                >
                  {category.name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 justify-end gap-2">
            <Link
              href={`/admin/posts/${post.id}/edit`}
              className="rounded bg-blue-600 px-3 py-1 text-white"
            >
              編集
            </Link>

            <button
              type="button"
              onClick={() => handleDelete(post.id)}
              className="rounded bg-red-600 px-3 py-1 text-white"
            >
              削除
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminPostList;