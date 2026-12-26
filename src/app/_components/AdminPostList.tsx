"use client";

import Link from "next/link";
import type { Post } from "@/app/_types/Post";

type Props = {
  posts: Post[];
};

const AdminPostList: React.FC<Props> = ({ posts }) => {
  if (posts.length === 0) {
    return <p>投稿記事がありません。</p>;
  }

  return (
    <div className="space-y-3">
      {posts.map((post) => (
        <div
          key={post.id}
          className="flex items-center justify-between gap-4 rounded-lg border p-4"
        >
          <div className="space-y-2">
            <h2 className="text-lg font-bold">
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

          <div className="flex gap-2">
            <Link
              href={`/admin/posts/${post.id}/edit`}
              className="rounded bg-blue-600 px-3 py-1 text-white"
            >
              編集
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminPostList;