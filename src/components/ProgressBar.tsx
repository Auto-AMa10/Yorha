import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface ProgressBarProps {
  label: string;
  value: number; // 0-100
  delay?: number;
}

const ProgressBar = ({ label, value, delay = 0 }: ProgressBarProps) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barRef.current) {
      gsap.fromTo(barRef.current,
        { width: '0%' },
        { width: `${value}%`, duration: 1.2, delay, ease: 'power2.out' }
      );
    }
  }, [value, delay]);

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="nier-label">{label}</span>
        <span className="text-xs text-muted-foreground">{value}%</span>
      </div>
      <div className="w-full h-1 bg-secondary">
        <div ref={barRef} className="h-full bg-primary" style={{ width: 0 }} />
      </div>
    </div>
  );
};

export default ProgressBar;
