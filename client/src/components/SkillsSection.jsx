const skills = [
  { name: "Python", level: 85 },
  { name: "JavaScript", level: 86 },
  { name: "Java", level: 78 },
  { name: "C++", level: 74 },
  { name: "HTML", level: 90 },
  { name: "CSS", level: 88 },
  { name: "React", level: 84 },
  { name: "Node.js", level: 80 },
  { name: "Express.js", level: 78 },
  { name: "Git", level: 82 }
];

const TILT_MAX = 5;

const handleCardMove = (event) => {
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

const resetCardTilt = (event) => {
  const card = event.currentTarget;
  card.style.setProperty("--tilt-x", "0deg");
  card.style.setProperty("--tilt-y", "0deg");
};

function SkillsSection() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skill-grid">
        {skills.map((skill) => (
          <article
            key={skill.name}
            className="skill-card"
            onMouseMove={handleCardMove}
            onMouseLeave={resetCardTilt}
          >
            <header>
              <h3>{skill.name}</h3>
              <span>{skill.level}%</span>
            </header>
            <div className="progress-track" role="progressbar" aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100">
              <div className="progress-fill" style={{ width: `${skill.level}%` }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
