"use client";
import Link from "next/link";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import type { Post } from "@/app/_types/Post";

type Props = {
  post: Post;
};

const PostSummary: React.FC<Props> = (props) => {
  const { post } = props;
  const formattedDate = post.createdAt.slice(0, 10);
  const safeHTML = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "br"],
  });

  return (
    <div className="space-y-2 border border-slate-400 p-3">
      <div className="flex items-center justify-between">
        <div className="flex space-x-1.5">
          {post.categories.map(({ category }) => (
            <div
              key={category.id}
              className="rounded-md border border-slate-400 px-2 py-0.5 text-xs text-slate-600"
            >
              {category.name}
            </div>
          ))}
        </div>
      </div>

      <Link href={`/posts/${post.id}`} className="flex gap-3">
        {post.coverImageURL && (
          <Image
            src={post.coverImageURL}
            alt="" // 装飾扱い (タイトルが隣にあるため)
            width={160}
            height={90}
            unoptimized // remotePatterns にないホストでもエラーにしない
            className="aspect-video w-28 shrink-0 self-start rounded-md object-cover sm:w-40"
          />
        )}
        <div className="min-w-0 space-y-1">
          <div className="text-lg font-semibold">{post.title}</div>
          <div
            className="line-clamp-3"
            dangerouslySetInnerHTML={{ __html: safeHTML }}
          />
        </div>
      </Link>
      <div className="text-sm text-slate-500">{formattedDate}</div>
    </div>
  );
};

export default PostSummary;