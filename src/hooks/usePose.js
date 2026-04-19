import { useEffect, useRef, useState } from 'react';
import { initDetector, estimatePose } from '../utils/poseDetection';

export const usePose = (videoRef, isRunning, onPose) => {
  const [fps, setFps] = useState(0);
  const requestRef = useRef();
  const lastUpdate = useRef(Date.now());
  const frames = useRef(0);

  useEffect(() => {
    let active = true;

    const detect = async () => {
      if (!videoRef.current || !isRunning || !active) return;

      if (videoRef.current.readyState < 2) {
        requestRef.current = requestAnimationFrame(detect);
        return;
      }

      try {
        const poses = await estimatePose(videoRef.current);
        if (onPose && active) onPose(poses);

        frames.current += 1;
        const now = Date.now();
        if (now - lastUpdate.current >= 1000) {
          setFps(frames.current);
          frames.current = 0;
          lastUpdate.current = now;
        }
      } catch (e) {
        console.error("Pose detection error", e);
      }

      if (active && isRunning) {
        requestRef.current = requestAnimationFrame(detect);
      }
    };

    const setup = async () => {
      try {
        await initDetector();
        if (active && isRunning) {
          detect();
        }
      } catch (err) {
        console.error("Err initDetector:", err);
      }
    };

    if (isRunning) {
      setup();
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (onPose) onPose(null);
    }

    return () => {
      active = false;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isRunning, videoRef, onPose]);

  return { fps };
};
