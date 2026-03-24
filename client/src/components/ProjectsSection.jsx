const projects = [
  {
    title: "TaskFlow SaaS",
    description: "A productivity app with Kanban boards, team spaces, and analytics.",
    live: "https://example.com/taskflow",
    source: "https://github.com/example/taskflow"
  },
  {
    title: "ShopPulse",
    description: "E-commerce analytics dashboard with conversion and sales insights.",
    live: "https://example.com/shoppulse",
    source: "https://github.com/example/shoppulse"
  },
  {
    title: "FitHub",
    description: "Community fitness platform with routines and progress tracking.",
    live: "https://example.com/fithub",
    source: "https://github.com/example/fithub"
  }
];

function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="card-actions">
              <a href={project.live} target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href={project.source} target="_blank" rel="noreferrer">
                Source Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
