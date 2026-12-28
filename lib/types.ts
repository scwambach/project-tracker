export type RepoGroup = "client" | "personal";

export interface RepoData {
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

export interface CardAgeStyle {
  border: string;
  bg: string;
  opacity: string;
  statusColor: string;
  statusIcon: string;
  emoji: string;
  label: string;
  pulse: string;
}
