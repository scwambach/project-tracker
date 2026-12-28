import { NextResponse } from "next/server";
import { Octokit } from "octokit";
import { createAppAuth } from "@octokit/auth-app";
import fs from "fs";
import path from "path";
import { requireSignIn } from "@/lib/auth";

// GitHub answers 409 for an empty repo. Retrying can't help and adds about 15 seconds,
// so 409 joins the statuses Octokit already doesn't retry.
const retry = { doNotRetry: [400, 401, 403, 404, 409, 410, 422, 451] };

async function getOctokit() {
  // Try GitHub App authentication first (more secure, works with private repos)
  if (
    process.env.GITHUB_APP_ID &&
    process.env.GITHUB_INSTALLATION_ID &&
    (process.env.GITHUB_PRIVATE_KEY || process.env.GITHUB_PRIVATE_KEY_PATH)
  ) {
    try {
      let privateKey: string;

      // Prefer GITHUB_PRIVATE_KEY for deployment environments (Netlify, Vercel, etc.)
      if (process.env.GITHUB_PRIVATE_KEY) {
        // Replace literal \n with actual newlines (required for Netlify)
        privateKey = process.env.GITHUB_PRIVATE_KEY.replace(/\\n/g, "\n");
      } else {
        // Fallback to file path for local development
        const privateKeyPath = path.join(
          process.cwd(),
          process.env.GITHUB_PRIVATE_KEY_PATH!,
        );
        privateKey = fs.readFileSync(privateKeyPath, "utf8");
      }

      return new Octokit({
        retry,
        authStrategy: createAppAuth,
        auth: {
          appId: process.env.GITHUB_APP_ID,
          privateKey: privateKey,
          installationId: process.env.GITHUB_INSTALLATION_ID,
        },
      });
    } catch (error) {
      console.error("GitHub App auth failed:", error);
      // Fall through to token auth
    }
  }

  // Fallback to Personal Access Token (simpler, also works with private repos)
  if (process.env.GITHUB_ACCESS_TOKEN) {
    return new Octokit({
      retry,
      auth: process.env.GITHUB_ACCESS_TOKEN,
    });
  }

  // No authentication (public repos only, lower rate limits)
  return new Octokit({ retry });
}

export async function POST(request: Request) {
  // Checked here as well as in middleware, so the data stays locked if middleware is ever skipped.
  const blocked = await requireSignIn(request);
  if (blocked) return blocked;

  try {
    const { repos } = await request.json();

    if (!repos || !Array.isArray(repos)) {
      return NextResponse.json(
        { error: "Invalid request: repos array required" },
        { status: 400 },
      );
    }

    // Initialize Octokit with GitHub App or Personal Access Token
    const octokit = await getOctokit();

    const repoData = await Promise.all(
      repos.map(async (repoFullName: string) => {
        try {
          // Parse repo format: "owner/repo" or "owner/repo:branch"
          const [repoPath, branch] = repoFullName.split(":");
          const [owner, repo] = repoPath.split("/");

          if (!owner || !repo) {
            return {
              fullName: repoFullName,
              error:
                'Invalid repo format. Use "owner/repo" or "owner/repo:branch"',
            };
          }

          // Fetch recent commits to search for upgrade/update commits
          const commitParams: any = {
            owner,
            repo,
            per_page: 100, // Search through last 100 commits
          };

          if (branch) {
            commitParams.sha = branch;
          }

          const { data: commits } =
            await octokit.rest.repos.listCommits(commitParams);

          if (commits.length === 0) {
            return {
              fullName: repoFullName,
              owner,
              repo,
              lastCommit: null,
              error: "No commits found",
            };
          }

          // Keywords to search for in commit messages (case-insensitive)
          const upgradeKeywords = [
            "upgrade",
            "update",
            "npm update",
            "chore: upgrade",
            "chore(deps)",
            "deps:",
            "dependencies",
            "bump",
            "package update",
          ];

          // Find the most recent commit with upgrade/update keywords
          const upgradeCommit = commits.find((commit) => {
            const message = commit.commit.message.toLowerCase();
            return upgradeKeywords.some((keyword) =>
              message.includes(keyword.toLowerCase()),
            );
          });

          // Use upgrade commit if found, otherwise use latest commit
          const latestCommit = upgradeCommit || commits[0];

          // Fetch repo details for additional info
          const { data: repoInfo } = await octokit.rest.repos.get({
            owner,
            repo,
          });

          return {
            fullName: repoFullName,
            owner,
            repo,
            lastCommit: {
              sha: latestCommit.sha,
              message: latestCommit.commit.message,
              author: latestCommit.commit.author?.name || "Unknown",
              date: latestCommit.commit.author?.date,
              url: latestCommit.html_url,
            },
            repoUrl: repoInfo.html_url,
            description: repoInfo.description,
            defaultBranch: repoInfo.default_branch,
          };
        } catch (error: any) {
          // Provide more detailed error information
          let errorMessage = error.message || "Failed to fetch repo data";

          if (error.status === 404) {
            errorMessage = `Repository not found. Check the repo name or make sure it's public.`;
          } else if (error.status === 409) {
            errorMessage = "No commits yet. This repository is empty.";
          } else if (error.status === 403) {
            errorMessage = `Access forbidden. The repo might be private - add a GITHUB_ACCESS_TOKEN to your .env file.`;
          } else if (error.status === 401) {
            errorMessage = `Authentication required. Add a GITHUB_ACCESS_TOKEN to your .env file.`;
          }

          return {
            fullName: repoFullName,
            error: errorMessage,
            errorStatus: error.status,
          };
        }
      }),
    );

    return NextResponse.json({ repos: repoData });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 },
    );
  }
}
