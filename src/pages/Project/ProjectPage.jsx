import React, { useState } from 'react';
import './ProjectPage.css';

/* Modal */
import Modal from './Modal';

/* Components */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from '../../components/ParticlesBg/ParticleBackground';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Img */
const projectsImg = require.context('../../img', true);

const projects = [
  { key: 'inventory', image: './proyecto-17.jpg', preview: './proyecto-17-com.png' },
  { key: 'events', image: './proyecto-14.jpg', preview: './proyecto-14-com.png' },
  { key: 'weather', image: './proyecto-app-16.jpg', preview: './proyecto-app-16.jpg' },
  { key: 'bank', image: './proyecto-game-3.jpg', preview: './proyecto-game-3.jpg' },
];

const ProjectPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = () => setSelectedProject(null);

  return (
    <div>
      <HeaderPage />
      <ParticleBackground />
      <main>
        <section className="proyectos mas-proyect" id="proyectos">
          <h1 className="heading">
            <FormattedMessage id="projects" defaultMessage="Projects" />
          </h1>
        </section>

        <section className="projects__grid resume-project-grid">
          {projects.map((project) => (
            <a
              className="projects__item"
              href="#project-details"
              key={project.key}
              onClick={(event) => {
                event.preventDefault();
                setSelectedProject(project);
              }}
              aria-label={`View ${project.key} project details`}
            >
              <img
                src={projectsImg(project.image)}
                alt=""
                className="projects__img"
              />
            </a>
          ))}
        </section>
      </main>

      <Modal estado={Boolean(selectedProject)} cambiarEstado={closeModal}>
        {selectedProject && (
          <div className="content-modal">
            <div className="pw-content">
              <div className="eins-modal-preview">
                <img src={projectsImg(selectedProject.preview)} alt="" />
              </div>
              <div className="eins-modal-text">
                <h2>
                  <FormattedMessage id={`project-${selectedProject.key}-title`} />
                </h2>
                <p>
                  <FormattedMessage id={`project-${selectedProject.key}-context`} />
                </p>
                <p>
                  <FormattedMessage id={`project-${selectedProject.key}-description`} />
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ScrollToTop />
      <Footer />
    </div>
  );
};

export default ProjectPage;
