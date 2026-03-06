import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SportsCategory from './pages/SportsCategory';
import LiveScores from './pages/LiveScores';
import MatchDetails from './pages/MatchDetails';
import NewsPage from './pages/NewsPage';
import AdminDashboard from './pages/AdminDashboard';

const PlayerProfile = () => <div className="p-20 text-center">Player Profile Page (Coming Soon)</div>;
const NotFound = () => (
  <div className="p-20 text-center">
    <h1 className="text-6xl font-display font-bold text-primary mb-4">404</h1>
    <p className="text-xl text-slate-500 mb-8">Oops! The page you're looking for doesn't exist.</p>
    <a href="/" className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Go Home</a>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sports/:category?" element={<SportsCategory />} />
          <Route path="live" element={<LiveScores />} />
          <Route path="match/:id" element={<MatchDetails />} />
          <Route path="player/:id" element={<PlayerProfile />} />
          <Route path="news/:id?" element={<NewsPage />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
