const projects = [
  {
    title: "Cryptarithmic Puzzles",
    type: "Puzzle Engine",
    description: "An algorithmic puzzle solver with a clean, interactive interface.",
    link: "https://github.com/mhaseeb-k/cryptarithmic-puzzles",
    demo: "https://mhaseeb-k.github.io/cryptarithmic-puzzles/",
    accent: "violet",
    visual: "puzzle",
  },
  {
    title: "Marks Extension",
    type: "Browser Extension",
    description: "A focused browser tool that simplifies marks-related workflows.",
    link: "https://github.com/mhaseeb-k/marks-extension",
    demo: "https://github.com/mhaseeb-k/marks-extension",
    accent: "amber",
    visual: "extension",
  },
  {
    title: "FlowDesk",
    type: "SaaS Dashboard",
    description: "A responsive operations dashboard for modern team workflows.",
    link: "https://github.com/mhaseeb-k/",
    demo: "https://github.com/mhaseeb-k/",
    accent: "cyan",
    visual: "dashboard",
  },
  {
    title: "AskPilot",
    type: "AI Workflow",
    description: "An AI-powered assistant for fast, context-aware decisions.",
    link: "https://github.com/mhaseeb-k/",
    demo: "https://github.com/mhaseeb-k/",
    accent: "green",
    visual: "ai",
  },
  {
    title: "CloudLedger",
    type: "Data Platform",
    description: "A data-first platform with clear analytics and reporting.",
    link: "https://github.com/mhaseeb-k/",
    demo: "https://github.com/mhaseeb-k/",
    accent: "rose",
    visual: "ledger",
  },
];

function ProjectVisual({ type, accent }) {
  return (
    <div className={`project-preview preview-${type} accent-${accent}`} aria-hidden="true">
      <div className="preview-bar">
        <i /><i /><i />
        <span />
      </div>
      {type === "puzzle" && (
        <div className="puzzle-preview">
          <div className="puzzle-grid">
            {"SENDMOREMONEY".split("").map((letter, index) => <b key={`${letter}-${index}`}>{letter}</b>)}
          </div>
          <div className="puzzle-result">MONEY <strong>10652</strong></div>
        </div>
      )}
      {type === "extension" && (
        <div className="extension-preview">
          <div className="extension-mark">M</div>
          <div><b>Marks Extension</b><span>Ready to organize</span></div>
          <button>Open</button>
        </div>
      )}
      {type === "dashboard" && (
        <div className="dashboard-preview">
          <aside /><div><b>Weekly overview</b><span /><span /><span /></div>
        </div>
      )}
      {type === "ai" && (
        <div className="ai-preview">
          <div className="ai-orb">✦</div>
          <p>How can I help?</p>
          <span>Ask anything...</span>
        </div>
      )}
      {type === "ledger" && (
        <div className="ledger-preview">
          <div className="ledger-chart"><i /><i /><i /><i /><i /><i /></div>
          <div className="ledger-stat"><b>$84.2K</b><span>Revenue</span></div>
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-shell projects-section">
      <div className="section-heading">
        <p className="eyebrow"><span /> Selected work</p>
        <h2>Built to solve.<br /><em>Designed to last.</em></h2>
        <p>Real products, thoughtful interfaces, and useful systems.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className={`project-card project-${index + 1}`} key={project.title}>
            <ProjectVisual type={project.visual} accent={project.accent} />
            <div className="project-content">
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                <a href={project.demo} target="_blank" rel="noreferrer">Live demo <span>↗</span></a>
                <a href={project.link} target="_blank" rel="noreferrer">Code <span>↗</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
