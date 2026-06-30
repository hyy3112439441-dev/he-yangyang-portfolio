import { SmartImage } from './SmartImage';
import type { Work } from '../data/portfolio';

type ProjectMediaProps = {
  project: Work;
  compact?: boolean;
};

function placeholderText(project: Work) {
  if (project.mediaType === 'video') {
    if (project.videos.length > 0) {
      return `${project.videos.length}个视频片段`;
    }

    return project.video ? '视频预览' : '视频待补充';
  }

  if (project.mediaType === 'image-gallery') {
    return project.gallery.length > 0 ? '图片画廊' : '图片待补充';
  }

  if (project.mediaType === 'concept-gallery') {
    return project.gallery.length > 0 ? '概念图' : '概念图待补充';
  }

  if (project.mediaType === 'process') {
    return project.processImages.length > 0 ? '过程图' : '过程图待补充';
  }

  if (project.mediaType === 'mixed') {
    return project.video || project.gallery.length > 0 ? '混合素材' : '视频和截图待补充';
  }

  return project.comingSoonText;
}

export function ProjectMedia({ project, compact = false }: ProjectMediaProps) {
  const hasCover = Boolean(project.cover);
  const previewImages = project.previewImages ?? [];
  const fitMode = project.imageFit === 'scenic-safe' ? 'scenic-safe' : 'portrait-safe';
  const videos = project.videos.length > 0
    ? project.videos
    : project.video
      ? [{ title: '视频预览', src: project.video, poster: project.cover }]
      : [];
  const hasGallery = project.gallery.length > 0;
  const hasProcess = project.processImages.length > 0;
  const canShowVideo =
    !compact && videos.length > 0 && ['video', 'mixed'].includes(project.mediaType);

  if (compact && previewImages.length >= 3) {
    return (
      <div className={`project-media project-preview-media ${project.tone}`}>
        <div className="project-preview-grid">
          {previewImages.slice(0, 3).map((image, index) => (
            <div className="project-preview-frame" key={image}>
              <SmartImage
                alt={`${project.title} 预览图 ${index + 1}`}
                className="project-preview-image"
                fitMode={fitMode}
                loading="eager"
                src={image}
              />
            </div>
          ))}
        </div>
        <span className="media-watermark">© 何洋洋 / HYY Portfolio</span>
      </div>
    );
  }

  if (compact && hasCover) {
    return (
      <div className={`project-media placeholder-media cover-media ${project.tone}`}>
        <SmartImage
          alt={`${project.title} 封面`}
          className="project-cover-image"
          fitMode={project.imageFit === 'cover' ? 'cover' : fitMode}
          loading="eager"
          position={project.imagePosition}
          src={project.cover}
        />
        <span className="media-watermark">© 何洋洋 / HYY Portfolio</span>
      </div>
    );
  }

  if (canShowVideo) {
    return (
      <div className={`project-media video-media ${project.tone}`}>
        <div className="video-list">
          {videos.map((video) => (
            <article className="video-item" key={video.src}>
              <h4>{video.title}</h4>
              <video
                controls
                controlsList="nodownload noplaybackrate"
                draggable={false}
                poster={video.poster || project.cover || undefined}
                preload="none"
                src={video.src}
              />
            </article>
          ))}
        </div>
        <span className="media-watermark">© 何洋洋 / HYY Portfolio</span>
      </div>
    );
  }

  if (hasGallery && ['image-gallery', 'concept-gallery', 'mixed'].includes(project.mediaType)) {
    return (
      <div className={`project-media gallery-media ${project.tone}`}>
        {project.gallery.slice(0, compact ? 3 : 6).map((image, index) => (
          <img
            alt={`${project.title} 图 ${index + 1}`}
            draggable={false}
            key={image}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
            src={image}
          />
        ))}
        <span className="media-watermark">© 何洋洋 / HYY Portfolio</span>
      </div>
    );
  }

  if (hasProcess && project.mediaType === 'process') {
    return (
      <div className={`project-media process-media ${project.tone}`}>
        {project.processImages.slice(0, compact ? 3 : 6).map((image, index) => (
          <img
            alt={`${project.title} 过程图 ${index + 1}`}
            draggable={false}
            key={image}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
            src={image}
          />
        ))}
        <span className="media-watermark">© 何洋洋 / HYY Portfolio</span>
      </div>
    );
  }

  return (
    <div className={`project-media placeholder-media ${project.tone} ${project.mediaType}`}>
      {hasCover ? (
        <img
          alt={`${project.title} 封面`}
          className="placeholder-cover"
          draggable={false}
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
          src={project.cover}
        />
      ) : null}
      <div className="placeholder-grid" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="placeholder-copy">
        <p>{placeholderText(project)}</p>
        <strong>{project.shortTitle}</strong>
      </div>
      <span className="media-watermark">© 何洋洋 / HYY Portfolio</span>
    </div>
  );
}
