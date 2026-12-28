# Project Tracker

A Next.js application that tracks and displays the last **dependency update/upgrade commit** for your GitHub repositories.

## Features

- 🔍 Monitor multiple GitHub repositories (public & private)
- 📦 Tracks the most recent dependency upgrade commits (npm updates, package upgrades, etc.)
- ⏰ See when each repo was last updated with relative time
- 💬 View upgrade commit messages and authors
- 🎨 Visual aging indicators - cards change appearance based on how long since last upgrade
  - 🌱 **Fresh & Active** (0-7 days) - pulsing green
  - 🌿 **Pretty Fresh** (8-21 days) - yellow
  - 🍂 **Getting Dusty** (22-45 days) - orange
  - 🥀 **Needs Love** (46-60 days) - red
  - 💀 **Ancient Relic** (60+ days) - grayscale "dead" effect
- ➕ Easily add/remove repositories to track
- 🌓 Dark mode support
- 🔄 Real-time refresh capability
- 🎯 Branch-specific tracking
- 🗂️ Client and Personal tabs, set in `lib/repos.json` (the dependency monitor reads the same file)
- 🔍 SEO optimized with Open Graph and Twitter Card metadata
- 📱 PWA-ready with manifest.json

## How It Works

The tracker searches through the last 100 commits in each repository to find the most recent commit containing dependency update keywords:

- "upgrade"
- "update"
- "npm update"
- "chore: upgrade"
- "chore(deps)"
- "deps:"
- "dependencies"
- "bump"
- "package update"

If no upgrade commit is found, it shows the latest commit. Upgrade commits are marked with a 📦 icon.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- GitHub account (optional: Personal Access Token for higher API rate limits)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:
   - Set `TRACKER_PASSWORD` to protect the page and its API. It is required in production: without it, the deployed site stays locked. Any username works. Local `npm run dev` works without one.
   - Copy `.env.local.example` to `.env.local` (if needed)
   - (Optional) Add a GitHub Personal Access Token to `.env` for higher API rate limits:
     ```
     GITHUB_ACCESS_TOKEN=your_token_here
     ```
   - Create a token at: https://github.com/settings/tokens

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. The app starts with `scwambach/thechugs` as the default repository
2. Add more repositories using the "owner/repository" format (e.g., `facebook/react`)
3. Click "Refresh" to update commit data
4. Click the × button to remove a repository from tracking
5. Click on repository names or "View commit" links to open them on GitHub

## API Rate Limits

Without authentication, GitHub API allows:

- 60 requests per hour per IP

With a Personal Access Token:

- 5,000 requests per hour

## Built With

- [Next.js 15](https://nextjs.org/) - React framework
- [Octokit](https://github.com/octokit/octokit.js) - GitHub API client
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [date-fns](https://date-fns.org/) - Date formatting

## License

MIT
