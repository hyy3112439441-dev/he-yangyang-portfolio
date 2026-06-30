import { AmbientBackground } from './components/AmbientBackground';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';
import { Workflow } from './components/Workflow';
import { Works } from './components/Works';
import { useEffect, useMemo, useRef, useState } from 'react';

const sectionMeta = [
  { id: 'intro', label: '首页' },
  { id: 'works', label: '作品' },
  { id: 'resume', label: '经历' },
  { id: 'workflow', label: '流程' },
  { id: 'skills', label: '能力' },
  { id: 'contact', label: '联系' },
];

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lastWheelAt = useRef(0);

  const goTo = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(sectionMeta.length - 1, index)));
  };

  const goToSection = (id: string) => {
    const index = sectionMeta.findIndex((section) => section.id === id);
    if (index >= 0) {
      goTo(index);
    }
  };

  const sections = useMemo(
    () => [
      { ...sectionMeta[0], component: <Hero onNavigate={goToSection} /> },
      { ...sectionMeta[1], component: <Works /> },
      { ...sectionMeta[2], component: <Resume /> },
      { ...sectionMeta[3], component: <Workflow /> },
      { ...sectionMeta[4], component: <Skills /> },
      { ...sectionMeta[5], component: <Contact /> },
    ],
    [],
  );
  const activeSection = sections[activeIndex];

  const navItems = useMemo(
    () => sectionMeta.map((section, index) => ({ ...section, index })),
    [],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.body.classList.contains('modal-open')) {
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        goTo(activeIndex + 1);
      }

      if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        goTo(activeIndex - 1);
      }

      if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      }

      if (event.key === 'End') {
        event.preventDefault();
        goTo(sectionMeta.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const handleWheel = (event: React.WheelEvent<HTMLElement>) => {
    if (document.body.classList.contains('modal-open')) {
      return;
    }

    if (window.matchMedia('(max-width: 800px)').matches) {
      return;
    }

    if (Math.abs(event.deltaY) < 36) {
      return;
    }

    const now = Date.now();
    if (now - lastWheelAt.current < 760) {
      return;
    }

    lastWheelAt.current = now;
    goTo(activeIndex + (event.deltaY > 0 ? 1 : -1));
  };

  return (
    <main className="app-shell" onWheel={handleWheel}>
      <AmbientBackground />
      <header className="app-header">
        <button className="brand" onClick={() => goTo(0)} type="button">
          <span>HYY</span>
          <small>AI影像作品集</small>
        </button>
        <nav className="app-nav" aria-label="页面导航">
          {navItems.map((item) => (
            <button
              className={item.index === activeIndex ? 'is-active' : ''}
              key={item.id}
              onClick={() => goTo(item.index)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="deck-stage" aria-live="polite">
        <div className="stage-panel" key={activeSection.id}>
          {activeSection.component}
        </div>
      </section>

      <nav className="section-dots" aria-label="面板切换">
        {navItems.map((item) => (
          <button
            aria-label={`切换到${item.label}`}
            className={item.index === activeIndex ? 'is-active' : ''}
            key={item.id}
            onClick={() => goTo(item.index)}
            type="button"
          >
            <span />
          </button>
        ))}
      </nav>
    </main>
  );
}

export default App;
