
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Mail,
  Code2,
  Network,
  Send,
} from "lucide-react";

const contactLinks = [
  {
    label: "EMAIL",
    value: "ovieyaaa@gmail.com",
    href: "mailto:ovieyaaa@gmail.com",
    icon: Mail,
  },
  {
    label: "LINKEDIN",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/ovieyaa-agoramurthi-909b9a325/",
    icon: Network,
  },
  {
    label: "GITHUB",
    value: "Explore my work",
    href: "https://github.com/ovi2006-20",
    icon: Code2,
  },
];

function Contact() {
  
const handleSubmit = async (event) => {
  event.preventDefault();

  const form = event.currentTarget;

  try {
    await emailjs.sendForm(
      "service_8irlgz6",
      "template_zdok4kn",
      form,
      "E1TfVwIB4oZzS5OSF"
    );

    alert("Message sent successfully! Thank you for reaching out.");
    form.reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    alert("Message could not be sent. Please try again.");
  }
};


  return (
    <main className="contact-page">
      <section className="contact-hero">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          GET IN TOUCH
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Let's Build Something <span>Meaningful.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          Have an opportunity, an idea, or a project in mind?
          I'd be glad to connect and explore what we can create together.
        </motion.p>
      </section>

      <section className="contact-content">
        <motion.div
          className="contact-information"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-eyebrow">LET'S CONNECT</p>
          <h2>Every meaningful collaboration starts with a conversation.</h2>

          <p className="contact-description">
            Whether it's technology, research, collaboration or an
            interesting opportunity, feel free to reach out.
          </p>

          <div className="contact-links">
            {contactLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  className="contact-link-card"
                  href={item.href}
                  target={item.label === "EMAIL" ? undefined : "_blank"}
                  rel="noreferrer"
                  key={item.label}
                >
                  <span className="contact-link-icon">
                    <Icon size={20} />
                  </span>

                  <span className="contact-link-text">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </span>

                  <ArrowUpRight size={18} />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="contact-form-heading">
            <p className="section-eyebrow">SEND A MESSAGE</p>
            <h2>Start a Conversation.</h2>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell me a little about it..."
                required
              />
            </div>

            <button className="contact-submit" type="submit">
              Send Message <Send size={17} />
            </button>

            <p className="contact-form-note">
              Your message will be delivered directly to my inbox once
              the email service is configured.
            </p>
          </form>
        </motion.div>
      </section>

      <section className="contact-closing">
        <p>THINK. BUILD. ITERATE.</p>
        <h2>Let's create something that matters.</h2>
      </section>
    </main>
  );
}

export default Contact;
