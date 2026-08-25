"use client";

import { useState } from "react";

interface RepoFormProps {
  onAddRepo: (repo: string) => boolean;
  onRefresh: () => void;
}

export function RepoForm({ onAddRepo, onRefresh }: RepoFormProps) {
  const [newRepo, setNewRepo] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddRepo(newRepo)) {
      setNewRepo("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex gap-2">
      <input
        type="text"
        value={newRepo}
        onChange={(e) => setNewRepo(e.target.value)}
        placeholder="owner/repository or owner/repository:branch"
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
      >
        Add Repo
      </button>
      <button
        type="button"
        onClick={onRefresh}
        className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
      >
        Refresh
      </button>
    </form>
  );
}
