import { createContext, useContext, useEffect, useState } from 'react'

const LangContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'es') return saved
  } catch {
    // storage not available
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // storage not available
    }
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

// Returns { lang, setLang, t }.
// t(value) accepts a plain string or an { en, es } object.
export function useLang() {
  const ctx = useContext(LangContext)
  const t = (v) => {
    if (v == null) return ''
    if (typeof v === 'string' || Array.isArray(v)) return v
    return v[ctx.lang] ?? v.en
  }
  return { ...ctx, t }
}

// Interface texts
export const ui = {
  projects: { en: 'Projects', es: 'Proyectos' },
  about: { en: 'About', es: 'Sobre mí' },
  contact: { en: 'Contact', es: 'Contacto' },
  downloadCv: { en: 'Download CV', es: 'Descargar CV' },
  viewProjects: { en: 'View projects', es: 'Ver proyectos' },
  getInTouch: { en: 'Get in touch', es: 'Hablemos' },
  selectedWork: { en: 'SELECTED WORK', es: 'TRABAJO SELECCIONADO' },
  carouselHint: {
    en: 'Use the arrows, swipe or click a card. Open the centered one to see the full project.',
    es: 'Usa las flechas, desliza o haz clic en una tarjeta. Abre la del centro para ver el proyecto completo.',
  },
  openProject: { en: 'Open project', es: 'Ver proyecto' },
  nda: { en: 'Client work · details under NDA', es: 'Trabajo para cliente · detalles confidenciales' },
  ndaShort: { en: 'NDA', es: 'Confidencial' },
  whatIWorkWith: { en: 'WHAT I WORK WITH', es: 'CON QUÉ TRABAJO' },
  skills: { en: 'Skills', es: 'Habilidades' },
  skillsIntro: {
    en: 'Grouped by what they let me build. Each project page lists the exact tools it used.',
    es: 'Agrupadas por lo que me permiten construir. Cada proyecto indica las herramientas exactas que usó.',
  },
  competitions: { en: 'COMPETITION RECORD', es: 'TRAYECTORIA EN COMPETENCIAS' },
  aboutEyebrow: { en: 'ABOUT ME', es: 'SOBRE MÍ' },
  aboutTitle: { en: 'From the schematic to the field', es: 'Del esquemático al campo' },
  experience: { en: 'Experience & education', es: 'Experiencia y formación' },
  languages: { en: 'Languages', es: 'Idiomas' },
  contactTitle: { en: 'Have a device to build? Let’s talk.', es: '¿Tienes un dispositivo por construir? Hablemos.' },
  contactText: {
    en: 'Available for remote roles and freelance projects in hardware design, firmware and IoT.',
    es: 'Disponible para trabajo remoto y proyectos freelance de diseño de hardware, firmware e IoT.',
  },
  allProjects: { en: 'All projects', es: 'Todos los proyectos' },
  challenge: { en: 'THE CHALLENGE', es: 'EL RETO' },
  approach: { en: 'MY APPROACH', es: 'MI ENFOQUE' },
  keyDecisions: { en: 'KEY DECISIONS', es: 'DECISIONES CLAVE' },
  results: { en: 'RESULTS', es: 'RESULTADOS' },
  gallery: { en: 'IN ACTION', es: 'EN ACCIÓN' },
  exploreBoard: { en: 'Explore the board', es: 'Explorar la tarjeta' },
  schematicPdf: { en: 'Schematic (PDF)', es: 'Esquemático (PDF)' },
  codeOnGithub: { en: 'More on GitHub', es: 'Más en GitHub' },
  illustrationAlt: {
    en: 'Illustration of the board in the style of this site, not the real design',
    es: 'Ilustración de la tarjeta en el estilo de este sitio, no el diseño real',
  },
  pressArticle: { en: 'Read the article', es: 'Leer la publicación' },
  next: { en: 'Next', es: 'Siguiente' },
  architecture: { en: 'SYSTEM ARCHITECTURE', es: 'ARQUITECTURA DEL SISTEMA' },
  diagramNote: {
    en: 'The hardware is confidential, so this diagram replaces photos.',
    es: 'El hardware es confidencial, por eso este diagrama reemplaza las fotos.',
  },
  problem: { en: 'THE PROBLEM', es: 'EL PROBLEMA' },
  myRole: { en: 'MY ROLE', es: 'MI ROL' },
  techChallenges: { en: 'TECHNICAL CHALLENGES', es: 'RETOS TÉCNICOS' },
  ndaNote: {
    en: 'Product and client names, schematics, layouts, photos and source code are not shown on purpose. I am happy to discuss the engineering in more depth in a call.',
    es: 'Los nombres de producto y cliente, esquemáticos, layouts, fotos y código no se muestran a propósito. Con gusto profundizo en la ingeniería en una llamada.',
  },
  pcbExplorer: { en: 'PCB EXPLORER', es: 'EXPLORADOR DE PCB' },
  mainBoard: { en: 'main board', es: 'tarjeta principal' },
  layers: { en: 'LAYERS', es: 'CAPAS' },
  topCopper: { en: 'Top copper', es: 'Cobre superior' },
  bottomCopper: { en: 'Bottom copper', es: 'Cobre inferior' },
  silkscreen: { en: 'Silkscreen', es: 'Serigrafía' },
  layersNote: {
    en: 'Each layer is an image exported from the PCB tool, stacked in the same position.',
    es: 'Cada capa es una imagen exportada de la herramienta de PCB, apilada en la misma posición.',
  },
  layersNoteSingle: {
    en: 'Each view is a layer exported from Altium. Pick one to compare how the copper is used on each level of the stack-up.',
    es: 'Cada vista es una capa exportada de Altium. Elige una para comparar cómo se usa el cobre en cada nivel del apilado.',
  },
  previewBoard: { en: 'Illustrative board · real layers coming soon', es: 'Tarjeta ilustrativa · pronto las capas reales' },
  part: { en: 'PART', es: 'PARTE' },
  of: { en: 'OF', es: 'DE' },
  previous: { en: 'Previous', es: 'Anterior' },
  nextPart: { en: 'Next part', es: 'Siguiente parte' },
  backToProject: { en: 'Back to project', es: 'Volver al proyecto' },
  notFound: { en: 'Project not found.', es: 'Proyecto no encontrado.' },
  backHome: { en: 'Back home', es: 'Volver al inicio' },
  builtWith: { en: 'Designed and built in Bogotá.', es: 'Diseñado y construido en Bogotá.' },
}
