import { useState } from 'react';

type SmartImageProps = {
  alt: string;
  className?: string;
  fitMode?: 'cover' | 'contain' | 'portrait-safe' | 'scenic-safe';
  loading?: 'eager' | 'lazy';
  position?: string;
  src: string;
};

export function SmartImage({
  alt,
  className = '',
  fitMode = 'cover',
  loading = 'lazy',
  position,
  src,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const isPortraitSafe = fitMode === 'portrait-safe';
  const isScenicSafe = fitMode === 'scenic-safe';
  const hasBlurBackground = isPortraitSafe || isScenicSafe;
  const objectFit = fitMode === 'cover' ? 'cover' : 'contain';
  const objectPosition = position || (isPortraitSafe ? 'center top' : 'center center');

  if (failed) {
    return (
      <div className={`smart-image smart-image-fallback ${className}`}>
        <span>图片加载失败</span>
      </div>
    );
  }

  return (
    <div className={`smart-image ${isPortraitSafe ? 'portrait-safe' : ''} ${isScenicSafe ? 'scenic-safe' : ''} ${className}`}>
      {hasBlurBackground ? (
        <img
          alt=""
          aria-hidden="true"
          className="smart-image-bg"
          draggable={false}
          loading={loading}
          src={src}
        />
      ) : null}
      <img
        alt={alt}
        className="smart-image-main"
        draggable={false}
        loading={loading}
        onError={() => setFailed(true)}
        src={src}
        style={{ objectFit, objectPosition }}
      />
    </div>
  );
}
