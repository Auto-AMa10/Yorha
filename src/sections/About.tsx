import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const dataRows = [
  { label: 'NAME', value: 'A2' },
  { label: 'ROLE', value: 'FULL-STACK WEB DEVELOPER' },
  { label: 'STATUS', value: 'ACTIVE // SEEKING OPPORTUNITIES' },
  { label: 'LOCATION', value: 'REMOTE // WORLDWIDE' },
  { label: 'EXPERIENCE', value: '5+ YEARS' },
];

const values = [
  { icon: '◆', title: 'CLEAN CODE', desc: 'Maintainable, well-documented, and scalable architecture.' },
  { icon: '◆', title: 'TIMELINESS', desc: 'Consistent delivery within agreed-upon deadlines.' },
  { icon: '◆', title: 'COMMUNICATION', desc: 'Clear, proactive updates throughout the development cycle.' },
  { icon: '◆', title: 'PROBLEM SOLVING', desc: 'Analytical approach to complex technical challenges.' },
];

const tools = [
  { label: 'EDITOR', value: 'VS CODE / NEOVIM' },
  { label: 'TERMINAL', value: 'ZSH + TMUX' },
  { label: 'OS', value: 'ARCH LINUX / macOS' },
  { label: 'DESIGN', value: 'FIGMA' },
  { label: 'DOCS', value: 'NOTION / OBSIDIAN' },
  { label: 'DEPLOY', value: 'AWS / VERCEL' },
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.reveal');
    gsap.fromTo(els, { opacity: 0, x: -20 }, { opacity: 1, x: 0, stagger: 0.08, duration: 0.5 });
  }, []);

  return (
    <div ref={ref} className="p-8">
      <div className="nier-label mb-2 reveal">DATA PROFILE</div>
      <div className="nier-separator reveal" />

      <div className="flex flex-col lg:flex-row gap-8 mt-4">
        {/* Left column */}
        <div className="flex-1">
          <div className="mb-6">
            {dataRows.map((row, i) => (
              <div key={i} className="nier-data-row reveal">
                <span className="nier-label">{row.label}</span>
                <span className="nier-value">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="nier-label mb-3 reveal">BIO</div>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed reveal">
            A dedicated full-stack developer with a passion for crafting robust, scalable web applications. 
            Experienced in both front-end and back-end technologies, with a strong focus on user experience, 
            performance optimization, and clean architectural patterns. Committed to continuous learning 
            and delivering solutions that exceed expectations.
          </p>

          <div className="nier-label mb-3 reveal">CORE VALUES</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {values.map((v, i) => (
              <div key={i} className="border border-border p-4 reveal hover:border-primary transition-colors duration-200">
                <div className="text-primary text-xs mb-1">{v.icon}</div>
                <div className="text-sm font-medium text-foreground mb-1">{v.title}</div>
                <div className="text-xs text-muted-foreground">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column - toolset */}
        <div className="w-full lg:w-64 shrink-0 reveal">
          <div className="border border-border">
            <div className="nier-panel-header">TOOLSET</div>
            <div className="p-4 space-y-0">
              {tools.map((t, i) => (
                <div key={i} className="nier-data-row text-xs">
                  <span className="text-muted-foreground">{t.label}</span>
                  <span className="text-foreground">{t.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border border-t-0 p-4 reveal">
            <div className="nier-label mb-3">LANGUAGES</div>
            {[
              { lang: 'ENGLISH', level: 'NATIVE' },
              { lang: 'JAPANESE', level: 'CONVERSATIONAL' },
              { lang: 'CHAOS', level: 'BASIC' },
            ].map((l, i) => (
              <div key={i} className="flex justify-between text-xs py-1.5 border-b border-border last:border-0">
                <span className="text-muted-foreground">{l.lang}</span>
                <span className="text-primary">{l.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
