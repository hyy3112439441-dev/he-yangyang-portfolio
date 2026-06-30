import { resumeItems } from '../data/portfolio';

export function Resume() {
  const item = resumeItems[0];
  const highlights = [
    {
      title: '参与项目',
      text: '参与 AI短剧 / AI漫剧项目制作，覆盖剧本梳理、资产设计、提示词生成、AI视频生成、剪辑成片和返修交付。',
    },
    {
      title: '剧情梳理',
      text: '参与剧本阅读与制作可行性评估，针对剧情衔接不顺、逻辑不足或场景跳跃的问题进行轻改编与内容梳理。',
    },
    {
      title: '资产与生成',
      text: '整理角色、场景、道具等制作资产，生成图像 / 视频提示词，并筛选稳定、连贯、可用于剪辑的素材。',
    },
    {
      title: '质检交付',
      text: '完成剪辑成片、返修修改、文档上传、集数整理和导演交付，保证项目内容可审核、可追踪、可继续修改。',
    },
  ];
  const keywords = ['AI短剧', '轻改编', '资产设计', '提示词生成', '剪辑成片', '成片交付'];

  return (
    <section className="section-shell stage-section resume-deck" id="resume">
      <div className="deck-heading">
        <div>
          <p className="section-kicker">经历</p>
          <h2>AI短剧制作经历</h2>
        </div>
        <p>真实参与项目制作流程，重点在 AI短剧制作执行、素材生成、剪辑成片、返修修改与交付整理。</p>
      </div>

      <div className="resume-showcase">
        <article className="resume-profile-card">
          <p className="snapshot-kicker">Work Experience</p>
          <h3>AI视频师 /<br />AI短剧制作</h3>
          <p>{item.company}｜{item.location}</p>
          <span>{item.period}</span>
          <small>项目制 AI短剧制作经历</small>
          <div className="resume-keywords">
            {keywords.map((keyword) => (
              <em key={keyword}>{keyword}</em>
            ))}
          </div>
        </article>
        <div className="resume-highlight-grid">
          {highlights.map((highlight, index) => (
            <article className="resume-highlight-card" key={highlight.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{highlight.title}</h3>
              <p>{highlight.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
