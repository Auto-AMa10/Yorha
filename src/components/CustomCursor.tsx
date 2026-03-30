import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed z-10000 -translate-x-1/2 -translate-y-1/2 hidden md:block"
      style={{
        width: '16px',
        height: '16px',
        border: '1px solid hsl(40 30% 66%)',
        background: 'hsl(40 30% 66% / 0.1)',
      }}
    />
  );
};

export default CustomCursor;
