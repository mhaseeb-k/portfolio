function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-shell contact-inner">
        <p className="eyebrow"><span /> Start a conversation</p>
        <h2>Have a problem?<br /><em>Let&apos;s solve it.</em></h2>
        <p>I understand the problem, shape the solution, and help make it real.</p>
        <div className="contact-actions">
          <a className="button button-primary" href="mailto:mhaseebk.work@gmail.com?subject=Book%20a%20meeting">
            Book a meeting
          </a>
          <a className="button button-secondary" href="mailto:mhaseebk.work@gmail.com">
            Send an email
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;