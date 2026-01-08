
export interface Message {
  id: string;
  author: string;
  content: string;
  timestamp: number;
  sentiment?: string;
  category?: string;
}

export interface BoardSummary {
  topic: string;
  mood: string;
  latestInsights: string;
}

export interface User {
  name: string;
  avatar: string;
}
