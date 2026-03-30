import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface GlitchTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  onComplete?: () => void;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

const GlitchText = ({ text, className = '', delay = 0, duration = 2, onComplete }: GlitchTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!ref.current || hasRun.current) return;
    hasRun.current = true;

    const el = ref.current;
    const chars = text.split('');
    const resolved = new Array(chars.length).fill(false);
    const display = chars.map(() => CHARS[Math.floor(Math.random() * CHARS.length)]);

    el.textContent = display.join('');

    const tl = gsap.timeline({ delay });
    const perChar = duration / chars.length;

    chars.forEach((char, i) => {
      // Scramble phase
      const scrambleCount = 4 + Math.floor(Math.random() * 4);
      for (let s = 0; s < scrambleCount; s++) {
        tl.to({}, {
          duration: perChar / scrambleCount,
          onComplete: () => {
            if (!resolved[i]) {
              display[i] = char === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)];
              el.textContent = display.join('');
            }
          },
        });
      }
      // Lock in correct char
      tl.to({}, {
        duration: 0.01,
        onComplete: () => {
          resolved[i] = true;
          display[i] = char;
          el.textContent = display.join('');
          if (i === chars.length - 1 && onComplete) onComplete();
        },
      });
    });

    return () => { tl.kill(); };
  }, [text, delay, duration, onComplete]);

  return <span ref={ref} className={className}>&nbsp;</span>;
};

export default GlitchText;
