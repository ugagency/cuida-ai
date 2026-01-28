
export type TriageLevel = 'low' | 'medium' | 'high' | 'unknown';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  triage?: TriageLevel;
  timestamp: Date;
}

export interface HealthTip {
  id: string;
  title: string;
  content: string;
  category: string;
  icon: string;
}

export enum AppTab {
  CHAT = 'chat',
  TIPS = 'tips',
  ABOUT = 'about'
}
