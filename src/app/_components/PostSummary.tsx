"use client";
import Link from "next/link";
import type { Post } from "@/app/_types/Post";

type Props = {
  post: Post;
};

const PostSummary: React.FC<Props> = (props) => {
  const { post } = props;
  const formattedDate = post.createdAt.slice(0, 10);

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

      <Link href={`/posts/${post.id}`} className="block space-y-1">
        <div className="text-lg font-semibold">{post.title}</div>
        <div
          className="line-clamp-3"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Link>
              <div className="text-sm text-slate-500">{formattedDate}</div>
    </div>
    
  );
};

export default PostSummary;