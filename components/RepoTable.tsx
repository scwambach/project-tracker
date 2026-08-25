"use client";

import { formatDistanceToNow } from "date-fns";
import { RepoData } from "@/lib/types";
import { getCardAgeStyle, isUpgradeCommit } from "@/lib/utils";

interface RepoTableProps {
  repos: RepoData[];
}

export function RepoTable({ repos }: RepoTableProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Repository
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Last Commit
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Author
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Age
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {repos.map((repo) => {
              const ageStyle = repo.lastCommit
                ? getCardAgeStyle(repo.lastCommit.date)
                : {
                    border: "border-gray-200 dark:border-gray-700",
                    bg: "bg-white dark:bg-gray-800",
                    opacity: "opacity-100",
                    emoji: "❓",
                    label: "Unknown",
                    pulse: "",
                    statusColor: "text-gray-600 dark:text-gray-400",
                    statusIcon: "text-gray-600 dark:text-gray-400",
                  };

              const [repoPath, branch] = repo.fullName.split(":");
              const [owner, repoName] = repoPath.split("/");

              return (
                <tr
                  key={repo.fullName}
                  className={`${ageStyle.opacity} hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors`}
                >
                  {/* Status Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl ${ageStyle.pulse}`}>
                        {ageStyle.emoji}
                      </span>
                      <span
                        className={`text-xs font-medium ${ageStyle.statusColor}`}
                      >
                        {ageStyle.label}
                      </span>
                    </div>
                  </td>

                  {/* Repository Column */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-800 dark:text-gray-900 opacity-60">
                            {owner}
                          </span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {repoName}
                          </span>
                        </div>
                      </a>
                      {branch && (
                        <span className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
                          → {branch}
                        </span>
                      )}
                      {repo.description && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-md">
                          {repo.description}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Last Commit Column */}
                  <td className="px-6 py-4">
                    {repo.error ? (
                      <div className="text-xs text-red-600 dark:text-red-400">
                        {repo.error}
                      </div>
                    ) : repo.lastCommit ? (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-start gap-2">
                          {isUpgradeCommit(repo.lastCommit.message) && (
                            <span
                              className="text-sm mt-0.5"
                              title="Upgrade/Update commit"
                            >
                              📦
                            </span>
                          )}
                          <p className="text-sm text-gray-900 dark:text-white font-mono max-w-md">
                            {repo.lastCommit.message.split("\n")[0]}
                          </p>
                        </div>
                        <a
                          href={repo.lastCommit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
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
                      <span className="text-xs text-gray-400">No commits</span>
                    )}
                  </td>

                  {/* Author Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {repo.lastCommit && (
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {repo.lastCommit.author}
                      </span>
                    )}
                  </td>

                  {/* Age Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {repo.lastCommit && (
                      <div className="flex items-center gap-2">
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
                          className={`text-sm ${ageStyle.statusColor} font-medium`}
                        >
                          {formatDistanceToNow(new Date(repo.lastCommit.date), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
