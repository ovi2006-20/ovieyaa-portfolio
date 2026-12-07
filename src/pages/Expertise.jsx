
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

const expertiseAreas = [
  {
    number: "01",
    title: "Artificial Intelligence",
    subtitle: "Intelligence through computation",
    description:
      "Exploring intelligent systems that learn from data, recognize patterns and support informed decision-making.",
    topics: [
      "Artificial Intelligence",
      "Machine Learning",
      "Supervised Learning",
      "Unsupervised Learning",
      "Predictive Modelling"
    ],
    tools: ["Python", "Scikit-learn", "NumPy", "Pandas"]
  },
  {
    number: "02",
    title: "Data & Model Development",
    subtitle: "From raw data to trained models",
    description:
      "Working through the machine learning development process, from preparing datasets to training and evaluating models.",
    topics: [
      "Data Preprocessing",
      "Data Cleaning",
      "Feature Preparation",
      "Model Training",
      "Model Evaluation",
      "Accuracy and F1 Score"
    ],
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn"]
  },
  {
    number: "03",
    title: "Deep Learning",
    subtitle: "Learning through neural networks",
    description:
      "Exploring neural network architectures and their applications in learning complex patterns from data.",
    topics: [
      "Neural Networks",
      "Convolutional Neural Networks",
      "Recurrent Neural Networks",
      "Deep Learning Concepts",
      "Natural Language Processing"
    ],
    tools: ["TensorFlow", "PyTorch", "Google Colab"]
  },
  {
    number: "04",
    title: "Agentic AI",
    subtitle: "Building intelligent workflows",
    description:
      "Exploring agentic AI concepts and intelligent workflows through practical project development.",
    topics: [
      "Agentic AI Concepts",
      "AI Agents",
      "Intelligent Workflows",
      "Task-Oriented Automation"
    ],
    tools: ["Python", "StatementIQ"]
  },
  {
    number: "05",
    title: "Extended Reality",
    subtitle: "Exploring immersive experiences",
    description:
      "Understanding immersive technologies and the ways digital environments can interact with the physical world.",
    topics: [
      "Extended Reality",
      "Virtual Reality",
      "Augmented Reality",
      "Mixed Reality",
      "Immersive Experiences"
    ],
    tools: ["Unity", "XR"]
  }
];

function Expertise() {
  const [selectedArea, setSelectedArea] = useState(null);

  return (
    <main className="expertise-page">

      <section className="expertise-hero">
        <div className="container">

          <p className="section-label">EXPERTISE — 01</p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Knowledge.
            <span>Applied with Purpose.</span>
          </motion.h1>

          <p className="expertise-intro">
            My technical interests span intelligent systems,
            machine learning, deep learning, agentic AI and
            immersive technologies.
          </p>

        </div>
      </section>

      <section className="expertise-areas">
        <div className="container">

          <p className="section-label">02 — SPECIALIZATION AREAS</p>

          <div className="expertise-grid">

            {expertiseAreas.map((area, index) => (
              <motion.button
                key={area.number}
                className="expertise-card"
                onClick={() => setSelectedArea(area)}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <span className="expertise-number">
                  {area.number}
                </span>

                <span className="expertise-card-content">
                  <span className="expertise-card-title">
                    {area.title}
                  </span>

                  <span className="expertise-card-subtitle">
                    {area.subtitle}
                  </span>
                </span>

                <ArrowUpRight size={22} />
              </motion.button>
            ))}

          </div>
        </div>
      </section>

      {/* EXPERTISE DETAILS OVERLAY */}
      <AnimatePresence>
        {selectedArea && (
          <motion.div
            className="expertise-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArea(null)}
          >
            <motion.div
              className="expertise-modal"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >

              <button
                className="expertise-close"
                onClick={() => setSelectedArea(null)}
                aria-label="Close details"
              >
                <X size={22} />
              </button>

              <p className="section-label">
                SPECIALIZATION — {selectedArea.number}
              </p>

              <h2>{selectedArea.title}</h2>

              <p className="expertise-modal-subtitle">
                {selectedArea.subtitle}
              </p>

              <p className="expertise-modal-description">
                {selectedArea.description}
              </p>

              <div className="expertise-modal-section">
                <h3>AREAS OF KNOWLEDGE</h3>

                <div className="expertise-tags">
                  {selectedArea.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>

              <div className="expertise-modal-section">
                <h3>TOOLS & TECHNOLOGIES</h3>

                <div className="expertise-tags">
                  {selectedArea.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TECHNICAL TOOLKIT */}
      <section className="technical-toolkit">
        <div className="container">

          <p className="section-label">03 — TECHNICAL TOOLKIT</p>

          <h2>
            Technologies I
            <span>work with.</span>
          </h2>

          <div className="toolkit-grid">

            <div className="toolkit-category">
              <h3>PROGRAMMING LANGUAGES</h3>
              <p>Python</p>
              <p>Java</p>
              <p>C</p>
              <p>HTML & CSS</p>
            </div>

            <div className="toolkit-category">
              <h3>LIBRARIES & FRAMEWORKS</h3>
              <p>PyTorch</p>
              <p>TensorFlow</p>
              <p>Scikit-learn</p>
              <p>Pandas & NumPy</p>
              <p>React</p>
              <p>Node.js & Express.js</p>
            </div>

            <div className="toolkit-category">
              <h3>TOOLS & PLATFORMS</h3>
              <p>Git & GitHub</p>
              <p>VS Code</p>
              <p>Google Colab</p>
              <p>Kaggle</p>
              <p>Unity</p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Expertise;

