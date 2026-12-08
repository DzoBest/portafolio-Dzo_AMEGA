import React, { useState, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { FormattedMessage } from "react-intl";

/* Pages */
import Home from "./pages/Home/HomePage";
import About from "./pages/About/AboutPage";
import Project from "./pages/Project/ProjectPage";
import ProjectApp from "./pages/Project/ProjectApp";
import ProjectGame from "./pages/Project/ProjectGame";

import RouterScrollTop from "./components/ScrollToTop/RouterScrollTop";

function App() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 4000);
  }, []);
  return (
    <>
      <RouterScrollTop />
      {loading ? (
        <div className="loading-pag">
          <div className="loader">
            <span>
              =(
              <FormattedMessage
                id="loading-name"
                defaultMessage="Dzo Junior AMEGA"
              />
              )=&gt;
            </span>
            <span>
              =(
              <FormattedMessage
                id="loading-name"
                defaultMessage="Dzo Junior AMEGA"
              />
              )=&gt;
            </span>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/projects" element={<Project />}></Route>
          <Route path="/projects/applications" element={<ProjectApp />} />
          <Route path="/projects/games" element={<ProjectGame />} />

          <Route
            path="/project"
            element={<Navigate to="/projects" replace />}
          />
          <Route
            path="/project/app"
            element={<Navigate to="/projects/applications" replace />}
          />
          <Route
            path="/project/game"
            element={<Navigate to="/projects/games" replace />}
          />
          <Route path="/service" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </>
  );
}

export default App;
