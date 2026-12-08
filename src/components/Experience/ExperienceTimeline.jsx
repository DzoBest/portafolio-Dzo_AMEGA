import React, { useEffect, useRef } from "react";
import { useIntl } from "react-intl";
import experiences from "../../data/experience";
import "./ExperienceTimeline.css";

const ExperienceTimeline = () => {
  const intl = useIntl();
  const isEnglish = intl.locale.toLowerCase().startsWith("en");
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards =
      sectionRef.current?.querySelectorAll(".experience-reveal") || [];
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
  }, []);

  return (
    <section
      className="experience-section"
      ref={sectionRef}
      aria-labelledby="experience-heading"
    >
      <h2 className="heading" id="experience-heading">
        {intl.formatMessage({
          id: "experience-heading",
          defaultMessage: "Expériences professionnelles",
        })}
      </h2>

      <div className="experience-timeline">
        <div className="experience-timeline-line" aria-hidden="true" />
        {experiences.map((item, index) => (
          <article
            className={`experience-item experience-reveal ${index % 2 === 0 ? "left" : "right"}`}
            key={`${item.company}-${item.startDate}`}
          >
            <span className="experience-timeline-dot" aria-hidden="true" />
            <div className="experience-card">
              <div className="experience-card-header">
                <div className="experience-card-title">
                  <span className="experience-company">{item.company}</span>
                  <h2>{isEnglish ? item.roleEn : item.role}</h2>
                  <p className="experience-meta">
                    {isEnglish ? item.startDateEn : item.startDate}
                    {" – "}
                    {isEnglish ? item.endDateEn : item.endDate}
                    {" · "}
                    {isEnglish ? item.locationEn : item.location}
                  </p>
                </div>
              </div>

              <ul className="experience-highlights">
                {(isEnglish ? item.highlightsEn : item.highlights).map(
                  (highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ),
                )}
              </ul>

              <div
                className="experience-tags"
                aria-label={intl.formatMessage({
                  id: "experience-skills-label",
                  defaultMessage: "Compétences utilisées",
                })}
              >
                {(isEnglish ? item.tagsEn : item.tags).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceTimeline;
