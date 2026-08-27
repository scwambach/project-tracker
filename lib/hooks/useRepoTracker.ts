import { useEffect, useState } from "react";
import { RepoData } from "../types";

const DEFAULT_REPOS = [
  "scwambach/thechugs",
  "scwambach/veganeatsandtreats:main",
  "scwambach/scottwamba.ch:primary",
  "scwambach/urbanseeds",
  "scwambach/poseycounty",
  "scwambach/nextjs-boilerplate:redo",
  "scwambach/hayniescorner",
  "scwambach/sproutdesign-v2",
  "scwambach/hcad-frontporchfest",
  "scwambach/wambachaudio",
  "scwambach/markItDown",
  "scwambach/grantedtristate",
  "scwambach/hauntedhistoricevansville:next-update",
  "scwambach/pangea",
];

export function useRepoTracker() {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [trackedRepos, setTrackedRepos] = useState<string[]>(DEFAULT_REPOS);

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
        body: JSON.stringify({ repos: trackedRepos }),
      });

      const data = await response.json();
      setRepos(data.repos || []);
    } catch (error) {
      console.error("Failed to fetch repo data:", error);
    } finally {
      setLoading(false);
    }
  };

  const addRepo = (repoName: string) => {
    if (repoName && !trackedRepos.includes(repoName)) {
      setTrackedRepos([...trackedRepos, repoName]);
      return true;
    }
    return false;
  };

  const removeRepo = (repoName: string) => {
    setTrackedRepos(trackedRepos.filter((r) => r !== repoName));
  };

  const sortedRepos = [...repos].sort((a, b) => {
    if (!a.lastCommit) return 1;
    if (!b.lastCommit) return -1;
    return (
      new Date(a.lastCommit.date).getTime() -
      new Date(b.lastCommit.date).getTime()
    );
  });

  return {
    repos: sortedRepos,
    loading,
    addRepo,
    refreshRepos: fetchRepoData,
  };
}
