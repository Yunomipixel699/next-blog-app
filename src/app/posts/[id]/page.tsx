"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import type { Post } from "@/app/_types/Post";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";

const Page: React.FC = () => {
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const { id } = useParams() as { id: string };

  useEffect(() => {
    const fetchPost = async () => {
      setIsLoading(true);
      setFetchError(null);
      setPost(null);

      try {
        const response = await fetch(`/api/posts/${id}`, {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("指定idの投稿の取得に失敗しました。");
        }

        const data = await response.json();
        setPost(data as Post);
      } catch (e) {
        setFetchError(
          e instanceof Error
            ? e.message
            : "予期せぬエラーが発生しました",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (isLoading) {
    return (
      <div className="text-gray-500">
        <FontAwesomeIcon
          icon={faSpinner}
          className="mr-1 animate-spin"
        />
        Loading...
      </div>
    );
  }

  if (fetchError) {
    return <div>{fetchError}</div>;
  }

  if (!post) {
    return <div>指定idの投稿の取得に失敗しました。</div>;
  }

  const safeHTML = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "br"],
  });

  return (
    <main>
      <div className="space-y-2">
        <div className="mb-2 text-2xl font-bold">
          {post.title}
        </div>

        <div className="flex gap-1.5">
          {post.categories.map(({ category }) => (
            <div
              key={category.id}
              className="rounded-md border border-slate-400 px-2 py-0.5 text-xs text-slate-600"
            >
              {category.name}
            </div>
          ))}
        </div>

        <div>
          <Image
            src={post.coverImageURL}
            alt={post.title}
            width={800}
            height={450}
            className="rounded-xl"
          />
        </div>

        <div dangerouslySetInnerHTML={{ __html: safeHTML }} />
      </div>
    </main>
  );
};

export default Page;