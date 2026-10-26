import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import type { ContentData } from '../content';
import {
  galleryPhotos,
  beforeAfterPairs,
  type GalleryPhoto
} from '../content/galleryData';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Maximize2,
  X,
  ArrowRight,
  CheckCircle2,
  Layers
} from 'lucide-react';
import './Gallery.css';

interface Props {
  content: ContentData;
}

type FilterKey =
  | 'completed'
  | 'kitchenBath'
  | 'rooms'
  | 'appliances'
  | 'beforeAfter'
  | 'all';

const AUTOPLAY_INTERVAL_MS = 3600;

export const Gallery: React.FC<Props> = ({ content }) => {
  const isEs = content.lang === 'es';
  const [activeFilter, setActiveFilter] = useState<FilterKey>('completed');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Filtered photo list when not in beforeAfter mode
  const filteredPhotos = useMemo(() => {
    switch (activeFilter) {
      case 'completed':
        return galleryPhotos.filter((p) => p.status === 'completed');
      case 'kitchenBath':
        return galleryPhotos.filter(
          (p) => p.status === 'completed' && p.category === 'kitchenBath'
        );
      case 'rooms':
        return galleryPhotos.filter(
          (p) => p.status === 'completed' && p.category === 'rooms'
        );
      case 'appliances':
        return galleryPhotos.filter(
          (p) => p.status === 'completed' && p.category === 'appliances'
        );
      case 'all':
        return galleryPhotos;
      default:
        return galleryPhotos.filter((p) => p.status === 'completed');
    }
  }, [activeFilter]);

  const totalSlides =
    activeFilter === 'beforeAfter'
      ? beforeAfterPairs.length
      : filteredPhotos.length;

  // Reset index when switching category filter
  const handleSelectFilter = (filter: FilterKey) => {
    setActiveFilter(filter);
    setCurrentIndex(0);
  };

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Automatic slide advancement
  useEffect(() => {
    if (!isAutoPlay || isHovered || lightboxPhoto || totalSlides <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      goToNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlay, isHovered, lightboxPhoto, totalSlides, goToNext]);

  // Keep active thumbnail centered inside the horizontal strip without scrolling the page
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const activeThumb = strip.children[currentIndex] as HTMLElement | undefined;
    if (!activeThumb) return;

    const targetScrollLeft =
      activeThumb.offsetLeft -
      strip.clientWidth / 2 +
      activeThumb.clientWidth / 2;

    strip.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: 'smooth'
    });
  }, [currentIndex, activeFilter]);

  // Keyboard navigation in Lightbox Modal
  useEffect(() => {
    if (!lightboxPhoto) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (e.key === 'ArrowRight') {
        const idx = galleryPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        const next = galleryPhotos[(idx + 1) % galleryPhotos.length];
        setLightboxPhoto(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = galleryPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        const prev =
          galleryPhotos[
            (idx - 1 + galleryPhotos.length) % galleryPhotos.length
          ];
        setLightboxPhoto(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxPhoto]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartX.current = null;
  };

  const filterButtons: { key: FilterKey; label: string; count: number }[] = [
    {
      key: 'completed',
      label: content.gallerySection.categories.completed,
      count: galleryPhotos.filter((p) => p.status === 'completed').length
    },
    {
      key: 'kitchenBath',
      label: content.gallerySection.categories.kitchenBath,
      count: galleryPhotos.filter(
        (p) => p.status === 'completed' && p.category === 'kitchenBath'
      ).length
    },
    {
      key: 'rooms',
      label: content.gallerySection.categories.rooms,
      count: galleryPhotos.filter(
        (p) => p.status === 'completed' && p.category === 'rooms'
      ).length
    },
    {
      key: 'appliances',
      label: content.gallerySection.categories.appliances,
      count: galleryPhotos.filter(
        (p) => p.status === 'completed' && p.category === 'appliances'
      ).length
    },
    {
      key: 'beforeAfter',
      label: content.gallerySection.categories.beforeAfter,
      count: beforeAfterPairs.length
    },
    {
      key: 'all',
      label: content.gallerySection.categories.all,
      count: galleryPhotos.length
    }
  ];

  const safeIndex = currentIndex % Math.max(1, totalSlides);
  const prevIndex = (safeIndex - 1 + totalSlides) % Math.max(1, totalSlides);
  const nextIndex = (safeIndex + 1) % Math.max(1, totalSlides);

  const currentPhoto = filteredPhotos[safeIndex] || filteredPhotos[0];
  const prevPhoto = filteredPhotos[prevIndex] || filteredPhotos[0];
  const nextPhoto = filteredPhotos[nextIndex] || filteredPhotos[0];

  const currentPair = beforeAfterPairs[safeIndex] || beforeAfterPairs[0];

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        {/* Section Header */}
        <div className="gallery-header">
          <span className="section-tag section-tag-gold">
            <Sparkles size={14} />
            {content.gallerySection.tag}
          </span>
          <h2 className="section-title serif">
            {content.gallerySection.title}
          </h2>
          <p className="section-subtitle">{content.gallerySection.subtitle}</p>
        </div>

        {/* Filter Bar + Autoplay Status */}
        <div className="gallery-toolbar">
          <div
            className="gallery-filter-pills"
            role="tablist"
            aria-label="Gallery categories"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === btn.key}
                className={`gallery-filter-btn ${
                  activeFilter === btn.key ? 'active' : ''
                }`}
                onClick={() => handleSelectFilter(btn.key)}
              >
                <span>{btn.label}</span>
                <span className="filter-count-badge">{btn.count}</span>
              </button>
            ))}
          </div>

          <div className="gallery-controls-meta">
            <span className="gallery-counter">
              <strong>{String(safeIndex + 1).padStart(2, '0')}</strong>
              <span className="counter-sep">/</span>
              <span>{String(totalSlides).padStart(2, '0')}</span>
            </span>

            <button
              type="button"
              className={`gallery-autoplay-btn ${isAutoPlay ? 'playing' : 'paused'}`}
              onClick={() => setIsAutoPlay((prev) => !prev)}
              aria-label={
                isAutoPlay
                  ? content.gallerySection.autoPlayOn
                  : content.gallerySection.autoPlayOff
              }
            >
              {isAutoPlay ? <Pause size={15} /> : <Play size={15} />}
              <span>
                {isAutoPlay
                  ? content.gallerySection.autoPlayOn
                  : content.gallerySection.autoPlayOff}
              </span>
            </button>
          </div>
        </div>

        {/* Main Showcase Stage */}
        {activeFilter !== 'beforeAfter' ? (
          <div
            className="gallery-showcase-wrapper"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="gallery-carousel-stage">
              {/* Left Peek Card (Desktop) */}
              {totalSlides > 2 && (
                <div
                  className="carousel-side-card side-left"
                  onClick={goToPrev}
                  role="button"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <picture>
                    <source srcSet={prevPhoto.webp} type="image/webp" />
                    <img
                      src={prevPhoto.src}
                      alt=""
                      className="side-card-img"
                      loading="lazy"
                    />
                  </picture>
                  <div className="side-card-shade" />
                </div>
              )}

              {/* Active Center Feature Card */}
              <div className="carousel-main-card" key={currentPhoto.id}>
                {/* Ambient blurred background so portrait & landscape photos both look seamless */}
                <div
                  className="main-card-ambient"
                  style={{ backgroundImage: `url(${currentPhoto.webp})` }}
                />

                <div
                  className="main-card-media"
                  onClick={() => setLightboxPhoto(currentPhoto)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxPhoto(currentPhoto);
                    }
                  }}
                  aria-label={`${content.gallerySection.viewFullscreen}: ${
                    isEs ? currentPhoto.titleEs : currentPhoto.titleEn
                  }`}
                >
                  <picture>
                    <source srcSet={currentPhoto.webp} type="image/webp" />
                    <img
                      src={currentPhoto.src}
                      alt={isEs ? currentPhoto.titleEs : currentPhoto.titleEn}
                      className="main-card-img"
                    />
                  </picture>

                  {/* Top Badges */}
                  <div className="main-card-top-bar">
                    <span
                      className={`photo-status-pill ${
                        currentPhoto.status === 'before'
                          ? 'status-before'
                          : 'status-completed'
                      }`}
                    >
                      {currentPhoto.status === 'before' ? (
                        <>
                          <Layers size={13} />
                          {content.gallerySection.beforeLabel}
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={13} />
                          {isEs ? currentPhoto.tagEs : currentPhoto.tagEn}
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      className="main-card-expand-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxPhoto(currentPhoto);
                      }}
                      aria-label={content.gallerySection.viewFullscreen}
                    >
                      <Maximize2 size={18} />
                    </button>
                  </div>

                  {/* Bottom Info Overlay */}
                  <div className="main-card-caption-bar">
                    <div className="caption-text-group">
                      <span className="caption-photo-number">
                        #{String(currentPhoto.index).padStart(2, '0')}
                      </span>
                      <h3 className="caption-photo-title">
                        {isEs ? currentPhoto.titleEs : currentPhoto.titleEn}
                      </h3>
                    </div>
                  </div>

                  {/* Animated Autoplay Progress Bar */}
                  {isAutoPlay && !isHovered && !lightboxPhoto && (
                    <div
                      key={`${currentPhoto.id}-progress`}
                      className="autoplay-progress-bar"
                      style={{
                        animationDuration: `${AUTOPLAY_INTERVAL_MS}ms`
                      }}
                    />
                  )}
                </div>
              </div>

              {/* Right Peek Card (Desktop) */}
              {totalSlides > 2 && (
                <div
                  className="carousel-side-card side-right"
                  onClick={goToNext}
                  role="button"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <picture>
                    <source srcSet={nextPhoto.webp} type="image/webp" />
                    <img
                      src={nextPhoto.src}
                      alt=""
                      className="side-card-img"
                      loading="lazy"
                    />
                  </picture>
                  <div className="side-card-shade" />
                </div>
              )}

              {/* Prev / Next Navigation Buttons */}
              <button
                type="button"
                className="carousel-nav-btn nav-prev"
                onClick={goToPrev}
                aria-label={content.gallerySection.prevSlide}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="carousel-nav-btn nav-next"
                onClick={goToNext}
                aria-label={content.gallerySection.nextSlide}
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Synchronized Auto-Scrolling Thumbnail Filmstrip */}
            <div className="gallery-filmstrip" ref={thumbStripRef}>
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`filmstrip-thumb-btn ${
                    idx === safeIndex ? 'active' : ''
                  }`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`${
                    isEs ? photo.titleEs : photo.titleEn
                  } (${idx + 1})`}
                >
                  <picture>
                    <source srcSet={photo.webp} type="image/webp" />
                    <img
                      src={photo.src}
                      alt=""
                      className="filmstrip-thumb-img"
                      loading="lazy"
                    />
                  </picture>
                  {photo.status === 'before' && (
                    <span className="thumb-mini-tag">
                      {content.gallerySection.beforeLabel}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Before & After Transformation Auto-Slider */
          <div
            className="before-after-showcase"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="ba-card" key={currentPair.id}>
              <div className="ba-header-info">
                <h3>{isEs ? currentPair.titleEs : currentPair.titleEn}</h3>
                <p>{isEs ? currentPair.descEs : currentPair.descEn}</p>
              </div>

              <div className="ba-comparison-grid">
                {/* Before Card */}
                <div
                  className="ba-photo-box ba-before"
                  onClick={() => setLightboxPhoto(currentPair.beforePhoto)}
                  role="button"
                  tabIndex={0}
                >
                  <div
                    className="main-card-ambient"
                    style={{
                      backgroundImage: `url(${currentPair.beforePhoto.webp})`
                    }}
                  />
                  <picture>
                    <source
                      srcSet={currentPair.beforePhoto.webp}
                      type="image/webp"
                    />
                    <img
                      src={currentPair.beforePhoto.src}
                      alt={
                        isEs
                          ? currentPair.beforePhoto.titleEs
                          : currentPair.beforePhoto.titleEn
                      }
                      className="ba-img"
                    />
                  </picture>
                  <span className="ba-badge badge-before">
                    {content.gallerySection.beforeLabel}
                  </span>
                </div>

                <div className="ba-arrow-divider" aria-hidden="true">
                  <ArrowRight size={22} />
                </div>

                {/* After Card */}
                <div
                  className="ba-photo-box ba-after"
                  onClick={() => setLightboxPhoto(currentPair.afterPhoto)}
                  role="button"
                  tabIndex={0}
                >
                  <div
                    className="main-card-ambient"
                    style={{
                      backgroundImage: `url(${currentPair.afterPhoto.webp})`
                    }}
                  />
                  <picture>
                    <source
                      srcSet={currentPair.afterPhoto.webp}
                      type="image/webp"
                    />
                    <img
                      src={currentPair.afterPhoto.src}
                      alt={
                        isEs
                          ? currentPair.afterPhoto.titleEs
                          : currentPair.afterPhoto.titleEn
                      }
                      className="ba-img"
                    />
                  </picture>
                  <span className="ba-badge badge-after">
                    <Sparkles size={13} />
                    {content.gallerySection.afterLabel}
                  </span>
                </div>
              </div>

              {/* Navigation Controls */}
              <button
                type="button"
                className="carousel-nav-btn nav-prev"
                onClick={goToPrev}
                aria-label={content.gallerySection.prevSlide}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="carousel-nav-btn nav-next"
                onClick={goToNext}
                aria-label={content.gallerySection.nextSlide}
              >
                <ChevronRight size={24} />
              </button>

              {isAutoPlay && !isHovered && !lightboxPhoto && (
                <div
                  key={`${currentPair.id}-progress`}
                  className="autoplay-progress-bar"
                  style={{
                    animationDuration: `${AUTOPLAY_INTERVAL_MS}ms`
                  }}
                />
              )}
            </div>

            {/* Pair Selector Dots / Mini Cards */}
            <div className="ba-selector-strip" ref={thumbStripRef}>
              {beforeAfterPairs.map((pair, idx) => (
                <button
                  key={pair.id}
                  type="button"
                  className={`ba-pill-btn ${idx === safeIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  <img
                    src={pair.afterPhoto.webp}
                    alt=""
                    className="ba-pill-thumb"
                    loading="lazy"
                  />
                  <span>{isEs ? pair.titleEs : pair.titleEn}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? lightboxPhoto.titleEs : lightboxPhoto.titleEn}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="modal-content-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setLightboxPhoto(null)}
              aria-label={content.gallerySection.closeModal}
            >
              <X size={24} />
            </button>

            <div className="modal-img-wrapper">
              <button
                type="button"
                className="modal-nav-btn modal-prev"
                onClick={() => {
                  const idx = galleryPhotos.findIndex(
                    (p) => p.id === lightboxPhoto.id
                  );
                  const prev =
                    galleryPhotos[
                      (idx - 1 + galleryPhotos.length) % galleryPhotos.length
                    ];
                  setLightboxPhoto(prev);
                }}
                aria-label={content.gallerySection.prevSlide}
              >
                <ChevronLeft size={26} />
              </button>

              <picture>
                <source srcSet={lightboxPhoto.webp} type="image/webp" />
                <img
                  src={lightboxPhoto.src}
                  alt={isEs ? lightboxPhoto.titleEs : lightboxPhoto.titleEn}
                  className="modal-full-img"
                />
              </picture>

              <button
                type="button"
                className="modal-nav-btn modal-next"
                onClick={() => {
                  const idx = galleryPhotos.findIndex(
                    (p) => p.id === lightboxPhoto.id
                  );
                  const next =
                    galleryPhotos[(idx + 1) % galleryPhotos.length];
                  setLightboxPhoto(next);
                }}
                aria-label={content.gallerySection.nextSlide}
              >
                <ChevronRight size={26} />
              </button>
            </div>

            <div className="modal-caption-bar">
              <div>
                <span className="modal-tag">
                  {lightboxPhoto.status === 'before'
                    ? content.gallerySection.beforeLabel
                    : isEs
                    ? lightboxPhoto.tagEs
                    : lightboxPhoto.tagEn}
                </span>
                <p className="modal-caption-text">
                  {isEs ? lightboxPhoto.titleEs : lightboxPhoto.titleEn}
                </p>
              </div>
              <span className="modal-index-badge">
                #{String(lightboxPhoto.index).padStart(2, '0')} /{' '}
                {galleryPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
