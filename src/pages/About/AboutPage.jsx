import React, { useState } from 'react';
import './AboutPage.css'

/* Componet */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from "../../components/ParticlesBg/ParticleBackground";
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import cv from '../../cv/cv_alternance_2027.pdf';
import skillCategories from '../../components/Main/skillData';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Img */
import imgabout from '../../img/home.jpg';

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>

      <HeaderPage showProjects={false} />

      <ParticleBackground />

      <main>
        <section className="sobre-mi-seccion" id="sobre-mi">
          <div className="sobre-mi-container">
            <div className="sobre-mi-img-container">
              <img src={imgabout} alt="" className="sobre-mi-img" />
              
              <a href={cv} download="cv_alternance_2027.pdf" className="btn-codigo cv buttonDownload">
                  <FormattedMessage
                      id='btn-cv'
                      defaultMessage='Download CV'
                  />
              </a>
            </div>
            <div className="sobre-mi-info">
              <p>
                <FormattedMessage
                  id='about-info-1'
                  defaultMessage="I am Dzo Junior AMEGA, a Master's student in Computer Science and Software Engineering at the University of Rouen Normandy."
                />
              </p>

              <div className={`hide parrafo-active${isExpanded ? ' show' : ''}`}>
                <p>
                  <FormattedMessage
                    id='about-info-2'
                    defaultMessage='I am interested in backend development and data engineering. My projects include REST APIs, event-driven systems, concurrent applications, and ETL data pipelines.'
                  />
                </p>

                <p>
                  <FormattedMessage
                    id='about-info-3'
                    defaultMessage="I am looking for a 12-month apprenticeship starting in September 2027, where I can contribute to a software engineering or data engineering team."
                  />
                </p>
              </div>

              <div className="btn-info">
                <button className="custom-btn btn-codigo" id="btn-hide" type="button" onClick={() => setIsExpanded(!isExpanded)}>
                  <span>{isExpanded ? '↑' : <FormattedMessage id='btn-know-more' defaultMessage='Read more' />}</span>
                </button>
              </div>
            </div>

          </div>

          <div className="skill-seccion">
            <h1 className="heading"><FormattedMessage id='skills' defaultMessage='Skills' /></h1>
            <div className="skill-container">
              {skillCategories.map(({ title, titleId, skills }) => (
                <div className="skill-category" key={title || titleId}>
                  <h4>{titleId ? <FormattedMessage id={titleId} defaultMessage='Tools' /> : title}</h4>
                  <div className="skill">
                    {skills.map(({ name, icon }) => (
                      <div key={name}>
                        <img
                          alt={name}
                          className="icons-skils"
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}`}
                        />
                        <h5>{name}</h5>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ScrollToTop />

      <Footer />

    </div>
  )
}
export default About;