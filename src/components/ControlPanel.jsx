import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ControlPanel = ({ 
  exercise, 
  setExercise, 
  isRunning, 
  setIsRunning, 
  voiceEnabled, 
  setVoiceEnabled,
  resetStats
}) => {
  const navigate = useNavigate();

  return (
    <div className="glass-panel" style={{
      position: 'absolute',
      bottom: '40px',
      left: '50%',
      transform: 'translateX(-50%)',
      padding: '20px',
      width: '90%',
      maxWidth: '600px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      zIndex: 10
    }}>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {['squat', 'pushup', 'deadlift', 'plank'].map(ex => (
          <button
            key={ex}
            className={`btn-secondary ${exercise === ex ? 'active' : ''}`}
            onClick={() => { setExercise(ex); resetStats(); }}
            style={{
              borderColor: exercise === ex ? 'var(--accent-neon)' : '',
              color: exercise === ex ? 'var(--accent-neon)' : '',
              textTransform: 'capitalize'
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button 
          className="btn-primary" 
          onClick={() => setIsRunning(!isRunning)}
          style={{ flex: 1, maxWidth: '200px' }}
        >
          {isRunning ? 'Stop Workout' : 'Start Workout'}
        </button>
        
        <button 
          className="btn-secondary" 
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          style={{ width: '120px' }}
        >
          {voiceEnabled ? 'Voice: ON' : 'Voice: OFF'}
        </button>
        
        <button 
          className="btn-secondary" 
          onClick={() => navigate('/')}
          style={{ width: '100px' }}
        >
          Exit
        </button>
      </div>
    </div>
  );
};
