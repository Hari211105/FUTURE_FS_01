function ResumeSection() {
  return (
    <section id="resume" className="section resume">
      <h2>Resume</h2>
      <p>
        Download my latest resume for details about projects, education, and
        technical experience.
      </p>
      <div className="resume-actions">
        <a className="btn btn-primary" href="/resume.txt" download>
          Download Resume
        </a>
        <a className="btn btn-secondary" href="/resume.txt" target="_blank" rel="noreferrer">
          View Resume
        </a>
      </div>
    </section>
  );
}

export default ResumeSection;
