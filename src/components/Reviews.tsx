import React, { useState, useEffect, useMemo } from 'react';
import type { ContentData } from '../content';
import {
  Star,
  CheckCircle2,
  Send,
  MapPin,
} from 'lucide-react';
import {
  fetchClientReviews,
  submitClientReview,
  type ClientReview,
} from '../config/reviewsConfig';
import './Reviews.css';

interface Props {
  content: ContentData;
}

export const Reviews: React.FC<Props> = ({ content }) => {
  const t = content.reviewsSection;

  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState<boolean>(true);
  const [visibleCount, setVisibleCount] = useState<number>(4);

  // Interactive 5-Star Form State
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [hoverRating, setHoverRating] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(0);
  const [name, setName] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [poppedStar, setPoppedStar] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchClientReviews()
      .then((loaded) => {
        if (active) {
          setReviews(loaded);
          setIsLoadingReviews(false);
        }
      })
      .catch(() => {
        if (active) {
          setIsLoadingReviews(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const displayStarLevel: 1 | 2 | 3 | 4 | 5 = hoverRating ?? rating;

  const stats = useMemo(() => {
    const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (reviews.length === 0) {
      return {
        average: '5.0',
        total: 0,
        counts,
      };
    }
    let sum = 0;
    for (const r of reviews) {
      const clamped = Math.max(1, Math.min(5, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
      counts[clamped] += 1;
      sum += clamped;
    }
    return {
      average: (sum / reviews.length).toFixed(1),
      total: reviews.length,
      counts,
    };
  }, [reviews]);

  const handleStarSelect = (starValue: 1 | 2 | 3 | 4 | 5) => {
    setRating(starValue);
    setPoppedStar(starValue);
    window.setTimeout(() => setPoppedStar(null), 360);
  };

  const handleStarKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, starValue: 1 | 2 | 3 | 4 | 5) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(5, starValue + 1) as 1 | 2 | 3 | 4 | 5;
      handleStarSelect(next);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      const prev = Math.max(1, starValue - 1) as 1 | 2 | 3 | 4 | 5;
      handleStarSelect(prev);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError(t.errorRequiredName);
      return;
    }
    if (!comment.trim()) {
      setFormError(t.errorRequiredComment);
      return;
    }

    setIsSubmitting(true);

    const chosenService = t.serviceOptions[selectedServiceIdx] || t.serviceOptions[0];

    const result = await submitClientReview({
      name,
      rating,
      service: chosenService,
      comment,
      location: location.trim() || 'Austin, TX',
      lang: content.lang,
      website_hp: honeypot,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(t.errorSubmitFailed);
      return;
    }

    if (result.review) {
      setReviews((prev) => [result.review as ClientReview, ...prev]);
    }

    setIsSubmitted(true);
    setName('');
    setLocation('');
    setComment('');
    setRating(5);
  };

  const formatReviewDate = (isoOrText: string): string => {
    const parsed = Date.parse(isoOrText);
    if (Number.isNaN(parsed)) return isoOrText;
    try {
      return new Intl.DateTimeFormat(content.lang === 'es' ? 'es-US' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(parsed));
    } catch {
      return '';
    }
  };

  const getInitials = (fullName: string): string => {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '★';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  };

  const starScale: (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];
  const breakdownOrder: (5 | 4 | 3 | 2 | 1)[] = [5, 4, 3, 2, 1];

  return (
    <section id="reviews" className="section section-warm reviews-section">
      <div className="reviews-top-accent" aria-hidden="true" />

      <div className="container">
        {/* Section Header (clean editorial heading without section tags) */}
        <div className="reviews-header">
          <h2 className="section-title serif">{t.title}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="reviews-layout">
          {/* LEFT COLUMN: Interactive 5-Star Rating & Comment Form */}
          <div className="reviews-form-card">
            <div className="reviews-form-gold-bar" aria-hidden="true" />

            {isSubmitted ? (
              <div className="reviews-success-state" role="status" aria-live="polite">
                <div className="reviews-success-icon">
                  <CheckCircle2 size={36} />
                </div>
                <div className="reviews-success-stars" aria-hidden="true">
                  {starScale.map((s) => (
                    <Star key={s} size={22} className="star-svg-filled" />
                  ))}
                </div>
                <h3 className="reviews-success-title">{t.successTitle}</h3>
                <p className="reviews-success-desc">{t.successDesc}</p>
                <button
                  type="button"
                  className="btn btn-purple reviews-reset-btn"
                  onClick={() => setIsSubmitted(false)}
                >
                  <span>{t.newReviewBtn}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="reviews-form" noValidate>
                <div className="reviews-form-head">
                  <h3 className="reviews-form-title">{t.formCardTitle}</h3>
                  <p className="reviews-form-sub">{t.formCardSubtitle}</p>
                </div>

                {/* Tactile 5-Star Selector */}
                <div className="star-rater-stage">
                  <div className="star-rater-top">
                    <span className="star-rater-prompt">{t.ratingPrompt}</span>
                    <span className="star-rater-counter">{displayStarLevel}.0 / 5.0</span>
                  </div>

                  <div
                    className="star-buttons-row"
                    role="radiogroup"
                    aria-label={t.ratingPrompt}
                    onMouseLeave={() => setHoverRating(null)}
                  >
                    {starScale.map((starVal) => {
                      const isFilled = starVal <= displayStarLevel;
                      const isSelected = starVal === rating;
                      const isPopping = poppedStar !== null && starVal <= poppedStar;
                      return (
                        <button
                          key={starVal}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          aria-label={`${starVal} ${starVal === 1 ? 'star' : 'stars'}`}
                          className={`star-rate-btn ${isFilled ? 'is-filled' : ''} ${
                            isPopping ? 'is-popping' : ''
                          }`}
                          onMouseEnter={() => setHoverRating(starVal)}
                          onFocus={() => setHoverRating(starVal)}
                          onBlur={() => setHoverRating(null)}
                          onClick={() => handleStarSelect(starVal)}
                          onKeyDown={(e) => handleStarKeyDown(e, starVal)}
                        >
                          <Star size={36} className="star-rate-icon" />
                        </button>
                      );
                    })}
                  </div>

                  <p className="star-sentiment-caption" aria-live="polite">
                    {t.ratingLabels[displayStarLevel]}
                  </p>
                </div>

                {/* Name & Service Select */}
                <div className="reviews-inputs-row">
                  <div className="reviews-field-group">
                    <label htmlFor="review-client-name" className="reviews-label">
                      {t.nameLabel}
                    </label>
                    <input
                      id="review-client-name"
                      type="text"
                      className="reviews-input"
                      placeholder={t.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={80}
                      required
                    />
                  </div>

                  <div className="reviews-field-group">
                    <label htmlFor="review-service-select" className="reviews-label">
                      {t.serviceLabel}
                    </label>
                    <select
                      id="review-service-select"
                      className="reviews-select"
                      value={selectedServiceIdx}
                      onChange={(e) => setSelectedServiceIdx(Number(e.target.value))}
                    >
                      {t.serviceOptions.map((svc, idx) => (
                        <option key={svc} value={idx}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Neighborhood / Area */}
                <div className="reviews-field-group">
                  <label htmlFor="review-client-location" className="reviews-label">
                    {t.locationLabel}
                  </label>
                  <input
                    id="review-client-location"
                    type="text"
                    className="reviews-input"
                    placeholder={t.locationPlaceholder}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    maxLength={80}
                  />
                </div>

                {/* Honeypot anti-spam (hidden from real users) */}
                <div className="reviews-hp-field" aria-hidden="true">
                  <label htmlFor="review-website-hp">Website</label>
                  <input
                    id="review-website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Comment Textarea */}
                <div className="reviews-field-group">
                  <label htmlFor="review-client-comment" className="reviews-label">
                    {t.commentLabel}
                  </label>
                  <textarea
                    id="review-client-comment"
                    className="reviews-textarea"
                    rows={4}
                    placeholder={t.commentPlaceholder}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    maxLength={900}
                    required
                  />
                </div>

                {formError && (
                  <div className="reviews-error-banner" role="alert">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary reviews-submit-btn"
                  disabled={isSubmitting}
                >
                  <Send size={18} />
                  <span>{isSubmitting ? t.submittingBtn : t.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Satisfaction Scorecard & Live Client Comments */}
          <div className="reviews-feed-column">
            <div className="reviews-scorecard">
              <div className="scorecard-diagonal-accent" aria-hidden="true" />

              <div className="scorecard-main">
                <div className="scorecard-left">
                  <span className="scorecard-eyebrow">{t.scorecardEyebrow}</span>
                  <div className="scorecard-number-row">
                    <span className="scorecard-big-num">{stats.average}</span>
                    <span className="scorecard-out-of">/ 5</span>
                  </div>
                  <div className="scorecard-stars" aria-label={`${stats.average} out of 5 stars`}>
                    {starScale.map((s) => (
                      <Star key={s} size={20} className="star-svg-filled" />
                    ))}
                  </div>
                  <p className="scorecard-caption">
                    {stats.total > 0
                      ? `${stats.total} ${stats.total === 1 ? t.scorecardBasedOnOne : t.scorecardBasedOn}`
                      : t.scorecardReadyLabel}
                  </p>
                </div>

                {/* 5-Star Distribution Bars */}
                <div className="scorecard-bars" aria-hidden="true">
                  {breakdownOrder.map((lvl) => {
                    const count = stats.counts[lvl];
                    const percentage =
                      stats.total > 0
                        ? Math.round((count / stats.total) * 100)
                        : lvl === 5
                          ? 100
                          : 0;
                    return (
                      <div key={lvl} className="score-bar-row">
                        <span className="score-bar-label">{lvl} ★</span>
                        <div className="score-bar-track">
                          <div
                            className="score-bar-fill"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="score-bar-count">
                          {stats.total > 0 ? count : lvl === 5 ? '★' : '0'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="reviews-list-header">
              <h3 className="reviews-list-title">{t.recentTitle}</h3>
            </div>

            {!isLoadingReviews && reviews.length === 0 ? (
              <div className="reviews-empty-showcase">
                <div className="empty-showcase-stars" aria-hidden="true">
                  {starScale.map((s) => (
                    <Star key={s} size={22} className="star-svg-filled" />
                  ))}
                </div>
                <h4 className="empty-showcase-title">{t.emptyTitle}</h4>
                <p className="empty-showcase-desc">{t.emptyDesc}</p>

                <div className="promise-pillars-grid">
                  {t.promisePillars.map((pillar) => (
                    <div key={pillar.title} className="promise-pillar-item">
                      <strong className="promise-pillar-title">{pillar.title}</strong>
                      <p className="promise-pillar-desc">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="reviews-cards-stack">
                {reviews.slice(0, visibleCount).map((rev) => (
                  <article key={rev.id} className="client-review-card">
                    <div className="review-card-top">
                      <div className="review-author-box">
                        <div className="review-avatar-monogram" aria-hidden="true">
                          {getInitials(rev.name)}
                        </div>
                        <div>
                          <h4 className="review-author-name">{rev.name}</h4>
                          <div className="review-meta-line">
                            {rev.service && <span>{rev.service}</span>}
                            {rev.location && (
                              <span className="review-location">
                                <MapPin size={12} />
                                {rev.location}
                              </span>
                            )}
                            {rev.createdAt && (
                              <span className="review-date">
                                {formatReviewDate(rev.createdAt)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div
                        className="review-stars-display"
                        aria-label={`${rev.rating} out of 5 stars`}
                      >
                        {starScale.map((s) => (
                          <Star
                            key={s}
                            size={16}
                            className={
                              s <= rev.rating ? 'star-svg-filled' : 'star-svg-muted'
                            }
                          />
                        ))}
                      </div>
                    </div>

                    <p className="review-card-comment">"{rev.comment}"</p>
                  </article>
                ))}

                {reviews.length > visibleCount && (
                  <button
                    type="button"
                    className="btn reviews-more-btn"
                    onClick={() => setVisibleCount((prev) => prev + 4)}
                  >
                    {t.showMoreBtn}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
