import React from 'react';

export const FeedbackSystem = ({ exercise, reps, accuracy, statusColor, feedback }) => {
  return (
    <div style={{
      position: 'absolute',
      top: '40px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '800px',
      zIndex: 10,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none'
    }}>
      <div className="glass-panel" style={{
        padding: '20px 40px',
        textAlign: 'center',
        marginBottom: '20px',
        width: '100%',
        boxShadow: statusColor === 'green' ? '0 0 30px rgba(0,255,136,0.3)' : statusColor === 'red' ? '0 0 30px rgba(255,51,102,0.3)' : 'none',
        transition: 'box-shadow 0.3s ease'
      }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', color: 'white' }}>
          {exercise}
        </h2>
        
        <div style={{
          fontSize: '3.5rem',
          fontWeight: 900,
          color: statusColor === 'green' ? 'var(--accent-neon)' : statusColor === 'red' ? 'var(--error-red)' : 'var(--text-main)',
          textShadow: statusColor === 'green' ? '0 0 20px rgba(0, 255, 136, 0.5)' : statusColor === 'red' ? '0 0 20px rgba(255, 51, 102, 0.5)' : 'none',
          marginTop: '10px',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>
          {feedback}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', width: '100%' }}>
        <div className="glass-panel" style={{ flex: 1, padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reps</div>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)' }}>{reps}</div>
        </div>
        <div className="glass-panel" style={{ flex: 1, padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Accuracy</div>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)' }}>{accuracy}%</div>
        </div>
      </div>
    </div>
  );
};
