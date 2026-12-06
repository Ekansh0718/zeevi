export const PHONE = '8933 012 112'
export const PHONE_HREF = 'tel:+918933012112'
export const PHONE_ALT = '94520 69059'
export const PHONE_ALT_HREF = 'tel:+919452069059'
export const EMAIL = 'support@zeevi.in'
export const SITE = 'https://institute.zeevi.in'
export const LOGO = `${SITE}/wp-content/uploads/2026/11/Zeevi-Institute-Technology-Badge.svg`
export const HERO_IMG = 'https://images.unsplash.com/photo-1778489769184-45868633c527'
export const img = (id: string, w = 1600, q = 78) => `${id}?w=${w}&q=${q}&auto=format&fit=crop`

export type FilterKey = 'all' | 'nielit' | 'certificate' | 'diploma' | 'job'

export const CATEGORIES = [
  { key: 'nielit' as const, icon: 'Landmark', title: 'NIELIT Courses', blurb: 'Nationally recognised programmes that carry real weight on a resume.', tags: ['A Level', 'CCC'], tone: 'bg-[#dcf0e2] text-[#0a3827]' },
  { key: 'certificate' as const, icon: 'BadgeCheck', title: 'Certificate Courses', blurb: 'Short, focused and skill-first. Get certified in tools employers ask for.', tags: ['Basic Computer', 'Advanced Excel'], tone: 'bg-[#fbe6ad] text-[#4a3300]' },
  { key: 'diploma' as const, icon: 'GraduationCap', title: 'Diploma Courses', blurb: 'Deeper learning across branches for a confident, long-term career launch.', tags: ['ADCA'], tone: 'bg-[#cfe6f3] text-[#0b3a52]' },
  { key: 'job' as const, icon: 'Briefcase', title: 'Job-oriented Courses', blurb: '100% job-focused training, built backwards from what hiring managers want.', tags: ['Data Analytics', 'Affiliate Marketing'], tone: 'bg-primary text-primary-foreground' },
]

export const COURSES = [
  { title: 'A Level Computer Course', cat: 'NIELIT Courses', f: 'nielit' as const, icon: 'Cpu', was: 39999, now: 34999, grad: 'from-[#1d9150] to-[#0a3827]' },
  { title: 'ADCA – Advanced Diploma in Computer Applications', cat: 'Diploma Courses', f: 'diploma' as const, icon: 'GraduationCap', was: 8999, now: 7999, grad: 'from-[#3a8fc2] to-[#0b3a52]' },
  { title: 'Advanced Excel Course', cat: 'Certificate Courses', f: 'certificate' as const, icon: 'Table2', was: 3999, now: 3499, grad: 'from-[#22a361] to-[#0d4a32]' },
  { title: 'Affiliate Marketing Course', cat: 'Freelancing', f: 'job' as const, icon: 'Megaphone', was: 5499, now: 2499, grad: 'from-[#ee7a5c] to-[#a8381d]' },
  { title: 'Basic Computer Course', cat: 'Certificate Courses', f: 'certificate' as const, icon: 'MonitorSmartphone', was: 3499, now: 2699, grad: 'from-[#e5a21a] to-[#8a5a00]' },
  { title: 'C/C++ Programming', cat: 'Programming Languages', f: 'job' as const, icon: 'Code2', was: 4999, now: 3799, grad: 'from-[#5b6bd6] to-[#273079]' },
  { title: 'CCC – Certificate in Computer Concepts', cat: 'NIELIT Courses', f: 'nielit' as const, icon: 'FileBadge', was: 3999, now: 2499, grad: 'from-[#14a37f] to-[#0a4a3a]' },
  { title: 'Data Analytics', cat: 'Job Oriented Courses', f: 'job' as const, icon: 'BarChart3', was: 24999, now: 14999, grad: 'from-[#8a5cd6] to-[#3d1f7a]' },
]

export const REVIEWS = [
  { name: 'Rajesh Sharma', initials: 'RS', color: '#1d9150', text: 'Zeevi Institute provided me with excellent training and support. The courses were well-structured, making learning enjoyable and effective.' },
  { name: 'Priya Verma', initials: 'PV', color: '#d9573a', text: 'I loved my experience at Zeevi! The instructors were knowledgeable and the environment was motivating. I can now confidently pursue my career in IT.' },
  { name: 'Amit Kumar', initials: 'AK', color: '#2f78a6', text: 'Thanks to Zeevi Computer Institute, I gained the skills I needed for my job. The classes were insightful, and I highly recommend them to others!' },
]

export const FAQ = [
  { q: 'Do you offer online as well as offline classes?', a: 'Yes. Learn online from home or attend offline batches at our institute in Gola Gokarannath, whichever suits your schedule.' },
  { q: 'Are the certificates recognised?', a: 'Our certificates are government-recognised and acknowledged nationwide, adding real value to your resume.' },
  { q: 'Can an employer verify my certificate?', a: 'Yes. Every certificate can be checked on our online certificate verification portal.' },
  { q: 'Which course should I start with?', a: 'Beginners usually start with Basic Computer or CCC. If you are career-focused, Data Analytics, ADCA and the job-oriented tracks are built for hiring. Call us and a counsellor will guide you.' },
  { q: 'Where is the institute and how do I enrol?', a: 'Bankeyganj Rd, Vikas Chauraha, Gola Kheri, Lakhimpur Kheri, Uttar Pradesh 262802. Call 8933 012 112 or enrol from the courses page.' },
]

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
