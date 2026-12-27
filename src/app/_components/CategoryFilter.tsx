"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";
import type { Category } from "@/app/_types/Category";

type Props = {
  selectedId: string | null; // null は「すべて」
  onChange: (id: string | null) => void;
};

const CategoryFilter: React.FC<Props> = ({ selectedId, onChange }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("カテゴリの取得に失敗しました");
        }
        setCategories((await response.json()) as Category[]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "予期せぬエラーが発生しました");
      }
    };

    fetchCategories();
  }, []);

  if (error) {
    return <p className="mb-3 text-sm text-red-500">{error}</p>;
  }

  const options = [{ id: null, name: "すべて" }, ...categories];

  return (
    <div
      role="group"
      aria-label="カテゴリで絞り込み"
      className="mb-3 flex flex-wrap gap-2"
    >
      {options.map((option) => (
        <button
          key={option.id ?? "all"}
          type="button"
          aria-pressed={selectedId === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            "rounded-md border px-2 py-0.5 text-sm",
            selectedId === option.id
              ? "border-slate-800 bg-slate-800 text-white"
              : "border-slate-400 text-slate-600",
          )}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
