// Prices in rupees, excluding GST. Yearly = 10 months (2 months free).
export const PLANS = [
  { name: 'Starter', monthly: 1499, yearly: 14990, replies: '1,000', contacts: '2,000', members: '3', campaigns: '10' },
  { name: 'Growth', monthly: 2999, yearly: 29990, replies: '3,000', contacts: '10,000', members: '10', campaigns: 'Unlimited', recommended: true },
  { name: 'Business', monthly: 5999, yearly: 59990, replies: 'Unlimited', contacts: 'Unlimited', members: '25', campaigns: 'Unlimited' },
]

export const PLAN_ROWS = [
  { key: 'replies', label: 'AI replies per month' },
  { key: 'contacts', label: 'Contacts' },
  { key: 'members', label: 'Team members' },
  { key: 'campaigns', label: 'Campaigns per month' },
]
