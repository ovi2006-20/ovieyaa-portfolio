
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

function Home() {
  return (
    <main className="home-page">
      <section className="hero container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="hero-eyebrow">
            <Sparkles size={15} />
            AI • MACHINE LEARNING • INNOVATION
          </p>

          <h1 className="hero-name">
            OVIEYAA
            <span>AGORAMURTHI.</span>
          </h1>

          <p className="hero-role">
            AI & MACHINE LEARNING ENGINEER
          </p>

          <h2 className="hero-tagline">
            Where Intelligence
            <span>Meets Innovation.</span>
          </h2>

          <p className="hero-description">
            Exploring intelligent systems, building meaningful
            technology and turning ambitious ideas into reality.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="hero-button primary-button">
              Explore My Work
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/contact" className="hero-button secondary-button">
              Let's Connect
            </Link>
          </div>

          <div className="hero-scroll">
            <span></span>
            <p>SCROLL TO EXPLORE</p>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.2 }}
        >
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="visual-core">
            <div className="core-ring ring-one"></div>
            <div className="core-ring ring-two"></div>
            <div className="core-center">OA</div>
          </div>

          <div className="visual-particle particle-one"></div>
          <div className="visual-particle particle-two"></div>
          <div className="visual-particle particle-three"></div>
          <div className="visual-particle particle-four"></div>

          <div className="visual-caption">
            <span>01 / 07</span>
            <p>INTELLIGENCE IN MOTION</p>
          </div>
        </motion.div>

      
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview container">

        <motion.div
          className="about-preview-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">01 — A LITTLE ABOUT ME</p>

          <h2>
            Curiosity drives
            <span>everything I build.</span>
          </h2>
        </motion.div>

        <div className="about-preview-content">

          <div className="about-preview-decoration">
            <span>OA</span>
            <div className="decoration-line"></div>
            <p>THINK. BUILD. EVOLVE.</p>
          </div>

          <motion.div
            className="about-preview-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p>
              I'm an AI and Machine Learning engineering student
              fascinated by the intersection of intelligence,
              technology and creativity.
            </p>

            <p>
              From developing intelligent systems to exploring
              immersive technologies, I enjoy understanding
              complex ideas and turning them into meaningful
              solutions.
            </p>

            <Link to="/about" className="about-preview-link">
              Discover My Story
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* EXPERTISE PREVIEW */}
      <section className="expertise-preview">
        <div className="container">

          <motion.div
            className="expertise-preview-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label">02 — WHAT I EXPLORE</p>

            <h2>
              Areas of
              <span>Expertise.</span>
            </h2>

            <p className="expertise-intro">
              A growing technical foundation shaped by curiosity,
              experimentation and continuous learning.
            </p>
          </motion.div>

          <div className="expertise-preview-grid">

            {[
              {
                number: "01",
                title: "Artificial Intelligence",
                description: "Machine learning, intelligent systems and data-driven solutions."
              },
              {
                number: "02",
                title: "Deep Learning & NLP",
                description: "Neural networks, CNNs, RNNs and natural language processing."
              },
              {
                number: "03",
                title: "Agentic AI",
                description: "Exploring autonomous workflows and intelligent applications."
              },
              {
                number: "04",
                title: "Extended Reality",
                description: "Augmented, virtual and mixed reality with Unity."
              }
            ].map((item, index) => (
              <motion.div
                className="expertise-preview-card"
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
              >
                <span className="expertise-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="expertise-card-arrow">↗</span>
              </motion.div>
            ))}

          </div>

          <div className="expertise-preview-footer">
            <Link to="/expertise" className="about-preview-link">
              Explore My Expertise
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>
      
      {/* FEATURED PROJECTS */}
      <section className="featured-projects">
        <div className="container">

          <motion.div
            className="featured-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">03 — SELECTED WORK</p>
            <h2>
              Ideas into
              <span>Intelligent Solutions.</span>
            </h2>
            <p>
              A selection of projects reflecting my interest
              in intelligent systems, application development
              and machine learning.
            </p>
          </motion.div>

          <div className="featured-grid">

            <motion.article
              className="featured-card featured-main"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.4 }}
            >
              <div className="project-card-top">
                <span>01 / AGENTIC AI</span>
                <span>↗</span>
              </div>

              <div className="project-visual statement-visual">
                <div className="project-visual-orbit"></div>
                <span>IQ</span>
                <p>FINANCIAL INTELLIGENCE</p>
              </div>

              <div className="project-card-info">
                <h3>StatementIQ</h3>
                <p>
                  An AI-powered financial statement analysis
                  project exploring intelligent financial insights.
                </p>
                <div className="project-tags">
                  <span>Python</span>
                  <span>Agentic AI</span>
                  <span>Streamlit</span>
                </div>
                <a
                  href="https://github.com/ovi2006-20/StatementIQ-Financial-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>
              </div>
            </motion.article>

            <motion.article
              className="featured-card"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.4 }}
            >
              <div className="project-card-top">
                <span>02 / FULL STACK</span>
                <span>↗</span>
              </div>

              <div className="project-visual findit-visual">
                <div className="findit-symbol">F</div>
                <p>RECONNECT. RECOVER.</p>
              </div>

              <div className="project-card-info">
                <h3>FindIt</h3>
                <p>
                  A Lost and Found application built using
                  the MERN stack.
                </p>
                <div className="project-tags">
                  <span>MongoDB</span>
                  <span>Express</span>
                  <span>React</span>
                  <span>Node.js</span>
                </div>
                <a
                  href="https://github.com/ovi2006-20/Lost-and-Found-MERN"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>
              </div>
            </motion.article>

            <motion.article
              className="featured-card"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.4 }}
            >
              <div className="project-card-top">
                <span>03 / MACHINE LEARNING</span>
                <span>↗</span>
              </div>

              <div className="project-visual attrition-visual">
                <div className="data-symbol">01</div>
                <p>DATA-DRIVEN PREDICTION</p>
              </div>

              <div className="project-card-info">
                <h3>Employee Attrition Prediction</h3>
                <p>
                  A machine learning project focused on
                  employee attrition prediction.
                </p>
                <div className="project-tags">
                  <span>Python</span>
                  <span>Machine Learning</span>
                  <span>Data Analysis</span>
                </div>
                <a
                  href="https://github.com/ovi2006-20/Employee-Attrition-Prediction"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>
              </div>
            </motion.article>

          </div>

          <div className="featured-footer">
            <Link to="/projects" className="about-preview-link">
              Explore All Projects
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* EXPERIENCE PREVIEW */}
      <section className="experience-preview">
        <div className="container">

          <motion.div
            className="experience-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">04 — EXPERIENCE & GROWTH</p>

            <h2>
              Learning through
              <span>Real-World Experience.</span>
            </h2>
          </motion.div>

          <div className="experience-preview-grid">

            <motion.article
              className="experience-preview-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="experience-type">INTERNSHIP</span>

              <h3>Research & Data Analyst Intern</h3>

              <p className="experience-company">
                Hyosene Battery Pvt. Ltd.
              </p>

              <p className="experience-date">
                JULY — SEPTEMBER 2026
              </p>

              <p className="experience-description">
                Exploring research data through scientific
                literature and synthetic datasets, working
                with text, numerical and morphological image data.
              </p>
            </motion.article>

            <motion.article
              className="experience-preview-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <span className="experience-type">LEADERSHIP</span>

              <h3>Management Head</h3>

              <p className="experience-company">
                Sathyabama XR Club
              </p>

              <p className="experience-date">
                CLUB LEADERSHIP
              </p>

              <p className="experience-description">
                Contributing to club management, team
                collaboration and activities centred around
                emerging extended reality technologies.
              </p>
            </motion.article>

          </div>

          <div className="experience-preview-footer">
            <Link to="/experience" className="about-preview-link">
              Explore My Experience
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS PREVIEW */}
      <section className="certifications-preview">
        <div className="container">

          <motion.div
            className="certifications-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">05 — CERTIFICATIONS</p>

            <h2>
              Knowledge in motion.
              <span>Growth in progress.</span>
            </h2>

            <p className="certifications-intro">
              A continuous commitment to learning, exploring
              emerging technologies and strengthening technical
              foundations.
            </p>
          </motion.div>

          <motion.div
            className="certification-feature"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="certification-symbol">IBM</div>

            <div className="certification-details">
              <span className="experience-type">FEATURED CERTIFICATION</span>

              <h3>Agentic AI</h3>

              <p>IBM</p>

              <span className="certification-note">
                Exploring intelligent agents and agentic AI concepts.
              </span>
            </div>

            <div className="certification-arrow">
              <ArrowUpRight size={25} />
            </div>
          </motion.div>

          <div className="certifications-footer">
            <Link to="/certifications" className="about-preview-link">
              Explore All Certifications
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* CONTACT INVITATION */}
      <section className="contact-invitation">
        <div className="container">

          <motion.div
            className="contact-invitation-content"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label">06 — THE NEXT CONNECTION</p>

            <h2>
              Let's Build
              <span>Something Meaningful.</span>
            </h2>

            <p>
              Have an opportunity, an idea or a vision worth
              exploring? I'd love to connect and discover
              what we can create together.
            </p>

            <Link to="/contact" className="contact-invitation-button">
              Start a Conversation
              <ArrowUpRight size={18} />
            </Link>

          </motion.div>

          <div className="contact-decoration">OA</div>

        </div>
      </section>


    </main>

  );
}

export default Home;
