import { forwardRef, useEffect } from 'react';

export const CameraFeed = forwardRef(({ isRunning }, ref) => {
  useEffect(() => {
    let stream = null;
    
    const startCamera = async () => {
      if (!ref.current) return;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720, facingMode: 'user' },
          audio: false,
        });
        ref.current.srcObject = stream;
      } catch (err) {
        console.error("Camera access denied or error", err);
      }
    };

    if (isRunning) {
      startCamera();
    } else {
      if (ref.current && ref.current.srcObject) {
        const tracks = ref.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        ref.current.srcObject = null;
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isRunning, ref]);

  return (
    <video
      ref={ref}
      autoPlay
      playsInline
      muted
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        zIndex: 1,
      }}
    />
  );
});

CameraFeed.displayName = 'CameraFeed';
