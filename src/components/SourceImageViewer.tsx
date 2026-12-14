import { useEffect } from 'react';

interface SourceImageViewerProps {
  src: string;
  caption: string;
  onClose: () => void;
}

export default function SourceImageViewer({
  src,
  caption,
  onClose,
}: SourceImageViewerProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      onClick={onClose}
    >
      <div
        className="lightbox-inner"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-bar">
          <span>{caption}</span>
          <button type="button" onClick={onClose} aria-label="סגור">
            ×
          </button>
        </div>
        <img src={src} alt={caption} />
        <a
          href={encodeURI(src)}
          target="_blank"
          rel="noreferrer"
          className="lightbox-open"
        >
          פתח במקור
        </a>
      </div>
    </div>
  );
}
