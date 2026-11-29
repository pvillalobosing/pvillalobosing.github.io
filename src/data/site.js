// Personal data and home-page content.
// Every text has an English (en) and Spanish (es) version.

const site = {
  name: 'Pedro Villalobos',
  initials: 'PV',
  email: 'pvillalobos.ing@gmail.com',
  github: 'https://github.com/pvillalobosing',
  // Paste your real LinkedIn URL here (the link stays hidden while it is empty)
  linkedin: '',
  cv: {
    en: 'CV_Pedro_Villalobos_EN.pdf',
    es: 'CV_Pedro_Villalobos_ES.pdf',
  },

  role: { en: 'Embedded Systems Engineer', es: 'Ingeniero de Sistemas Embebidos' },
  eyebrow: {
    en: 'EMBEDDED SYSTEMS ENGINEER · BOGOTÁ · OPEN TO REMOTE',
    es: 'INGENIERO DE SISTEMAS EMBEBIDOS · BOGOTÁ · DISPONIBLE REMOTO',
  },
  headline: {
    en: 'I design electronics that work in the field.',
    es: 'Diseño electrónica que funciona en campo.',
  },
  intro: {
    en: 'PCB design, firmware and testing — from the first schematic to a device running on its own, outdoors.',
    es: 'Diseño de PCB, firmware y pruebas: desde el primer esquemático hasta un equipo funcionando solo, a la intemperie.',
  },

  stats: [
    { value: '3', label: { en: 'years shipping hardware', es: 'años entregando hardware' } },
    { value: '3', label: { en: 'products validated in the field', es: 'productos validados en campo' } },
    { value: 'ESP32 · STM32 · AVR', label: { en: 'microcontroller families', es: 'familias de microcontroladores' } },
    { value: 'Altium · KiCad', label: { en: 'PCB design tools', es: 'herramientas de diseño PCB' } },
  ],

  skills: [
    {
      title: 'Hardware',
      items: {
        en: ['Altium Designer · KiCad', 'Schematic & PCB layout', 'Power: battery, DC-DC, solar', 'Sensors & actuators', 'Bring-up · DFM · IPC'],
        es: ['Altium Designer · KiCad', 'Esquemáticos y PCB', 'Potencia: baterías, DC-DC, solar', 'Sensores y actuadores', 'Puesta en marcha · DFM · IPC'],
      },
    },
    {
      title: 'Firmware',
      items: {
        en: ['C · C++', 'ESP-IDF · FreeRTOS', 'STM32CubeIDE · Arduino', 'Low-power design', 'State machines · interrupts'],
        es: ['C · C++', 'ESP-IDF · FreeRTOS', 'STM32CubeIDE · Arduino', 'Diseño de bajo consumo', 'Máquinas de estado · interrupciones'],
      },
    },
    {
      title: { en: 'Interfaces', es: 'Interfaces' },
      items: {
        en: ['I2C · SPI · UART', 'PWM · ADC', 'Wi-Fi · ESP-NOW', 'GPS / GNSS', 'Data logging: flash, microSD'],
        es: ['I2C · SPI · UART', 'PWM · ADC', 'Wi-Fi · ESP-NOW', 'GPS / GNSS', 'Registro de datos: flash, microSD'],
      },
    },
    {
      title: { en: 'Tools', es: 'Herramientas' },
      items: {
        en: ['Git · GitHub', 'React web dashboards', '3D CAD enclosures', 'Field testing', 'Calibration'],
        es: ['Git · GitHub', 'Dashboards web en React', 'CAD 3D para carcasas', 'Pruebas de campo', 'Calibración'],
      },
    },
  ],

  achievements: [
    { value: { en: 'Winner', es: 'Campeón' }, label: 'Robotic People' },
    { value: { en: 'Winner', es: 'Campeón' }, label: 'Universidad Nacional' },
    { value: { en: 'Titles', es: 'Títulos' }, label: { en: 'Tournaments in Cartagena', es: 'Torneos en Cartagena' } },
    { value: { en: 'International', es: 'Internacional' }, label: { en: 'Competed in Brazil', es: 'Competencia en Brasil' } },
  ],

  about: {
    en: [
      'I am an electronics engineer from Bogotá who enjoys the whole path of a product: the schematic, the board, the firmware and the day it finally runs outdoors without anyone watching it.',
      'I currently lead hardware and firmware development of IoT and automation products for the agro-industrial sector. Before that, I built embedded and automation projects for industrial and university clients, and I led two university robotics groups, where I designed the boards of my competition robots.',
    ],
    es: [
      'Soy ingeniero electrónico de Bogotá y disfruto todo el camino de un producto: el esquemático, la tarjeta, el firmware y el día en que por fin funciona en campo sin que nadie lo esté mirando.',
      'Hoy lidero el desarrollo de hardware y firmware de productos IoT y de automatización para el sector agroindustrial. Antes desarrollé proyectos embebidos y de automatización para clientes industriales y universitarios, y lideré dos semilleros de robótica, donde diseñé las tarjetas de mis robots de competencia.',
    ],
  },
  languages: {
    en: 'Spanish (native) · English (B1, B2 in progress) · French (B1)',
    es: 'Español (nativo) · Inglés (B1, certificando B2) · Francés (B1)',
  },

  experience: [
    {
      role: { en: 'Electronics Engineer', es: 'Ingeniero Electrónico' },
      company: 'PROGEN S.A.',
      period: { en: 'Jul 2025 – Present', es: 'Jul 2025 – Actualidad' },
      text: {
        en: 'Lead hardware and firmware development of IoT and automation products for the agro-industrial sector, from requirements to field validation.',
        es: 'Lidero el desarrollo de hardware y firmware de productos IoT y de automatización para el sector agroindustrial, desde los requerimientos hasta la validación en campo.',
      },
    },
    {
      role: { en: 'Electronics Engineer', es: 'Ingeniero Electrónico' },
      company: 'Camertronik',
      period: { en: 'May 2024 – May 2025', es: 'May 2024 – May 2025' },
      text: {
        en: 'Embedded and automation projects for industrial and university clients: PCB design, STM32 and ESP32 firmware, IoT remote monitoring.',
        es: 'Proyectos embebidos y de automatización para clientes industriales y universitarios: diseño de PCB, firmware para STM32 y ESP32, monitoreo remoto IoT.',
      },
    },
    {
      role: { en: 'Engineering Intern', es: 'Practicante de Ingeniería' },
      company: 'Ciel Ingeniería',
      period: { en: 'May 2023 – Dec 2023', es: 'May 2023 – Dic 2023' },
      text: {
        en: 'Diagnosed and improved electronic equipment and updated PCB designs for new revisions.',
        es: 'Diagnóstico y mejora de equipos electrónicos y actualización de diseños de PCB para nuevas versiones.',
      },
    },
    {
      role: { en: 'B.Sc. Electronics Engineering', es: 'Ingeniería Electrónica' },
      company: 'Universidad Central',
      period: { en: '2018 – 2024', es: '2018 – 2024' },
      text: {
        en: 'Led the CRAUC robotics and automation research group, and the robotics group at Universidad Nacional.',
        es: 'Líder del semillero CRAUC de robótica y automatización, y del semillero de robótica de la Universidad Nacional.',
      },
    },
  ],
}

export default site
