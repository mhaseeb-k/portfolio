import SectionTitle from "../components/SectionTitle";

function About() {
  return (
    <section id="about" className="border-t border-zinc-800/70 px-6 py-20">
      <div className="mx-auto w-full max-w-5xl">
        <SectionTitle
          eyebrow="About"
          title="A developer with a minimal mindset."
          subtitle="I care about building products that feel simple, fast, and purposeful."
        />
        <div className="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
          <p>
            I am M. Haseeb Khan, a developer who enjoys turning ideas into polished web experiences.
            My approach blends clean architecture with elegant UI details.
          </p>
          <p>
            I focus on modern frontend technologies, responsive interfaces, and maintainable code so
            every project remains scalable and easy to evolve.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;