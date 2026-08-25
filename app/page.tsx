"use client";

import { Header } from "@/components/Header";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { RepoTable } from "@/components/RepoTable";
// import { RepoForm } from "@/components/RepoForm";
import { useRepoTracker } from "@/lib/hooks/useRepoTracker";

export default function Home() {
  const { repos, loading, addRepo, refreshRepos } = useRepoTracker();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header />

        {/* <RepoForm onAddRepo={addRepo} onRefresh={refreshRepos} /> */}

        {loading && <LoadingSpinner />}

        {!loading && repos.length > 0 && <RepoTable repos={repos} />}

        {!loading && repos.length === 0 && (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No repositories tracked. Add one above to get started!
          </div>
        )}
      </div>
    </div>
  );
}
