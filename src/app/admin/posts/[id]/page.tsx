"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import MarkdownEditor from "@/app/_components/MarkdownEditor";
import ValidationAlert from "@/app/_components/ValidationAlert";
import { isValdTitle } from "@/app/_components/isValdTitle";

type Category = {
  id: string;
  name: string;
};

type PostData = {
  id: string;
  title: string;
  content: string;
  coverImageURL: string | null;
  categories: {
    category: Category;
  }[];
};

const Page: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImageURL, setCoverImageURL] = useState("");

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryIds, setCategoryIds] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const titleError = isValdTitle(title);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postResponse, categoryResponse] =
          await Promise.all([
            fetch(`/api/posts/${id}`, {
              cache: "no-store",
            }),
            fetch("/api/categories", {
              cache: "no-store",
            }),
          ]);

        if (!postResponse.ok || !categoryResponse.ok) {
          throw new Error("データの取得に失敗しました");
        }

        const post: PostData = await postResponse.json();
        const categoryData: Category[] =
          await categoryResponse.json();

        setTitle(post.title);
        setContent(post.content);
        setCoverImageURL(post.coverImageURL ?? "");

        setCategories(categoryData);
        setCategoryIds(
          post.categories.map(({ category }) => category.id),
        );
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "予期せぬエラーが発生しました",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleCategoryChange = (categoryId: string) => {
    setCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    if (titleError) return;
    setIsSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/admin/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          coverImageURL,
          categoryIds,
        }),
      });

      if (!response.ok) {
        throw new Error("記事の更新に失敗しました");
      }

      router.push("/admin/posts");
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "予期せぬエラーが発生しました",
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">
        投稿記事の編集
      </h1>

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="title">タイトル</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border p-2"
            required
          />
          <ValidationAlert msg={titleError} />
        </div>

        <div className="space-y-2">
          <label htmlFor="content">本文</label>
          <MarkdownEditor value={content} onChange={setContent} />
        </div>

        <div className="space-y-2">
          <label htmlFor="coverImageURL">
            カバー画像URL
          </label>
          <input
            id="coverImageURL"
            type="text"
            value={coverImageURL}
            onChange={(e) =>
              setCoverImageURL(e.target.value)
            }
            className="w-full rounded border p-2"
          />
        </div>

        <fieldset className="space-y-2">
          <legend>カテゴリー</legend>

          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <label
                key={category.id}
                className="flex items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={categoryIds.includes(category.id)}
                  onChange={() =>
                    handleCategoryChange(category.id)
                  }
                />
                {category.name}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isSaving || titleError !== ""}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {isSaving ? "保存中..." : "変更を保存"}
          </button>

          <Link
            href="/admin/posts"
            className="rounded border px-4 py-2"
          >
            戻る
          </Link>
        </div>
      </form>
    </main>
  );
};

export default Page;