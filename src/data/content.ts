// src/data/content.ts — all mock content for the BotLeague site

export interface EventItem {
  title: string
  date: string
  location: string
  category: string
}

export interface JourneyStep {
  step: string
  title: string
  icon: string
}

export interface Feature {
  num: string
  title: string
  desc: string
}

export interface Category {
  name: string
  tagline: string
}

export interface Discipline {
  name: string
  query: string
}

export interface Advantage {
  title: string
  desc: string
  icon: string
}

export interface SignupForm {
  role: string
}

export interface Sponsor {
  name: string
}

export const navLinks = ['Events', 'Programs', 'Community', 'Ranks']

export const upcomingEvents: EventItem[] = [
  { title: 'Event in Mumbai', date: '11/11/25', location: 'BKC', category: 'Open' },
  { title: 'Event in Delhi', date: '11/11/25', location: 'BKC', category: 'Open' },
]

export const pastResults: string[] = [
  'Bengaluru Regionals',
  'Bengaluru Regionals',
  'Bengaluru Regionals',
]

export const journeySteps: JourneyStep[] = [
  { step: 'STEP 1', title: 'BUILD YOUR TEAM', icon: 'tools' },
  { step: 'STEP 2', title: 'COMPETE ACROSS INDIA', icon: 'map' },
  { step: 'STEP 3', title: 'EARN NATIONAL RANKING & VALUE', icon: 'chart' },
  { step: 'STEP 4', title: 'JOIN THE LEAGUE', icon: 'users' },
]

export const features: Feature[] = [
  { num: '1.', title: 'STRUCTURED EVENTS', desc: 'From one-off events to a year-round competitive season.' },
  { num: '2.', title: 'DIGITAL IDENTITY', desc: 'Your professional robotics legacy, tracked and verified.' },
  { num: '3.', title: 'NATIONAL RANKING', desc: 'Benchmark your skills against the best engineers in India.' },
  { num: '4.', title: 'CAREER PATHWAY', desc: 'Turning arena victories into real-world industry opportunities.' },
]

export const categories: Category[] = [
  { name: 'MINI MAKERS', tagline: 'Where Creativity Meets Logic.' },
  { name: 'JUNIOR INNOVATORS', tagline: 'Engineering & Strategy Fundamentals.' },
  { name: 'YOUNG ENGINEERS', tagline: 'Advanced Wireless & Autonomous Control.' },
  { name: 'ROBO MINDS', tagline: 'Elite Professional Sports & Robotics.' },
]

export const disciplines: Discipline[] = [
  { name: 'Robo Race', query: 'combat robot arena' },
  { name: 'Line Follower', query: 'line follower robot' },
  { name: 'RC Racing', query: 'rc racing car speed' },
  { name: 'FPV Drone Racing & Aeromodelling', query: 'fpv racing drone' },
  { name: 'Robo Hockey', query: 'robot sports competition' },
  { name: 'Robo War', query: 'battle robot combat' },
]

export const advantages: Advantage[] = [
  { title: 'NATIONAL RECOGNITION', desc: "Benchmark your skills on India's official robotics leaderboard.", icon: 'medal' },
  { title: 'FAIR JUDGING', desc: 'Compete with confidence under standardized, expert-led evaluation.', icon: 'gavel' },
  { title: 'CAREER OPS', desc: 'Bridge the gap between arena victories and top-tier tech placements.', icon: 'briefcase' },
  { title: 'HIGH-ENERGY ECO', desc: 'Join a nationwide community of elite innovators and robotics athletes.', icon: 'bolt' },
]

export const signupForms: SignupForm[] = [
  { role: 'BECOME A JUDGE' },
  { role: 'VOLUNTEER' },
  { role: 'COMMUNITY MEMBER' },
]

export const sponsors: Sponsor[] = [
  { name: 'NIT DELHI' },
  { name: 'INDIAN BIT' },
  { name: 'NIT SILCHAR' },
  { name: 'ROBO COMPANY' },
  { name: 'IIT BOMBAY' },
  { name: 'ROBO COMPANY' },
]

export const footerLinks = {
  quick: ['The Arena', 'Episodes', 'National Rankings', 'Programs', 'Rulebooks'],
  support: ['Join the Team', 'Sponsorships', 'Help Center', 'Contact Us', 'Legal'],
}

export const leaderboard = [
  { rank: '02', name: 'Player Name', score: '22030' },
  { rank: '03', name: 'Player Name', score: '20330' },
  { rank: '04', name: 'Player Name', score: '19500' },
  { rank: '05', name: 'Player Name', score: '14060' },
  { rank: '06', name: 'Player Name', score: '13865' },
  { rank: '07', name: 'Player Name', score: '10994' },
  { rank: '08', name: 'Player Name', score: '9057' },
]
