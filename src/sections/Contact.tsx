import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.reveal');
    gsap.fromTo(els, { opacity: 0, y: 15 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.4 });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder
    alert('MESSAGE TRANSMITTED SUCCESSFULLY');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div ref={ref} className="h-full overflow-y-auto p-8">
      <div className="nier-label mb-2 reveal">SYSTEM INPUT</div>
      <div className="nier-separator reveal" />

      <form onSubmit={handleSubmit} className="max-w-lg mt-4 space-y-4">
        <div className="reveal">
          <label className="nier-label block mb-1">OPERATOR NAME</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
            className="w-full bg-input border border-border px-4 py-2 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
            placeholder="ENTER NAME..."
            required
          />
        </div>

        <div className="reveal">
          <label className="nier-label block mb-1">EMAIL ADDRESS</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
            className="w-full bg-input border border-border px-4 py-2 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
            placeholder="ENTER EMAIL..."
            required
          />
        </div>

        <div className="reveal">
          <label className="nier-label block mb-1">MESSAGE</label>
          <textarea
            value={form.message}
            onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
            className="w-full bg-input border border-border px-4 py-2 text-sm text-foreground focus:border-primary focus:outline-none transition-colors resize-none h-32"
            placeholder="ENTER MESSAGE..."
            required
          />
        </div>

        <button type="submit" className="nier-btn reveal">
          EXECUTE // SEND MESSAGE
        </button>
      </form>

<div className="mt-12 reveal">
  <div className="nier-label mb-4">EXTERNAL LINKS</div>
  <div className="flex gap-4">
    <a 
      href="https://www.linkedin.com/?trk=guest_homepage-basic_nav-header-logo" 
      target="_blank" 
      rel="noopener noreferrer"
      className="nier-btn text-xs"
    >
      LINKEDIN →
    </a>
    <a 
      href="https://github.com/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="nier-btn text-xs"
    >
      GITHUB →
    </a>
    <a 
      href="https://mail.google.com" 
      className="nier-btn text-xs"
    >
      EMAIL →
    </a>
  </div>
</div>
    </div>
  );
};

export default Contact;
