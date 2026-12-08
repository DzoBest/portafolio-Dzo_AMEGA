import React, { useEffect, useRef, useState } from "react";
import { useIntl } from "react-intl";
import { formations, certifications } from "../../data/education";
import "./EducationTimeline.css";

const getInitials = (name) =>
  name
    .split(" ")
    .filter((word) => word.length > 2 || /^[A-Z]+$/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const Logo = ({ name, logo }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="education-logo" aria-label={`Logo de ${name}`}>
      {failed || !logo ? (
        <span className="education-logo-fallback" aria-hidden="true">
          {getInitials(name)}
        </span>
      ) : (
        <img
          src={logo}
          alt={`Logo de ${name}`}
          loading="lazy"
          onError={(event) => {
            console.warn(
              `Chargement du logo impossible : ${event.currentTarget.src}`,
            );
            setFailed(true);
          }}
        />
      )}
    </div>
  );
};

const AnimatedCounter = ({ value, label }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const node = counterRef.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        if (reduceMotion) {
          setDisplayValue(value);
        } else {
          const duration = 900;
          const start = performance.now();
          const animate = (time) => {
            const progress = Math.min((time - start) / duration, 1);
            setDisplayValue(
              Math.round(value * (1 - Math.pow(1 - progress, 3))),
            );
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }

        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="education-stat" ref={counterRef}>
      <strong>{displayValue}</strong>
      <span>{label}</span>
    </div>
  );
};

const DocumentModal = ({ item, onClose, intl, isEnglish }) => {
  const modalRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;

    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();

      if (event.key === "Tab") {
        const focusable = modalRef.current?.querySelectorAll(
          'button, [href], iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;
  const isPdf = item.documentUrl?.toLowerCase().endsWith(".pdf");

  return (
    <div
      className="education-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="education-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="education-document-title"
        ref={modalRef}
      >
        <div className="education-modal-header">
          <div>
            <span>
              {intl.formatMessage({
                id: "education-document-label",
                defaultMessage: "Diplôme ou attestation",
              })}
            </span>
            <h2 id="education-document-title">
              {isEnglish ? item.degreeEn || item.degree : item.degree}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={intl.formatMessage({
              id: "education-close-modal",
              defaultMessage: "Fermer la fenêtre",
            })}
          >
            ×
          </button>
        </div>
        <div className="education-modal-preview">
          {isPdf ? (
            <iframe
              src={item.documentUrl}
              title={`Aperçu de ${item.degree}`}
              loading="lazy"
            />
          ) : (
            <img
              src={item.documentUrl}
              alt={`Diplôme ou attestation : ${item.degree}`}
              loading="lazy"
            />
          )}
        </div>
      </div>
    </div>
  );
};

const EducationTimeline = () => {
  const intl = useIntl();
  const isEnglish = intl.locale.toLowerCase().startsWith("en");
  const [filter, setFilter] = useState("tout");
  const [selectedDocument, setSelectedDocument] = useState(null);
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const progress = progressRef.current;
    if (!timeline || !progress || filter === "certifications") return undefined;

    const updateLine = () => {
      const rect = timeline.getBoundingClientRect();
      const viewportMarker = window.innerHeight * 0.72;
      const visible = Math.min(
        Math.max(viewportMarker - rect.top, 0),
        rect.height,
      );
      progress.style.height = `${visible}px`;
    };

    updateLine();
    window.addEventListener("scroll", updateLine, { passive: true });
    window.addEventListener("resize", updateLine);
    return () => {
      window.removeEventListener("scroll", updateLine);
      window.removeEventListener("resize", updateLine);
    };
  }, [filter]);

  useEffect(() => {
    const cards = document.querySelectorAll(".education-reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filter]);

  const showFormations = filter === "tout" || filter === "formations";
  const showCertifications = filter === "tout" || filter === "certifications";

  return (
    <section className="education-section" aria-labelledby="education-heading">
      <h2 className="heading" id="education-heading">
        {intl.formatMessage({
          id: "education-heading",
          defaultMessage: "Formation & Certifications",
        })}
      </h2>

      <div
        className="education-stats"
        aria-label={intl.formatMessage({
          id: "education-stats-label",
          defaultMessage: "Chiffres clés",
        })}
      >
        <AnimatedCounter
          value={7}
          label={intl.formatMessage({
            id: "education-stat-certifications",
            defaultMessage: "certifications",
          })}
        />
        <AnimatedCounter
          value={4}
          label={intl.formatMessage({
            id: "education-stat-years",
            defaultMessage: "années d’études",
          })}
        />
        <AnimatedCounter
          value={2}
          label={intl.formatMessage({
            id: "education-stat-countries",
            defaultMessage: "pays d’études",
          })}
        />
      </div>

      <div
        className="education-filters"
        role="group"
        aria-label={intl.formatMessage({
          id: "education-filter-label",
          defaultMessage: "Filtrer le parcours",
        })}
      >
        {[
          [
            "tout",
            intl.formatMessage({
              id: "education-filter-all",
              defaultMessage: "Tout",
            }),
          ],
          [
            "formations",
            intl.formatMessage({
              id: "education-filter-formations",
              defaultMessage: "Formations",
            }),
          ],
          [
            "certifications",
            intl.formatMessage({
              id: "education-filter-certifications",
              defaultMessage: "Certifications",
            }),
          ],
        ].map(([value, label]) => (
          <button
            type="button"
            key={value}
            className={filter === value ? "active" : ""}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {showFormations && (
        <div className="education-timeline" ref={timelineRef}>
          <div className="education-timeline-line" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          {formations.map((item, index) => (
            <article
              className={`education-item education-reveal ${index % 2 === 0 ? "left" : "right"}`}
              key={item.school}
            >
              <span className="education-timeline-dot" aria-hidden="true" />
              <div className="education-card">
                <div className="education-card-header">
                  <Logo name={item.school} logo={item.logo} />
                  <div className="education-card-title">
                    <span className="education-school">{item.school}</span>
                    <h2>
                      {isEnglish ? item.degreeEn || item.degree : item.degree}
                    </h2>
                  </div>
                  <span
                    className={`education-status ${item.current ? "current" : "completed"}`}
                  >
                    {item.current
                      ? intl.formatMessage({
                          id: "education-status-current",
                          defaultMessage: "En cours",
                        })
                      : intl.formatMessage({
                          id: "education-status-completed",
                          defaultMessage: "Obtenu",
                        })}
                  </span>
                </div>

                <p className="education-location">
                  {item.location} ·{" "}
                  {isEnglish
                    ? item.startDateEn || item.startDate
                    : item.startDate}{" "}
                  – {isEnglish ? item.endDateEn || item.endDate : item.endDate}
                </p>
                {item.role && (
                  <p className="education-role">
                    {isEnglish ? item.roleEn || item.role : item.role} ·{" "}
                    {isEnglish
                      ? item.roleDatesEn || item.roleDates
                      : item.roleDates}
                  </p>
                )}

                <ul className="education-highlights">
                  {(isEnglish
                    ? item.highlightsEn || item.highlights
                    : item.highlights
                  ).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div
                  className="education-tags"
                  aria-label={intl.formatMessage({
                    id: "education-skills-linked",
                    defaultMessage: "Compétences liées",
                  })}
                >
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {item.documentUrl && (
                  <button
                    className="education-document-button"
                    type="button"
                    onClick={() => setSelectedDocument(item)}
                  >
                    {intl.formatMessage({
                      id: "education-view-document",
                      defaultMessage: "Voir le diplôme",
                    })}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {showCertifications && (
        <div className="education-certifications">
          {showFormations && (
            <h2 className="education-subheading">
              {intl.formatMessage({
                id: "education-filter-certifications",
                defaultMessage: "Certifications",
              })}
            </h2>
          )}
          <div className="education-certificate-grid">
            {certifications.map((item) => (
              <article
                className="education-certificate education-reveal"
                key={`${item.school}-${item.degree}`}
              >
                <div className="education-certificate-heading">
                  <Logo name={item.school} logo={item.logo} />
                  {item.inProgress && (
                    <span className="education-status current">
                      {intl.formatMessage({
                        id: "education-status-progress",
                        defaultMessage: "En préparation",
                      })}
                    </span>
                  )}
                </div>
                <span className="education-school">{item.school}</span>
                <h3>
                  {isEnglish ? item.degreeEn || item.degree : item.degree}
                </h3>
                <p>{isEnglish ? item.dateEn || item.date : item.date}</p>
                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="education-verification-link"
                  >
                    {intl.formatMessage({
                      id: "education-verification",
                      defaultMessage: "Vérifier la certification",
                    })}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {selectedDocument && (
        <DocumentModal
          item={selectedDocument}
          onClose={() => setSelectedDocument(null)}
          intl={intl}
          isEnglish={isEnglish}
        />
      )}
    </section>
  );
};

export default EducationTimeline;
