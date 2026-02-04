import './MuscleMap.css';
import { useState } from 'react';

const equipmentList = [
  'Featured', 'Dumbbells', 'Machine', 'Kettlebells', 'Cables', 'Plate', 'Yoga', 'Vitruvian', 'Smith Machine',
  'Barbell', 'Bodyweight', 'Medicine Ball', 'Stretches', 'Band', 'TRX', 'Bosu Ball', 'Cardio', 'Recovery'
];

export default function MuscleMap() {
  const [selectedEquipment, setSelectedEquipment] = useState(['Featured']);
  const [selectedMuscle, setSelectedMuscle] = useState(null);

  const toggleEquipment = (eq) => {
    setSelectedEquipment((prev) =>
      prev.includes(eq) ? prev.filter(e => e !== eq) : [...prev, eq]
    );
  };

  // Placeholder SVGs for front and back
  return (
    <div className="musclemap-layout">
      <div className="musclemap-svg-panel">
        <h3>Choose a Muscle</h3>
        <div className="musclemap-svg-wrap">
          {/* Front SVG */}
          <svg viewBox="0 0 120 300" className="muscle-svg" onClick={() => setSelectedMuscle('abs')}>
            <ellipse cx="60" cy="80" rx="20" ry="30" fill="#e0e0e0" stroke="#333" strokeWidth="2" />
            <ellipse cx="60" cy="150" rx="18" ry="28" fill="#e0e0e0" stroke="#333" strokeWidth="2" />
            <ellipse cx="60" cy="220" rx="16" ry="24" fill="#e0e0e0" stroke="#333" strokeWidth="2" />
            {/* Add more muscle shapes here */}
          </svg>
          {/* Back SVG */}
          <svg viewBox="0 0 120 300" className="muscle-svg" onClick={() => setSelectedMuscle('back')}>
            <ellipse cx="60" cy="80" rx="22" ry="32" fill="#e0e0e0" stroke="#333" strokeWidth="2" />
            <ellipse cx="60" cy="150" rx="20" ry="30" fill="#e0e0e0" stroke="#333" strokeWidth="2" />
            <ellipse cx="60" cy="220" rx="18" ry="26" fill="#e0e0e0" stroke="#333" strokeWidth="2" />
            {/* Add more muscle shapes here */}
          </svg>
        </div>
        {selectedMuscle && <div className="muscle-selected">Selected: {selectedMuscle}</div>}
      </div>
      <div className="musclemap-filter-panel">
        <h3>Equipment</h3>
        <div className="equipment-list">
          {equipmentList.map(eq => (
            <label key={eq} className="equipment-item">
              <input
                type="checkbox"
                checked={selectedEquipment.includes(eq)}
                onChange={() => toggleEquipment(eq)}
              />
              {eq}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
} 