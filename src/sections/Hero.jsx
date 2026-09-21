import Button from "../components/Button";

function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center px-6 py-20"
    >
      <div className="max-w-3xl">
        
        <h1 className="font-display text-5xl font-semibold tracking-tight text-zinc-100 sm:text-7xl">
          M. Haseeb Khan
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          I am a computer science student. I love to research how complex systems work. Python is my favourite programming language.  
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="#contact">Let&apos;s Connect</Button>
          <a
            href="#projects"
            className="text-sm font-medium uppercase tracking-[0.14em] text-zinc-400 transition hover:text-zinc-200"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;