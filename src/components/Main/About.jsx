import React from 'react';
import '../../pages/About/AboutPage.css'
import { Link } from 'react-router-dom';
import cv from '../../cv/cv_alternance_2027.pdf';
import { ButtomGet } from '../ButtomGet/ButtomGet';
import skillCategories from './skillData';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const About = () => (
    <section className="sobre-mi" id="sobre-mi">
        <h2 className="heading">
            <FormattedMessage
                id='about'
                defaultMessage='About me'
            />
        </h2>

        <div className="row container">
            <div className="columns" data-aos="fade-right" data-aos-delay="300">
                <h3>
                    <FormattedMessage
                        id='im'
                        defaultMessage='who I am'
                    />
                </h3>
                <h4>
                    <FormattedMessage
                        id='description'
                        defaultMessage='My name is Dzo Junior AMEGA.'
                    />
                </h4>
                <p>
                    <FormattedMessage
                        id='my-description'
                        defaultMessage='I am a Computer Science and Software Engineering student at the University of Rouen Normandy, interested in backend development and data engineering. I am looking for a 12-month apprenticeship starting in September 2027.'
                    />
                </p>
                <ul>
                    <li>
                        <p>
                            <span><FormattedMessage id='hobbies' defaultMessage='Interests:' />{" "}</span>
                            <FormattedMessage id='hobbies-info' defaultMessage='Technology watch, reading, travel and culture' />
                        </p>
                    </li>
                    <li>
                        <p><span><FormattedMessage id='email' defaultMessage='Email:' />{" "}</span><a className="about-email" href="mailto:dzoamega90@gmail.com">dzoamega90@gmail.com</a></p>
                    </li>
                    <li>
                        <p>
                            <span>
                                <FormattedMessage
                                    id='from'
                                    defaultMessage='From:'
                                />
                            </span>
                            Lomé, Togo
                        </p>
                    </li>
                </ul>
                <div className="mas-info">
                    <a href={cv} download="cv_alternance_2027.pdf" className="btn-codigo buttonDownload">
                        <FormattedMessage
                            id='btn-cv'
                            defaultMessage='Download CV'
                        />
                    </a>
                    <div className='mas-info-btn'>
                    <Link to="/about">
                        <ButtomGet/>
                    </Link>
                    </div>
                </div>
            </div>
            <div className="columns col-skill" data-aos="fade-left" data-aos-delay="650">
                <h3><FormattedMessage id='skills' defaultMessage='Skills' /></h3>
                {skillCategories.map(({ title, titleId, skills }) => (
                    <React.Fragment key={title || titleId}>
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
                    </React.Fragment>
                ))}
            </div>
        </div>
    </section>
);

export default React.memo(About);