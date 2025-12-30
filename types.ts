export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  image: string;
  date: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
