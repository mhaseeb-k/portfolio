const skills = [
  { number: "01", title: "Full-stack development", detail: "MERN stack, REST APIs, and responsive interfaces." },
  { number: "02", title: "AI integration", detail: "Practical AI features embedded into real workflows." },
  { number: "03", title: "Database engineering", detail: "SQL, MongoDB, data modeling, and reliable access." },
  { number: "04", title: "Cloud & DevOps", detail: "Deployment, automation, and production-ready systems." },
];

function Skills() {
  return (
    <section id="skills" className="section-shell skills-section">
      <div className="section-heading skills-heading">
        <p className="eyebrow"><span /> Capabilities</p>
        <h2>From idea to<br /><em>production.</em></h2>
      </div>
      <div className="skill-list">
          {skills.map((skill) => (
            <article className="skill-row" key={skill.number}>
              <span>{skill.number}</span>
              <h3>{skill.title}</h3>
              <p>{skill.detail}</p>
              <b aria-hidden="true">↗</b>
            </article>
          ))}
      </div>
    </section>
  );
}

export default Skills;