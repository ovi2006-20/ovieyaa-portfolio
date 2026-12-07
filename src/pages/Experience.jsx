
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const experiences = [
  {
    number: "01",
    type: "INTERNSHIP",
    role: "Research & Data Analyst Intern",
    organization: "Hyosene Battery Pvt. Ltd.",
    period: "JULY — SEPTEMBER 2026",
    summary:
      "Exploring research information through scientific literature and synthetic datasets.",
    details: [
      "Organized research information from scientific papers and synthetic datasets.",
      "Worked with text, numerical and morphological image data.",
      "Explored research data organization and analysis."
    ]
  },
  {
    number: "02",
    type: "LEADERSHIP",
    role: "Management Head",
    organization: "Sathyabama XR Club",
    period: "CLUB LEADERSHIP",
    summary:
      "Contributing to management, collaboration and activities centred around extended reality.",
    details: [
      "Contributing to the management of the XR Club.",
      "Working with team members through club activities.",
      "Supporting the club's engagement with emerging extended reality technologies."
    ]
  }
];

function Experience() {
  const [selectedExperience, setSelectedExperience] = useState(null);

  return (
    <main className="experience-page">

      <section className="experience-hero">
        <div className="container">
          <p className="section-label">EXPERIENCE — 01</p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Beyond Learning.
            <span>Into Experience.</span>
          </motion.h1>

          <p>
            Experiences that contribute to my understanding
            of research, technology, collaboration and leadership.
          </p>
        </div>
      </section>

      <section className="experience-timeline">
        <div className="container">

          <p className="section-label">02 — PROFESSIONAL JOURNEY</p>

          <div className="experience-timeline-list">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.number}
                className="experience-timeline-card"
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
              >
                <div className="timeline-marker">
                  {experience.number}
                </div>

                <div className="timeline-card-content">
                  <span className="experience-type">
                    {experience.type}
                  </span>

                  <h2>{experience.role}</h2>

                  <h3>{experience.organization}</h3>

                  <span className="timeline-period">
                    {experience.period}
                  </span>

                  <p>{experience.summary}</p>

                  <button
                    className="experience-explore"
                    onClick={() => setSelectedExperience(experience)}
                  >
                    Explore Experience
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </section>

      <section className="professional-development">
        <div className="container">
          <p className="section-label">03 — CONTINUOUS DEVELOPMENT</p>

          <h2>
            Always learning.
            <span>Always evolving.</span>
          </h2>

          <div className="development-card">
            <div>
              <span className="experience-type">
                PROFESSIONAL LEARNING
              </span>
              <h3>Agentic AI</h3>
              <p>IBM</p>
            </div>
            <span className="development-mark">IBM</span>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            className="experience-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExperience(null)}
          >
            <motion.div
              className="experience-detail-modal"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="experience-detail-close"
                onClick={() => setSelectedExperience(null)}
                aria-label="Close details"
              >
                <X size={22} />
              </button>

              <p className="section-label">
                EXPERIENCE — {selectedExperience.number}
              </p>

              <h2>{selectedExperience.role}</h2>
              <h3>{selectedExperience.organization}</h3>

              <p className="timeline-period">
                {selectedExperience.period}
              </p>

              <div className="experience-detail-list">
                <h4>EXPERIENCE & CONTRIBUTIONS</h4>

                {selectedExperience.details.map((detail, index) => (
                  <p key={index}>{detail}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default Experience;
