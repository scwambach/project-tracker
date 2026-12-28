"use client";

import { useRef } from "react";
import { RepoGroup } from "@/lib/types";

const TABS: { id: RepoGroup; label: string }[] = [
  { id: "client", label: "Client" },
  { id: "personal", label: "Personal" },
];

interface RepoTabsProps {
  active: RepoGroup;
  counts: Record<RepoGroup, number>;
  onChange: (group: RepoGroup) => void;
}

export function RepoTabs({ active, counts, onChange }: RepoTabsProps) {
  const buttons = useRef<Partial<Record<RepoGroup, HTMLButtonElement | null>>>(
    {},
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = active === "client" ? "personal" : "client";
    onChange(next);
    buttons.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Repository type"
      onKeyDown={handleKeyDown}
      className="mb-4 flex gap-2 border-b border-gray-200 dark:border-gray-700"
    >
      {TABS.map(({ id, label }) => {
        const selected = id === active;
        return (
          <button
            key={id}
            ref={(el) => {
              buttons.current[id] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={selected}
            aria-controls="repo-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            className={`-mb-px px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              selected
                ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            {label} ({counts[id]})
          </button>
        );
      })}
    </div>
  );
}
