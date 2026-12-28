import { useEffect, useState } from "react";
import trackedByGroup from "../repos.json";
import { RepoData, RepoGroup } from "../types";

export function useRepoTracker() {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [trackedRepos, setTrackedRepos] = useState<Record<RepoGroup, string[]>>(trackedByGroup);

  useEffect(() => {
    fetchRepoData();
  }, [trackedRepos]);

  const fetchRepoData = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/repos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          repos: [...trackedRepos.client, ...trackedRepos.personal],
        }),
      });

      const data = await response.json();
      setRepos(data.repos || []);
    } catch (error) {
      console.error("Failed to fetch repo data:", error);
    } finally {
      setLoading(false);
    }
  };

  const addRepo = (repoName: string, group: RepoGroup) => {
    const tracked = [...trackedRepos.client, ...trackedRepos.personal];
    if (repoName && !tracked.includes(repoName)) {
      setTrackedRepos({
        ...trackedRepos,
        [group]: [...trackedRepos[group], repoName],
      });
      return true;
    }
    return false;
  };

  const sortedRepos = [...repos].sort((a, b) => {
    if (!a.lastCommit) return 1;
    if (!b.lastCommit) return -1;
    return (
      new Date(a.lastCommit.date).getTime() -
      new Date(b.lastCommit.date).getTime()
    );
  });

  const inGroup = (group: RepoGroup) =>
    sortedRepos.filter((r) => trackedRepos[group].includes(r.fullName));

  return {
    reposByGroup: { client: inGroup("client"), personal: inGroup("personal") },
    counts: {
      client: trackedRepos.client.length,
      personal: trackedRepos.personal.length,
    },
    loading,
    addRepo,
    refreshRepos: fetchRepoData,
  };
}
