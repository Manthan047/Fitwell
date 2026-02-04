import { useState } from 'react';
import './Articles.css';

const demoArticles = [
  {
    id: 1,
    title: '10 Tips for Healthy Eating',
    category: 'Nutrition',
    author: 'Dr. Smith',
    date: '2024-07-21',
    content: 'Eat more vegetables, drink water, avoid processed foods...'
  },
  {
    id: 2,
    title: 'Best Home Workouts',
    category: 'Exercise',
    author: 'Coach Lee',
    date: '2024-07-20',
    content: 'Try bodyweight squats, push-ups, planks...'
  },
  {
    id: 3,
    title: 'Managing Stress Daily',
    category: 'Mental Health',
    author: 'Dr. Patel',
    date: '2024-07-19',
    content: 'Practice mindfulness, deep breathing, regular exercise...'
  },
];

export default function Articles() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="articles-layout">
      <div className="articles-main-panel">
        <h3>Articles</h3>
        <ul className="article-list">
          {demoArticles.map(a => (
            <li key={a.id} className="article-card" onClick={() => setSelected(a)}>
              <div>
                <b>{a.title}</b>
                <span className="article-category">{a.category}</span>
                <span className="article-meta">By {a.author} • {a.date}</span>
              </div>
            </li>
          ))}
        </ul>
        {selected && (
          <div className="article-detail-modal" onClick={() => setSelected(null)}>
            <div className="article-detail" onClick={e => e.stopPropagation()}>
              <h4>{selected.title}</h4>
              <div className="article-category">{selected.category}</div>
              <div className="article-meta">By {selected.author} • {selected.date}</div>
              <p>{selected.content}</p>
              <button onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 