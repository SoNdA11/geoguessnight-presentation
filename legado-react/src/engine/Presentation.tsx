import React, { createContext, useContext, useCallback, useEffect, useState } from 'react';

interface SlideProps {
  revealIndex: number;
  isActive: boolean;
}

interface SlideDef {
  component: React.FC<SlideProps>;
  reveals: number;
}

const SlideContext = createContext<{ revealIndex: number }>({ revealIndex: 0 });
export const useRevealIndex = () => useContext(SlideContext).revealIndex;

export function Reveal({
  at,
  children,
  animation = 'fade',
  delay = 0,
  className = '',
}: {
  at: number;
  children: React.ReactNode;
  animation?: 'fade' | 'left' | 'right' | 'scale' | 'zoom' | 'slide-up';
  delay?: number;
  className?: string;
}) {
  const revealIndex = useRevealIndex();
  const visible = revealIndex >= at;
  return (
    <div
      className={`reveal ${animation} ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Presentation({ slides }: { slides: SlideDef[] }) {
  const [current, setCurrent] = useState(0);
  const [reveal, setReveal] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const maxReveals = slides[current]?.reveals ?? 0;

  const goToSlide = useCallback((idx: number) => {
    if (idx < 0 || idx >= slides.length || transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setReveal(0);
      setTransitioning(false);
    }, 300);
  }, [slides.length, transitioning]);

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      if (reveal < maxReveals) {
        setReveal(r => r + 1);
      } else {
        goToSlide(current + 1);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      if (reveal > 0) {
        setReveal(r => r - 1);
      } else {
        goToSlide(current - 1);
      }
    } else if (e.key === ' ') {
      e.preventDefault();
      if (reveal < maxReveals) {
        setReveal(r => r + 1);
      } else {
        goToSlide(current + 1);
      }
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(slides.length - 1);
    }
  }, [current, reveal, maxReveals, goToSlide, slides.length]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const SlideComponent = slides[current]?.component;
  const progress = ((current) / (slides.length - 1)) * 100;

  return (
    <div className="presentation">
      <div className={`slide ${!transitioning ? 'active' : ''}`}>
        {SlideComponent && (
          <SlideContext.Provider value={{ revealIndex: reveal }}>
            <SlideComponent revealIndex={reveal} isActive={!transitioning} />
          </SlideContext.Provider>
        )}
      </div>

      <div className="grid-bg" />
      <div className="vignette" />

      <button className="fullscreen-btn" onClick={toggleFullscreen} title="Tela cheia (F)">
        {isFullscreen ? '⊡' : '⊞'}
      </button>

      <div className="slide-counter">
        {String(current + 1).padStart(2, '0')} / {slides.length}
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
