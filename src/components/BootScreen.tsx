import { useState, useRef, useEffect } from "react";

interface BootScreenProps {
  onComplete: () => void;
}

export default function BootScreen({ onComplete }: BootScreenProps) {
  const [fade, setFade] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 1;
  }, []);

  const handleClick = () => {
    if (videoRef.current) videoRef.current.playbackRate = 2.5;
  };

  return (
    <div
      onClick={handleClick}
      className={`fixed inset-0 bg-black flex z-50 transition-opacity duration-1000 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          className="h-full w-auto min-w-full min-h-full object-cover transition-transform duration-300
                     md:scale-100 md:object-center"
          style={{
            transform: 'scale(0.9)',
            objectPosition: '5% center',
          }}
          autoPlay
          muted
          playsInline
          onEnded={() => {
            setFade(true);
            setTimeout(onComplete, 1000);
          }}
        >
          <source src="/src/assets/Loading.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}