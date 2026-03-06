import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { sportsService } from '../services/sportsService';
import { Match, News } from '../types';
import { motion } from 'motion/react';
import { ChevronRight, Trophy, Users, TrendingUp } from 'lucide-react';

export default function SportsCategory() {
  const { category } = useParams();
  const [matches, setMatches] = useState<Match[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [m, n] = await Promise.all([
          sportsService.getMatches(),
          sportsService.getNews()
        ]);
        
        const filteredMatches = category 
          ? m.filter(match => match.sport.toLowerCase() === category.toLowerCase())
          : m;
        const filteredNews = category
          ? n.filter(item => item.category.toLowerCase() === category.toLowerCase())
          : n;

        setMatches(filteredMatches);
        setNews(filteredNews);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [category]);

  const sports = ['Cricket', 'Football', 'Basketball', 'Tennis'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap gap-4 mb-12">
        {sports.map(s => (
          <Link
            key={s}
            to={`/sports/${s.toLowerCase()}`}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              category?.toLowerCase() === s.toLowerCase()
              ? 'bg-primary text-white shadow-lg shadow-primary/20'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary'
            }`}
          >
            {s}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Latest Matches */}
          <section>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Latest Matches
            </h2>
            <div className="space-y-4">
              {matches.map(match => (
                <Link
                  key={match.id}
                  to={`/match/${match.id}`}
                  className="block bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-primary transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-center">
                      <div className="font-bold text-lg">{match.team1}</div>
                    </div>
                    <div className="px-8 text-center">
                      <div className="text-2xl font-display font-bold">
                        {match.score1 || '0'} - {match.score2 || '0'}
                      </div>
                      <div className="text-[10px] font-bold text-primary uppercase mt-1">
                        {match.status}
                      </div>
                    </div>
                    <div className="flex-1 text-center">
                      <div className="font-bold text-lg">{match.team2}</div>
                    </div>
                  </div>
                </Link>
              ))}
              {matches.length === 0 && <p className="text-slate-400">No matches found for this category.</p>}
            </div>
          </section>

          {/* Recent News */}
          <section>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              Recent News
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {news.map(item => (
                <Link
                  key={item.id}
                  to={`/news/${item.id}`}
                  className="group block bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm"
                >
                  <div className="aspect-video overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{item.content}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-slate-900 text-white p-6 rounded-2xl">
            <h3 className="font-display font-bold text-xl mb-4">Team Rankings</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 font-bold">{i}</span>
                    <span className="font-medium">Team Name {i}</span>
                  </div>
                  <span className="font-bold">1200 pts</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
            <h3 className="font-display font-bold text-xl mb-4">Top Players</h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full" />
                  <div>
                    <div className="text-sm font-bold">Player Name {i}</div>
                    <div className="text-[10px] text-slate-400 uppercase">Team {i}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
