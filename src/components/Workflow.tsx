import { workflow } from '../data/portfolio';

const workflowNotes = [
  '判断题材方向、画面可实现度与短视频节奏。',
  '修正衔接不顺、逻辑不足和场景跳跃问题。',
  '整理角色、场景、道具，保证前后一致。',
  '生成角色、动作、场景、光线和镜头指令。',
  '生成并筛选稳定、连贯、可剪辑的镜头。',
  '处理节奏、转场、字幕和画面衔接。',
  '根据质检和导演反馈修正问题。',
  '上传文档，按集数整理并交付审核。',
];

export function Workflow() {
  return (
    <section className="section-shell stage-section workflow-section" id="workflow">
      <div className="deck-heading">
        <div>
          <p className="section-kicker">工作流</p>
          <h2>从剧本梳理到成片交付</h2>
        </div>
        <p>把剧本、角色与场景拆成可执行的制作步骤，再通过生成、剪辑、返修和整理完成交付。</p>
      </div>

      <div className="workflow-map">
        <div className="workflow-map-line" aria-hidden="true" />
        <div className="workflow-track">
          {workflow.map((step, index) => (
            <div className="workflow-step" key={step}>
              <div className="step-node">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div>
                <p>{step}</p>
                <small>{workflowNotes[index]}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
