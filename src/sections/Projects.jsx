import SectionTitle from "../components/SectionTitle";

const projects = [
  {
    title: "Cryptarithmic Puzzles",
    description:
      "A puzzle-solving project focused on letter-digit substitution logic and algorithmic thinking.",
    link: "https://github.com/mhaseeb-k/cryptarithmic-puzzles",
    preview: "https://mhaseeb-k.github.io/cryptarithmic-puzzles/"
  },
  {
    title: "Marks Extension",
    description:
      "A browser extension project designed to streamline marks-related workflows with a practical interface.",
    link: "https://github.com/mhaseeb-k/marks-extension",
  },
];

function Projects() {
  return (
    <section id="projects" className="border-t border-zinc-800/70 px-6 py-20">
      <div className="mx-auto w-full max-w-5xl">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work"
          subtitle="A small collection of projects that reflect my problem-solving and product-building approach."
        />
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:-translate-y-1 hover:border-zinc-600 hover:shadow-lg hover:shadow-zinc-950/40"
            >
              <h3 className="font-display text-2xl text-zinc-100">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-zinc-500 hover:text-zinc-100"
                >
                  Open Repository
                  <span aria-hidden="true">↗</span>
                </a>
                {project.preview && (
                  <a
                    href={project.preview}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-zinc-500 hover:text-zinc-100"
                  >
                    Live Preview
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
