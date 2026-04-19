import { useRef, useCallback, useEffect } from 'react';

export const useVoiceInstructor = (voiceEnabled) => {
  const lastSpoken = useRef(0);
  const synth = window.speechSynthesis;
  const lastPhrase = useRef("");

  const speak = useCallback((text) => {
    if (!voiceEnabled || !synth) return;

    const now = Date.now();
    
    // Prevent repeating the same feedback within 5 seconds for a smoother experience
    if (lastPhrase.current === text && now - lastSpoken.current < 5000) {
      return;
    }

    if (synth.speaking) {
      // Only cancel ongoing speech if the new text is a rep completed
      // Better to let form corrections finish, otherwise rapid fluctuations cancel speech constantly
      if (text.includes("Good job") || text.includes("completed")) {
        synth.cancel();
      } else {
        return; 
      }
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1; 
    utterance.pitch = 1.0;
    
    synth.speak(utterance);
    lastSpoken.current = now;
    lastPhrase.current = text;
  }, [voiceEnabled, synth]);

  useEffect(() => {
    return () => {
      if (synth) synth.cancel();
    };
  }, [synth]);

  return { speak };
};
