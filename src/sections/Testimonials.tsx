import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const testimonials = [
  {
    name: 'KAINE',
    role: 'CTO, NEXUS TECHNOLOGIES',
    message: 'Exceptional developer with a rare combination of technical skill and communication ability. Delivered complex projects consistently ahead of schedule.',
  },
  {
    name: 'OPERATOR 6O',
    role: 'PRODUCT MANAGER, DIGITAL FORGE',
    message: 'Their attention to code quality and user experience is outstanding. A true asset to any development team.',
  },
  {
    name: 'DEVOLA',
    role: 'FOUNDER, STARTUP LABS',
    message: 'Transformed our outdated platform into a modern, scalable system. The results spoke for themselves — 300% increase in user engagement.',
  },
];

const Testimonials = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.msg');
    gsap.fromTo(els, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.5 });
  }, []);

  return (
    <div ref={ref} className="h-full overflow-y-auto p-8">
      <div className="nier-label mb-2">COMMUNICATION LOG</div>
      <div className="nier-separator" />

      <div className="mt-4 space-y-6">
        {testimonials.map((t, i) => (
          <div key={i} className="msg border border-border hover:border-primary transition-colors duration-200">
            <div className="nier-panel-header flex justify-between">
              <span>{t.name}</span>
              <span className="text-text-dim">{t.role}</span>
            </div>
            <div className="p-4">
              <div className="text-xs text-primary mb-2">MESSAGE:</div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">"{t.message}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
