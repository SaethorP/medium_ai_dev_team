export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">
            L
          </span>
          Lumen
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <li><a href="#features" className="hover:text-slate-900">Features</a></li>
          <li><a href="#pricing" className="hover:text-slate-900">Pricing</a></li>
          <li><a href="#" className="hover:text-slate-900">Docs</a></li>
        </ul>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block">
            Sign in
          </a>
          <a
            href="#pricing"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
          >
            Get started
          </a>
        </div>
      </nav>
    </header>
  )
}
