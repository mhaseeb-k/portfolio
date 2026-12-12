function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer-inner">
        <p>© {new Date().getFullYear()} Muhammad Haseeb</p>
        <div>
          <a href="https://github.com/mhaseeb-k/" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/mhaseebkhan2005/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#hero">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;