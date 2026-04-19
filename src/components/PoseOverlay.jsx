import { forwardRef, useImperativeHandle, useRef, useEffect } from 'react';

let SKELETON_CONNECTIONS = null;
const getConnections = () => {
  if (!SKELETON_CONNECTIONS && window.poseDetection) {
    SKELETON_CONNECTIONS = window.poseDetection.util.getAdjacentPairs(window.poseDetection.SupportedModels.MoveNet);
  }
  return SKELETON_CONNECTIONS || [];
};

export const PoseOverlay = forwardRef(({ statusColor }, ref) => {
  const canvasRef = useRef(null);
  
  // We keep a ref to the latest color so the drawing loop always uses the latest color 
  // without needing to regenerate the draw function
  const colorRef = useRef(statusColor);
  
  useEffect(() => {
    colorRef.current = statusColor;
  }, [statusColor]);

  useImperativeHandle(ref, () => ({
    drawPose: (poseData) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!poseData || !poseData.keypoints) return;

      const keypoints = poseData.keypoints;
      const cColor = colorRef.current;
      const color = cColor === 'red' ? '#ff3366' : cColor === 'orange' ? '#ffaa00' : '#00ff88';

      ctx.lineWidth = 4;
      ctx.strokeStyle = color;
      const connections = getConnections();
      
      connections.forEach(([i, j]) => {
        const kp1 = keypoints[i];
        const kp2 = keypoints[j];
        
        if (kp1.score > 0.5 && kp2.score > 0.5) {
          ctx.beginPath();
          ctx.moveTo(kp1.x, kp1.y);
          ctx.lineTo(kp2.x, kp2.y);
          ctx.stroke();
        }
      });

      ctx.fillStyle = color;
      keypoints.forEach((kp) => {
        if (kp.score > 0.5) {
          ctx.beginPath();
          ctx.arc(kp.x, kp.y, 6, 0, 2 * Math.PI);
          ctx.fill();
          ctx.strokeStyle = 'white';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }
  }));

  return (
    <canvas
      ref={canvasRef}
      width={1280}
      height={720}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        zIndex: 2,
        pointerEvents: 'none'
      }}
    />
  );
});
