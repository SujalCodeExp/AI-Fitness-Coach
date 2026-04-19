import React, { useState, useRef, useCallback } from 'react';
import { CameraFeed } from '../components/CameraFeed';
import { PoseOverlay } from '../components/PoseOverlay';
import { FeedbackSystem } from '../components/FeedbackSystem';
import { ControlPanel } from '../components/ControlPanel';
import { usePose } from '../hooks/usePose';
import { useWorkoutLogic } from '../hooks/useWorkoutLogic';

export const WorkoutScreen = () => {
  const [exercise, setExercise] = useState('squat');
  const [isRunning, setIsRunning] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  
  const videoRef = useRef(null);
  const poseOverlayRef = useRef(null);
  
  const { reps, correctReps, accuracy, feedback, statusColor, resetStats, processPose } = useWorkoutLogic(
    exercise, isRunning, voiceEnabled
  );

  const onPose = useCallback((poses) => {
    if (poseOverlayRef.current) {
        poseOverlayRef.current.drawPose(poses);
    }
    processPose(poses);
  }, [processPose]);

  const { fps } = usePose(videoRef, isRunning, onPose);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', backgroundColor: '#000', overflow: 'hidden' }}>
      
      {!isRunning && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          color: 'var(--text-muted)', fontSize: '1.2rem', textAlign: 'center', zIndex: 0
        }}>
          <h2>Camera is Off</h2>
          <p>Click "Start Workout" to begin.</p>
        </div>
      )}

      <CameraFeed ref={videoRef} isRunning={isRunning} />

      {isRunning && (
        <React.Fragment>
          <PoseOverlay ref={poseOverlayRef} statusColor={statusColor} />
          <FeedbackSystem 
            exercise={exercise}
            reps={reps}
            accuracy={accuracy}
            statusColor={statusColor}
            feedback={feedback}
          />
          <div style={{ position: 'absolute', top: 10, left: 10, color: '#0f0', zIndex: 10 }}>
            FPS: {fps}
          </div>
        </React.Fragment>
      )}

      <ControlPanel 
        exercise={exercise}
        setExercise={setExercise}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
        resetStats={resetStats}
      />
      
    </div>
  );
};
