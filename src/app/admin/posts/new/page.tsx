"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/_hooks/useAuth";
import MarkdownEditor from "@/app/_components/MarkdownEditor";
import ValidationAlert from "@/app/_components/ValidationAlert";
import { isValdTitle } from "@/app/_components/isValdTitle";

type Category = {
  id: string;
  name: string;
};

const Page: React.FC = () => {
  const router = useRouter();
  const { token } = useAuth();

  // フォームの入力内容
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImageURL, setCoverImageURL] = useState("");

  // カテゴリ関連
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryIds, setCategoryIds] = useState<string[]>([]);

  // 状態管理
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const titleError = isValdTitle(title);

  // カテゴリ一覧を取得
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories", {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("カテゴリの取得に失敗しました");
        }

        const data: Category[] = await res.json();
        setCategories(data);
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

    fetchCategories();
  }, []);

  // カテゴリの選択・選択解除
  const toggleCategory = (id: string) => {
    setCategoryIds((prev) =>
      prev.includes(id)
        ? prev.filter((categoryId) => categoryId !== id)
        : [...prev, id],
    );
  };

  // 入力内容のバリデーション
  const isValid =
    title.trim().length > 0 &&
    titleError === "" &&
    content.trim().length > 0 &&
    coverImageURL.trim().length > 0;

  // 投稿処理
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!isValid || isSubmitting) return;

    if (!token) {
      setError("ログイン情報を取得できません。再度ログインしてください");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          title: title.trim(),
          content,
          coverImageURL: coverImageURL.trim(),
          categoryIds,
        }),
      });

      if (!res.ok) {
        throw new Error("投稿記事の作成に失敗しました");
      }

      const post: { id: string } = await res.json();

      router.push(`/posts/${post.id}`);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "予期せぬエラーが発生しました",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <main className="mx-auto max-w-2xl pb-16">
      <h1 className="mb-6 text-2xl font-bold">
        投稿記事の新規作成
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* タイトル */}
        <div>
          <label
            htmlFor="title"
            className="mb-1 block font-bold"
          >
            タイトル
          </label>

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

        {/* 本文 */}
        <div>
          <label
            htmlFor="content"
            className="mb-1 block font-bold"
          >
            本文
          </label>

          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="w-full rounded border p-2"
            required
          />
        </div>

        {/* カバー画像 */}
        <div>
          <label
            htmlFor="coverImageURL"
            className="mb-1 block font-bold"
          >
            カバー画像 URL
          </label>

          <input
            id="coverImageURL"
            type="url"
            value={coverImageURL}
            onChange={(e) =>
              setCoverImageURL(e.target.value)
            }
            placeholder="https://..."
            className="w-full rounded border p-2"
            required
          />
        </div>

        {/* カテゴリ */}
        <fieldset>
          <legend className="mb-2 font-bold">
            カテゴリ
          </legend>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <label
                key={category.id}
                className="flex items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={categoryIds.includes(category.id)}
                  onChange={() =>
                    toggleCategory(category.id)
                  }
                />

                {category.name}
              </label>
            ))}
          </div>
        </fieldset>

        {/* エラー表示 */}
        {error && (
          <p className="text-red-500">{error}</p>
        )}

        {/* 投稿ボタン */}
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "投稿中..." : "記事を投稿する"}
        </button>
      </form>
    </main>
  );
};

export default Page;