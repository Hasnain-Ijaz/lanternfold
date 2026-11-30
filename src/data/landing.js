export const navLinks = [
  { label: 'Sample brief', href: '#brief' },
  { label: 'Signals', href: '#signals' },
  { label: 'Next steps', href: '#clarity' },
  { label: 'Teams', href: '#teams' },
]

/* One made-up account is used throughout the page, so its story stays consistent. */
export const account = {
  name: 'Fernhollow Supply',
  plan: 'Studio plan',
  seats: 84,
  renewal: 'June 28',
  health: { filled: 7, total: 10, label: 'Steady, worth a check-in' },
}

export const briefChanges = [
  { date: 'Apr 27', text: 'Export ticket opened' },
  { date: 'May 4', text: 'Export ticket resolved' },
  { date: 'May 4', text: 'New operations lead joined' },
  { date: 'May 11', text: 'Renewal window opened' },
]

export const briefActions = [
  { text: 'Offer a reporting walkthrough', owner: 'Customer success' },
  { text: 'Confirm the export fix is working', owner: 'Support' },
  { text: 'Plan the renewal conversation', owner: 'Sales' },
]

export const briefFolds = [
  {
    title: 'Where things stand',
    text: 'Plan, renewal and account health, readable at a glance.',
  },
  {
    title: 'What moved',
    text: 'Recent changes in order, without the everyday noise.',
  },
  {
    title: 'Who does what',
    text: 'A short list of next steps, each with a team behind it.',
  },
]

export const signalFeatures = [
  {
    title: 'One shared timeline',
    text: 'Support, people and billing events line up with product use.',
  },
  {
    title: 'Context beside the number',
    text: 'Pick a week to see what happened around a rise or dip.',
  },
  {
    title: 'Attention where it counts',
    text: 'Events that may need a reply have their own shape and colour.',
  },
]

export const signalLanes = ['Support', 'People', 'Billing']

export const signalSummary = {
  title: 'Down for three weeks, then up',
  text: 'Active seats fell from 66 to 54, then rose to 57.',
}

export const signalWeeks = [
  { label: 'Apr 6', seats: 64, events: [] },
  { label: 'Apr 13', seats: 66, events: [] },
  { label: 'Apr 20', seats: 65, events: [] },
  {
    label: 'Apr 27',
    seats: 58,
    events: [
      { lane: 'Support', text: 'Export ticket opened', tone: 'attention' },
    ],
  },
  {
    label: 'May 4',
    seats: 54,
    events: [
      { lane: 'Support', text: 'Export ticket resolved', tone: 'update' },
      { lane: 'People', text: 'New operations lead joined', tone: 'update' },
    ],
  },
  {
    label: 'May 11',
    seats: 57,
    events: [
      { lane: 'Billing', text: 'Renewal window opened', tone: 'attention' },
    ],
  },
]

export const collageSignals = [
  { source: 'Product', text: 'Active seats fell for three weeks' },
  { source: 'Support', text: 'The export issue is resolved' },
  { source: 'People', text: 'A new operations lead has joined' },
  { source: 'Billing', text: 'The account renews on June 28' },
]

export const collageResult = {
  title: 'Offer a reporting walkthrough',
  text: 'The fix is in, and a new lead is settling in. Show them what works now, well before renewal.',
}

export const teams = [
  {
    name: 'Customer success',
    question: 'Which change should I ask about first?',
    text: 'Start each check-in with the recent story, not a blank page.',
    link: { label: 'Explore the signals', href: '#signals' },
  },
  {
    name: 'Sales',
    question: 'Is this the right time to talk renewal?',
    text: 'Read the state of the relationship before starting a bigger conversation.',
    link: { label: 'Read the sample brief', href: '#brief' },
  },
  {
    name: 'Support',
    question: 'What else is this customer dealing with?',
    text: 'See the account around the ticket, then pass it on with the details intact.',
    link: { label: 'Follow a next step', href: '#clarity' },
  },
]

export const unavailablePages = ['Pricing', 'Blog', 'Log in', 'Privacy', 'Terms']
