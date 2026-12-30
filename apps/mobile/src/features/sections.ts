export const sections = {
  today: { title: "今日", en: "Today", icon: "today" },
  discover: { title: "推荐", en: "Discover", icon: "discover" },
  journal: { title: "记录", en: "Journal", icon: "journal" },
  analysis: { title: "分析", en: "Insights", icon: "analysis" },
  me: { title: "我的", en: "Profile", icon: "me" },
} as const;
export type Section = keyof typeof sections;
