function HeroSection() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <p className="eyebrow">Entry-Level Software Developer</p>
        <h1>Kadavanti Hari</h1>
        <p className="hero-intro">
          B.Tech CSE 2028 student from Andhra Pradesh, India, with strong
          foundations in programming, web development, and practical project
          implementation.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View Projects
          </a>
          <a className="btn btn-secondary" href="#contact">
            Hire Me
          </a>
        </div>
      </div>
      <div className="hero-card" aria-hidden="true">
        <p>Open to entry-level software roles and internship opportunities.</p>
      </div>
    </section>
  );
}

export default HeroSection;
