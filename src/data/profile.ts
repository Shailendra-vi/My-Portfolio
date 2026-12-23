export type Frame = 'laptop' | 'phone'

export interface Link {
  label: string
  href: string
}

export interface Project {
  id: string
  name: string
  kind: string
  year: string
  summary: string
  stack: string[]
  frame: Frame
  live?: string
  code: Link[]
  screenshots: string[]
}

export interface ExperienceGroup {
  title: string
  points: string[]
  stack: string[]
}

export interface Role {
  title: string
  company: string
  place: string
  period: string
  groups: ExperienceGroup[]
}

export interface Band {
  code: string
  wavelength: string
  color: string
  title: string
  items: string[]
}

export const profile = {
  name: 'Shailendra Vishwakarma',
  firstName: 'Shailendra',
  lastName: 'Vishwakarma',
  initials: 'SV',
  role: 'Full-stack developer',
  intro:
    'I build web, mobile and map-based products with React, React Native and Node.js, from payment flows to satellite imagery.',
  location: 'Noida, India',
  coords: '28.54°N 77.39°E',
  timeZone: 'Asia/Kolkata',
  email: 'shailendrasv0110@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shailendra-v',
  linkedinHandle: 'shailendra-v',
  github: 'https://github.com/Shailendra-vi',
  githubHandle: 'Shailendra-vi',
  leetcode: 'https://leetcode.com/u/shailendra_sv',
  leetcodeHandle: 'shailendra_sv',
  resume: '/Shailendra-Vishwakarma-Resume.pdf',
  avatar: '/avatar.jpg',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const telemetry = ['Nearly 3 yrs in production', '11 apps launched', 'React · React Native · Node', 'Base · Noida, IN']

export const about = {
  paragraphs: [
    'I’m a full-stack developer with nearly three years of building and shipping production web and mobile apps. Most of that time was at AccessAI, where I worked across the whole stack: payment flows and doctor payouts, healthcare APIs on Next.js and PostgreSQL, eleven white-label React Native apps for hotels, and a Sentinel-2 imagery dashboard on ArcGIS.',
    'I care about the parts users never see: idempotent webhooks, clean database migrations, accessible markup, state that survives a flaky network. Outside work I build things that mix maps, real-time data and LLMs.',
    'Day to day I work in JavaScript and TypeScript, with Python and Java when the job calls for it, and I use Claude Code, ChatGPT and GitHub Copilot as part of my workflow. I keep my problem-solving sharp with 250+ solved questions on LeetCode and GeeksforGeeks.',
  ],
  stats: [
    { value: '~3', label: 'Years in production' },
    { value: '11', label: 'White-label apps shipped' },
    { value: '4', label: 'Payment gateways integrated' },
    { value: '67', label: 'Files made WCAG-ready' },
  ],
  education: {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'GLA University',
    years: '2019 – 2023',
  },
  certifications: [
    { code: 'AZ-900', name: 'Microsoft Azure Fundamentals', year: '2023' },
    { code: 'DP-900', name: 'Microsoft Azure Data Fundamentals', year: '2023' },
  ],
}

export const experience: Role[] = [
  {
    title: 'Software Development Engineer (SDE 1)',
    company: 'AccessAI',
    place: 'Remote',
    period: 'Jan 2024 – Aug 2026',
    groups: [
      {
        title: 'Payments & payouts',
        points: [
          'Built consultation payments end to end, then moved the gateway from Stripe to Razorpay behind an adapter layer, with HMAC webhook verification, event-level idempotency with claim-based deduplication and stale-claim recovery, and a pending-booking model that books only after payment clears.',
          'Shipped doctor payouts on Razorpay Route: in-app KYC, an earnings ledger, OTP-verified redemption and a monthly payout cron, plus patient refunds with doctor OTP approval and PDF receipts.',
          'Integrated Shift4 and FreedomPay for card validation with AVS checks, and hardened guest checkout with retry limits and request timeouts.',
        ],
        stack: ['Razorpay', 'Stripe', 'Shift4', 'FreedomPay', 'Webhooks'],
      },
      {
        title: 'Healthcare platform',
        points: [
          'Delivered prescription and medication management from SQL migrations through repository, service and API layers to the React UI, with RBAC limiting reads to the patient or a treating doctor.',
          'Built server-side APIs with Next.js, Node.js and PostgreSQL for appointments, prescriptions, providers and payments, with request validation and reliable state transitions.',
          'Built appointment infrastructure across 18 migrations: daily-resetting queue tokens, a full UTC time migration, slot-overlap validation, rescheduling and an admin-managed directory of unclaimed doctors that shows in search but can’t be booked or charged.',
        ],
        stack: ['Next.js', 'Node.js', 'PostgreSQL', 'RBAC'],
      },
      {
        title: 'White-label & hospitality mobile',
        points: [
          'Built and configured 11 white-label apps from one React Native codebase, with per-brand theming, typography, icons, splash screens and Firebase config.',
          'Developed 3 guest booking modules (activities, spa, dining) on the Book4Time and SevenRooms APIs, from availability and add-ons to payment, rescheduling and cancellation.',
          'Built an in-room TV remote and room controls for lighting, curtains, HVAC and fan speed, dispatching set-top-box commands over REST, with a channel guide, haptic feedback, Redux Toolkit state and dedicated portrait and landscape layouts.',
          'Shipped 6 remote-config-driven home-screen widget types and deep linking with iOS Universal Links and Android App Links, including cold-start routing.',
        ],
        stack: ['React Native', 'Redux Toolkit', 'Firebase', 'Deep linking'],
      },
      {
        title: 'Accessibility',
        points: [
          'Brought the product to ADA and WCAG standards across 67 files: 101 ARIA labels, semantic landmarks and heading order, visible keyboard focus, a skip link and a public accessibility statement.',
        ],
        stack: ['WCAG', 'ARIA', 'Semantic HTML'],
      },
      {
        title: 'Geospatial',
        points: [
          'Developed a Sentinel-2 imagery dashboard with React, Redux, the ArcGIS JavaScript API and Calcite, layering satellite rasters with vector overlays.',
          'Built Node.js pipelines that turn street-level imagery into GeoJSON and Web Mercator tile layers.',
        ],
        stack: ['ArcGIS JS', 'Calcite', 'GeoJSON', 'Node.js'],
      },
    ],
  },
  {
    title: 'Big Data Analyst Intern',
    company: 'Celebal Technologies',
    place: 'Jaipur, Rajasthan',
    period: 'Mar 2023 – Dec 2023',
    groups: [
      {
        title: 'Data engineering',
        points: [
          'Wrote SQL against MS SQL Server for data analysis, transformation and database management.',
          'Built Python extraction and transformation workflows in shared Databricks environments.',
        ],
        stack: ['SQL Server', 'Python', 'Databricks'],
      },
    ],
  },
]

export const bands: Band[] = [
  {
    code: 'B02',
    wavelength: '490 nm',
    color: '#5b8def',
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'],
  },
  {
    code: 'B03',
    wavelength: '560 nm',
    color: '#7bd389',
    title: 'Frontend & Mobile',
    items: ['React', 'React Native', 'Next.js', 'Redux Toolkit', 'Tailwind CSS'],
  },
  {
    code: 'B04',
    wavelength: '665 nm',
    color: '#ff6b5e',
    title: 'Backend & APIs',
    items: ['Node.js', 'Express', 'Spring Boot', 'REST APIs', 'Webhooks', 'RBAC', 'Socket.IO'],
  },
  {
    code: 'B08',
    wavelength: '842 nm',
    color: '#c58cf0',
    title: 'Data & Cloud',
    items: ['PostgreSQL', 'Firebase', 'Docker', 'Azure'],
  },
  {
    code: 'B11',
    wavelength: '1610 nm',
    color: '#ff8a3d',
    title: 'Maps & Geo',
    items: ['ArcGIS JS API', 'Calcite', 'GeoJSON', 'Sentinel-2', 'Web Mercator'],
  },
  {
    code: 'B12',
    wavelength: '2190 nm',
    color: '#8fb8de',
    title: 'Tools & AI',
    items: ['Git', 'Linux', 'Postman', 'Xcode', 'Android Studio', 'Claude Code', 'GitHub Copilot', 'ChatGPT'],
  },
]

const repo = (name: string) => `https://github.com/Shailendra-vi/${name}`

export const projects: Project[] = [
  {
    id: 'upi-offline',
    name: 'UPI Offline',
    kind: 'Offline-first payment simulator',
    year: '2026',
    summary:
      'A UPI payment simulator for dead zones: payments hop phone to phone over a peer mesh, then settle once any device reaches the internet. Every instruction is hybrid-encrypted, so relay phones can carry it without reading it.',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'H2', 'Docker'],
    frame: 'laptop',
    live: 'https://upi-offline-qy37.onrender.com',
    code: [{ label: 'Code', href: repo('UPI---Offline') }],
    screenshots: ['/projects/upi-offline/1.webp'],
  },
  // {
  //   id: 'code-nexus',
  //   name: 'Code Nexus',
  //   kind: 'Coding contest platform',
  //   year: '2025',
  //   summary:
  //     'Admins create contests, problems and test cases; submissions run on a separate compiler service that queues jobs through RabbitMQ to Docker-based workers.',
  //   stack: ['Next.js', 'Express', 'Prisma', 'MySQL', 'RabbitMQ', 'Docker'],
  //   frame: 'laptop',
  //   code: [
  //     { label: 'Platform', href: repo('code-nexus-next') },
  //     { label: 'Compiler', href: repo('code-nexus-compiler') },
  //   ],
  //   screenshots: [],
  // },
  // {
  //   id: 'ai-videochat',
  //   name: 'AI VideoChat',
  //   kind: 'Interest-matched video chat',
  //   year: '2025',
  //   summary:
  //     'Matches strangers by shared interests using LLM embeddings and cosine similarity, then connects them over WebRTC.',
  //   stack: ['Next.js', 'Ollama', 'PeerJS', 'Socket.IO', 'TypeScript'],
  //   frame: 'laptop',
  //   code: [{ label: 'Code', href: repo('ai-videochat') }],
  //   screenshots: [],
  // },
  // {
  //   id: 'quick-commerce',
  //   name: 'Quick Commerce',
  //   kind: 'Ordering & live delivery tracking',
  //   year: '2025',
  //   summary:
  //     'Quick-commerce ordering with live delivery tracking over Socket.IO and LLM-powered product recommendations from Gemini or Ollama.',
  //   stack: ['Next.js', 'MongoDB', 'Socket.IO', 'Gemini', 'Ollama'],
  //   frame: 'laptop',
  //   code: [{ label: 'Code', href: repo('quick-commerce') }],
  //   screenshots: [],
  // },
  {
    id: 'rider-app',
    name: 'Rider App',
    kind: 'Tiffin subscription & delivery',
    year: '2026',
    summary:
      'An Express and Postgres backend with an order state machine, plus a React Native rider app that stays safe when the network drops.',
    stack: ['React Native', 'Expo', 'Express', 'PostgreSQL'],
    frame: 'phone',
    code: [{ label: 'Code', href: repo('rider-app') }],
    screenshots: ['/projects/rider-app/1.webp', '/projects/rider-app/2.webp'],
  },
  {
    id: 'carbon-emission',
    name: 'Carbon Emission',
    kind: 'Trip CO₂ calculator',
    year: '2025',
    summary:
      'Calculates the carbon footprint of a trip and asks Gemini for personalised tips to cut it, served by a small Express API.',
    stack: ['React', 'TypeScript', 'Zustand', 'Express', 'Gemini'],
    frame: 'laptop',
    live: 'https://carbon-emmision.vercel.app',
    code: [
      { label: 'App', href: repo('carbon-emmision') },
      { label: 'API', href: repo('carbon-emmision-service') },
    ],
    screenshots: ['/projects/carbon-emission/1.webp'],
  },
  // {
  //   id: 'secureshare',
  //   name: 'SecureShare',
  //   kind: 'Hybrid file encryption',
  //   year: '2023',
  //   summary:
  //     'Splits files into chunks and encrypts them alternately with AES and DES. React frontend over a Spring Boot and MySQL API.',
  //   stack: ['React', 'Spring Boot', 'Java', 'MySQL', 'Tailwind CSS'],
  //   frame: 'laptop',
  //   code: [
  //     { label: 'Frontend', href: repo('SecureShare') },
  //     { label: 'Backend', href: repo('secureshare-backend') },
  //   ],
  //   screenshots: [],
  // },
  // {
  //   id: 'little-corner',
  //   name: 'Little Corner',
  //   kind: 'Cosy web playroom',
  //   year: '2026',
  //   summary:
  //     'Nine mini-games in a cosy web room whose Three.js scenes change with the time of day.',
  //   stack: ['React', 'TypeScript', 'Three.js', 'Framer Motion', 'Vite'],
  //   frame: 'laptop',
  //   code: [{ label: 'Code', href: repo('little-corner') }],
  //   screenshots: [],
  // },
  {
    id: 'khet-explorer',
    name: 'Khet Explorer',
    kind: 'Satellite farmland explorer',
    year: '2026',
    summary:
      'Explore India’s farmland from space. Sentinel-2 imagery, NDVI crop-health timelines and field-level analytics on an ArcGIS map.',
    stack: ['React', 'ArcGIS', 'Sentinel-2', 'Zustand', 'Tailwind CSS'],
    frame: 'laptop',
    live: 'https://khet-explorer.vercel.app',
    code: [{ label: 'Code', href: repo('Khet-Explorer') }],
    screenshots: ['/projects/khet-explorer/1.webp'],
  },
]

export const archive = [
  {
    name: 'note-taking-app',
    summary: 'Notes with live voice transcription, audio and image attachments, and JWT auth.',
    stack: 'Next.js · MongoDB',
    href: repo('note-taking-app'),
  },
  {
    name: 'java-web-server',
    summary: 'Single-threaded, thread-per-client and thread-pool TCP servers in plain Java, side by side.',
    stack: 'Java · Sockets',
    href: repo('java-web-server'),
  },
  {
    name: 'user-auth-firebase',
    summary: 'Google sign-in flow with Firebase Authentication.',
    stack: 'React · TypeScript · Firebase',
    href: repo('user-auth-firebase'),
  },
  {
    name: 'Hand-Gesture-Python',
    summary: 'Real-time hand gesture recognition from a webcam.',
    stack: 'Python · MediaPipe · OpenCV',
    href: repo('Hand-Gesture-Python'),
  },
  {
    name: 'youtube-clone',
    summary: 'Video feed, search and watch pages on the YouTube Data API v3.',
    stack: 'React · Material UI · Firebase',
    href: repo('youtube-clone'),
  },
]
