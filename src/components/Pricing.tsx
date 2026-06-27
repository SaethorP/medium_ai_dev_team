import { plans } from '../data/content'

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Simple, honest pricing</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Start free. Upgrade when your team grows. Cancel anytime.</p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={
              'flex flex-col rounded-2xl border p-8 shadow-sm ' +
              (plan.featured
                ? 'border-indigo-600 ring-1 ring-indigo-600 dark:bg-slate-900'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900')
            }
          >
            {plan.featured && (
              <span className="mb-4 inline-block w-fit rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{plan.blurb}</p>
            <p className="mt-6">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{plan.price}</span>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{plan.cadence}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400">✓</span> {feat}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className={
                'mt-8 rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition ' +
                (plan.featured
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                  : 'border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800')
              }
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
