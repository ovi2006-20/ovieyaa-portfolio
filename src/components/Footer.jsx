
import { Link } from "react-router-dom";
import { Code2, Network, Mail, ArrowUp } from "lucide-react";
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-monogram">OA</Link>

            <h3>OVIEYAA AGORAMURTHI</h3>

            <p>AI & MACHINE LEARNING ENGINEER</p>

            <span>Where Intelligence Meets Innovation.</span>
          </div>

          <div className="footer-links">
            <h4>EXPLORE</h4>
            <Link to="/about">About</Link>
            <Link to="/expertise">Expertise</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/certifications">Certifications</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-connect">
            <h4>CONNECT</h4>

            <a href="mailto:ovieyaaa@gmail.com">
              <Mail size={17} />
              Email
            </a>

            <a
              href="https://github.com/ovi2006-20"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ovieyaa-agoramurthi-909b9a325/"
              target="_blank"
              rel="noreferrer"
            >
             <Network size={17} />
              LinkedIn
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Ovieyaa Agoramurthi. All rights reserved.</p>
          <p>Designed with intention. Built with purpose.</p>
        </div>

      </div>

      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp size={19} />
      </button>
    </footer>
  );
}

export default Footer;
