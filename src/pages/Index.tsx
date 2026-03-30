import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BootScreen from '../components/BootScreen';
import CustomCursor from '../components/CustomCursor';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Portfolio from '../sections/Portfolio';
import Experience from '../sections/Experience';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { key: 'home', label: 'HOME' },
  { key: 'about', label: 'ABOUT' },
  { key: 'skills', label: 'SKILLS' },
  { key: 'portfolio', label: 'PORTFOLIO' },
  { key: 'experience', label: 'EXPERIENCE' },
  { key: 'testimonials', label: 'COMMS LOG' },
  { key: 'contact', label: 'CONTACT' },
];

const Index = () => {
  const [booted, setBooted] = useState(() => {
    return localStorage.getItem('nier-booted') === 'true';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const uiRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleBootComplete = () => {
    localStorage.setItem('nier-booted', 'true');
    setBooted(true);
  };

  useEffect(() => {
    if (booted && uiRef.current) {
      gsap.fromTo(uiRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8 });
    }
  }, [booted]);

  // ScrollTrigger to track active section
  useEffect(() => {
    if (!booted || !scrollRef.current) return;

    const sectionEls = scrollRef.current.querySelectorAll<HTMLElement>('[data-section]');
    const triggers: ScrollTrigger[] = [];

    sectionEls.forEach((el) => {
      const t = ScrollTrigger.create({
        trigger: el,
        scroller: scrollRef.current!,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(el.dataset.section || 'home'),
        onEnterBack: () => setActiveSection(el.dataset.section || 'home'),
      });
      triggers.push(t);
    });

    return () => triggers.forEach(t => t.kill());
  }, [booted]);

  const scrollTo = (key: string) => {
    setSidebarOpen(false);
    const el = scrollRef.current?.querySelector(`[data-section="${key}"]`);
    if (el && scrollRef.current) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!booted) {
    return <BootScreen onComplete={handleBootComplete} />;
  }

  return (
    <>
      <CustomCursor />
      <div className="scanline" />

      <div ref={uiRef} className="h-screen flex flex-col overflow-hidden bg-background">
        {/* Top bar */}
        <div className="h-10 border-b border-border flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-xs text-muted-foreground tracking-wider"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              [MENU]
            </button>
            <span className="text-[10px] text-primary tracking-widest">YoRHa TERMINAL v4.2.1</span>
          </div>
          <div className="hidden md:flex gap-6 text-[10px] text-muted-foreground tracking-wider">
            <span>SYS: ONLINE</span>
            <span>MEM: 98.2%</span>
            <span>NET: STABLE</span>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <nav className={`
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0
            fixed md:static inset-y-10 left-0 z-40
            w-56 border-r border-border bg-background flex-shrink-0
            transition-transform duration-200 md:transition-none
            flex flex-col
          `}>
            <div className="nier-panel-header">NAVIGATION</div>
            <div className="flex-1 py-2">
              {SECTIONS.map(s => (
                <button
                  key={s.key}
                  onClick={() => scrollTo(s.key)}
                  className={`nier-nav-item ${activeSection === s.key ? 'active' : ''}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-border">
              <div className="text-[9px] text-muted-foreground tracking-wider">
                © 2024 A2<br />
                ALL RIGHTS RESERVED
              </div>
            </div>
          </nav>

          {/* Mobile overlay */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-background/80 z-30 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Scrollable main content */}
          <main ref={scrollRef} className="flex-1 overflow-y-auto">
            <section data-section="home" className="border-b border-border">
              <Hero />
            </section>
            <section data-section="about" className="border-b border-border">
              <About />
            </section>
            <section data-section="skills" className="border-b border-border">
              <Skills />
            </section>
            <section data-section="portfolio" className="border-b border-border min-h-[500px]">
              <Portfolio />
            </section>
            <section data-section="experience" className="border-b border-border">
              <Experience />
            </section>
            <section data-section="testimonials" className="border-b border-border">
              <Testimonials />
            </section>
            <section data-section="contact">
              <Contact />
            </section>
          </main>

          {/* Right panel - metadata */}
          <aside className="hidden lg:flex w-48 border-l border-border flex-col flex-shrink-0">
            <div className="nier-panel-header">METADATA</div>
            <div className="p-4 space-y-4 text-[10px]">
              <div>
                <div className="nier-label mb-1">SECTION</div>
                <div className="text-foreground">{SECTIONS.find(s => s.key === activeSection)?.label}</div>
              </div>
              <div className="nier-separator" />
              <div>
                <div className="nier-label mb-1">TIMESTAMP</div>
                <div className="text-foreground">{new Date().toISOString().split('T')[0]}</div>
              </div>
              <div className="nier-separator" />
              <div>
                <div className="nier-label mb-1">INDEX</div>
                <div className="text-foreground">
                  {String(SECTIONS.findIndex(s => s.key === activeSection) + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
                </div>
              </div>
              <div className="nier-separator" />
              <div>
                <div className="nier-label mb-1">STATUS</div>
                <div className="text-primary">ACTIVE</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default Index;
