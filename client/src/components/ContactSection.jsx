import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const initialState = {
  name: "",
  email: "",
  message: ""
};

function ContactSection() {
  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send message.");
      }

      setFeedback({ type: "success", message: "Message sent successfully." });
      setFormData(initialState);
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Something went wrong. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <h2>Contact</h2>
      <p className="contact-lead">
        Have an internship role, project idea, or collaboration opportunity?
        Share a few details and I will get back to you soon.
      </p>
      <div className="contact-grid">
        <article className="contact-card">
          <h3>Let&apos;s Connect</h3>
          <p>Available for internships, entry-level roles, and collaborations.</p>
          <div className="contact-actions">
            <a className="btn btn-secondary" href="mailto:kadavanti.hari2989@gmail.com">
              Email Me
            </a>
            <a className="btn btn-secondary" href="tel:8885778941">
              Call Me
            </a>
          </div>
          <ul className="contact-meta">
            <li>
              <span>Phone</span>
              <a href="tel:8885778941">8885778941</a>
            </li>
            <li>
              <span>Email</span>
              <a href="mailto:kadavanti.hari2989@gmail.com">kadavanti.hari2989@gmail.com</a>
            </li>
            <li>
              <span>GitHub</span>
              <a href="https://github.com/Hari211105" target="_blank" rel="noreferrer">
                Hari211105
              </a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href="https://linkedin.com/in/hari-kadavanti-93011834b" target="_blank" rel="noreferrer">
                hari-kadavanti-93011834b
              </a>
            </li>
          </ul>
          <ul className="contact-highlights">
            <li>Fast response for internship opportunities</li>
            <li>Open to frontend and full-stack projects</li>
            <li>Comfortable with remote team collaboration</li>
          </ul>
        </article>

        <form
          className="contact-form contact-card"
          onSubmit={handleSubmit}
          noValidate
        >
          <h3>Send a Message</h3>
          <p className="form-note">Please include role details, project scope, or timeline.</p>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            required
            minLength={2}
            value={formData.name}
            onChange={handleChange}
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="your.email@example.com"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message..."
            required
            minLength={10}
            value={formData.message}
            onChange={handleChange}
          />

          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          {feedback.message ? (
            <p className={`form-feedback ${feedback.type}`}>{feedback.message}</p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
