import { Link } from 'react-router-dom';
import './Sidebar.css';

const icons = {
  home: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7"/><path d="M9 22V12h6v10"/></svg>
  ),
  workouts: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>
  ),
  articles: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22h11a2.5 2.5 0 0 0 2.5-2.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M8 2v4"/><path d="M16 2v4"/></svg>
  ),
  moods: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
  ),
  qna: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 1 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
  ),
  feature: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6H9z"/></svg>
  ),
};

const labels = {
  home: 'Home',
  workouts: 'Workouts',
  articles: 'Articles',
  moods: 'Mood Tracker',
  qna: 'Q&A',
  feature: 'Feature',
};

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Link to="/" title="Home">{icons.home}<span className="sidebar-label">{labels.home}</span></Link>
      <Link to="/workouts" title="Workouts">{icons.workouts}<span className="sidebar-label">{labels.workouts}</span></Link>
      <Link to="/articles" title="Articles">{icons.articles}<span className="sidebar-label">{labels.articles}</span></Link>
      <Link to="/moods" title="Mood Tracker">{icons.moods}<span className="sidebar-label">{labels.moods}</span></Link>
      <Link to="/qna" title="Q&A">{icons.qna}<span className="sidebar-label">{labels.qna}</span></Link>
      <Link to="/feature" title="Feature">{icons.feature}<span className="sidebar-label">{labels.feature}</span></Link>
    </aside>
  );
} 