import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const entries = [
  {
    year: '2023 — PRESENT',
    title: 'SENIOR FULL-STACK DEVELOPER',
    company: 'NEXUS TECHNOLOGIES',
    responsibilities: [
      'Led development of microservices architecture serving 1M+ requests/day',
      'Mentored team of 4 junior developers',
      'Implemented CI/CD pipelines reducing deployment time by 80%',
    ],
  },
  {
    year: '2021 — 2023',
    title: 'FULL-STACK DEVELOPER',
    company: 'DIGITAL FORGE INC.',
    responsibilities: [
      'Built and maintained 15+ client-facing web applications',
      'Optimized database queries improving response times by 50%',
      'Integrated third-party APIs for payment and notification systems',
    ],
  },
  {
    year: '2019 — 2021',
    title: 'FRONT-END DEVELOPER',
    company: 'CREATIVE SYSTEMS',
    responsibilities: [
      'Developed responsive UI components using React and TypeScript',
      'Collaborated with UX team to implement pixel-perfect designs',
      'Reduced bundle size by 40% through code splitting and lazy loading',
    ],
  },
  {
    year: '2018 — 2019',
    title: 'JUNIOR DEVELOPER',
    company: 'STARTUP LABS',
    responsibilities: [
      'Built internal tools and dashboards',
      'Participated in agile development sprints',
      'Learned full-stack development through hands-on projects',
    ],
  },
];

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.log-entry');
    gsap.fromTo(els, { opacity: 0, x: -30 }, { opacity: 1, x: 0, stagger: 0.12, duration: 0.5 });
  }, []);

  return (
    <div ref={ref} className="h-full overflow-y-auto p-8">
      <div className="nier-label mb-2">SYSTEM LOGS</div>
      <div className="nier-separator" />

      <div className="mt-4 space-y-0">
        {entries.map((entry, i) => (
          <div key={i} className="log-entry border-l-2 border-border pl-6 pb-8 relative hover:border-l-primary transition-colors duration-200">
            <div className="absolute left-1.25 top-0 w-2 h-2 border border-primary bg-background" />
            <div className="text-primary text-[10px] tracking-widest mb-1">{entry.year}</div>
            <div className="text-sm font-medium text-foreground">{entry.title}</div>
            <div className="text-xs text-muted-foreground mb-3">{entry.company}</div>
            {entry.responsibilities.map((r, ri) => (
              <div key={ri} className="text-xs text-muted-foreground mb-1 flex">
                <span className="text-primary mr-2">›</span>
                <span>{r}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
