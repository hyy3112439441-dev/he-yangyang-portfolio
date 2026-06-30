const skillGroups = [
  {
    title: 'AI短剧制作执行',
    items: ['剧本梳理', '剧情轻改编', '分镜提示词', 'AI视频生成', '剪辑成片', '成片修改'],
    summary: '把文字内容转化为可生成、可剪辑、可修改的 AI短剧视频。',
  },
  {
    title: '视觉资产与一致性控制',
    items: ['角色资产', '场景资产', '道具资产', '角色一致性', '场景连续性', '镜头衔接'],
    summary: '管理角色、场景和道具资产，减少换脸、服装变化、空间断层和镜头衔接问题。',
  },
  {
    title: '成片交付与项目协作',
    items: ['剪辑包装', '质检返工', '文档上传', '集数整理', '导演交付', '发布适配'],
    summary: '完成成片修改、文件整理、集数归档和导演交付。',
  },
];

export function Skills() {
  return (
    <section className="section-shell stage-section" id="skills">
      <div className="deck-heading">
        <div>
          <p className="section-kicker">能力</p>
          <h2>核心能力</h2>
        </div>
        <p>围绕 AI短剧、视觉资产和成片交付，把能力拆成可持续更新的作品集模块。</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card skill-group-card" key={group.title}>
            <div className="skill-group-head">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="skill-group-items">
              {group.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <small>{group.summary}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
