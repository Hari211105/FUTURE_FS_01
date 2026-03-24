function HeroSection() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <p className="eyebrow">Full Stack Web Developer</p>
        <h1>Alex Carter</h1>
        <p className="hero-intro">
          I build performant, user-first web applications with React, Node.js, and
          MongoDB. I enjoy turning complex problems into clean, scalable products.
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
        <p>Currently available for internship and freelance opportunities.</p>
      </div>
    </section>
  );
}

export default HeroSection;
