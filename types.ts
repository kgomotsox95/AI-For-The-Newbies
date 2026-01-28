
export enum MessageRole {
  USER = 'user',
  BOT = 'bot'
}

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
}

export interface LearningResource {
  title: string;
  description: string;
  url: string;
  type: 'course' | 'book';
}
