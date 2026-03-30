import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const projects = [
  {
    id: 1,
    title: 'E-COMMERCE PLATFORM',
    tech: ['REACT', 'NODE.JS', 'POSTGRESQL', 'STRIPE'],
    situation: 'A retail company needed a modern, scalable online store to replace their outdated legacy system.',
    task: 'Design and develop a full-stack e-commerce platform with real-time inventory, payment processing, and admin dashboard.',
    action: 'Built a React front-end with server-side rendering, Node.js API with PostgreSQL, integrated Stripe payments, and deployed on AWS with CI/CD.',
    result: 'Achieved 40% increase in online sales, 99.9% uptime, and reduced page load times by 60%.',
    demo: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'PROJECT MANAGEMENT TOOL',
    tech: ['TYPESCRIPT', 'REACT', 'EXPRESS', 'MONGODB'],
    situation: 'A startup needed a collaborative project management tool for distributed teams.',
    task: 'Create a real-time collaboration platform with task management, time tracking, and team analytics.',
    action: 'Developed using TypeScript, React with drag-and-drop, WebSocket for real-time updates, and MongoDB for flexible data storage.',
    result: 'Onboarded 500+ users in the first month with a 4.7/5 satisfaction rating.',
    demo: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'HEALTH MONITORING DASHBOARD',
    tech: ['REACT', 'D3.JS', 'DJANGO', 'DOCKER'],
    situation: 'A healthcare provider required a dashboard for monitoring patient vitals in real-time.',
    task: 'Build a secure, HIPAA-compliant dashboard with real-time data visualization and alerting.',
    action: 'Implemented with React and D3.js for visualizations, Django REST API, WebSocket streams, and containerized with Docker.',
    result: 'Reduced response time to critical alerts by 70% and processed 10K+ data points per second.',
    demo: '#',
    github: '#',
  },
];

const Portfolio = () => {
  const [selected, setSelected] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (detailRef.current) {
      gsap.fromTo(detailRef.current, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.4 });
    }
  }, [selected]);

  const project = projects[selected];

  return (
    <div className="h-full flex flex-col md:flex-row">
      {/* Project list */}
      <div className="w-full md:w-56 border-r border-border shrink-0">
        <div className="nier-panel-header">PROJECT SELECT</div>
        {projects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setSelected(i)}
            className={`w-full text-left px-4 py-3 text-xs tracking-wider border-b border-border transition-all duration-150 ${
              selected === i
                ? 'text-foreground bg-primary/10 border-l-2 border-l-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-primary/5'
            }`}
          >
            <div className="text-primary text-[10px] mb-1">PROJECT_{String(i + 1).padStart(3, '0')}</div>
            {p.title}
          </button>
        ))}
      </div>

      {/* Project details */}
      <div ref={detailRef} className="flex-1 p-6">
        <div className="nier-label mb-1">SELECTED PROJECT</div>
        <h2 className="text-lg font-medium text-foreground mb-3">{project.title}</h2>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map(t => (
            <span key={t} className="border border-border px-2 py-1 text-[10px] text-primary tracking-wider">
              {t}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['SITUATION', project.situation],
            ['TASK', project.task],
            ['ACTION', project.action],
            ['RESULT', project.result],
          ].map(([label, val]) => (
            <div key={label as string} className="border border-border p-4">
              <div className="nier-label mb-2">{label}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{val}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-4 mt-4">
          <a href={project.demo} className="nier-btn text-xs">LIVE DEMO →</a>
          <a href={project.github} className="nier-btn text-xs">GITHUB →</a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
