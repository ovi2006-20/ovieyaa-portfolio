
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  Award,
  ExternalLink,
  Cloud,
  FlaskConical,
} from "lucide-react";

const certifications = [
  {
    title: "Building Agents with Agentic AI",
    provider: "IBM Career Education Program",
    category: "AGENTIC AI",
    date: "November 2026",
    image: "/certificates/ibm-building-agents-agentic-ai.png",
    featured: true,
    description:
      "Successfully completed a course focused on building agents and understanding Agentic AI concepts.",
    verification:
      "https://courses.ibmcep.cognitiveclass.ai/certificates/37534d2cf48f476e9f96f7ca5ec2a760",
  },
  {
    title: "Natural Language Processing",
    provider: "NPTEL · IIT Kharagpur",
    category: "NATURAL LANGUAGE PROCESSING",
    date: "July – October 2026",
    score: "52%",
    image: "/certificates/nptel-natural-language-processing.png",
    description:
      "A 12-week course exploring natural language processing concepts and computational approaches to language.",
  },
  {
    title: "Introduction to Machine Learning",
    provider: "NPTEL · IIT Kharagpur",
    category: "MACHINE LEARNING",
    date: "July – September 2025",
    score: "54%",
    image: "/certificates/nptel-introduction-machine-learning.png",
    description:
      "An 8-week course covering foundational machine learning concepts and techniques.",
  },
  {
    title: "Data Science with Python",
    provider: "Great Learning Academy",
    category: "DATA SCIENCE",
    date: "February 2025",
    image: "/certificates/great-learning-data-science-python.png",
    description:
      "An introduction to data science workflows and Python-based analysis.",
    verification: "https://www.mygreatlearning.com/certificate/BILLZIOT",
  },
  {
    title: "Machine Learning Onramp",
    provider: "MathWorks",
    category: "MACHINE LEARNING",
    date: "11 April 2025",
    image: "/certificates/mathworks-machine-learning-onramp.png",
    description:
      "Completed 100% of the self-paced Machine Learning Onramp training course.",
  },
  {
    title: "App Building Onramp",
    provider: "MathWorks",
    category: "APP DEVELOPMENT",
    date: "20 June 2026",
    image: "/certificates/mathworks-app-building-onramp.png",
    description:
      "Completed 100% of the self-paced App Building Onramp training course.",
  },
  {
    title: "C for Beginners",
    provider: "Great Learning Academy",
    category: "PROGRAMMING",
    date: "December 2024",
    image: "/certificates/great-learning-c-for-beginners.png",
    description:
      "A foundational course covering the basics of C programming.",
  },
];

const googleBadges = [
  {
    title: "Responsible AI: Applying AI Principles with Google Cloud",
    url: "https://www.skills.google/public_profiles/e7df06fe-b680-4b5a-bb85-3125dd6e66e2/badges/13516056",
  },
  {
    title: "Prompt Design in Vertex AI",
    url: "https://www.skills.google/public_profiles/e7df06fe-b680-4b5a-bb85-3125dd6e66e2/badges/13515986",
  },
  {
    title: "Introduction to Responsible AI",
    url: "https://www.skills.google/public_profiles/e7df06fe-b680-4b5a-bb85-3125dd6e66e2/badges/13505634",
  },
  {
    title: "Introduction to Large Language Models",
    url: "https://www.skills.google/public_profiles/e7df06fe-b680-4b5a-bb85-3125dd6e66e2/badges/13414683",
  },
  {
    title: "Introduction to Generative AI",
    url: "https://www.skills.google/public_profiles/e7df06fe-b680-4b5a-bb85-3125dd6e66e2/badges/13360376",
  },
];

const handsOnLabs = [
  "Design Prompts in Agent Platform",
  "Prompt Design in Agent Platform: Challenge Lab",
  "Getting Started with the Gemini API in Vertex AI",
  "Get Started with Vertex AI Studio",
  "Generative AI with Vertex AI: Prompt Design",
];

function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="certifications-page">
      <section className="certifications-hero">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          CONTINUOUS LEARNING
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Credentials & <span>Achievements.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          Every achievement represents a step towards deeper technical
          understanding, practical exploration and continuous growth.
        </motion.p>
      </section>

      {/* PROFESSIONAL CERTIFICATES */}
      <section className="certifications-section">
        <div className="certifications-section-heading">
          <p className="section-eyebrow">01 / PROFESSIONAL LEARNING</p>
          <h2>Certifications & Course Completions</h2>
          <p>Seven certificates from recognized learning platforms.</p>
        </div>

        <div className="certifications-grid">
          {certifications.map((item, index) => (
            <motion.article
              className={`certification-card ${
                item.featured ? "featured-certification" : ""
              }`}
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
            >
              <div className="certification-card-top">
                <span className="certification-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Award size={21} />
              </div>

              <p className="certification-category">{item.category}</p>
              <h3>{item.title}</h3>
              <p className="certification-provider">{item.provider}</p>
              <p className="certification-date">{item.date}</p>

              <button
                className="certification-explore"
                onClick={() => setSelected(item)}
              >
                View Certificate <ArrowUpRight size={16} />
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      {/* GOOGLE SKILLS BADGES */}
      <section className="google-learning-section">
        <div className="certifications-section-heading">
          <p className="section-eyebrow">02 / GOOGLE CLOUD SKILLS BOOST</p>
          <h2>Google Cloud Skill Badges</h2>
          <p>
            Digital achievements in Generative AI, prompt design and
            responsible AI.
          </p>
        </div>

        <div className="google-badges-grid">
          {googleBadges.map((badge, index) => (
            <motion.a
              className="google-badge-card"
              href={badge.url}
              target="_blank"
              rel="noopener noreferrer"
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
            >
              <div className="google-badge-icon">
                <Cloud size={25} />
              </div>

              <div className="google-badge-content">
                <span>GOOGLE CLOUD SKILLS BOOST</span>
                <h3>{badge.title}</h3>
                <p>
                  View verified badge <ExternalLink size={13} />
                </p>
              </div>

              <ArrowUpRight className="google-badge-arrow" size={19} />
            </motion.a>
          ))}
        </div>
      </section>

      {/* HANDS-ON LABS */}
      <section className="google-learning-section">
        <div className="certifications-section-heading">
          <p className="section-eyebrow">03 / PRACTICAL LEARNING</p>
          <h2>Hands-on Labs</h2>
          <p>
            Practical exercises completed through Google Cloud Skills Boost.
          </p>
        </div>

        <div className="hands-on-labs-grid">
          {handsOnLabs.map((lab, index) => (
            <motion.div
              className="hands-on-lab-card"
              key={lab}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <FlaskConical size={20} />
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{lab}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="certification-closing">
        <p className="section-eyebrow">ALWAYS LEARNING</p>
        <h2>
          Knowledge is not a destination.
          <span> It is an ongoing process.</span>
        </h2>
      </section>

      {/* CERTIFICATE PREVIEW */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="certification-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="certification-detail-modal"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="certification-detail-close"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
              >
                <X size={20} />
              </button>

              <p className="section-eyebrow">{selected.category}</p>
              <h2>{selected.title}</h2>
              <p className="certification-modal-provider">
                {selected.provider} · {selected.date}
              </p>

              <p className="certification-modal-description">
                {selected.description}
              </p>

              {selected.score && (
                <p className="certification-modal-score">
                  Consolidated score: {selected.score}
                </p>
              )}

              <img
                className="certificate-preview-image"
                src={selected.image}
                alt={`${selected.title} certificate`}
              />

              <a
                className="certificate-open-link"
                href={selected.image}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full-size certificate <ExternalLink size={15} />
              </a>

              {selected.verification && (
                <a
                  className="certificate-verification-link"
                  href={selected.verification}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify certificate <ArrowUpRight size={15} />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Certifications;

