import SectionTitle from "../components/SectionTitle";

const skills = [
  {
    name: "JavaScript",
    icon: "JS",
  },
  {
    name: "React",
    icon: "⚛",
  },
  {
    name: "Tailwind CSS",
    icon: "TW",
  },
  {
    name: "HTML5",
    icon: "</>",
  },
  {
    name: "CSS3",
    icon: "#",
  },
  {
    name: "Responsive Design",
    icon: "↔",
  },
  {
    name: "Git & GitHub",
    icon: "Git",
  },
  {
    name: "REST APIs",
    icon: "{}",
  },
];

function Skills() {
  return (
    <section id="skills" className="border-t border-zinc-800/70 px-6 py-20">
      <div className="mx-auto w-full max-w-5xl">
        <SectionTitle
          eyebrow="Skills"
          title="Tools I use"
          subtitle="A focused stack for building reliable and modern web interfaces."
        />
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-lg border border-zinc-700/70 bg-zinc-900/60 px-4 py-4 text-center text-sm text-zinc-300"
            >
              <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-600 text-xs font-semibold text-zinc-200">
                {skill.icon}
              </div>
              <p className="text-xs leading-relaxed sm:text-sm">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;