import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import GlitchText from '../components/GlitchText';

const stats = [
  { label: 'PROJECTS COMPLETED', value: '50+' },
  { label: 'YEARS EXPERIENCE', value: '5+' },
  { label: 'TECHNOLOGIES', value: '20+' },
  { label: 'CLIENTS SERVED', value: '30+' },
];

const techStack = [
  'REACT', 'TYPESCRIPT', 'NODE.JS', 'PYTHON', 'DOCKER', 'AWS',
  'POSTGRESQL', 'GRAPHQL', 'REDIS', 'KUBERNETES', 'GIT', 'LINUX',
];

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const els = containerRef.current.querySelectorAll('.reveal');
    gsap.fromTo(els, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, delay: 0.3 });
  }, []);

  return (
    <div ref={containerRef} className="p-8">
      {/* Header */}
      <div className="nier-label mb-2 reveal">SYSTEM PROFILE // OPERATOR</div>
      <div className="nier-separator reveal" />

      {/* Main hero content */}
      <div className="flex flex-col lg:flex-row gap-8 mt-6">
        <div className="flex-1">
          <div className="mb-4 reveal">
           <GlitchText text="A2, REPORTING IN" className="text-3xl md:text-5xl font-bold text-foreground tracking-wider" duration={2.5} delay={0.5} />
          </div>

          <div className="mb-3 reveal">
            <span className="text-primary text-sm tracking-widest uppercase">FULL-STACK WEB DEVELOPER</span>
          </div>

          <p className="text-sm text-muted-foreground max-w-lg mb-6 reveal leading-relaxed">
            Building scalable and high-performance web solutions for modern businesses. 
            Specializing in clean architecture, reliable systems, and thoughtful interfaces.
          </p>

          <div className="flex gap-4 mb-8 reveal">
            <button className="nier-btn">VIEW PORTFOLIO</button>
            <button className="nier-btn">CONTACT ME</button>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 reveal">
            {stats.map((s, i) => (
              <div key={i} className="border border-border p-4 hover:bg-primary/5 transition-colors">
                <div className="text-2xl font-bold text-primary mb-1">{s.value}</div>
                <div className="text-[10px] text-muted-foreground tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - system info panel */}
        <div className="w-full lg:w-72 shrink-0 space-y-0 reveal">
          <div className="border border-border">
            <div className="nier-panel-header">SYSTEM INFO</div>
            <div className="p-4 space-y-0">
              {[
                ['STATUS', 'ACTIVE'],
                ['UPTIME', '99.9%'],
                ['VERSION', '4.2.1'],
                ['CLEARANCE', 'LEVEL 5'],
                ['LOCATION', 'REMOTE'],
                ['AVAILABILITY', 'OPEN'],
              ].map(([label, val], i) => (
                <div key={i} className="nier-data-row text-xs">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="text-primary">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border border-t-0">
            <div className="nier-panel-header">TECH MATRIX</div>
            <div className="p-4 flex flex-wrap gap-2">
              {techStack.map((t, i) => (
                <span key={i} className="border border-border px-2 py-1 text-[10px] text-muted-foreground tracking-wider hover:text-primary hover:border-primary transition-colors cursor-default">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
