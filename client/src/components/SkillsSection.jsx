const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript (ES6+)", level: 88 },
  { name: "Node.js + Express", level: 82 },
  { name: "MongoDB", level: 80 },
  { name: "Responsive CSS", level: 92 },
  { name: "Git & GitHub", level: 86 }
];

function SkillsSection() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skill-grid">
        {skills.map((skill) => (
          <article key={skill.name} className="skill-card">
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
