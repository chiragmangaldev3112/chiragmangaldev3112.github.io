// Central content file — edit this to update the site's text/links.
// Anything marked TODO is a placeholder and should be reviewed before publishing.

import prioticketIcon from '../assets/projects/prioticket-icon.png'
import citySightseeingIcon from '../assets/projects/citysightseeing-icon.png'
import mumbriteIcon from '../assets/projects/mumbrite-icon.png'
import motionShieldIcon from '../assets/projects/motionshield-icon.png'
import mycoachIcon from '../assets/projects/mycoach-icon.png'

export const profile = {
  name: 'Chirag Mangal',
  headline: 'Full-Stack & AI-Assisted Engineering Lead',
  tagline:
    'I turn client ideas into scalable, high-quality applications — apps, websites, deployment, and AI-assisted engineering, end to end.',
  location: 'India', // TODO: confirm/replace with your city if you want it shown
  socials: {
    github: 'https://github.com/chiragmangaldev3112',
    linkedin: 'https://www.linkedin.com/in/chirag-mangal-297a648a/',
  },
}

export const stats = [
  { value: '11+', label: 'Years of Experience' },
  { value: '120+', label: 'Projects Shipped' },
]

export const about = {
  paragraphs: [
    'With 11+ years of experience in software development, I work as a Full-Stack & AI-Assisted Engineering Lead with strong proficiency across mobile, web, backend, and deployment — specializing in transforming client ideas into scalable, high-quality applications through clear communication and effective collaboration.',
    'I bring hands-on experience across Android, iOS, Flutter, React Native, Angular, and Next.js, backed by solid expertise in Swift, Kotlin, Dart, JavaScript, and Python. My backend skills include Django and integration with platforms like Firebase, Firestore, and MQTT, giving me a full-stack perspective on modern app development.',
    "My focus is on building robust, responsive, and adaptive cross-platform applications — particularly POS and terminal-based systems — while ensuring optimized performance across devices, screen sizes, and SDK versions. With a strong foundation in team leadership, I mentor developers, drive efficient project execution, and keep a continuous learning mindset — most recently exploring Prompt Engineering and Claude-based automation (DarkFactory).",
    "On the full-stack and AI side, I work with GitHub Actions for CI/CD, and Docker/Kubernetes for deployment — plus an internal AI Audit Tool that automates code and process review.",
    "Beyond client work, I build my own tools. Agent Playbooks gives AI coding agents a repeatable process: reproduce a bug before fixing it, write a test before building, and verify the real result before calling anything done. Triazz is an independent project: a self-hosted AI teammate for your inbox, team chat, tasks and code that drafts replies in your voice, runs tasks and browser tests with every command waiting for your approval, and answers from your repositories with file-and-line citations, all on your own server.",
  ],
}

export type ExperienceItem = {
  role: string
  org: string
  period: string
  description: string
  link?: string
}

export const experience: ExperienceItem[] = [
  {
    role: 'Technical Mobile Lead',
    org: 'Ashriya Infotech',
    period: 'Current',
    description:
      'Leading mobile engineering across Android, iOS, Flutter, and React Native, plus Angular/Next.js web and POS/terminal systems — with team leadership and mentoring alongside delivery. Client work delivered here includes Prioticket, Mumbrite, Motion Shield, MyCoach, and Gold\'s Gym.',
  },
  {
    role: 'Mobile App Developer',
    org: 'Stakk',
    period: 'Current',
    description:
      'Delivering mobile app development projects as part of a UK agency with 10+ years in the industry and 120+ completed projects.',
  },
  {
    role: 'Contributor',
    org: '.NET Vibe Coding Platform (US Firm)',
    period: 'Current',
    description:
      'Working with a US-based firm on a .NET platform for AI-assisted ("vibe coding") software development.', // TODO: refine once you can share more public detail
  },
  {
    role: 'Creator',
    org: 'Triazz',
    period: 'Ongoing',
    description:
      'An independent project: a self-hosted AI teammate for inbox, team chat, tasks and code. It runs on your own server and starts in Shadow Mode, so nothing sends without your say.',
    link: 'https://www.triazz.com/',
  },
  {
    role: 'Creator',
    org: 'Agent Playbooks',
    period: 'Ongoing',
    description:
      'Portable engineering workflows for AI coding agents, installable across Claude Code, Cursor, Codex, Copilot and more, with cryptographically signed releases.',
    link: 'https://github.com/chiragmangaldev3112/agent-playbooks',
  },
  {
    role: 'Creator',
    org: 'DarkFactory — AI Agent System',
    period: 'Ongoing',
    description:
      'Built an autonomous AI agent system powered by Claude that executes engineering and operational tasks end-to-end, from planning to delivery.',
  },
]

export const techStack = [
  'Android',
  'iOS',
  'Flutter',
  'React Native',
  'Swift',
  'Kotlin',
  'Dart',
  'Angular',
  'Next.js',
  'React',
  'JavaScript',
  'TypeScript',
  'Python',
  'Django',
  '.NET / C#',
  'Firebase',
  'Firestore',
  'MQTT',
  'POS / Terminal',
  'Playwright',
  'Claude / Anthropic API',
  'Prompt Engineering',
  'MCP',
  'Node.js',
  'Ollama',
  'REST APIs',
  'Git',
  'GitHub Actions',
  'Docker',
  'Kubernetes',
]

export type Certification = {
  name: string
  issuer: string
  issued: string
  credentialId?: string
  credentialUrl?: string
  skills?: string[]
}

export const certifications: Certification[] = [
  {
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    issued: 'Mar 2026',
    credentialUrl: 'https://verify.skilljar.com/c/4pcf6qitwpeq',
    skills: ['AI-Assisted Development', 'AI Workflow Design', 'MCP servers', 'GitHub Actions automation'],
  },
  {
    name: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    issued: 'Mar 2026',
    credentialId: 'cvtn7odkbu93',
    credentialUrl: 'https://verify.skilljar.com/c/cvtn7odkbu93',
    skills: ['Model Context Protocol (MCP)', 'Python'],
  },
  {
    name: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM',
    issued: 'Jul 2025',
    credentialId: 'CM205KJ8APAX',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/CM205KJ8APAX',
  },
  {
    name: 'Generative AI: Introduction and Applications',
    issuer: 'IBM',
    issued: 'Jun 2025',
    credentialId: '2OK36DSW1PKU',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/2OK36DSW1PKU',
  },
  {
    name: 'Flutter and Dart: Developing iOS, Android, and Mobile Apps',
    issuer: 'IBM',
    issued: 'May 2025',
    credentialId: 'ZV5N5P1BKSMV',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/ZV5N5P1BKSMV',
    skills: ['Flutter', 'iOS'],
  },
  {
    name: 'Advanced React',
    issuer: 'Meta',
    issued: 'Nov 2024',
    credentialId: 'SNM8OYPMGRUZ',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/SNM8OYPMGRUZ',
    skills: ['React.js'],
  },
  {
    name: 'HTML and CSS in Depth',
    issuer: 'Meta',
    issued: 'Oct 2024',
    credentialId: '4XBCONMBEO2J',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/4XBCONMBEO2J',
    skills: ['CSS'],
  },
  {
    name: 'Version Control',
    issuer: 'Meta',
    issued: 'Jul 2024',
    credentialId: '9EX2BG4Y9TRK',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/9EX2BG4Y9TRK',
  },
  // TODO: the list was cut off after "Version Control" — paste more if there are additional certifications below it.
]

export type Testimonial = {
  quote: string
  name: string
  title: string
  relationship: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "I had the pleasure of working with Chirag, who managed API development for his frontend team. He is highly skilled and excels at bridging the gap between backend and frontend needs, ensuring smooth and efficient project workflows. Chirag's technical expertise, problem-solving abilities, and excellent communication made collaboration effortless. He is proactive, detail-oriented, and leads with a positive approach, making him an invaluable asset to any team.",
    name: 'Rahul Kewat',
    title: 'Freelance Developer | Frontend Specialist',
    relationship: 'Chirag was senior to Rahul but didn’t manage Rahul directly',
  },
  {
    quote:
      "Working under Chirag at Ashriya Infotech has been an enriching experience in every aspect. Chirag not only excels in web and mobile application development but also goes above and beyond to mentor and support the team. Chirag has been instrumental in assisting me in resolving coding-related issues and understanding complex architecture during our projects. I confidently recommend Chirag Mangal for his exceptional leadership and commitment to team success.",
    name: 'Rahul Saroch',
    title: 'React Native Developer | React JS | Mobile App Development',
    relationship: 'Rahul reported to Chirag directly',
  },
  {
    quote:
      'Whenever I think of Chirag the thing which comes to my mind is relax. He will take care of everything — development on time, error handling, team management. He always finishes the development before we plan it, he is too fast and leaves hardly any issues. Together we built an app in just one month and made it live without any issues left. So I would 100% recommend him.',
    name: 'Arun Bansal',
    title: 'SDET Lead | Capital Markets | Java Selenium | RestAssured | Jenkins | Appium',
    relationship: 'Arun worked with Chirag on the same team',
  },
  {
    quote:
      "Only one word that comes to mind when I think of Chirag, and that's AWESOME. I worked with Chirag at Ashriya Infotech and he was a consummate professional at all times. As a Team Lead, he has all the essential characteristics: responsive, positive, analytical, and inspiring. Chirag's facilitation skills are second to none. I am confident recommending him to anybody looking for an excellent Mobile app development Lead.",
    name: 'Ankur Panwar',
    title: 'iOS Developer',
    relationship: 'Chirag was senior to Ankur but didn’t manage Ankur directly',
  },
  {
    quote:
      'Chirag Mangal is an excellent Android developer and great team lead as well. I had the pleasure of working with him for three years — he leads by example. I was impressed with his problem-solving abilities and learned a lot from him.',
    name: 'Ankush Sharma',
    title: 'Senior Engineer (iOS) @ Elixr Labs',
    relationship: 'Chirag was senior to Ankush but didn’t manage Ankush directly',
  },
  {
    quote:
      'I was a fresher when I met Chirag, he was very patient in mentoring and teaching me everything in mobile technology from scratch. He has also mentored many mid-level professionals. Chirag is not only a team player but also has great leadership qualities. He was the Tech Lead for "Gold\'s Gym India," where he managed and developed the client-side and trainer-side mobile apps and three different web panels. If you are looking for an experienced Project Manager and mobile app developer, Chirag Mangal should be your choice.',
    name: 'Amandeip Singh',
    title: 'Social Media Strategist',
    relationship: 'Amandeip worked with Chirag on the same team',
  },
  {
    quote:
      'Worked directly with Chirag, he is an excellent team player and great developer/problem solver. He manages the team in a good manner too.',
    name: 'Rahish Kansal',
    title: 'Mobile Application Engineer | Ex-Josh Software | Ex-Ashriya Infotech',
    relationship: 'Rahish was senior to Chirag but didn’t manage Chirag directly',
  },
  {
    quote:
      'Chirag is a quick learner and always tries to improvise code with new techniques. He handles pressure very calmly, displaying positive energy to resolve any kind of issue.',
    name: 'Harminder Singh',
    title: 'Team Lead Android | Kotlin | Flutter Developer',
    relationship: 'Harminder managed Chirag directly',
  },
]

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  description: string
  tags: string[]
  link?: string
  links?: ProjectLink[]
  icons?: string[]
  note?: string
  private?: boolean
}

export const projects: Project[] = [
  {
    title: 'Triazz',
    description:
      'A self-hosted AI teammate for your inbox, team chat, tasks and code. It reads Outlook, Gmail, Teams, Slack and Google Chat and drafts replies in your voice; runs tasks and browser tests with every command waiting for your approval; and answers from your repositories with file-and-line citations. It runs on your own server and starts in Shadow Mode, so nothing sends without your say.',
    tags: ['AI Agents', 'Self-hosted', 'MCP', 'Node.js'],
    link: 'https://www.triazz.com/',
    note: 'Independent project, early access',
  },
  {
    title: 'Agent Playbooks',
    description:
      '58 portable engineering workflows for AI coding agents: reproduce a bug before fixing it, write a test before building, verify the real result before calling anything done, and refuse destructive commands. Works across Claude Code, Cursor, Codex, Copilot, Gemini CLI and more, with cryptographically signed releases.',
    tags: ['AI Agents', 'Developer Tools', 'CLI'],
    link: 'https://github.com/chiragmangaldev3112/agent-playbooks',
  },
  {
    title: 'Prioticket — Host App',
    description:
      'Booking & check-in app for tour and attraction operators, white-labelled for brands including City Sightseeing. Currently in active development.',
    tags: ['Mobile', 'Travel & Tourism', 'iOS', 'Android'],
    icons: [prioticketIcon, citySightseeingIcon],
    links: [
      { label: 'App Store (Prioticket)', href: 'https://apps.apple.com/in/app/host-app-by-prioticket/id6450618296' },
      { label: 'Google Play (Prioticket)', href: 'https://play.google.com/store/apps/details?id=com.prioticket.hostapp&hl=en_IN' },
      { label: 'App Store (City Sightseeing)', href: 'https://apps.apple.com/us/app/host-app-by-city-sightseeing/id6450896310' },
      { label: 'Google Play (City Sightseeing)', href: 'https://play.google.com/store/apps/details?id=com.css.hostapp&hl=en' },
    ],
  },
  {
    title: 'Mumbrite',
    description:
      'A culturally inclusive platform for mothers — discover antenatal/postnatal classes and specialists, connect with peers, and join community support groups.',
    tags: ['Mobile', 'Community', 'Health'],
    icons: [mumbriteIcon],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/gb/app/blackmums/id6478812051' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.app.blackmums&hl=en' },
    ],
  },
  {
    title: 'Motion Shield',
    description:
      'A driving app for accident reporting, recovery coordination, claims tracking, and vehicle compliance (MOT/tax/insurance reminders).',
    tags: ['Mobile', 'InsurTech'],
    icons: [motionShieldIcon],
    link: 'https://www.motionshield.com/download-app',
  },
  {
    title: 'MyCoach',
    description:
      'A personal training platform with structured coaching programs, a video recipe library, and progress tracking.',
    tags: ['Mobile', 'Fitness', 'Coaching'],
    icons: [mycoachIcon],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/mycoach-pt-in-your-pocket/id1589812495' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.mcs.mycoachschool&hl=en_IN' },
    ],
  },
  {
    title: 'DarkFactory',
    description:
      'An autonomous AI agent system that uses Claude to run full engineering workflows — planning, coding, and delivery — with minimal manual intervention.',
    tags: ['Claude', 'Automation', 'AI Agents'],
    note: 'Internal / private project',
    private: true,
  },
  {
    title: 'AI Audit Tool',
    description:
      'An AI-powered audit tool built at Stakk that surfaces findings across codebases/processes automatically.', // TODO: add more detail — what does it audit, and what's the output?
    tags: ['AI', 'Automation', 'DevOps'],
    link: 'https://app.stakk.ai/',
  },
  {
    title: '3D Map Architecture App',
    description:
      'An interactive 3D architectural map application.', // TODO: add a fuller description
    tags: ['3D', 'Mobile'],
    note: 'Private repository',
    private: true,
  },
  {
    title: '.NET Vibe Coding Platform',
    description:
      'An AI-assisted software development platform built on .NET, in collaboration with a US-based firm.',
    tags: ['.NET', 'C#', 'AI'],
    note: 'Confidential client project',
    private: true,
  },
  {
    title: "Gold's Gym",
    description:
      "Gold's Gym India app — acted as Tech Lead across the client-side and trainer-side mobile apps plus three web panels; helps members track their fitness regime and acts as a universal gym pass for workouts at any Gold's Gym nationwide.",
    tags: ['Mobile', 'Fitness', 'Tech Lead'],
    link: 'https://play.google.com/store/apps/details?id=in.goldsstudio.android',
  },
  {
    title: 'Assist',
    description:
      'A marketplace connecting users with top-rated professionals for home services — plumbing, cleaning, pest control, and more — in London.',
    tags: ['Mobile', 'Marketplace', 'Ashriya Infotech'],
  },
  {
    title: 'BetterGuide',
    description:
      'A health navigator app paired with hardware that generates therapeutic electrical frequencies via a coil, guided by voice scans.',
    tags: ['Mobile', 'Health Tech', 'Ashriya Infotech'],
    link: 'http://www.ampcoil.com/download/',
  },
  {
    title: 'Buzz Time',
    description:
      'A real-time trivia and gaming app for groups at restaurants and bars, popular across the USA and Canada.',
    tags: ['Mobile', 'Gaming'],
    link: 'https://play.google.com/store/apps/details?id=com.buzztime.go',
  },
  {
    title: 'CPI',
    description: 'An app offering business deals (e.g. painting services) that clients can browse and accept.',
    tags: ['Mobile', 'Ashriya Infotech'],
    link: 'https://play.google.com/store/apps/details?id=custompriceit.activities',
  },
  {
    title: 'Call Recorder',
    description:
      'A call-recording app with per-contact recording rules, playback, sharing, and Dropbox backup.',
    tags: ['Mobile', 'Android', 'Ashriya Infotech'],
    link: 'https://play.google.com/store/apps/details?id=app.intersoft.smartcallrecorder&hl=en',
  },
  {
    title: 'Cometian',
    description: 'A community app for the University of Dallas — post updates, browse campus content, and connect.',
    tags: ['Mobile', 'Community', 'Ashriya Infotech'],
    link: 'https://play.google.com/store/apps/details?id=com.utd',
  },
  {
    title: 'Gura Ride',
    description:
      'A bike-sharing app for sustainable urban mobility — unlocking micro-mobility vehicles for short trips and daily commutes.',
    tags: ['Mobile', 'Mobility'],
  },
  {
    title: 'Jetpack-Demo',
    description: 'A Kotlin / Jetpack Compose sample Android project.',
    tags: ['Kotlin', 'Android', 'Jetpack Compose'],
    link: 'https://github.com/chiragmangaldev3112/Jetpack-Demo',
  },
  {
    title: 'PlayWright-Arc',
    description: 'A TypeScript-based test automation project built with Playwright.',
    tags: ['TypeScript', 'Playwright', 'Testing'],
    link: 'https://github.com/chiragmangaldev3112/PlayWright-Arc',
  },
]

export const contact = {
  heading: "Let's build something.",
  subheading:
    'Have a project in mind or want to talk about mobile apps, AI automation, or .NET platforms? Send a message.',
  // TODO: replace with your real Formspree form ID (or swap for your own backend endpoint).
  formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
}
