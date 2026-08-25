import { CardAgeStyle } from "./types";

export function getCardAgeStyle(lastCommitDate: string): CardAgeStyle {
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
}

export function isUpgradeCommit(message: string): boolean {
  const lowerMessage = message.toLowerCase();
  return (
    lowerMessage.includes("upgrade") ||
    lowerMessage.includes("update") ||
    lowerMessage.includes("deps") ||
    lowerMessage.includes("bump") ||
    lowerMessage.includes("dependencies")
  );
}
