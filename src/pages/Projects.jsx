
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  Code2,
  Layers3,
  BrainCircuit,
  Database,
  ShieldCheck,
  Activity,
  GitBranch,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "StatementIQ",
    subtitle: "Agentic AI-Based Personal Finance Analyzer",
    category: "AGENTIC AI · FINANCIAL INTELLIGENCE",
    description:
      "An intelligent financial analysis system powered by an autonomous, tool-using AI agent.",
    overview:
      "StatementIQ transforms bank and UPI statements into meaningful financial insights. Its agent coordinates specialized Python tools to categorize transactions, identify recurring payments, detect anomalies and answer financial questions in natural language.",
    problem:
      "Bank statements contain large volumes of cryptic transaction descriptions. Understanding spending patterns, remembering subscriptions and identifying unusual charges can become difficult.",
    approach:
      "A multi-step agent architecture that selects specialized tools, executes them and interprets their results. Python performs all numerical calculations, while the language model handles tool selection and natural-language responses.",
    technologies: [
      "Python",
      "Streamlit",
      "Agentic AI",
      "Claude",
      "Pandas",
      "CSV / Excel / PDF",
    ],
    highlights: [
      "Multi-format bank and UPI statement parsing",
      "Transaction categorization across 13 categories",
      "Recurring payment and subscription detection",
      "Anomaly detection for duplicate and unusual charges",
      "Natural-language financial queries",
      "Low-confidence transaction review",
      "Transparent agent tool-execution panel",
    ],
    engineering: [
      {
        title: "Agent orchestration",
        description:
          "The agent selects tools dynamically and can continue its workflow for up to six steps.",
        icon: BrainCircuit,
      },
      {
        title: "Numerical safeguards",
        description:
          "A number guard rejects answers containing numbers that were not returned by the tools.",
        icon: ShieldCheck,
      },
      {
        title: "Offline capability",
        description:
          "The analysis tools operate without an API key. AI mode is optional.",
        icon: Activity,
      },
      {
        title: "Modular architecture",
        description:
          "Model communication is centralized in llm.py, making model replacement easier.",
        icon: Layers3,
      },
    ],
    metrics: [
      { value: "92%", label: "AI-assisted holdout categorization" },
      { value: "20/20", label: "Correct query answers in evaluation" },
      { value: "6/6", label: "Agent tool-selection tests passed" },
    ],
    evaluationNote:
      "Evaluation used synthetic data and small test sets. The 92% result refers to AI-assisted categorization of 25 unseen merchants, compared with 36% for rules alone. These results do not guarantee real-world performance.",
    github:
      "https://github.com/ovi2006-20/StatementIQ-Financial-AI",
  },
  {
    number: "02",
    title: "FindIt",
    subtitle: "Campus Lost & Found Hub",
    category: "FULL-STACK · MERN DEVELOPMENT",
    description:
      "A campus lost-and-found platform connecting people through intelligent item matching.",
    overview:
      "FindIt is a full-stack platform that helps people report, discover and recover lost belongings. It combines a searchable item directory, a custom smart-matching engine, secure claims and an administrative analytics dashboard.",
    problem:
      "Lost-and-found information on busy campuses is often scattered across messages and informal channels, making it difficult to locate items and coordinate their recovery.",
    approach:
      "A centralized MERN application where users can report lost or found items, receive potential match notifications and complete a structured ownership-claim and recovery process.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "JWT",
      "Recharts",
    ],
    highlights: [
      "Lost and found item reporting with image uploads",
      "Search, filters, sorting and pagination",
      "Smart matching with individual criterion scores",
      "Secure ownership claims and recovery records",
      "Notifications and personal user dashboards",
      "Role-based administrator dashboard",
      "Analytics for reports, categories and recoveries",
    ],
    engineering: [
      {
        title: "Custom matching algorithm",
        description:
          "Scores potential matches using category, colour, location, date proximity and shared keywords.",
        icon: BrainCircuit,
      },
      {
        title: "Authentication and security",
        description:
          "JWT authentication, bcrypt password hashing and role-based access control.",
        icon: ShieldCheck,
      },
      {
        title: "Recovery workflow",
        description:
          "Structured claim submission, approval, rejection and recovery record creation.",
        icon: GitBranch,
      },
      {
        title: "Administrative analytics",
        description:
          "Dashboard visualizations for reports, categories, claims and recovery activity.",
        icon: Activity,
      },
    ],
    metrics: [
      { value: "100", label: "Maximum match score" },
      { value: "60+", label: "Score for match notifications" },
      { value: "40+", label: "Score for displayed smart matches" },
    ],
    evaluationNote:
      "Matching scores are calculated from the application's defined criteria. They represent algorithmic similarity scores, not measured real-world recovery accuracy.",
    github:
      "https://github.com/ovi2006-20/Lost-and-Found-MERN",
  },
  {
    number: "03",
    title: "ATTRISENSE AI",
    subtitle: "Employee Intelligence Platform",
    category: "MACHINE LEARNING · EXPLAINABLE AI",
    description:
      "An employee attrition risk assessment platform with interpretable machine-learning predictions.",
    overview:
      "ATTRISENSE AI integrates a pre-trained scikit-learn pipeline into a Flask application to assess employee attrition risk. It combines structured employee-data validation, predictive scoring and feature-level explanations.",
    problem:
      "Employee attrition is an important organizational challenge. A prediction alone provides limited insight unless the factors influencing the model's output can also be understood.",
    approach:
      "A Flask-powered application that loads an existing Logistic Regression pipeline, validates 30 employee attributes, calculates attrition probabilities and explains the strongest feature contributions.",
    technologies: [
      "Python",
      "Flask",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Joblib",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    highlights: [
      "30 validated employee input features",
      "23 numerical and 7 categorical attributes",
      "Three-level attrition risk classification",
      "Individual prediction explanations",
      "Top eight feature contributions",
      "Optional historical workforce analytics",
      "Model information extracted from the trained pipeline",
    ],
    engineering: [
      {
        title: "Machine-learning pipeline",
        description:
          "Integrates StandardScaler, OneHotEncoder and Logistic Regression through a pre-trained pipeline.",
        icon: BrainCircuit,
      },
      {
        title: "Input validation",
        description:
          "Validates numeric ranges, required fields and categorical values before prediction.",
        icon: ShieldCheck,
      },
      {
        title: "Model explainability",
        description:
          "Calculates feature contributions from transformed inputs and Logistic Regression coefficients.",
        icon: Activity,
      },
      {
        title: "Workforce analytics",
        description:
          "Calculates dataset statistics and model-scored risk distributions when an HR dataset is available.",
        icon: Database,
      },
    ],
    metrics: [
      { value: "30", label: "Employee input features" },
      { value: "51", label: "Encoded model features" },
      { value: "08", label: "Largest contributions displayed" },
    ],
    evaluationNote:
      "The application integrates a pre-trained model trained on 1,176 rows. The project README does not provide an independent test accuracy or F1 score, so no predictive-performance claim is made here.",
    github:
      "https://github.com/ovi2006-20/Employee-Attrition-Prediction",
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="projects-page">

      {/* HERO */}

      <section className="projects-hero">
        <div className="container">
          <p className="section-label">SELECTED WORK — 03</p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ideas into.
            <span>Intelligent Solutions.</span>
          </motion.h1>

          <p>
            A collection of projects exploring agentic AI,
            machine learning and full-stack engineering.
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
                  delay: index * 0.15,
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
                  Explore Case Study
                  <ArrowUpRight size={18} />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY MODAL */}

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
              className="project-detail-modal project-case-study"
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

              {/* CASE STUDY HEADER */}

              <div className="case-study-header">
                <p className="section-label">
                  CASE STUDY — {selectedProject.number}
                </p>

                <span className="project-category">
                  {selectedProject.category}
                </span>

                <h2>{selectedProject.title}</h2>

                <p className="case-study-subtitle">
                  {selectedProject.subtitle}
                </p>

                <p className="project-detail-description">
                  {selectedProject.overview}
                </p>
              </div>

              {/* PROJECT METRICS */}

              <div className="case-study-metrics">
                {selectedProject.metrics.map((metric) => (
                  <div
                    className="case-study-metric"
                    key={metric.label}
                  >
                    <h3>{metric.value}</h3>
                    <p>{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* PROBLEM */}

              <div className="project-detail-section">
                <span className="case-study-index">01</span>
                <h3>THE CHALLENGE</h3>
                <p>{selectedProject.problem}</p>
              </div>

              {/* APPROACH */}

              <div className="project-detail-section">
                <span className="case-study-index">02</span>
                <h3>THE APPROACH</h3>
                <p>{selectedProject.approach}</p>
              </div>

              {/* FEATURES */}

              <div className="project-detail-section">
                <span className="case-study-index">03</span>
                <h3>KEY CAPABILITIES</h3>

                <div className="case-study-feature-list">
                  {selectedProject.highlights.map((item) => (
                    <div key={item} className="case-study-feature">
                      <Sparkles size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ENGINEERING */}

              <div className="project-detail-section">
                <span className="case-study-index">04</span>
                <h3>ENGINEERING HIGHLIGHTS</h3>

                <div className="case-study-engineering">
                  {selectedProject.engineering.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        className="case-study-engineering-card"
                        key={item.title}
                      >
                        <Icon size={21} />
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TECHNOLOGIES */}

              <div className="project-detail-section">
                <span className="case-study-index">05</span>
                <h3>TECHNOLOGY STACK</h3>

                <div className="project-tech-list">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              {/* EVALUATION */}

              <div className="project-detail-section case-study-evaluation">
                <span className="case-study-index">06</span>
                <h3>EVALUATION & NOTES</h3>
                <p>{selectedProject.evaluationNote}</p>
              </div>

              {/* GITHUB */}

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
              >
                <Code2 size={19} />
                Explore Source Code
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
