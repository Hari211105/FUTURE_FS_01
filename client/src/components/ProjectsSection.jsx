const projects = [
  {
    title: "Gesture Recognition System",
    description:
      "Developed a touch-free control system that recognizes hand gestures and maps them to actions using Python, OpenCV, and machine learning concepts.",
    live: "https://github.com/Hari211105/Gesture-Recognition-System",
    source: "https://github.com/Hari211105/Gesture-Recognition-System"
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Full-stack portfolio website with responsive React frontend and Express backend API for contact messages. Features dynamic animations, scroll reveals, and professional design.",
    live: "https://github.com/Hari211105/FUTURE_FS_01",
    source: "https://github.com/Hari211105/FUTURE_FS_01"
  },
  {
    title: "Client Lead Management System (CRM)",
    description:
      "Full-stack CRM with JWT authentication, lead management, follow-up notes, filtering, and search capabilities. Built with React frontend and Node.js/MongoDB backend.",
    live: "https://github.com/Hari211105/FUTURE_FS_02",
    source: "https://github.com/Hari211105/FUTURE_FS_02"
  },
  {
    title: "Local Business Website",
    description:
      "Modern, responsive business website template designed for salons, restaurants, and service businesses. Features mobile-first design, SEO optimization, and strong call-to-actions.",
    live: "https://github.com/Hari211105/FUTURE_FS_03",
    source: "https://github.com/Hari211105/FUTURE_FS_03"
  }
];

const TILT_MAX = 3;

const handleProjectMove = (event) => {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const px = x / rect.width;
  const py = y / rect.height;

  const rotateY = (px - 0.5) * (TILT_MAX * 2);
  const rotateX = (0.5 - py) * (TILT_MAX * 2);

  card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
  card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
};

const resetProjectTilt = (event) => {
  const card = event.currentTarget;
  card.style.setProperty("--tilt-x", "0deg");
  card.style.setProperty("--tilt-y", "0deg");
};

function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article
            key={project.title}
            className="project-card"
            onMouseMove={handleProjectMove}
            onMouseLeave={resetProjectTilt}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="card-actions">
              <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                View Project
              </a>
              <a href={project.source} target="_blank" rel="noreferrer" className="btn btn-secondary">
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
