import React from 'react';
import '../../pages/Project/ProjectPage.css'
import { Link } from 'react-router-dom';
import { ButtomGet } from '../ButtomGet/ButtomGet';

/* Multi idioma */
import { FormattedMessage, useIntl } from 'react-intl';

/* Swiper */
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { A11y, Autoplay, Navigation, Pagination } from 'swiper';

/* Img */
const projectImages = require.context('../../cv/img', false, /\.png$/);

const projects = [
    { key: 'inventory', image: './gestion_inventaire.png', repository: null },
    { key: 'events', image: './event-drivent-order.png', repository: null },
    { key: 'weather', image: './appMeteo.png', repository: null },
    { key: 'bank', image: './simulation_bancaire.png', repository: null },
    { key: 'ricochet', image: './ricochet.png', repository: null },
];

const Project = () => {
    const intl = useIntl();

    return (
        <section className="proyectos" id="proyectos">
            <h2 className="heading">
                <FormattedMessage
                    id='projects'
                    defaultMessage='Projects'
                />
            </h2>
            <div className="proyect-site" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000">
                <Swiper
                    spaceBetween={30}
                    loop={true}
                    grabCursor={true}
                    centeredSlides={true}
                    autoHeight={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    a11y={{
                        prevSlideMessage: intl.formatMessage({ id: 'previous-project' }),
                        nextSlideMessage: intl.formatMessage({ id: 'next-project' }),
                    }}
                    modules={[A11y, Autoplay, Navigation, Pagination]}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className='proyectos-slider mySwiper'
                >
                    {projects.map(({ key, image, repository }) => {
                        const title = intl.formatMessage({ id: `project-${key}-title` });

                        return (
                            <SwiperSlide className='caja' key={key}>
                                <img src={projectImages(image)} alt={title} />
                                <div className="content">
                                    <h3><FormattedMessage id={`project-${key}-title`} /></h3>
                                    <p><FormattedMessage id={`project-${key}-description`} /></p>
                                    <p className="tecnologias">
                                        <FormattedMessage id={`project-${key}-technologies`} />
                                    </p>
                                    {repository ? (
                                        <a
                                            className="custom-btn btn-codigo project-repository"
                                            href={repository}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={intl.formatMessage(
                                                { id: 'repository-aria' },
                                                { title }
                                            )}
                                        >
                                            <FormattedMessage id="repository" />
                                        </a>
                                    ) : (
                                        <button
                                            className="custom-btn btn-codigo project-repository"
                                            type="button"
                                            disabled
                                            title={intl.formatMessage({ id: 'repository-unavailable' })}
                                            aria-label={intl.formatMessage(
                                                { id: 'repository-aria' },
                                                { title }
                                            )}
                                        >
                                            <FormattedMessage id="repository" />
                                        </button>
                                    )}
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
                <div className="swiper-pagination"></div>
            </div>
            <div className='portafolio-btn'>
                <Link to="/project">
                    <ButtomGet/>
                </Link>
            </div>
        </section>
    )
};
export default React.memo(Project);
