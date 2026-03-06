import axios from 'axios';
import { News, Match, Player, Category } from '../types';

const api = axios.create({
  baseURL: '/api',
});

export const sportsService = {
  getNews: () => api.get<News[]>('/news').then(res => res.data),
  getMatches: () => api.get<Match[]>('/matches').then(res => res.data),
  getPlayers: () => api.get<Player[]>('/players').then(res => res.data),
  getCategories: () => api.get<Category[]>('/categories').then(res => res.data),
  createNews: (news: Partial<News>) => api.post('/admin/news', news).then(res => res.data),
};
