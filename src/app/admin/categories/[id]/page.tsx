"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export default function EditCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategory = async () => {
      setIsLoading(true);
      setError("");

      try {
        const res = await fetch("/api/categories", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("カテゴリの取得に失敗しました");
        }

        const categories: Category[] = await res.json();
        const category = categories.find(
          (category) => category.id === id
        );

        if (!category) {
          throw new Error("カテゴリが見つかりません");
        }

        setName(category.name);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : String(error)
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategory();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) return;

    setIsProcessing(true);
    setError("");

    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: name.trim() }),
      });

      if (!res.ok) {
        throw new Error("カテゴリの変更に失敗しました");
      }

      router.push("/admin/categories");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`「${name}」を削除しますか？`)) {
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("カテゴリの削除に失敗しました");
      }

      router.push("/admin/categories");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">カテゴリ編集</h1>
        <Link href="/admin/categories" className="text-blue-600">
          一覧に戻る
        </Link>
      </div>

      {error && <p className="mb-4 text-red-500">{error}</p>}

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-2 block font-medium">
            カテゴリ名
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded border p-2"
          />
        </div>

        <div className="flex justify-between">
          <button
            type="submit"
            disabled={isProcessing || !name.trim()}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            変更を保存
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={isProcessing}
            className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            削除
          </button>
        </div>
      </form>
    </main>
  );
}