import React, { useState, useEffect } from 'react';
import { sportsService } from '../services/sportsService';
import { News, Match, Player } from '../types';
import { Plus, Trash2, Edit2, LayoutDashboard, Newspaper, Trophy, Users } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'news' | 'matches' | 'players'>('news');
  const [news, setNews] = useState<News[]>([]);
  const [isAddingNews, setIsAddingNews] = useState(false);
  const [newNews, setNewNews] = useState({
    title: '',
    content: '',
    category: 'Cricket',
    image: 'https://picsum.photos/seed/sports/800/400',
    author: 'Admin'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const n = await sportsService.getNews();
      setNews(n);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sportsService.createNews(newNews);
      setIsAddingNews(false);
      fetchData();
      setNewNews({
        title: '',
        content: '',
        category: 'Cricket',
        image: 'https://picsum.photos/seed/sports/800/400',
        author: 'Admin'
      });
    } catch (error) {
      alert('Failed to add news');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <button
            onClick={() => setActiveTab('news')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'news' ? 'bg-primary text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Newspaper className="w-5 h-5" />
            Manage News
          </button>
          <button
            onClick={() => setActiveTab('matches')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'matches' ? 'bg-primary text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Trophy className="w-5 h-5" />
            Manage Matches
          </button>
          <button
            onClick={() => setActiveTab('players')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'players' ? 'bg-primary text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-5 h-5" />
            Manage Players
          </button>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-display font-bold capitalize">Manage {activeTab}</h1>
            <button
              onClick={() => setIsAddingNews(true)}
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-red-600 transition-all"
            >
              <Plus className="w-4 h-4" /> Add New
            </button>
          </div>

          {isAddingNews && (
            <div className="mb-12 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl">
              <h2 className="text-xl font-bold mb-6">Add News Article</h2>
              <form onSubmit={handleAddNews} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Title</label>
                  <input
                    type="text"
                    required
                    value={newNews.title}
                    onChange={e => setNewNews({...newNews, title: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Content</label>
                  <textarea
                    required
                    rows={4}
                    value={newNews.content}
                    onChange={e => setNewNews({...newNews, content: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Category</label>
                    <select
                      value={newNews.category}
                      onChange={e => setNewNews({...newNews, category: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                    >
                      <option>Cricket</option>
                      <option>Football</option>
                      <option>Basketball</option>
                      <option>Tennis</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Author</label>
                    <input
                      type="text"
                      required
                      value={newNews.author}
                      onChange={e => setNewNews({...newNews, author: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Save Article</button>
                  <button type="button" onClick={() => setIsAddingNews(false)} className="bg-slate-100 dark:bg-slate-700 px-8 py-3 rounded-xl font-bold">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400">Title</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400">Category</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400">Date</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {news.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-sm">{item.title}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">{new Date(item.publishedAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 rounded-lg transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
