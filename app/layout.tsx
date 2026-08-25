import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Project Tracker | GitHub Dependency Update Monitor",
  description:
    "Track and monitor the latest dependency updates and upgrades across your GitHub repositories. See which projects need attention with visual aging indicators.",
  keywords: [
    "github",
    "project tracker",
    "dependency updates",
    "npm updates",
    "package upgrades",
    "repository monitor",
    "developer tools",
  ],
  authors: [{ name: "Scott Wambach" }],
  creator: "Scott Wambach",
  publisher: "Scott Wambach",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://project-tracker.scottwamba.ch",
    title: "Project Tracker | GitHub Dependency Update Monitor",
    description:
      "Track dependency updates across your GitHub repositories with visual aging indicators",
    siteName: "Project Tracker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Tracker | GitHub Dependency Update Monitor",
    description:
      "Track dependency updates across your GitHub repositories with visual aging indicators",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
