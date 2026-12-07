
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Code2 } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "StatementIQ",
    category: "AGENTIC AI · FINANCIAL AI",
    description:
      "An AI-powered financial statement analysis project.",
    overview:
      "StatementIQ explores the use of Agentic AI in financial statement analysis.",
    problem:
      "Understanding financial statement information can require considerable manual effort.",
    solution:
      "The project explores an AI-based approach to working with financial statement data.",
    technologies: ["Python", "Agentic AI", "Streamlit"],
    github:
      "https://github.com/ovi2006-20/StatementIQ-Financial-AI"
  },
  {
    number: "02",
    title: "FindIt",
    category: "MERN STACK · FULL STACK",
    description:
      "A web application for managing lost and found items.",
    overview:
      "FindIt is a full-stack lost and found management application.",
    problem:
      "Keeping track of lost and found items and coordinating their recovery can be difficult.",
    solution:
      "A centralized web application for managing lost and found reports.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    github:
      "https://github.com/ovi2006-20/Lost-and-Found-MERN"
  },
  {
    number: "03",
    title: "Employee Attrition Prediction",
    category: "MACHINE LEARNING · PREDICTIVE ANALYTICS",
    description:
      "A machine learning project focused on employee attrition prediction.",
    overview:
      "A predictive machine learning project focused on employee attrition.",
    problem:
      "Employee attrition is an important organizational challenge.",
    solution:
      "A machine learning approach to exploring employee attrition prediction.",
    technologies: ["Python", "Machine Learning"],
    github:
      "https://github.com/ovi2006-20/Employee-Attrition-Prediction"
  }
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="projects-page">

      {/* HERO SECTION */}

      <section className="projects-hero">
        <div className="container">
          <p className="section-label">SELECTED WORK — 04</p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ideas into.
            <span>Intelligent Solutions.</span>
          </motion.h1>

          <p>
            A collection of projects exploring artificial intelligence,
            full-stack development and intelligent problem-solving.
          </p>
        </div>
      </section>

      {/* PROJECT CARDS */}

      <section className="projects-showcase">
        <div className="container">
          <p className="section-label">01 — PROJECT PORTFOLIO</p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                className="project-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15
                }}
              >
                <div className="project-card-top">
                  <span>{project.number}</span>
                  <ArrowUpRight size={22} />
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <button
                  className="project-explore"
                  onClick={() => setSelectedProject(project)}
                >
                  Explore Project
                  <ArrowUpRight size={18} />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL POPUP */}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-detail-modal"
              initial={{ opacity: 0, y: 35, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="project-detail-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={22} />
              </button>

              <p className="section-label">
                PROJECT — {selectedProject.number}
              </p>

              <span className="project-category">
                {selectedProject.category}
              </span>

              <h2>{selectedProject.title}</h2>

              <p className="project-detail-description">
                {selectedProject.overview}
              </p>

              <div className="project-detail-section">
                <h3>THE PROBLEM</h3>
                <p>{selectedProject.problem}</p>
              </div>

              <div className="project-detail-section">
                <h3>THE APPROACH</h3>
                <p>{selectedProject.solution}</p>
              </div>

              <div className="project-detail-section">
                <h3>TECHNOLOGIES USED</h3>

                <div className="project-tech-list">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
              >
                <Code2 size={19} />
                View on GitHub
                <ArrowUpRight size={17} />
              </a>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default Projects;
