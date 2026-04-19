import { calculateAngle, KEYPOINTS } from './geometry';

// Helper to get side joints (assume left profile for simplicity, or pick most visible side)
const getJoints = (keypoints) => {
  if (!keypoints) return null;
  const leftScore = keypoints[KEYPOINTS.left_hip].score + keypoints[KEYPOINTS.left_knee].score;
  const rightScore = keypoints[KEYPOINTS.right_hip].score + keypoints[KEYPOINTS.right_knee].score;
  
  const side = leftScore > rightScore ? 'left' : 'right';
  
  return {
    shoulder: keypoints[KEYPOINTS[`${side}_shoulder`]],
    hip: keypoints[KEYPOINTS[`${side}_hip`]],
    knee: keypoints[KEYPOINTS[`${side}_knee`]],
    ankle: keypoints[KEYPOINTS[`${side}_ankle`]],
    elbow: keypoints[KEYPOINTS[`${side}_elbow`]],
    wrist: keypoints[KEYPOINTS[`${side}_wrist`]],
  };
};

export const validatePose = (exercise, keypoints) => {
  const joints = getJoints(keypoints);
  if (!joints) return { isValid: false, feedback: "Adjust camera to see full body", color: "red" };
  
  let isValid = true;
  let feedback = "Good Form";
  let color = "green";
  let isDown = false; 

  try {
    switch (exercise) {
      case 'squat': {
        const kneeAngle = calculateAngle(joints.hip, joints.knee, joints.ankle);
        const hipAngle = calculateAngle(joints.shoulder, joints.hip, joints.knee);
        
        if (!kneeAngle || !hipAngle) throw "Low confidence";

        // Logic check: rep phase vs form
        if (kneeAngle < 100) {
          isDown = true;
        } else {
          isDown = false;
        }

        // Form checks independent of phase
        if (hipAngle < 35) {
          isValid = false; feedback = "Keep your back straight!"; color = "red";
        } 
        break;
      }
      case 'pushup': {
        const elbowAngle = calculateAngle(joints.shoulder, joints.elbow, joints.wrist);
        const bodyAngle = calculateAngle(joints.shoulder, joints.hip, joints.ankle);
        
        if (!elbowAngle || !bodyAngle) throw "Low confidence";

        if (elbowAngle < 100) {
          isDown = true;
        } else {
          isDown = false;
        }

        if (bodyAngle < 140) {
          isValid = false; feedback = "Lower your hips, keep body straight!"; color = "red";
        }
        break;
      }
      case 'deadlift': {
        const hipAngle = calculateAngle(joints.shoulder, joints.hip, joints.knee);
        const kneeAngle = calculateAngle(joints.hip, joints.knee, joints.ankle);
        
        if (!hipAngle || !kneeAngle) throw "Low confidence";
        
        if (kneeAngle < 120 && hipAngle < 70) {
          isDown = true;
        } else {
          isDown = false;
        }
        break;
      }
      case 'plank': {
        const bodyAngle = calculateAngle(joints.shoulder, joints.hip, joints.ankle);
        if (!bodyAngle) throw "Low confidence";
        
        if (bodyAngle < 140) {
          isValid = false; feedback = "Keep your body in a straight line!"; color = "red";
        }
        break;
      }
      default:
        feedback = "Exercise not supported";
    }
  } catch (e) {
    return { isValid: false, feedback: "Ensure full body is visible", color: "orange" };
  }

  return { isValid, feedback, color, isDown };
};
