"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";

interface RepoData {
  fullName: string;
  owner?: string;
  repo?: string;
  lastCommit?: {
    sha: string;
    message: string;
    author: string;
    date: string;
    url: string;
  } | null;
  repoUrl?: string;
  description?: string;
  defaultBranch?: string;
  error?: string;
}

export default function Home() {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [newRepo, setNewRepo] = useState("");

  // Default repos to track
  const [trackedRepos, setTrackedRepos] = useState<string[]>([
    "scwambach/thechugs",
    "scwambach/veganeatsandtreats:main",
    "scwambach/scottwamba.ch",
    "scwambach/urbanseeds",
    "scwambach/poseycounty",
    "scwambach/hayniescorner",
    "scwambach/sproutdesign-v2",
    "scwambach/hcad-frontporchfest",
    "scwambach/wambachaudio",
    "scwambach/markItDown",
    "scwambach/grantedtristate",
    "scwambach/hauntedhistoricevansville:next-update",
    "scwambach/pangea",
  ]);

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

  const addRepo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRepo && !trackedRepos.includes(newRepo)) {
      setTrackedRepos([...trackedRepos, newRepo]);
      setNewRepo("");
    }
  };

  const removeRepo = (repoName: string) => {
    setTrackedRepos(trackedRepos.filter((r) => r !== repoName));
  };

  const getCardAgeStyle = (lastCommitDate: string) => {
    const now = new Date();
    const commitDate = new Date(lastCommitDate);
    const daysSinceCommit = Math.floor(
      (now.getTime() - commitDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    // Fresh: 0-7 days - vibrant and alive
    if (daysSinceCommit <= 7) {
      return {
        border: "border-green-300 dark:border-green-700",
        bg: "bg-white dark:bg-gray-800",
        opacity: "opacity-100",
        statusColor: "text-green-600 dark:text-green-400",
        statusIcon: "text-green-600 dark:text-green-400",
        emoji: "🌱",
        label: "Fresh & Active",
        pulse: "animate-pulse",
      };
    }
    // Recent: 8-21 days - still healthy
    if (daysSinceCommit <= 21) {
      return {
        border: "border-yellow-300 dark:border-yellow-700",
        bg: "bg-white dark:bg-gray-800",
        opacity: "opacity-95",
        statusColor: "text-yellow-600 dark:text-yellow-400",
        statusIcon: "text-yellow-600 dark:text-yellow-400",
        emoji: "🌿",
        label: "Pretty Fresh",
        pulse: "",
      };
    }
    // Aging: 22-45 days - needs attention
    if (daysSinceCommit <= 45) {
      return {
        border: "border-orange-300 dark:border-orange-700",
        bg: "bg-gray-50 dark:bg-gray-800",
        opacity: "opacity-90",
        statusColor: "text-orange-600 dark:text-orange-400",
        statusIcon: "text-orange-600 dark:text-orange-400",
        emoji: "🍂",
        label: "Getting Dusty",
        pulse: "",
      };
    }
    // Old: 46-60 days - neglected
    if (daysSinceCommit <= 60) {
      return {
        border: "border-red-300 dark:border-red-700",
        bg: "bg-gray-50 dark:bg-gray-850",
        opacity: "opacity-85",
        statusColor: "text-red-600 dark:text-red-400",
        statusIcon: "text-red-600 dark:text-red-400",
        emoji: "🥀",
        label: "Needs Love",
        pulse: "",
      };
    }
    // Dead: 60+ days - abandoned
    return {
      border: "border-gray-400 dark:border-gray-600",
      bg: "bg-gray-100 dark:bg-gray-900",
      opacity: "opacity-75 grayscale",
      statusColor: "text-gray-600 dark:text-gray-400",
      statusIcon: "text-gray-600 dark:text-gray-400",
      emoji: "💀",
      label: "Ancient Relic",
      pulse: "",
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Project Tracker
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track the latest dependency updates and upgrades across your GitHub
            repositories
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor the latest commits across your GitHub repositories
          </p>
        </header>

        {/* Add Repo Form */}
        <form onSubmit={addRepo} className="mb-8 flex gap-2">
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
            onClick={fetchRepoData}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
          >
            Refresh
          </button>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Loading repositories...
            </p>
          </div>
        )}

        {/* Repos Grid */}
        {!loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...repos]
              .sort((a, b) => {
                // Repos without commits go last
                if (!a.lastCommit) return 1;
                if (!b.lastCommit) return -1;
                // Sort by date: oldest first (ascending)
                return (
                  new Date(a.lastCommit.date).getTime() -
                  new Date(b.lastCommit.date).getTime()
                );
              })
              .map((repo) => {
                const ageStyle = repo.lastCommit
                  ? getCardAgeStyle(repo.lastCommit.date)
                  : {
                      border: "border-gray-200 dark:border-gray-700",
                      bg: "bg-white dark:bg-gray-800",
                      opacity: "opacity-100",
                      emoji: "❓",
                      label: "Unknown",
                      pulse: "",
                    };

                return (
                  <div
                    key={repo.fullName}
                    className={`${ageStyle.bg} ${ageStyle.border} ${ageStyle.opacity} rounded-lg shadow-md hover:shadow-lg transition-all p-6 border-2 relative overflow-hidden`}
                  >
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 dark:bg-gray-900/90 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                      <span className={ageStyle.pulse}>{ageStyle.emoji}</span>
                      <span className={ageStyle.statusColor}>
                        {ageStyle.label}
                      </span>
                    </div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1 pr-20">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                          <a
                            href={repo.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-blue-600 dark:hover:text-blue-400"
                          >
                            {(() => {
                              const [repoPath, branch] =
                                repo.fullName.split(":");
                              const [owner, repoName] = repoPath.split("/");
                              return (
                                <div className="flex flex-col leading-tight">
                                  <span className="text-sm text-gray-500 dark:text-gray-400 font-normal">
                                    {owner}
                                  </span>
                                  <span className="text-lg">{repoName}</span>
                                  {branch && (
                                    <span className="text-xs text-blue-600 dark:text-blue-400 font-normal">
                                      {branch}
                                    </span>
                                  )}
                                </div>
                              );
                            })()}
                          </a>
                        </h3>
                        {repo.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            {repo.description}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeRepo(repo.fullName)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove repository"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>

                    {repo.error ? (
                      <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded p-3">
                        {repo.error}
                      </div>
                    ) : repo.lastCommit ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <svg
                            className={`w-4 h-4 ${ageStyle.statusIcon}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span
                            className={`${ageStyle.statusColor} font-medium`}
                          >
                            {formatDistanceToNow(
                              new Date(repo.lastCommit.date),
                              {
                                addSuffix: true,
                              },
                            )}
                          </span>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-900 rounded p-3">
                          <div className="flex items-start gap-2">
                            {(() => {
                              const message =
                                repo.lastCommit.message.toLowerCase();
                              const isUpgrade =
                                message.includes("upgrade") ||
                                message.includes("update") ||
                                message.includes("deps") ||
                                message.includes("bump") ||
                                message.includes("dependencies");
                              return isUpgrade ? (
                                <span
                                  className="text-xs mt-0.5"
                                  title="Upgrade/Update commit"
                                >
                                  📦
                                </span>
                              ) : null;
                            })()}
                            <p className="text-sm text-gray-900 dark:text-white font-mono break-words flex-1">
                              {repo.lastCommit.message.split("\n")[0]}
                            </p>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                            by {repo.lastCommit.author}
                          </p>
                        </div>

                        <a
                          href={repo.lastCommit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          View commit
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        No commits found
                      </p>
                    )}
                  </div>
                );
              })}
          </div>
        )}

        {!loading && repos.length === 0 && (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No repositories tracked. Add one above to get started!
          </div>
        )}
      </div>
    </div>
  );
}
