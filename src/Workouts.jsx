import { useState, useEffect } from 'react';
import { apiRequest } from './api';
import './Workouts.css';

const muscles = [
  { key: 'abs', label: 'Abs' },
  { key: 'back', label: 'Back' },
  { key: 'chest', label: 'Chest' },
  { key: 'arms', label: 'Arms' },
  { key: 'legs', label: 'Legs' },
  { key: 'shoulders', label: 'Shoulders' },
  { key: 'glutes', label: 'Glutes' },
];

const equipmentList = [
  'Dumbbells', 'Barbell', 'Bodyweight', 'Machine', 'Kettlebells', 'Cables', 'Plate', 'Band', 'TRX', 'Cardio'
];

const demoExercises = {
  abs: ['Crunches', 'Plank', 'Leg Raises'],
  back: ['Pull-ups', 'Lat Pulldown', 'Seated Row'],
  chest: ['Bench Press', 'Push-ups', 'Chest Fly'],
  arms: ['Bicep Curl', 'Tricep Extension', 'Hammer Curl'],
  legs: ['Squat', 'Lunge', 'Leg Press'],
  shoulders: ['Shoulder Press', 'Lateral Raise', 'Front Raise'],
  glutes: ['Hip Thrust', 'Glute Bridge', 'Donkey Kick'],
};

export default function Workouts() {
  const [selectedMuscle, setSelectedMuscle] = useState('abs');
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWorkouts();
  }, []);

  function fetchWorkouts() {
    const token = localStorage.getItem('token');
    apiRequest('/workouts', 'GET', null, token)
      .then(setWorkouts)
      .catch(() => setWorkouts([]));
  }

  function handleMuscleClick(muscle) {
    setSelectedMuscle(muscle);
    setExercise('');
  }

  function handleEquipmentToggle(eq) {
    setSelectedEquipment(prev =>
      prev.includes(eq) ? prev.filter(e => e !== eq) : [...prev, eq]
    );
  }

  function handleLogWorkout(e) {
    e.preventDefault();
    setError('');
    const token = localStorage.getItem('token');
    apiRequest('/workouts', 'POST', {
      type: exercise,
      duration: 0,
      calories: 0,
      notes: `${sets} sets x ${reps} reps @ ${weight}kg. ${notes}`,
    }, token)
      .then(() => {
        setExercise(''); setSets(''); setReps(''); setWeight(''); setNotes('');
        fetchWorkouts();
      })
      .catch(err => setError(err.message));
  }

  return (
    <div className="workouts-layout">
      <div className="workouts-muscle-panel">
        <h3>Muscle Groups</h3>
        <div className="muscle-list">
          {muscles.map(m => (
            <button
              key={m.key}
              className={selectedMuscle === m.key ? 'selected' : ''}
              onClick={() => handleMuscleClick(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <h4>Equipment</h4>
        <div className="equipment-list">
          {equipmentList.map(eq => (
            <label key={eq} className="equipment-item">
              <input
                type="checkbox"
                checked={selectedEquipment.includes(eq)}
                onChange={() => handleEquipmentToggle(eq)}
              />
              {eq}
            </label>
          ))}
        </div>
      </div>
      <div className="workouts-main-panel">
        <h3>Exercises for {muscles.find(m => m.key === selectedMuscle).label}</h3>
        <ul className="exercise-list">
          {demoExercises[selectedMuscle].map(ex => (
            <li key={ex}>
              <button
                className={exercise === ex ? 'selected' : ''}
                onClick={() => setExercise(ex)}
              >
                {ex}
              </button>
            </li>
          ))}
        </ul>
        <form className="workout-log-form" onSubmit={handleLogWorkout}>
          <h4>Log Workout</h4>
          <select value={exercise} onChange={e => setExercise(e.target.value)} required>
            <option value="">Select Exercise</option>
            {demoExercises[selectedMuscle].map(ex => (
              <option key={ex} value={ex}>{ex}</option>
            ))}
          </select>
          <input type="number" placeholder="Sets" value={sets} onChange={e => setSets(e.target.value)} required min="1" />
          <input type="number" placeholder="Reps" value={reps} onChange={e => setReps(e.target.value)} required min="1" />
          <input type="number" placeholder="Weight (kg)" value={weight} onChange={e => setWeight(e.target.value)} min="0" />
          <input type="text" placeholder="Notes (optional)" value={notes} onChange={e => setNotes(e.target.value)} />
          <button type="submit">Log Workout</button>
          {error && <div className="error">{error}</div>}
        </form>
        <h4>Workout History</h4>
        <ul className="workout-history">
          {workouts.map(w => (
            <li key={w._id || w.date}>
              <b>{w.type}</b> <span>{w.notes}</span> <span style={{color:'#2563eb'}}>{new Date(w.date).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
} 