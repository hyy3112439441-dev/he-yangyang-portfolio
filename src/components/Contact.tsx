import { useState } from 'react';
import { profile } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState<'email' | 'wechat' | null>(null);

  const copyText = async (type: 'email' | 'wechat', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section className="section-shell stage-section contact-section" id="contact">
      <div className="contact-layout">
        <div className="contact-copy">
          <p className="section-kicker">联系</p>
          <h2>如果有 AI短剧、AI视频或短视频制作需求，可以联系我。</h2>
          <p>
            我可以围绕剧本梳理、剧情轻改编、资产设计、提示词生成、AI视频生成、剪辑成片、返修修改和成片交付流程提供协助。
          </p>
          <a
            className="button primary resume-download"
            download="何洋洋_AI短剧制作执行_简历.pdf"
            href="/resume/he-yangyang-ai-video-resume.pdf"
          >
            下载简历
          </a>
          <small className="resume-note">简历包含完整项目经历、技能与联系方式</small>
        </div>

        <div className="contact-card">
          <div className="contact-grid">
            <div>
              <span>邮箱</span>
              <strong>{profile.email}</strong>
              <button
                className="copy-button"
                onClick={() => {
                  void copyText('email', profile.email);
                }}
                type="button"
              >
                {copied === 'email' ? '已复制' : '复制邮箱'}
              </button>
            </div>
            <div>
              <span>微信</span>
              <strong>asdf3112439441</strong>
              <button
                className="copy-button"
                onClick={() => void copyText('wechat', 'asdf3112439441')}
                type="button"
              >
                {copied === 'wechat' ? '已复制' : '复制微信'}
              </button>
            </div>
            <div>
              <span>电话</span>
              <strong>简历中提供</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
