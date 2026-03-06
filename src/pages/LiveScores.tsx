import React, { useState, useEffect } from 'react';
import { sportsService } from '../services/sportsService';
import { Match } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, ChevronRight } from 'lucide-react';

export default function LiveScores() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const data = await sportsService.getMatches();
        setMatches(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
    const interval = setInterval(fetchMatches, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const liveMatches = matches.filter(m => m.status === 'live');
  const upcomingMatches = matches.filter(m => m.status === 'upcoming');
  const finishedMatches = matches.filter(m => m.status === 'finished');

  const MatchSection = ({ title, data }: { title: string, data: Match[] }) => (
    <section className="mb-12">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-xl font-display font-bold uppercase tracking-widest">{title}</h2>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map(match => (
          <motion.div
            key={match.id}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm"
          >
            <Link to={`/match/${match.id}`}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{match.sport}</span>
                {match.status === 'live' && (
                  <span className="flex items-center gap-1.5 px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded-full">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
                    LIVE
                  </span>
                )}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">{match.team1}</span>
                  <span className="font-display font-bold text-2xl">{match.score1 || '0'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">{match.team2}</span>
                  <span className="font-display font-bold text-2xl">{match.score2 || '0'}</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-700 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="w-3 h-3" />
                  {match.status === 'live' ? 'In Progress' : new Date(match.startTime).toLocaleString()}
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300" />
              </div>
            </Link>
          </motion.div>
        ))}
        {data.length === 0 && <p className="text-slate-400 text-sm">No matches in this category.</p>}
      </div>
    </section>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-display font-bold mb-2">Live Scores</h1>
        <p className="text-slate-500">Real-time updates from all major sporting events</p>
      </div>

      <MatchSection title="Live Now" data={liveMatches} />
      <MatchSection title="Upcoming" data={upcomingMatches} />
      <MatchSection title="Finished" data={finishedMatches} />
    </div>
  );
}
