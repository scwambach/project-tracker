"use client";

import { formatDistanceToNow } from "date-fns";
import { RepoData } from "@/lib/types";
import { getCardAgeStyle, isUpgradeCommit } from "@/lib/utils";

interface RepoCardProps {
  repo: RepoData;
  onRemove: (repoName: string) => void;
}

export function RepoCard({ repo, onRemove }: RepoCardProps) {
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
    <div
      className={`${ageStyle.bg} ${ageStyle.border} ${ageStyle.opacity} rounded-lg shadow-md hover:shadow-lg transition-all p-6 border-2 relative overflow-hidden`}
    >
      {/* Status Badge */}
      <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 dark:bg-gray-900/90 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
        <span className={ageStyle.pulse}>{ageStyle.emoji}</span>
        <span className={ageStyle.statusColor}>{ageStyle.label}</span>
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
              <div className="flex flex-col leading-tight">
                <span className="text-sm text-gray-500 dark:text-gray-00 font-normal">
                  {owner}
                </span>
                <span className="text-lg">{repoName}</span>
                {branch && (
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-normal">
                    {branch}
                  </span>
                )}
              </div>
            </a>
          </h3>
          {repo.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {repo.description}
            </p>
          )}
        </div>
        <button
          onClick={() => onRemove(repo.fullName)}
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
            <span className={`${ageStyle.statusColor} font-medium`}>
              {formatDistanceToNow(new Date(repo.lastCommit.date), {
                addSuffix: true,
              })}
            </span>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 rounded p-3">
            <div className="flex items-start gap-2">
              {isUpgradeCommit(repo.lastCommit.message) && (
                <span className="text-xs mt-0.5" title="Upgrade/Update commit">
                  📦
                </span>
              )}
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
}
