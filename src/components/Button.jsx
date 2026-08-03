function Button({ children, href, type = "button", className = "" }) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md border border-zinc-600/70 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium tracking-wide text-zinc-100 transition hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400/50";

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={`${baseClasses} ${className}`}>
      {children}
    </button>
  );
}

export default Button;