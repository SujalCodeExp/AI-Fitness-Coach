import { useState, useRef, useCallback } from 'react';
import { validatePose } from '../utils/exerciseRules';
import { useVoiceInstructor } from './useVoiceInstructor';

export const useWorkoutLogic = (exercise, isRunning, voiceEnabled) => {
  const [reps, setReps] = useState(0);
  const [correctReps, setCorrectReps] = useState(0);
  const [feedback, setFeedback] = useState("Get in position...");
  const [statusColor, setStatusColor] = useState("white");
  
  const stateRef = useRef({
    isDown: false,
    badFormInCurrentRep: false,
    reps: 0,
    correctReps: 0
  });

  const { speak } = useVoiceInstructor(voiceEnabled);

  const processPose = useCallback((poseData) => {
    if (!isRunning) return;

    if (!poseData || !poseData.keypoints) {
      setFeedback("Step into the frame");
      setStatusColor("orange");
      return;
    }

    const result = validatePose(exercise, poseData.keypoints);
    
    // React state updates (batched)
    setFeedback((prev) => prev !== result.feedback ? result.feedback : prev);
    setStatusColor((prev) => prev !== result.color ? result.color : prev);

    if (!result.isValid && result.feedback !== "Good Form") {
      speak(result.feedback);
      stateRef.current.badFormInCurrentRep = true;
    }

    if (result.isDown && !stateRef.current.isDown) {
      stateRef.current.isDown = true;
    } else if (!result.isDown && stateRef.current.isDown) {
      stateRef.current.isDown = false;
      
      const newReps = stateRef.current.reps + 1;
      stateRef.current.reps = newReps;
      setReps(newReps);
      
      if (!stateRef.current.badFormInCurrentRep) {
        const newCorrect = stateRef.current.correctReps + 1;
        stateRef.current.correctReps = newCorrect;
        setCorrectReps(newCorrect);
        speak(`${newReps}. Good job!`);
      } else {
        speak(`Rep completed, but watch your form.`);
      }
      
      stateRef.current.badFormInCurrentRep = false;
    }
  }, [exercise, isRunning, speak]);

  const resetStats = useCallback(() => {
    setReps(0);
    setCorrectReps(0);
    stateRef.current.isDown = false;
    stateRef.current.badFormInCurrentRep = false;
    stateRef.current.reps = 0;
    stateRef.current.correctReps = 0;
    setFeedback("Get in position...");
    setStatusColor("white");
  }, []);

  const accuracy = reps === 0 ? 100 : Math.round((correctReps / reps) * 100);

  return { reps, correctReps, feedback, statusColor, accuracy, resetStats, processPose };
};
