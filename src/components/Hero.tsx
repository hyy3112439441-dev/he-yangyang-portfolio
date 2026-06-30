import { SmartImage } from './SmartImage';
import { heroPreviewSlots, profile } from '../data/portfolio';

const heroFrameTitles: Record<string, string> = {
  'short-drama-first': 'AI短剧',
  'character-realization': '角色真人化',
  'stay-here': '梦境概念',
};

type HeroProps = {
  onNavigate?: (section: 'works' | 'contact') => void;
};

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="hero section-shell stage-section" id="intro">
      <div className="hero-cover">
        <div className="hero-copy">
          <p className="eyebrow">{profile.heroLabel}</p>
          <p className="hero-name">{profile.name}</p>
          <h1>{profile.heroTitle}</h1>
          <p className="hero-lead">{profile.heroSubtitle}</p>
          <p className="hero-description">{profile.heroDescription}</p>
          <div className="hero-actions">
            <a
              className="button primary"
              href="#works"
              onClick={(event) => {
                event.preventDefault();
                onNavigate?.('works');
              }}
            >
              查看作品
            </a>
            <a
              className="button secondary"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                onNavigate?.('contact');
              }}
            >
              联系我
            </a>
          </div>
        </div>

        <div className="visual-showcase" aria-label="作品封面预览">
          <article className="cover-card">
            <div className="cover-frame">
              {heroPreviewSlots.map((slot) => (
                <div className={`hero-frame ${slot.image ? 'has-image' : 'is-empty'}`} key={slot.title}>
                  {slot.image ? (
                    <SmartImage
                      alt={`${slot.project} - ${slot.title}`}
                      className="hero-frame-image"
                      fitMode={slot.fitMode ?? 'portrait-safe'}
                      loading="eager"
                      src={slot.image}
                    />
                  ) : (
                    <div className="hero-frame-placeholder" aria-hidden="true" />
                  )}
                  <div className="hero-frame-copy">
                    <strong>{heroFrameTitles[slot.projectId] ?? slot.title}</strong>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
