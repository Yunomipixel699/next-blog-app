"use client";

import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/app/_types/Post";

type Props = {
  post: Post;
};

const PostSummary: React.FC<Props> = (props) => {
  const { post } = props;
  const formattedDate = post.createdAt.slice(0, 10);

  return (
    <div className="border border-slate-400 p-3">
      <Link
        href={`/posts/${post.id}`}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        {post.coverImageURL && (
          <Image
            src={post.coverImageURL}
            alt=""
            width={160}
            height={90}
            unoptimized
            className="aspect-video w-full shrink-0 rounded-md object-cover sm:w-40"
          />
        )}

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="break-words text-lg font-semibold">
            {post.title}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {post.categories.map(({ category }) => (
              <div
                key={category.id}
                className="rounded-md border border-slate-400 px-2 py-0.5 text-xs text-slate-600"
              >
                {category.name}
              </div>
            ))}
          </div>

          <div className="text-right text-sm text-slate-500">
            {formattedDate}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PostSummary;