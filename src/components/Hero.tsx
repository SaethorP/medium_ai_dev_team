export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
        New · Live collaboration
      </span>
      <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
        Analytics that actually makes sense.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
        Lumen turns your scattered metrics into dashboards your whole team understands at a glance —
        no SQL, no data team bottleneck, no guesswork.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#pricing"
          className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          Start for free
        </a>
        <a
          href="#features"
          className="rounded-lg border border-slate-300 px-6 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          See features
        </a>
      </div>
      <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
        <div className="rounded-xl bg-white p-8">
          <div className="grid grid-cols-3 gap-4">
            {['Revenue', 'Active users', 'Churn'].map((label, i) => (
              <div key={label} className="rounded-lg border border-slate-100 bg-slate-50 p-4 text-left">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {['$48.2k', '12,904', '1.8%'][i]}
                </p>
                <p className="mt-1 text-xs font-medium text-emerald-600">▲ {['12', '8', '0.3'][i]}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
