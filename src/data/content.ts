export const features = [
  {
    title: 'Real-time dashboards',
    body: 'Watch your metrics update live. No refresh, no waiting, no stale numbers in a meeting.',
    icon: '📊',
  },
  {
    title: 'Smart alerts',
    body: 'Get pinged the moment something moves outside its normal range — before it becomes a fire.',
    icon: '🔔',
  },
  {
    title: 'One-click reports',
    body: 'Turn any view into a shareable report. Your stakeholders get the story, not a spreadsheet.',
    icon: '📑',
  },
  {
    title: 'Built for teams',
    body: 'Roles, comments, and shared workspaces so the whole team reads from the same source of truth.',
    icon: '👥',
  },
] as const

export const plans = [
  {
    name: 'Starter',
    price: '$0',
    cadence: '/mo',
    blurb: 'For side projects and kicking the tires.',
    features: ['1 workspace', '3 dashboards', '7-day history', 'Community support'],
    cta: 'Start free',
    featured: false,
  },
  {
    name: 'Team',
    price: '$29',
    cadence: '/mo',
    blurb: 'For growing teams that live in their data.',
    features: ['Unlimited dashboards', 'Smart alerts', '1-year history', 'Priority support'],
    cta: 'Start 14-day trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: "Let's talk",
    cadence: '',
    blurb: 'SSO, audit logs, and a dedicated contact.',
    features: ['SSO & SAML', 'Audit logs', 'Unlimited history', 'Dedicated CSM'],
    cta: 'Contact sales',
    featured: false,
  },
] as const
