import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ProgressBar from '../components/ProgressBar';

const skillCategories = [
  {
    title: 'FRONT-END',
    skills: [
      { name: 'HTML / CSS', level: 95 },
      { name: 'JAVASCRIPT', level: 90 },
      { name: 'REACT', level: 88 },
      { name: 'TYPESCRIPT', level: 82 },
    ],
  },
  {
    title: 'BACK-END',
    skills: [
      { name: 'NODE.JS', level: 85 },
      { name: 'EXPRESS', level: 80 },
      { name: 'DJANGO', level: 70 },
      { name: 'POSTGRESQL', level: 75 },
    ],
  },
  {
    title: 'DEVOPS & TOOLS',
    skills: [
      { name: 'GIT', level: 90 },
      { name: 'DOCKER', level: 72 },
      { name: 'AWS', level: 68 },
      { name: 'CI/CD', level: 74 },
    ],
  },
];

const Skills = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.reveal');
    gsap.fromTo(els, { opacity: 0, y: 15 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.4 });
  }, []);

  return (
    <div ref={ref} className="h-full overflow-y-auto p-8">
      <div className="nier-label mb-2 reveal">SYSTEM STATS</div>
      <div className="nier-separator reveal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        {skillCategories.map((cat, ci) => (
          <div key={ci} className="border border-border reveal">
            <div className="nier-panel-header">{cat.title}</div>
            <div className="p-4">
              {cat.skills.map((skill, si) => (
                <ProgressBar
                  key={si}
                  label={skill.name}
                  value={skill.level}
                  delay={ci * 0.3 + si * 0.1}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
