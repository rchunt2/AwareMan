
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Pillar {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
}

export interface TalkTopic {
  title: string;
  description: string;
}
