"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { RepoTable } from "@/components/RepoTable";
import { RepoTabs } from "@/components/RepoTabs";
// import { RepoForm } from "@/components/RepoForm";
import { useRepoTracker } from "@/lib/hooks/useRepoTracker";
import { RepoGroup } from "@/lib/types";

export default function Home() {
  const { reposByGroup, counts, loading } = useRepoTracker();
  const [group, setGroup] = useState<RepoGroup>("client");

  // The tab lives in the URL (#personal), so it survives a reload and can be linked to.
  useEffect(() => {
    const readHash = () =>
      setGroup(window.location.hash === "#personal" ? "personal" : "client");
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const changeGroup = (next: RepoGroup) => {
    setGroup(next);
    window.history.replaceState(null, "", `#${next}`);
  };

  const repos = reposByGroup[group];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header />

        {/* <RepoForm onAddRepo={(repo) => addRepo(repo, group)} onRefresh={refreshRepos} /> */}

        <RepoTabs active={group} counts={counts} onChange={changeGroup} />

        <div id="repo-panel" role="tabpanel" aria-labelledby={`tab-${group}`}>
          {loading && <LoadingSpinner />}

          {!loading && repos.length > 0 && <RepoTable repos={repos} />}

          {!loading && repos.length === 0 && (
            <div className="text-center py-12 text-gray-600 dark:text-gray-400">
              No {group} repositories to show.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
