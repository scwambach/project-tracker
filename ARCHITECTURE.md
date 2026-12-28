# Project Structure

This project has been organized with proper code splitting:

## Directory Structure

```
project-tracker/
├── app/
│   ├── api/repos/          # API route for fetching repo data
│   ├── layout.tsx          # Root layout with SEO metadata
│   └── page.tsx            # Main homepage (clean, uses components)
├── components/             # Reusable UI components
│   ├── Header.tsx          # Page header component
│   ├── LoadingSpinner.tsx  # Loading state component
│   ├── RepoCard.tsx        # Repository card component
│   ├── RepoForm.tsx        # Form for adding repos
│   └── RepoTabs.tsx        # Client / Personal tabs
└── lib/                    # Business logic and utilities
    ├── hooks/
    │   └── useRepoTracker.ts  # Custom hook for repo tracking logic
    ├── auth.ts             # Password check used by middleware.ts and the API route
    ├── repos.json          # Tracked repos, grouped as client or personal
    ├── types.ts            # TypeScript interfaces
    └── utils.ts            # Utility functions (styling, helpers)
```

## Component Breakdown

- **page.tsx**: Clean main page that orchestrates components
- **Header.tsx**: Displays title and description
- **RepoForm.tsx**: Handles adding repos and refreshing
- **RepoCard.tsx**: Displays individual repository information
- **LoadingSpinner.tsx**: Shows loading state
- **useRepoTracker.ts**: Contains all state management and data fetching logic
- **types.ts**: TypeScript interfaces for type safety
- **utils.ts**: Utility functions for card aging and upgrade detection
