import React, { useState, useEffect } from 'react';
import { sportsService } from '../services/sportsService';
import { News } from '../types';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, Tag, ChevronLeft } from 'lucide-react';

export default function NewsPage() {
  const { id } = useParams();
  const [news, setNews] = useState<News[]>([]);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await sportsService.getNews();
        setNews(data);
        if (id) {
          const found = data.find(n => n.id === Number(id));
          setSelectedNews(found || null);
        } else {
          setSelectedNews(null);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [id]);

  if (loading) return <div className="p-20 text-center">Loading news...</div>;

  if (selectedNews) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/news" className="inline-flex items-center gap-2 text-primary font-bold mb-8 hover:gap-3 transition-all">
          <ChevronLeft className="w-5 h-5" />
          Back to News
        </Link>

        <article>
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
              {selectedNews.category}
            </span>
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <Calendar className="w-4 h-4" />
              {new Date(selectedNews.publishedAt).toLocaleDateString()}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-[1.1]">
            {selectedNews.title}
          </h1>

          <div className="flex items-center gap-4 mb-12 p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <div className="w-12 h-12 bg-slate-300 dark:bg-slate-700 rounded-full" />
            <div>
              <div className="text-sm font-bold">{selectedNews.author}</div>
              <div className="text-xs text-slate-500">Senior Sports Journalist</div>
            </div>
          </div>

          <div className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl">
            <img src={selectedNews.image} alt={selectedNews.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-8 font-medium italic">
              {selectedNews.content}
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.
            </p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-display font-bold mb-2">Sports News</h1>
        <p className="text-slate-500">The latest stories from around the world</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map(item => (
          <motion.div
            key={item.id}
            whileHover={{ y: -4 }}
            className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700"
          >
            <Link to={`/news/${item.id}`}>
              <div className="aspect-video overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6">
                <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase mb-4">
                  {item.category}
                </span>
                <h3 className="font-display font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6">
                  {item.content}
                </p>
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {item.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(item.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
