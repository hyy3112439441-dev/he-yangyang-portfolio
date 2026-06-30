import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { ProjectMedia } from './ProjectMedia';
import { SmartImage } from './SmartImage';
import {
  characterRealizationItems,
  visualAssetCategories,
  visualAssetItems,
  works,
  type PortfolioGalleryItem,
  type VisualAssetCategory,
  type Work,
} from '../data/portfolio';

type AssetCategoryKey = 'all' | VisualAssetCategory;

type LightboxState = {
  items: PortfolioGalleryItem[];
  index: number;
};

const cardMeta: Record<string, { meta: string; tags: string[] }> = {
  'short-drama-first': {
    meta: 'AI短剧 / 可公开',
    tags: ['剧本梳理', '资产设计', '成片交付'],
  },
  'character-realization': {
    meta: '个人项目 / 可展示',
    tags: ['角色识别', '手机照片感', '发布适配'],
  },
  'stay-here': {
    meta: '梦境短片 / 概念开发中',
    tags: ['梦境叙事', '场景概念', '氛围视觉'],
  },
  'ue5-forest-cabin': {
    meta: '场景作品 / 自制',
    tags: ['UE5场景', '氛围搭建', '环境设计'],
  },
  'ancient-props': {
    meta: '图片资产 / 可展示',
    tags: ['角色资产', '场景设计', '道具设定'],
  },
  'tiktok-product': {
    meta: '短视频 / 可公开',
    tags: ['视频剪辑', '发布适配', '内容包装'],
  },
};

const coverPositions: Record<string, string> = {
  'short-drama-first': 'center 24%',
  'character-realization': 'center 22%',
  'stay-here': 'center center',
  'ue5-forest-cabin': 'center center',
  'ancient-props': 'center center',
  'tiktok-product': 'center 30%',
};

const roleChips: Record<string, string[]> = {
  'character-realization': [
    '角色设定理解',
    '真人化画面生成',
    '身份特征控制',
    '生活场景选择',
    '图片质检优化',
    '发布文案辅助',
  ],
  'ancient-props': [
    '角色资产设计',
    '场景设计',
    '道具设定',
    '提示词设计',
    '视觉一致性控制',
    '资产整理',
  ],
};

const detailDescriptions: Record<string, string> = {
  'character-realization':
    '围绕游戏 / 二次元角色进行真人化生活图创作，重点控制角色识别锚点、服装特征、真实手机照片感、生活场景选择和发布适配，让角色像真的出现在现实生活里。',
  'ancient-props':
    '整理 AI短剧和 AI视频制作中使用的角色、场景、道具等视觉资产，展示人物设定、场景搭建、道具提示词设计和资产一致性控制能力。',
};

const detailTools: Record<string, string[]> = {
  'character-realization': ['GPT', '即梦', '豆包', 'Photoshop', '剪映'],
  'ancient-props': ['GPT', '即梦', '豆包', 'Midjourney', 'Photoshop'],
};

function getCardMeta(work: Work) {
  return (
    cardMeta[work.id] ?? {
      meta: `${work.type.split('/')[0].trim()} / ${work.status}`,
      tags: work.tags.slice(0, 3),
    }
  );
}

function getFallbackGallery(work: Work): PortfolioGalleryItem[] {
  return work.gallery.map((src, index) => ({
    id: `${work.id}-${index + 1}`,
    title: `${work.shortTitle} ${String(index + 1).padStart(2, '0')}`,
    type: work.status,
    src,
    alt: `${work.title} 图片 ${index + 1}`,
    thumbnailStyle: work.id === 'short-drama-first' ? 'portrait' : 'landscape',
    thumbAspect: work.id === 'short-drama-first' ? '4 / 5' : '16 / 9',
    thumbPosition: work.id === 'short-drama-first' ? '50% 16%' : 'center',
  }));
}

function GalleryGrid({
  items,
  onOpen,
}: {
  items: PortfolioGalleryItem[];
  onOpen: (index: number) => void;
}) {
  if (items.length === 0) {
    return <p className="gallery-empty">当前分类暂无作品，后续补充。</p>;
  }

  return (
    <div className="portfolio-gallery-grid">
      {items.map((item, index) => (
        <button
          aria-label={`放大查看${item.title}`}
          className={`portfolio-gallery-card gallery-card--${item.thumbnailStyle ?? 'landscape'}`}
          key={item.id}
          onClick={() => onOpen(index)}
          style={
            {
              '--thumb-aspect': item.thumbAspect ?? (item.thumbnailStyle === 'portrait' ? '4 / 5' : '16 / 9'),
              '--thumb-fit': item.thumbFit ?? 'cover',
              '--thumb-position':
                item.thumbPosition ?? (item.thumbnailStyle === 'portrait' ? '50% 16%' : 'center'),
            } as CSSProperties
          }
          type="button"
        >
          <span className="gallery-card-media">
            <img alt={item.alt} draggable={false} loading="lazy" src={item.src} />
          </span>
          <span className="gallery-card-copy">
            <strong>{item.title}</strong>
            <em>{item.type}</em>
          </span>
          <span className="gallery-card-action">点击放大</span>
        </button>
      ))}
    </div>
  );
}

export function Works() {
  const [activeWork, setActiveWork] = useState<Work | null>(null);
  const [assetCategory, setAssetCategory] = useState<AssetCategoryKey>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const isModalOpen = Boolean(activeWork || lightbox);

  const activeGalleryItems = useMemo(() => {
    if (!activeWork) {
      return [];
    }

    if (activeWork.id === 'character-realization') {
      return characterRealizationItems;
    }

    if (activeWork.id === 'ancient-props') {
      return assetCategory === 'all'
        ? visualAssetItems
        : visualAssetItems.filter((item) => item.category === assetCategory);
    }

    return getFallbackGallery(activeWork);
  }, [activeWork, assetCategory]);

  useEffect(() => {
    if (!isModalOpen) {
      document.body.classList.remove('modal-open');
      document.documentElement.classList.remove('modal-open');
      return;
    }

    document.body.classList.add('modal-open');
    document.documentElement.classList.add('modal-open');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightbox) {
          setLightbox(null);
          return;
        }
        setActiveWork(null);
      }

      if (event.key === 'ArrowRight') {
        setLightbox((current) => {
          if (!current) {
            return current;
          }
          return {
            ...current,
            index: (current.index + 1) % current.items.length,
          };
        });
      }

      if (event.key === 'ArrowLeft') {
        setLightbox((current) => {
          if (!current) {
            return current;
          }
          return {
            ...current,
            index: (current.index - 1 + current.items.length) % current.items.length,
          };
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      document.documentElement.classList.remove('modal-open');
    };
  }, [isModalOpen, lightbox]);

  useEffect(() => {
    if (activeWork?.id !== 'ancient-props') {
      setAssetCategory('all');
    }
  }, [activeWork]);

  const closeProject = () => {
    setLightbox(null);
    setActiveWork(null);
  };

  const openLightbox = (items: PortfolioGalleryItem[], index: number) => {
    setLightbox({ items, index });
  };

  const lightboxItem = lightbox?.items[lightbox.index];
  const lightboxMarkup =
    lightbox && lightboxItem ? (
      <div
        aria-label={`${lightboxItem.title} 图片预览`}
        aria-modal="true"
        className="image-lightbox"
        onClick={() => setLightbox(null)}
        onWheel={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="关闭图片预览"
          className="lightbox-close"
          onClick={() => setLightbox(null)}
          type="button"
        >
          ×
        </button>
        {lightbox.items.length > 1 ? (
          <button
            aria-label="上一张"
            className="lightbox-nav lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              setLightbox((current) =>
                current
                  ? {
                      ...current,
                      index: (current.index - 1 + current.items.length) % current.items.length,
                    }
                  : current,
              );
            }}
            type="button"
          >
            ‹
          </button>
        ) : null}
        <figure className="lightbox-frame" onClick={(event) => event.stopPropagation()}>
          <img
            alt={lightboxItem.alt || lightboxItem.title}
            className="lightbox-image"
            draggable={false}
            src={lightboxItem.src}
          />
          <figcaption>
            <strong>{lightboxItem.title}</strong>
            <span>
              {lightboxItem.type} · {lightbox.index + 1} / {lightbox.items.length}
            </span>
          </figcaption>
        </figure>
        {lightbox.items.length > 1 ? (
          <button
            aria-label="下一张"
            className="lightbox-nav lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              setLightbox((current) =>
                current
                  ? {
                      ...current,
                      index: (current.index + 1) % current.items.length,
                    }
                  : current,
              );
            }}
            type="button"
          >
            ›
          </button>
        ) : null}
      </div>
    ) : null;

  return (
    <section className="section-shell stage-section works-deck" id="works">
      <div className="deck-heading">
        <div>
          <p className="section-kicker">精选项目</p>
          <h2>作品展示台</h2>
        </div>
        <p>六个项目方向统一展示，点击卡片查看图片、视频和制作信息。</p>
      </div>

      <div className="works-overview-grid" aria-label="项目作品总览">
        {works.map((work) => {
          const meta = getCardMeta(work);

          return (
            <article className="project-overview-card" key={work.id}>
              <button
                aria-label={`查看${work.title}详情`}
                className="project-overview-media"
                onClick={() => setActiveWork(work)}
                type="button"
              >
                {work.cover ? (
                  <SmartImage
                    alt={`${work.title} 封面`}
                    fitMode="cover"
                    loading="lazy"
                    position={coverPositions[work.id] ?? work.imagePosition}
                    src={work.cover}
                  />
                ) : null}
                <span>查看详情</span>
              </button>
              <div className="project-overview-body">
                <h3>{work.shortTitle}</h3>
                <p>{meta.meta}</p>
                <div className="project-overview-tags">
                  {meta.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {activeWork ? (
        <div
          aria-label={`${activeWork.title} 项目详情`}
          aria-modal="true"
          className="project-modal"
          onWheel={(event) => event.stopPropagation()}
          role="dialog"
        >
          <button
            aria-label="关闭弹窗"
            className="modal-backdrop"
            onClick={closeProject}
            type="button"
          />
          <div className="modal-panel" onWheel={(event) => event.stopPropagation()}>
            <button
              aria-label="关闭弹窗"
              className="modal-close"
              onClick={closeProject}
              type="button"
            >
              ×
            </button>
            <div className="modal-scroll-body">
              <div className="modal-header">
                <div>
                  <p className="section-kicker">{activeWork.type}</p>
                  <h3>{activeWork.id === 'ancient-props' ? '视觉资产库' : activeWork.title}</h3>
                </div>
              </div>

              <p className="modal-description">
                {detailDescriptions[activeWork.id] ?? activeWork.description}
              </p>

              <div className="modal-detail-list">
                <p>
                  <strong>我的参与</strong>
                  <span>{activeWork.role}</span>
                </p>
                {activeWork.workflow ? (
                  <p>
                    <strong>流程</strong>
                    <span>{activeWork.workflow.join(' → ')}</span>
                  </p>
                ) : null}
                {activeWork.problemSolving?.length ? (
                  <p>
                    <strong>解决的问题</strong>
                    <span>{activeWork.problemSolving.join(' / ')}</span>
                  </p>
                ) : null}
              </div>

              {roleChips[activeWork.id] ? (
                <div className="portfolio-detail-section">
                  <strong>参与内容</strong>
                  <div className="detail-chip-list">
                    {roleChips[activeWork.id].map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="portfolio-detail-section">
                <strong>工具</strong>
                <div className="detail-chip-list">
                  {(detailTools[activeWork.id] ?? activeWork.tools).map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>

              {activeWork.gallery.length > 0 ? (
                <section className="portfolio-gallery-section" aria-label={`${activeWork.title} 图片图库`}>
                  <div className="gallery-section-header">
                    <div>
                      <strong>
                        {activeWork.id === 'character-realization'
                          ? '真人化图片'
                          : activeWork.id === 'ancient-props'
                            ? '资产图库'
                            : '项目图片'}
                      </strong>
                      <span>{activeGalleryItems.length} 张</span>
                    </div>

                    {activeWork.id === 'ancient-props' ? (
                      <div className="gallery-filter-tabs" aria-label="视觉资产分类">
                        {visualAssetCategories.map((category) => (
                          <button
                            className={assetCategory === category.key ? 'is-active' : ''}
                            key={category.key}
                            onClick={() => setAssetCategory(category.key)}
                            type="button"
                          >
                            {category.label}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <GalleryGrid
                    items={activeGalleryItems}
                    onOpen={(index) => openLightbox(activeGalleryItems, index)}
                  />
                </section>
              ) : null}

              {activeWork.videos.length > 0 || activeWork.gallery.length === 0 ? (
                <ProjectMedia project={activeWork} />
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {lightboxMarkup ? createPortal(lightboxMarkup, document.body) : null}
    </section>
  );
}
