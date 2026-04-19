import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { WorkoutScreen } from './pages/WorkoutScreen';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/workout" element={<WorkoutScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
