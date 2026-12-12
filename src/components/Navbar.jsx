const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function Navbar({ theme, onThemeChange }) {
  const isDark = theme === "dark";

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Primary navigation">
        <a href="#hero" className="brand" aria-label="Muhammad Haseeb, back to top">
          <span>MH</span>
          <strong>MUHAMMAD HASEEB</strong>
        </a>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <label className="theme-toggle" htmlFor="theme-switch">
          <input
            id="theme-switch"
            className="theme-switch-input"
            type="checkbox"
            role="switch"
            aria-label="Use light theme"
            checked={!isDark}
            onChange={(event) => onThemeChange(event.target.checked ? "light" : "dark")}
          />
          <span className="theme-switch-track" aria-hidden="true">
            <span className="theme-switch-thumb" />
          </span>
        </label>
      </nav>
    </header>
  );
}

export default Navbar;