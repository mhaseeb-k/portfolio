const navItems = [
  { label: "Hobbies", href: "#hobbies" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
  { label: "Dashboard", href: "/dashboard"},
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <a href="#hero" className="font-display text-sm font-semibold tracking-[0.2em] text-zinc-100">
          M H K
        </a>
        <ul className="flex items-center gap-5">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400 transition hover:text-zinc-200"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;