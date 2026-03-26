function ResumeSection() {
  return (
    <section id="resume" className="section resume">
      <h2>Resume</h2>
      <p>
        View my resume for education, core skills, project highlights, and
        achievements as an entry-level software developer.
      </p>
      <div className="resume-actions">
        <a className="btn btn-primary" href="/resume.txt" download>
          Download Resume (TXT)
        </a>
        <a className="btn btn-secondary" href="/resume.txt" target="_blank" rel="noreferrer">
          View Resume
        </a>
      </div>
    </section>
  );
}

export default ResumeSection;
