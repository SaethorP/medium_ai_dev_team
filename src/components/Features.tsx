import { features } from '../data/content'

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Everything you need, nothing you don't
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          The features that move the needle — built to get out of your way.
        </p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-2xl dark:bg-indigo-500/10">
              {f.icon}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
