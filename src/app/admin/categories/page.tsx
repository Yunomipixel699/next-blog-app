"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`${res.status}: ${res.statusText}`);
        }

        const data: Category[] = await res.json();
        setCategories(data);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : String(error);

        setError(`カテゴリの取得に失敗しました: ${message}`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          カテゴリ一覧
        </h1>

        <Link
          href="/admin/categories/new"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          新規作成
        </Link>
      </div>

      {categories.length === 0 ? (
        <p>カテゴリが登録されていません。</p>
      ) : (
        <ul className="divide-y rounded border">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/admin/categories/${category.id}`}
                className="flex items-center justify-between p-4 hover:bg-gray-100"
              >
                <span className="font-medium">
                  {category.name}
                </span>

                <span className="text-sm text-gray-500">
                  編集 →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}