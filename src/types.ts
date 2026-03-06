export interface News {
  id: number;
  title: string;
  content: string;
  category: string;
  image: string;
  author: string;
  publishedAt: string;
}

export interface Match {
  id: number;
  sport: string;
  team1: string;
  team2: string;
  score1: string;
  score2: string;
  status: 'live' | 'finished' | 'upcoming';
  startTime: string;
  details?: string;
}

export interface Player {
  id: number;
  name: string;
  team: string;
  sport: string;
  photo: string;
  stats: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}
