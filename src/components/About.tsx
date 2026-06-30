import { aboutInfo, aboutTags, profile } from '../data/portfolio';

export function About() {
  return (
    <section className="section-shell two-column" id="about">
      <div>
        <p className="section-kicker">关于我</p>
        <h2>我更关注 AI 素材如何变成可用成片</h2>
        <div className="about-tags">
          {aboutTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="content-panel">
        <p>{profile.about}</p>
        <div className="info-strip">
          {aboutInfo.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
