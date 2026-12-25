export const links = {
  emails: ['ajmerashrey83@gmail.com', 'ajmerashrey@yahoo.com'],
  linkedin: 'https://www.linkedin.com/in/shrey-ajmera',
}

export const rotatingRoles = [
  'Full-stack developer',
  'End-to-end builder',
  'Problem solver',
  'Rising Star ★',
]

export type FlightStatus = 'inflight' | 'star' | 'promoted' | 'layover'

export interface Flight {
  year: string
  flight: string
  airline: string
  role: string
  status: string
  tone: FlightStatus
}

export const flights: Flight[] = [
  { year: '2026', flight: 'SA826', airline: 'SPARKT', role: 'Full Stack Developer', status: 'IN FLIGHT', tone: 'inflight' },
  { year: '2025–26', flight: 'SA725', airline: 'ECLINICALWORKS', role: 'Implementation Tech Specialist', status: '★ RISING STAR', tone: 'star' },
  { year: '2024–25', flight: 'SA624', airline: 'GUJ INFO PETRO', role: 'Trainee → Junior Software Developer', status: 'PROMOTED', tone: 'promoted' },
  { year: '2019–23', flight: 'SA119', airline: 'INTERNSHIPS', role: 'SQBE Infotech · NeoDocto · Viacom18', status: '3 LAYOVERS', tone: 'layover' },
]

export type TagTone = 'accent' | 'card' | 'soft'

export interface BagTag {
  code: string
  name: string
  items: string
  tone: TagTone
}

export const bagTags: BagTag[] = [
  { code: 'C#', name: 'BACKEND', items: '.NET · ASP.NET Core MVC · Node.js · Razor · DI', tone: 'accent' },
  { code: 'SQL', name: 'DATABASE', items: 'SQL Server · T-SQL · Stored Procs · Dapper · ADO.NET', tone: 'card' },
  { code: 'NG', name: 'FRONTEND', items: 'React · TypeScript · Angular · JavaScript · jQuery · AJAX · Bootstrap', tone: 'soft' },
  { code: 'API', name: 'APIS & SECURITY', items: 'REST · Postman · Auth · RBAC', tone: 'card' },
  { code: 'BI', name: 'DATA', items: 'Power BI · Dashboards · KPI Monitoring', tone: 'accent' },
  { code: 'GIT', name: 'TOOLS', items: 'Visual Studio · SSMS · Git · Linux · Agile', tone: 'soft' },
]

export type StampShape = 'rect' | 'round' | 'oval' | 'wide'

export interface Stamp {
  top: string
  title: string
  sub: string
  color: string
  rotate: number
  shape: StampShape
}

/** Certifications and education, stamped into the passport's visa page. */
export const stamps: Stamp[] = [
  { top: 'CERTIFIED', title: 'SQL', sub: 'INTERMEDIATE', color: '#1D4ED8', rotate: -8, shape: 'rect' },
  { top: 'CERTIFIED', title: 'JS', sub: 'JAVASCRIPT · BASIC', color: '#B91C1C', rotate: 7, shape: 'round' },
  { top: 'IBM', title: 'STATS 101', sub: 'STATISTICS', color: '#15803D', rotate: -4, shape: 'rect' },
  { top: 'CERTIFIED', title: 'PY', sub: 'PYTHON · BASIC', color: '#7C3AED', rotate: 10, shape: 'round' },
  { top: 'CERTIFIED', title: 'SQL', sub: 'BASIC', color: '#0E7490', rotate: -11, shape: 'oval' },
  { top: 'GRADUATED', title: 'B.E. COMPUTER ENGG', sub: 'UNIVERSAL COLLEGE OF ENGINEERING', color: '#1E3A8A', rotate: 3, shape: 'wide' },
  { top: 'DIPLOMA', title: 'COMPUTER ENGG', sub: 'PRAVIN PATIL COLLEGE', color: '#9A3412', rotate: -5, shape: 'rect' },
]

/** The welcome headline, in the order it plays. `ask` is shown in the accent colour. */
export const welcomeLines = [
  { lang: 'en', code: 'EN', lead: 'Namaste! Shrey Air is ready for take-off.', ask: 'Are you?' },
  { lang: 'hi', code: 'हि', lead: 'नमस्ते! श्रेय एयर उड़ान के लिए तैयार है।', ask: 'क्या आप तैयार हैं?' },
  { lang: 'mr', code: 'म', lead: 'नमस्कार! श्रेय एअर उड्डाणासाठी सज्ज आहे.', ask: 'तुम्ही तयार आहात का?' },
  { lang: 'de', code: 'DE', lead: 'Namaste! Shrey Air ist startklar.', ask: 'Bist du bereit?' },
  { lang: 'es', code: 'ES', lead: '¡Namaste! Shrey Air está listo para despegar.', ask: '¿Y tú?' },
]

/**
 * How the welcome headline animates each time its language changes.
 * Change this to pick the default; preview any style with ?intro=<style> in the URL.
 */
export const INTRO_STYLES = ['flip', 'typewriter', 'focus', 'slide'] as const
export type IntroStyle = (typeof INTRO_STYLES)[number]
export const DEFAULT_INTRO_STYLE: IntroStyle = 'flip'

export const tickerItems = [
  'SA2026 BOM → SPK · ON TIME',
  '★ RISING STAR ON BOARD',
  'अब बोर्डिंग शुरू',
  'GATE G1 · NOW BOARDING',
  'FULL-STACK · END TO END',
  'शुभ यात्रा',
]
