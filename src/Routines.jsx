import { useState, useEffect } from 'react';
import { apiRequest } from './api';
import './Routines.css';

const demoExercises = [
  'Crunches', 'Plank', 'Pull-ups', 'Bench Press', 'Squat', 'Shoulder Press', 'Hip Thrust', 'Push-ups', 'Lunge', 'Lat Pulldown', 'Bicep Curl', 'Tricep Extension'
];

export default function Routines() {
  const [routines, setRoutines] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRoutines();
  }, []);

  function fetchRoutines() {
    // For demo, use localStorage. Replace with apiRequest('/routines') for backend.
    const saved = JSON.parse(localStorage.getItem('routines') || '[]');
    setRoutines(saved);
  }

  function handleAddRoutine(e) {
    e.preventDefault();
    setError('');
    if (!name || !selectedExercises.length) {
      setError('Name and at least one exercise required.');
      return;
    }
    const newRoutine = {
      id: Date.now(),
      name,
      description,
      exercises: selectedExercises,
    };
    const updated = [...routines, newRoutine];
    setRoutines(updated);
    localStorage.setItem('routines', JSON.stringify(updated));
    setName('');
    setDescription('');
    setSelectedExercises([]);
  }

  function handleDeleteRoutine(id) {
    const updated = routines.filter(r => r.id !== id);
    setRoutines(updated);
    localStorage.setItem('routines', JSON.stringify(updated));
  }

  function handleExerciseToggle(ex) {
    setSelectedExercises(prev =>
      prev.includes(ex) ? prev.filter(e => e !== ex) : [...prev, ex]
    );
  }

  return (
    <div className="routines-layout">
      <div className="routines-main-panel">
        <h3>Create New Routine</h3>
        <form className="routine-form" onSubmit={handleAddRoutine}>
          <input
            type="text"
            placeholder="Routine Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          <div className="exercise-list">
            {demoExercises.map(ex => (
              <label key={ex} className="exercise-item">
                <input
                  type="checkbox"
                  checked={selectedExercises.includes(ex)}
                  onChange={() => handleExerciseToggle(ex)}
                />
                {ex}
              </label>
            ))}
          </div>
          <button type="submit">Add Routine</button>
          {error && <div className="error">{error}</div>}
        </form>
        <h3>My Routines</h3>
        <ul className="routine-list">
          {routines.map(r => (
            <li key={r.id} className="routine-card">
              <div>
                <b>{r.name}</b>
                <p>{r.description}</p>
                <div className="routine-exercises">
                  {r.exercises.map(ex => <span key={ex}>{ex}</span>)}
                </div>
              </div>
              <button className="delete-btn" onClick={() => handleDeleteRoutine(r.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
} 