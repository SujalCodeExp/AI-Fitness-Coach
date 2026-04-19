import React from 'react';
import { useNavigate } from 'react-router-dom';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      <nav style={{ padding: '20px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 style={{ color: 'var(--accent-neon)', textTransform: 'uppercase', letterSpacing: '1px' }}>AI Fitness Coach</h2>
        <button className="btn-secondary" onClick={() => navigate('/workout')}>Launch App</button>
      </nav>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 20px', backgroundImage: 'radial-gradient(circle at center, #1a1c23 0%, var(--bg-dark) 100%)' }}>
        <h1 style={{ marginBottom: '20px' }}>
          Fix Your Form in <br />
          <span style={{ color: 'var(--accent-neon)', textShadow: '0 0 20px rgba(0, 255, 136, 0.4)' }}>Real-Time</span> with AI
        </h1>
        <p style={{ maxWidth: '600px', fontSize: '1.2rem', marginBottom: '40px' }}>
          Your personal AI fitness coach using your camera. Track your squats, push-ups, deadlifts, and planks with instant visual and voice feedback. Prevent injuries and train smarter.
        </p>
        
        <button 
          className="btn-primary micro-anim" 
          style={{ fontSize: '1.2rem', padding: '16px 40px' }}
          onClick={() => navigate('/workout')}
        >
          Start Workout Now
        </button>
      </main>

      {/* Features Grid */}
      <section style={{ padding: '80px 50px', backgroundColor: 'var(--bg-panel)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          
          <div className="card">
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎥</div>
            <h3>Real-Time Tracking</h3>
            <p style={{ marginTop: '10px' }}>Uses advanced TensorFlow models to track your key body joints instantly. No hardware required!</p>
          </div>

          <div className="card">
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🔊</div>
            <h3>Voice Feedback</h3>
            <p style={{ marginTop: '10px' }}>Audio cues guide you exactly where your form breaks down, so you don't even need to look at the screen.</p>
          </div>

          <div className="card">
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>💯</div>
            <h3>Analytics & Rep Count</h3>
            <p style={{ marginTop: '10px' }}>Automatically logs your completed repetitions and calculates an accuracy score based on your form.</p>
          </div>

        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p>&copy; 2026 AI Fitness Coach. All rights reserved.</p>
      </footer>
    </div>
  );
};
