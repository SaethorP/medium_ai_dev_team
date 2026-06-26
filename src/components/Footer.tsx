export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <span className="grid h-6 w-6 place-items-center rounded bg-indigo-600 text-xs text-white">
            L
          </span>
          Lumen
        </p>
        <p className="text-sm text-slate-500">© 2026 Lumen, Inc. All rights reserved.</p>
        <div className="flex gap-5 text-sm text-slate-500">
          <a href="#" className="hover:text-slate-900">Privacy</a>
          <a href="#" className="hover:text-slate-900">Terms</a>
          <a href="#" className="hover:text-slate-900">Twitter</a>
        </div>
      </div>
    </footer>
  )
}
