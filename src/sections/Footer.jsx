function Footer() {
  return (
    <footer className="border-t border-zinc-800/70 px-6 py-8">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} M. Haseeb Khan</p>
        <a href="#hero" className="uppercase tracking-[0.14em] text-zinc-400 transition hover:text-zinc-200">
          Back to Top
        </a>
      </div>
    </footer>
  );
}

export default Footer;