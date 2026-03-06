import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { sportsService } from '../services/sportsService';
import { Match } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Trophy, Clock, Users, Activity } from 'lucide-react';

export default function MatchDetails() {
  const { id } = useParams();
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatch = async () => {
      try {
        const matches = await sportsService.getMatches();
        const found = matches.find(m => m.id === Number(id));
        setMatch(found || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMatch();
  }, [id]);

  if (loading) return <div className="p-20 text-center">Loading match details...</div>;
  if (!match) return <div className="p-20 text-center">Match not found</div>;

  const chartData = [
    { time: '0m', team1: 0, team2: 0 },
    { time: '15m', team1: 10, team2: 5 },
    { time: '30m', team1: 25, team2: 20 },
    { time: '45m', team1: 45, team2: 35 },
    { time: '60m', team1: 60, team2: 55 },
    { time: '75m', team1: 85, team2: 70 },
    { time: '90m', team1: 100, team2: 95 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Scoreboard Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Trophy className="w-48 h-48" />
        </div>
        
        <div className="relative z-10">
          <div className="text-center mb-8">
            <span className="px-3 py-1 bg-primary text-[10px] font-bold rounded-full uppercase tracking-widest">
              {match.sport} - {match.status}
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-right">
              <div className="w-20 h-20 bg-white/10 rounded-full mx-auto md:ml-auto mb-4" />
              <h2 className="text-3xl font-display font-bold">{match.team1}</h2>
            </div>

            <div className="text-center">
              <div className="text-6xl md:text-8xl font-display font-bold tracking-tighter flex items-center gap-4">
                <span>{match.score1 || '0'}</span>
                <span className="text-white/20">-</span>
                <span>{match.score2 || '0'}</span>
              </div>
              <div className="mt-4 text-slate-400 font-medium flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                {match.status === 'live' ? '84:20' : 'Full Time'}
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="w-20 h-20 bg-white/10 rounded-full mx-auto md:mr-auto mb-4" />
              <h2 className="text-3xl font-display font-bold">{match.team2}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Score Progression Chart */}
          <section className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="text-xl font-display font-bold mb-8 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Score Progression
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorT1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="team1" stroke="#ef4444" fillOpacity={1} fill="url(#colorT1)" strokeWidth={3} />
                  <Area type="monotone" dataKey="team2" stroke="#3b82f6" fillOpacity={0} strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Match Timeline */}
          <section>
            <h3 className="text-xl font-display font-bold mb-6">Match Timeline</h3>
            <div className="space-y-6">
              {[
                { time: "84'", event: "Goal!", player: "Lionel Messi", team: match.team1 },
                { time: "62'", event: "Yellow Card", player: "Sergio Ramos", team: match.team2 },
                { time: "45'", event: "Half Time", player: "", team: "" },
                { time: "12'", event: "Goal!", player: "Kylian Mbappe", team: match.team2 },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 text-sm font-bold text-slate-400">{item.time}</div>
                  <div className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                    <div className="font-bold text-primary">{item.event}</div>
                    <div className="text-sm font-medium">{item.player}</div>
                    <div className="text-[10px] text-slate-400 uppercase">{item.team}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Player Stats Sidebar */}
        <div className="space-y-8">
          <section className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Top Performers
            </h3>
            <div className="space-y-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-2xl" />
                  <div className="flex-1">
                    <div className="text-sm font-bold">Player Name {i}</div>
                    <div className="text-[10px] text-slate-400 uppercase">Team Name</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-primary">8.5</div>
                    <div className="text-[10px] text-slate-400 uppercase">Rating</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 text-white p-6 rounded-3xl">
            <h3 className="font-display font-bold text-lg mb-6">Match Summary</h3>
            <div className="space-y-4">
              {[
                { label: 'Possession', t1: '54%', t2: '46%' },
                { label: 'Shots', t1: '12', t2: '8' },
                { label: 'Shots on Target', t1: '5', t2: '3' },
                { label: 'Corners', t1: '6', t2: '4' },
                { label: 'Fouls', t1: '10', t2: '14' },
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                    <span>{stat.t1}</span>
                    <span>{stat.label}</span>
                    <span>{stat.t2}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden flex">
                    <div className="h-full bg-primary" style={{ width: stat.t1 }} />
                    <div className="h-full bg-blue-500" style={{ width: stat.t2 }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
