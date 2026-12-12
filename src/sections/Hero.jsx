function Hero() {
  return (
    <section id="hero" className="hero section-shell">
      <div className="hero-copy">
        <h1>
          Muhammad
          <br />
          <span>Haseeb.</span>
        </h1>
        <p className="hero-role">Software Engineer</p>
        <p className="hero-summary">
          I build practical software, connect AI to real workflows, and turn
          complex problems into reliable products.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="mailto:mhaseebk.work@gmail.com?subject=Book%20a%20meeting">
            Book a meeting
          </a>
          <a className="button button-secondary" href="#projects">Explore work</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="particle-glow" />
        {Array.from({ length: 22 }, (_, index) => (
          <span className={`particle particle-${index + 1}`} key={index} />
        ))}
      </div>
      <div className="hero-socials">
        <a href="https://github.com/mhaseeb-k/" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/mhaseebkhan2005/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </section>
  );
}

export default Hero;