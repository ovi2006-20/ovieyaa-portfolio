
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function About() {
  return (
    <main className="about-page">

      {/* ABOUT INTRO */}
      <section className="about-hero">
        <div className="container">

          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ABOUT ME — 01
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Beyond the Code.
            <span>Driven by Curiosity.</span>
            Defined by Innovation.
          </motion.h1>

          <motion.p
            className="about-hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            I am Ovieyaa Agoramurthi, an AI and Machine Learning
            Engineer interested in intelligent systems, emerging
            technologies and the possibilities of innovation.
          </motion.p>

        </div>
      </section>

      {/* ACADEMIC FOUNDATION */}
      <section className="about-education">
        <div className="container about-two-column">

          <div>
            <p className="section-label">02 — ACADEMIC FOUNDATION</p>
            <h2>Building a foundation for the future.</h2>
          </div>

          <div className="education-details">
            <span className="education-year">2028</span>

            <h3>B.E. Computer Science and Engineering</h3>

            <p className="education-specialization">
              Artificial Intelligence and Machine Learning
            </p>

            <p>
              Sathyabama Institute of Science and Technology
            </p>
          </div>

        </div>
      </section>

      {/* PERSONAL JOURNEY */}
      <section className="about-journey">
        <div className="container about-two-column">

          <div className="journey-heading">
            <p className="section-label">03 — THE JOURNEY</p>

            <h2>
              Every direction
              <span>begins with a choice.</span>
            </h2>
          </div>

          <div className="journey-content">
            <p>
              My interests once led me towards filmmaking, where
              imagination and the ability to bring ideas to life
              fascinated me.
            </p>

            <p>
              But when I began thinking about my future, I wanted
              a path that offered both opportunity and long-term
              growth. I chose engineering, but I didn't want to
              simply follow the conventional route.
            </p>

            <p>
              I wanted to be part of a field that could shape the
              future. Artificial Intelligence and Machine Learning
              stood out to me as a direction full of possibility,
              and it felt like the right choice.
            </p>

            <p>
              Today, I explore intelligent systems, emerging
              technologies and the possibilities of combining
              creativity with engineering.
            </p>
          </div>

        </div>
      </section>

      {/* AREAS OF EXPLORATION */}
      <section className="about-exploration">
        <div className="container">

          <p className="section-label">04 — AREAS OF EXPLORATION</p>

          <h2>
            Curious about
            <span>what comes next.</span>
          </h2>

          <div className="exploration-grid">

            <article className="exploration-card">
              <span>01</span>
              <h3>Artificial Intelligence</h3>
              <p>
                Exploring machine learning, deep learning,
                intelligent models and data-driven systems.
              </p>
            </article>

            <article className="exploration-card">
              <span>02</span>
              <h3>Immersive Technology</h3>
              <p>
                Understanding extended reality through AR,
                VR, MR and Unity.
              </p>
            </article>

            <article className="exploration-card">
              <span>03</span>
              <h3>Leadership</h3>
              <p>
                Contributing as Management Head of the
                Sathyabama XR Club.
              </p>
            </article>

            <article className="exploration-card">
              <span>04</span>
              <h3>Research & Discovery</h3>
              <p>
                Exploring technical research, data analysis
                and emerging areas of technology.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section className="about-closing">
        <div className="container">

          <p className="section-label">05 — THE PERSPECTIVE</p>

          <h2>
            Think beyond what exists.
            <span>Build what could.</span>
          </h2>

          <Link to="/projects" className="about-preview-link">
            Explore My Work
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default About;
