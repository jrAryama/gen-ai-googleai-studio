import React, { useState, useEffect } from 'react';
import { Trophy, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { sportsService } from '../services/sportsService';
import { News, Match } from '../types';
import { Link } from 'react-router-dom';

const LiveScoreCard = ({ match }: { match: Match, key?: React.Key }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 min-w-[280px]"
  >
    <Link to={`/match/${match.id}`}>
      <div className="flex justify-between items-center mb-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{match.sport}</span>
        {match.status === 'live' && (
          <span className="flex items-center gap-1.5 px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold rounded-full">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
            LIVE
          </span>
        )}
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-semibold">{match.team1}</span>
          <span className="font-display font-bold text-lg">{match.score1 || '-'}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold">{match.team2}</span>
          <span className="font-display font-bold text-lg">{match.score2 || '-'}</span>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-50 dark:border-slate-700 flex justify-between items-center">
        <span className="text-xs text-slate-400">
          {match.status === 'live' ? 'In Progress' : new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        <ChevronRight className="w-4 h-4 text-slate-300" />
      </div>
    </Link>
  </motion.div>
);

const NewsCard = ({ item }: { item: News, key?: React.Key }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700"
  >
    <Link to={`/news/${item.id}`}>
      <div className="aspect-video overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">
            {item.category}
          </span>
        </div>
        <h3 className="font-display font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
          {item.content}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{item.author}</span>
          <span className="text-[10px] text-slate-400 font-medium uppercase">
            {new Date(item.publishedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default function Home() {
  const [news, setNews] = useState<News[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsData, matchesData] = await Promise.all([
          sportsService.getNews(),
          sportsService.getMatches()
        ]);
        setNews(newsData);
        setMatches(matchesData);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/stadium/1920/1080"
            alt="Stadium"
            className="w-full h-full object-cover brightness-[0.3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-4 tracking-widest uppercase">
              Breaking News
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[0.9] mb-6">
              THE ULTIMATE <br />
              <span className="text-primary">SPORTS HUB</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg">
              Get real-time scores, expert analysis, and breaking news from the world of sports. All in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/live" className="px-8 py-4 bg-primary hover:bg-red-600 text-white font-bold rounded-xl transition-all transform hover:scale-105">
                View Live Scores
              </Link>
              <Link to="/news" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-xl transition-all border border-white/20">
                Latest News
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Scores Widget */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            Live Now
          </h2>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
          {loading ? (
            [1, 2, 3, 4].map(i => (
              <div key={i} className="min-w-[280px] h-40 bg-slate-800/50 animate-pulse rounded-2xl" />
            ))
          ) : (
            matches.filter(m => m.status === 'live').map(match => (
              <LiveScoreCard key={match.id} match={match} />
            ))
          )}
        </div>
      </section>

      {/* Trending News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Trending News</h2>
            <p className="text-slate-500 dark:text-slate-400">Stay updated with the latest happenings</p>
          </div>
          <Link to="/news" className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            View All News <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="aspect-video bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />
            ))
          ) : (
            news.map(item => (
              <NewsCard key={item.id} item={item} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
