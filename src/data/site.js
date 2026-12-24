import LugaNepal from '../assets/LugaNepal.png'
import HealthSyno from '../assets/HealthSyno.png'

export const site = {
  name: 'Prajjwal Rana Magar',
  shortName: 'PR',
  title: 'Prajjwal Rana - Frontend Developer & Designer',
  location: 'Kathmandu, Nepal / Worldwide',
  email: 'prazu6@gmail.com',
  phone: '+977 9819146078',
  phoneHref: 'tel:+9779819146078',
  socials: [
    { label: 'Email', value: 'prazu6@gmail.com', href: 'mailto:prazu6@gmail.com' },
    { label: 'GitHub', value: 'github.com/penguininnepal', href: 'https://github.com/penguininnepal' },
    { label: 'LinkedIn', value: 'linkedin.com/in/prajjwal-rana', href: 'https://www.linkedin.com/in/prajjwal-rana/' },
    { label: 'Instagram', value: '@prajjwalmagar_', href: 'https://www.instagram.com/prajjwalmagar_/' },
    { label: 'Phone', value: '+977 9819146078', href: 'tel:+9779819146078' },
  ],
}

export const clocks = [
  { label: 'Kathmandu [NP]', tz: 'Asia/Kathmandu' },
  { label: 'New York [US]', tz: 'America/New_York' },
]

export const categories = [
  { id: 'featured', label: 'Featured Works' },
  { id: 'social', label: 'Social Media' },
  { id: 'thumbnails', label: 'Thumbnails' },
  { id: 'music', label: 'Music' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'logos', label: 'Logos' },
]

export const projects = [
  { slug: 'luga-nepal', title: 'Luga Nepal', client: 'Luga Nepal', category: 'Fashion E-Commerce', year: '2025', type: 'featured', size: 'large', image: LugaNepal, href: 'https://luganepal.vercel.app/', description: 'A fashion e-commerce experience built for a modern Nepali brand, balancing product storytelling with clean shopping flow.' },
  { slug: 'healthsyno', title: 'HealthSyno', client: 'HealthSyno', category: 'Hospital Dashboard', year: '2025', type: 'featured', size: 'medium', image: HealthSyno, href: 'https://ums-demo.healthsyno.com', description: 'A hospital management dashboard focused on clarity, operational speed, and dependable interface patterns.' },
  { slug: 'janaawaz', title: 'JanaAwaz', client: 'Academic / Civic', category: 'Civic Platform', year: '2025', type: 'featured', size: 'small', image: null, href: 'https://github.com/penguininnepal/JanaAwaz_E-Gov', description: 'A civic platform concept that makes public reporting and engagement feel accessible and structured.' },
  { slug: 'clickme', title: 'ClickME', client: 'Personal Product', category: 'Link-in-Bio App', year: '2025', type: 'featured', size: 'medium', image: null, href: 'https://click-me-lake.vercel.app/', description: 'A lightweight link-in-bio product with a sharp visual identity and fast, mobile-first interactions.' },
  { slug: '505-cafe', title: '505 Cafe', client: 'Instagram', category: 'Social Media', year: '2025', type: 'social', size: 'large', image: '/social/social-06.webp', images: ['/social/social-06.webp', '/social/social-00.webp', '/social/social-01.webp', '/social/social-02.webp', '/social/social-03.webp', '/social/social-04.webp', '/social/social-05.webp'], href: 'https://www.instagram.com/prajjwalmagar_/', description: 'A lifestyle album capturing the mood, details, and atmosphere of 505 Cafe.' },
  { slug: 'run-for-rasuwa', title: 'Run For Rasuwa', client: 'Instagram', category: 'Social Media', year: '2025', type: 'social', size: 'medium', image: '/social/social-15.webp', images: ['/social/social-15.webp', '/social/social-16.webp', '/social/social-17.webp', '/social/social-18.webp', '/social/social-19.webp'], href: 'https://www.instagram.com/prajjwalmagar_/', description: 'A social album from my first official 5K run, documenting the energy and moments of the day.' },
  { slug: 'touching-some-grass', title: 'Touching Some Grass', client: 'Instagram', category: 'Social Media', year: '2025', type: 'social', size: 'small', image: '/social/social-29.webp', images: ['/social/social-29.webp', '/social/social-20.webp', '/social/social-21.webp', '/social/social-22.webp', '/social/social-23.webp', '/social/social-24.webp', '/social/social-25.webp', '/social/social-26.webp', '/social/social-27.webp', '/social/social-28.webp'], href: 'https://www.instagram.com/prajjwalmagar_/', description: 'An outdoor lifestyle album with candid frames and natural tones.' },
  { slug: 'needed-this', title: 'Needed This', client: 'Instagram', category: 'Social Media', year: '2025', type: 'social', size: 'medium', image: '/social/social-14.webp', images: ['/social/social-14.webp', '/social/social-10.webp', '/social/social-11.webp', '/social/social-12.webp', '/social/social-13.webp'], href: 'https://www.instagram.com/prajjwalmagar_/', description: 'A personal style and mood post series made for Instagram.' },
  { slug: 'ootd-explore', title: 'OOTD / Explore', client: 'Instagram', category: 'Social Media', year: '2025', type: 'social', size: 'large', image: '/social/social-37.webp', images: ['/social/social-37.webp', '/social/social-30.webp', '/social/social-31.webp', '/social/social-32.webp', '/social/social-33.webp', '/social/social-34.webp', '/social/social-35.webp', '/social/social-36.webp'], href: 'https://www.instagram.com/prajjwalmagar_/', description: 'OOTD and explore-style visuals curated as a social media album.' },
  { slug: 'instagram-moments', title: 'Instagram Moments', client: 'Instagram', category: 'Social Media', year: '2025', type: 'social', size: 'small', image: '/social/social-08.webp', images: ['/social/social-07.webp', '/social/social-08.webp', '/social/social-09.webp'], href: 'https://www.instagram.com/prajjwalmagar_/', description: 'Selected Instagram moments captured as a compact visual album.' },
  { slug: 'youtube-cover-set', title: 'YouTube Cover Set', client: 'Creator', category: 'Thumbnails', year: '2024', type: 'thumbnails', size: 'large', image: LugaNepal, href: 'https://github.com/penguininnepal', description: 'Thumbnail designs focused on readability, contrast, and click-worthy composition.' },
  { slug: 'creator-pack-t', title: 'Creator Pack T', client: 'Creator', category: 'Thumbnails', year: '2023', type: 'thumbnails', size: 'medium', image: HealthSyno, href: 'https://github.com/penguininnepal', description: 'A thumbnail series built around a flexible visual language for recurring content.' },
  { slug: 'stream-pack', title: 'Stream Pack', client: 'Creator', category: 'Thumbnails', year: '2023', type: 'thumbnails', size: 'small', image: LugaNepal, href: 'https://github.com/penguininnepal', description: 'Compact visual assets made for streaming and content identity.' },
  { slug: 'artist-promo', title: 'Artist Promo', client: 'Music Artist', category: 'Music', year: '2024', type: 'music', size: 'large', image: HealthSyno, href: 'https://www.instagram.com/prajjwalmagar_/', description: 'Promotional artwork designed to amplify a release with mood and character.' },
  { slug: 'cover-art', title: 'Cover Art', client: 'Music Artist', category: 'Music', year: '2023', type: 'music', size: 'small', image: LugaNepal, href: 'https://www.instagram.com/prajjwalmagar_/', description: 'Cover art explorations combining type, texture, and atmosphere.' },
  { slug: 'single-teaser', title: 'Single Teaser', client: 'Music Artist', category: 'Music', year: '2024', type: 'music', size: 'medium', image: HealthSyno, href: 'https://www.instagram.com/prajjwalmagar_/', description: 'Teaser visuals for a music release, tuned for social formats.' },
  { slug: 'college-info-deck', title: 'College Info Deck', client: 'College Info Nepal', category: 'Corporate', year: '2024', type: 'corporate', size: 'medium', image: HealthSyno, href: 'https://www.linkedin.com/in/prajjwal-rana/', description: 'Corporate communication materials with a clear hierarchy and brand consistency.' },
  { slug: 'brand-guidelines', title: 'Brand Guidelines', client: 'Corporate Client', category: 'Corporate', year: '2023', type: 'corporate', size: 'large', image: LugaNepal, href: 'https://www.linkedin.com/in/prajjwal-rana/', description: 'A practical identity guideline system for consistent brand execution.' },
  { slug: 'pitch-deck', title: 'Pitch Deck', client: 'Corporate Client', category: 'Corporate', year: '2024', type: 'corporate', size: 'small', image: HealthSyno, href: 'https://www.linkedin.com/in/prajjwal-rana/', description: 'A pitch deck designed to make ideas feel confident and easy to follow.' },
  { slug: 'pr-mark', title: 'PR Mark', client: 'Personal Brand', category: 'Logos', year: '2025', type: 'logos', size: 'small', image: null, href: 'https://www.instagram.com/prajjwalmagar_/', description: 'A personal mark exploration focused on simplicity and recognition.' },
  { slug: 'studio-marks', title: 'Studio Marks', client: 'Various', category: 'Logos', year: '2024', type: 'logos', size: 'medium', image: null, href: 'https://www.instagram.com/prajjwalmagar_/', description: 'A set of logo marks exploring different voices and visual systems.' },
  { slug: 'brand-symbol', title: 'Brand Symbol', client: 'Brand Client', category: 'Logos', year: '2024', type: 'logos', size: 'large', image: null, href: 'https://www.instagram.com/prajjwalmagar_/', description: 'A symbol-led identity built for versatility across digital touchpoints.' },
]

export const clients = [
  'Square Labs',
  'College Info Nepal',
  'Skill Shikshya',
  'Luga Nepal',
  'HealthSyno',
  'JanaAwaz',
  'Academia International College',
  'Freelance Clients',
]

export const services = [
  'Frontend Development',
  'UI / Motion Design',
  'Graphic Design',
  'Brand Identity',
  'Responsive Web Apps',
  'Design Systems',
]

export const stack = ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Figma', 'Git']

export const experience = [
  { role: 'Frontend Developer (Intern)', place: 'Square Labs Pvt. Ltd.', time: 'Nov 2025 - Present' },
  { role: 'Graphic Designer & Social Media', place: 'College Info Nepal Pvt. Ltd.', time: 'Jan 2023 - Dec 2025' },
]

export const education = [
  { role: 'BSc. CSIT', place: 'Academia International College', time: '2022 - 2026' },
  { role: 'NEB - Science', place: 'Kaski Modernized Academy', time: '2019 - 2022' },
]

export const about = {
  lead: "I'm Prajjwal Rana Magar, a frontend developer and graphic designer based in Kathmandu, Nepal.",
  paragraphs: [
    "I build interfaces that balance clean engineering with expressive motion. For me, a good website isn't just functional — it should feel alive.",
    "My work sits between design and code: from brand visuals and layouts to responsive React products with thoughtful interaction and detail.",
    "Currently studying BSc. CSIT and crafting digital experiences that leave an impression.",
  ],
}
