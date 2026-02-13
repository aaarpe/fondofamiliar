
export enum AppView {
  LANDING = 'LANDING',
  CREATE = 'CREATE',
  DETAIL = 'DETAIL',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  PROFILE = 'PROFILE'
}

export interface FundData {
  title: string;
  category: string;
  goal: number;
  raised: number;
  deadline: string;
  description: string;
  image: string;
  creatorName: string;
  creatorAvatar: string;
  location: string;
  dressCode: string;
}

export interface Message {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  amount: number;
}
