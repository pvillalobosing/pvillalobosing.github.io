// The five portfolio projects.
//
// kind: 'robot' -> full project page (photos, PCB viewer, video)
// kind: 'case'  -> confidential case study (block diagram, no photos)
//
// IMAGES: put each file in public/media/<project id>/ with the exact name
// listed under `media`. While a file is missing, the site shows a placeholder
// with its description, so nothing breaks.
// VIDEO: paste the YouTube video ID in `media.youtube` (e.g. 'dQw4w9WgXcQ').

const projects = [
  {
    id: 'minisumo',
    kind: 'robot',
    title: { en: 'Mini-sumo robot', es: 'Robot minisumo' },
    eyebrow: { en: 'COMPETITION ROBOTICS · UNIVERSITY', es: 'ROBÓTICA DE COMPETENCIA · UNIVERSIDAD' },
    line: {
      en: 'Autonomous 500 g fighter: custom PCB, infrared opponent search and edge detection.',
      es: 'Luchador autónomo de 500 g: PCB propia, búsqueda del rival por infrarrojo y detección del borde.',
    },
    summary: {
      en: 'An autonomous robot that finds its opponent with infrared sensors and stays inside the ring using line sensors. I designed the PCB and wrote the firmware, and took it to national and international tournaments.',
      es: 'Un robot autónomo que encuentra al rival con sensores infrarrojos y se mantiene dentro del ring con sensores de línea. Diseñé la PCB, escribí el firmware y lo llevé a torneos nacionales e internacionales.',
    },
    tags: ['Custom PCB', 'IR sensors', 'Line sensors', 'Fingertech motors', 'Altium'],
    cardTags: ['Altium', 'Sensors', 'Motors'],
    meta: [
      { label: { en: 'Role', es: 'Rol' }, value: { en: 'PCB + firmware', es: 'PCB + firmware' } },
      { label: { en: 'Result', es: 'Resultado' }, value: { en: 'Tournament winner', es: 'Campeón de torneos' }, accent: true },
      { label: { en: 'Tools', es: 'Herramientas' }, value: 'Altium · C' },
    ],
    challenge: {
      en: 'Mini-sumo robots must fit in 10 × 10 cm and weigh at most 500 g. Two of them meet in a ring and the one that pushes the other out wins. The robot has to find its opponent in a fraction of a second, push hard, and never leave the ring on its own.',
      es: 'Un minisumo debe caber en 10 × 10 cm y pesar máximo 500 g. Dos robots se enfrentan en un ring y gana el que saque al otro. El robot tiene que encontrar al rival en una fracción de segundo, empujar con fuerza y nunca salirse solo del ring.',
    },
    approach: {
      en: 'A single custom board holds the microcontroller, the motor driver and every sensor connection. The firmware runs as a state machine — search, attack, avoid the edge — where the edge sensors always have the last word.',
      es: 'Una sola tarjeta propia integra el microcontrolador, el driver de motores y todas las conexiones de sensores. El firmware funciona como máquina de estados — buscar, atacar, evitar el borde — y los sensores de borde siempre tienen la última palabra.',
    },
    decisions: [
      {
        title: { en: 'Everything on one board', es: 'Todo en una sola tarjeta' },
        text: {
          en: 'Designing my own PCB instead of stacking modules saved space and weight inside the 10 cm footprint and removed loose wiring that fails under impacts.',
          es: 'Diseñar mi propia PCB en lugar de apilar módulos ahorró espacio y peso dentro de los 10 cm y eliminó cables sueltos que fallan con los golpes.',
        },
      },
      {
        title: { en: 'Edge first, always', es: 'Primero el borde, siempre' },
        text: {
          en: 'Line sensors override every other behaviour: losing by leaving the ring is worse than missing an attack.',
          es: 'Los sensores de línea anulan cualquier otro comportamiento: perder por salirse del ring es peor que fallar un ataque.',
        },
      },
      {
        title: { en: 'Tested in competition', es: 'Probado en competencia' },
        text: {
          en: 'Each tournament fed the next revision of the strategy and the board — the same build-test-iterate loop I use on products today.',
          es: 'Cada torneo alimentó la siguiente revisión de la estrategia y de la tarjeta: el mismo ciclo de construir, probar y mejorar que uso hoy en productos.',
        },
      },
    ],
    results: [
      { value: { en: 'Winner', es: 'Campeón' }, label: 'Robotic People' },
      { value: { en: 'Winner', es: 'Campeón' }, label: 'Universidad Nacional' },
      { value: '10 × 10 cm', label: { en: '500 g class', es: 'Categoría 500 g' } },
    ],
    media: {
      cover: { file: 'cover.jpg', label: { en: 'Photo: robot, 3/4 view, dark background', es: 'Foto: robot, vista 3/4, fondo oscuro' } },
      hero: { file: 'pcb-3d.png', label: { en: '3D render of the PCB, top view', es: 'Render 3D de la PCB, vista superior' } },
      gallery: [
        { file: 'pcb-assembled.jpg', label: { en: 'Photo: assembled PCB, top', es: 'Foto: PCB ensamblada, superior' } },
        { file: 'side.jpg', label: { en: 'Photo: robot, side view', es: 'Foto: robot, vista lateral' } },
        { file: 'schematic.png', label: { en: 'Schematic, main sheet', es: 'Esquemático, hoja principal' } },
        { file: 'podium.jpg', label: { en: 'Photo: podium or trophy', es: 'Foto: podio o trofeo' } },
      ],
      youtube: '',
      videoLabel: { en: 'Video: a full match, 15–30 s', es: 'Video: un combate completo, 15–30 s' },
      layers: { top: 'layer-top.png', bottom: 'layer-bottom.png', silk: 'layer-silk.png' },
      schematicPdf: 'schematic.pdf',
    },
    // Board viewer hotspots: x / y are percentages over the layer images.
    hotspots: [
      { x: 50, y: 50, title: { en: 'Microcontroller', es: 'Microcontrolador' }, text: { en: 'Reads the opponent and edge sensors and runs the fight state machine: search, attack, avoid edge.', es: 'Lee los sensores de rival y de borde y ejecuta la máquina de estados del combate: buscar, atacar, evitar borde.' } },
      { x: 75, y: 47, title: { en: 'Motor driver', es: 'Driver de motores' }, text: { en: 'Dual H-bridge for the two Fingertech motors, with wide traces for the current peaks while pushing.', es: 'Doble puente H para los dos motores Fingertech, con pistas anchas para los picos de corriente al empujar.' } },
      { x: 20, y: 26, title: { en: 'Power input', es: 'Entrada de potencia' }, text: { en: 'Battery input and regulation for the logic circuitry.', es: 'Entrada de batería y regulación para la lógica.' } },
      { x: 52, y: 8, title: { en: 'Opponent sensors', es: 'Sensores de rival' }, text: { en: 'Front infrared sensors placed to cover a wide angle and lock on the opponent quickly.', es: 'Sensores infrarrojos frontales ubicados para cubrir un ángulo amplio y fijar al rival rápido.' } },
      { x: 11, y: 88, title: { en: 'Edge sensors', es: 'Sensores de borde' }, text: { en: 'Line sensors that detect the white border of the ring. In firmware they override every other behaviour.', es: 'Sensores de línea que detectan el borde blanco del ring. En firmware anulan cualquier otro comportamiento.' } },
    ],
  },

  {
    id: 'line-follower',
    kind: 'robot',
    title: { en: 'Line-follower robot', es: 'Robot velocista' },
    eyebrow: { en: 'COMPETITION ROBOTICS · UNIVERSITY', es: 'ROBÓTICA DE COMPETENCIA · UNIVERSIDAD' },
    line: {
      en: 'High-speed racer reading a 16-sensor array to stay on the line at full speed.',
      es: 'Robot de carreras que lee una regleta de 16 sensores para seguir la línea a máxima velocidad.',
    },
    summary: {
      en: 'A racing robot that follows a black line as fast as possible. I designed its PCB, including the 16-sensor array, and wrote the control firmware.',
      es: 'Un robot de carreras que sigue una línea negra lo más rápido posible. Diseñé su PCB, incluida la regleta de 16 sensores, y escribí el firmware de control.',
    },
    tags: ['Custom PCB', '16-sensor array', 'Motor control', 'Altium'],
    cardTags: ['Altium', 'Control', 'Motors'],
    meta: [
      { label: { en: 'Role', es: 'Rol' }, value: { en: 'PCB + firmware', es: 'PCB + firmware' } },
      { label: { en: 'Category', es: 'Categoría' }, value: { en: 'Line follower', es: 'Velocista' }, accent: true },
      { label: { en: 'Tools', es: 'Herramientas' }, value: 'Altium · C' },
    ],
    challenge: {
      en: 'Line followers race on tracks full of tight curves. Going faster means the robot has less time to react, so it must know exactly where the line is at every moment and correct its path smoothly.',
      es: 'Los velocistas corren en pistas llenas de curvas cerradas. Ir más rápido deja menos tiempo para reaccionar, así que el robot debe saber exactamente dónde está la línea en cada momento y corregir su trayectoria con suavidad.',
    },
    approach: {
      en: 'A 16-sensor array gives a fine reading of the line position. The firmware turns that reading into a continuous steering correction for the two motors.',
      es: 'Una regleta de 16 sensores da una lectura fina de la posición de la línea. El firmware convierte esa lectura en una corrección continua de dirección para los dos motores.',
    },
    decisions: [
      {
        title: { en: 'Sensor array on the PCB', es: 'Regleta integrada en la PCB' },
        text: {
          en: 'The 16 sensors are part of my own board design, aligned and spaced for a precise position reading.',
          es: 'Los 16 sensores hacen parte de mi propio diseño de tarjeta, alineados y espaciados para una lectura precisa de la posición.',
        },
      },
      {
        title: { en: 'Smooth correction', es: 'Corrección suave' },
        text: {
          en: 'Instead of on/off turns, the robot corrects in proportion to how far it is from the line, which keeps it stable at speed.',
          es: 'En lugar de giros de todo o nada, el robot corrige en proporción a qué tan lejos está de la línea, lo que lo mantiene estable a alta velocidad.',
        },
      },
      {
        title: { en: 'Tuned on the track', es: 'Ajustado en la pista' },
        text: {
          en: 'Parameters were tuned with real laps, the same way I calibrate devices in the field today.',
          es: 'Los parámetros se ajustaron con vueltas reales, igual que hoy calibro equipos en campo.',
        },
      },
    ],
    results: [
      { value: '16', label: { en: 'line sensors', es: 'sensores de línea' } },
      { value: { en: 'National', es: 'Nacional' }, label: { en: 'tournaments', es: 'torneos' } },
      { value: { en: 'International', es: 'Internacional' }, label: { en: 'competition in Brazil', es: 'competencia en Brasil' } },
    ],
    media: {
      cover: { file: 'cover.jpg', label: { en: 'Photo: robot on the track, top view', es: 'Foto: robot en la pista, vista superior' } },
      hero: { file: 'pcb-3d.png', label: { en: '3D render of the PCB, top view', es: 'Render 3D de la PCB, vista superior' } },
      gallery: [
        { file: 'pcb-assembled.jpg', label: { en: 'Photo: assembled PCB, top', es: 'Foto: PCB ensamblada, superior' } },
        { file: 'sensor-array.jpg', label: { en: 'Photo: 16-sensor array, close-up', es: 'Foto: regleta de 16 sensores, detalle' } },
        { file: 'schematic.png', label: { en: 'Schematic, main sheet', es: 'Esquemático, hoja principal' } },
        { file: 'podium.jpg', label: { en: 'Photo: podium or trophy', es: 'Foto: podio o trofeo' } },
      ],
      youtube: '',
      videoLabel: { en: 'Video: a full lap, 15–30 s', es: 'Video: una vuelta completa, 15–30 s' },
      layers: { top: 'layer-top.png', bottom: 'layer-bottom.png', silk: 'layer-silk.png' },
      schematicPdf: 'schematic.pdf',
    },
    hotspots: [
      { x: 50, y: 50, title: { en: 'Microcontroller', es: 'Microcontrolador' }, text: { en: 'Reads the sensor array and computes the steering correction for each motor.', es: 'Lee la regleta y calcula la corrección de dirección para cada motor.' } },
      { x: 52, y: 8, title: { en: 'Sensor array', es: 'Regleta de sensores' }, text: { en: '16 reflective sensors that give a fine reading of where the line is.', es: '16 sensores reflectivos que dan una lectura fina de dónde está la línea.' } },
      { x: 75, y: 47, title: { en: 'Motor driver', es: 'Driver de motores' }, text: { en: 'Drives both motors with PWM for independent speed on each wheel.', es: 'Controla ambos motores por PWM para manejar la velocidad de cada rueda.' } },
      { x: 20, y: 26, title: { en: 'Power input', es: 'Entrada de potencia' }, text: { en: 'Battery input and regulation for the logic and the sensors.', es: 'Entrada de batería y regulación para la lógica y los sensores.' } },
    ],
  },

  {
    id: 'field-monitoring',
    kind: 'case',
    title: { en: 'Wireless field monitoring system', es: 'Sistema inalámbrico de monitoreo en campo' },
    cardTitle: { en: 'Wireless field monitoring', es: 'Monitoreo inalámbrico en campo' },
    eyebrow: { en: 'PROFESSIONAL WORK · AGRO-INDUSTRIAL', es: 'TRABAJO PROFESIONAL · AGROINDUSTRIA' },
    line: {
      en: 'Multi-node sensing with lossless data delivery and a web dashboard.',
      es: 'Sensado multinodo con entrega de datos sin pérdidas y dashboard web.',
    },
    summary: {
      en: 'A multi-node system that records the operating conditions of field machinery and shows, on a map, where the work was done well and where it was not.',
      es: 'Un sistema multinodo que registra las condiciones de operación de maquinaria en campo y muestra, en un mapa, dónde se hizo bien el trabajo y dónde no.',
    },
    tags: ['ESP32-C6', 'ESP-IDF', 'ESP-NOW', 'Custom PCBs', 'React PWA'],
    cardTags: ['ESP32-C6', 'ESP-NOW', 'React'],
    diagram: [
      { tag: { en: '× N NODES', es: '× N NODOS' }, title: { en: 'Sensor node', es: 'Nodo sensor' }, lines: { en: ['ESP32-C6 · custom PCB', 'Pressure · flow · GPS', 'Flash buffer · deep sleep'], es: ['ESP32-C6 · PCB propia', 'Presión · caudal · GPS', 'Búfer en flash · sueño profundo'] } },
      { link: { en: 'ESP-NOW · data', es: 'ESP-NOW · datos' }, back: { en: 'ACK by record ID', es: 'ACK por ID de registro' } },
      { tag: { en: 'CENTRAL UNIT', es: 'UNIDAD CENTRAL' }, title: 'Gateway', lines: { en: ['ESP32 · custom PCB', 'microSD session logs', 'OLED menu · status LED'], es: ['ESP32 · PCB propia', 'Sesiones en microSD', 'Menú OLED · LED de estado'] } },
      { link: { en: 'Wi-Fi · sessions', es: 'Wi-Fi · sesiones' } },
      { tag: { en: 'USER', es: 'USUARIO' }, title: { en: 'Web app (PWA)', es: 'App web (PWA)' }, lines: { en: ['React · offline history', 'Map with quality colors', 'Target vs. actual'], es: ['React · historial offline', 'Mapa con colores de calidad', 'Objetivo vs. real'] }, accent: true },
    ],
    problem: {
      en: 'There was no objective way to know whether a machine applied the right pressure and flow at every point of its route, so poor work went unnoticed.',
      es: 'No había forma objetiva de saber si una máquina aplicaba la presión y el caudal correctos en cada punto de su recorrido, así que el trabajo mal hecho pasaba desapercibido.',
    },
    role: {
      en: 'End to end: PCB design for every unit, all firmware, the web app and field validation with operators.',
      es: 'De principio a fin: diseño de PCB de todas las unidades, todo el firmware, la app web y la validación en campo con operarios.',
    },
    challenges: [
      { title: { en: 'No data lost', es: 'Cero datos perdidos' }, text: { en: 'Records stay in flash until the gateway confirms each one by ID, so resets and dropped links lose nothing.', es: 'Los registros quedan en flash hasta que el gateway confirma cada uno por ID, así que ni reinicios ni caídas del enlace pierden datos.' } },
      { title: { en: 'Battery life', es: 'Autonomía' }, text: { en: 'Migrated the firmware from Arduino to ESP-IDF and added deep sleep between samples.', es: 'Migré el firmware de Arduino a ESP-IDF y agregué sueño profundo entre muestras.' } },
      { title: { en: 'Non-technical users', es: 'Usuarios no técnicos' }, text: { en: 'It starts logging on power-up with no setup, and the app speaks in plain language and colors.', es: 'Empieza a registrar al encender, sin configuración, y la app habla en lenguaje sencillo y con colores.' } },
    ],
    results: [
      { value: { en: 'Field', es: 'Campo' }, label: { en: 'validated with operators', es: 'validado con operarios' } },
      { value: '0', label: { en: 'records lost by design', es: 'registros perdidos por diseño' } },
      { value: 'PCB → App', label: { en: 'full stack, one engineer', es: 'sistema completo, un ingeniero' } },
    ],
  },

  {
    id: 'dosing-device',
    kind: 'case',
    title: { en: 'Precision dosing device', es: 'Dispositivo de dosificación de precisión' },
    cardTitle: { en: 'Precision dosing device', es: 'Dosificador de precisión' },
    eyebrow: { en: 'PROFESSIONAL WORK · AGRO-INDUSTRIAL', es: 'TRABAJO PROFESIONAL · AGROINDUSTRIA' },
    line: {
      en: 'Battery-powered dosing tool reaching 1–3 % accuracy from 25 to 300 mL.',
      es: 'Dosificador a batería con exactitud de 1–3 % entre 25 y 300 mL.',
    },
    summary: {
      en: 'A battery-powered device that measures liquid as it flows and closes a valve at the exact target dose. I took it from the PCB design to the final calibration.',
      es: 'Un equipo a batería que mide el líquido mientras fluye y cierra una válvula justo en la dosis objetivo. Lo llevé desde el diseño de la PCB hasta la calibración final.',
    },
    tags: ['ESP32-C6', 'Altium', 'Flow sensing', 'Latching valve', 'Buck-boost'],
    cardTags: ['ESP32-C6', 'Power', 'Calibration'],
    diagram: [
      { tag: { en: 'POWER', es: 'ENERGÍA' }, title: { en: 'LiPo battery', es: 'Batería LiPo' }, lines: { en: ['Buck-boost stage', 'Stable rail across', 'the full discharge curve'], es: ['Etapa buck-boost', 'Voltaje estable en toda', 'la curva de descarga'] } },
      { link: { en: 'regulated supply', es: 'alimentación' } },
      { tag: { en: 'CONTROL', es: 'CONTROL' }, title: { en: 'Controller', es: 'Controlador' }, lines: { en: ['ESP32-C6 · custom PCB', 'Pulse counting', 'Dose control · calibration'], es: ['ESP32-C6 · PCB propia', 'Conteo de pulsos', 'Control de dosis · calibración'] } },
      { link: { en: 'flow pulses', es: 'pulsos de caudal' }, back: { en: 'open / close', es: 'abrir / cerrar' } },
      { tag: { en: 'FLUID PATH', es: 'LÍNEA DE FLUIDO' }, title: { en: 'Meter + valve', es: 'Medidor + válvula' }, lines: { en: ['Oval-gear flow meter', 'H-bridge driver', 'Latching valve'], es: ['Medidor de engranajes ovalados', 'Driver puente H', 'Válvula latching'] }, accent: true },
    ],
    problem: {
      en: 'Applying the right amount of liquid by hand is slow and inconsistent. The tool had to deliver an exact dose every time, run on a battery all day and be simple for operators in the field.',
      es: 'Aplicar a mano la cantidad correcta de líquido es lento e inconsistente. La herramienta debía entregar una dosis exacta cada vez, funcionar con batería toda la jornada y ser sencilla para los operarios en campo.',
    },
    role: {
      en: 'Hardware and firmware: PCB design, power stage, valve control, flow measurement firmware and calibration.',
      es: 'Hardware y firmware: diseño de la PCB, etapa de potencia, control de la válvula, firmware de medición de caudal y calibración.',
    },
    challenges: [
      { title: { en: 'Exact dose', es: 'Dosis exacta' }, text: { en: 'The controller counts the flow meter pulses and closes the valve at the target. Calibration brought accuracy to 1–3 % depending on the dose.', es: 'El controlador cuenta los pulsos del medidor y cierra la válvula al llegar al objetivo. La calibración llevó la exactitud a 1–3 % según la dosis.' } },
      { title: { en: 'All-day battery', es: 'Batería para toda la jornada' }, text: { en: 'A latching valve only draws current while switching, driven by an H-bridge, so holding it open or closed costs no energy.', es: 'La válvula latching solo consume corriente al conmutar, manejada con un puente H, así que mantenerla abierta o cerrada no gasta energía.' } },
      { title: { en: 'Use the whole battery', es: 'Aprovechar toda la batería' }, text: { en: 'A buck-boost stage keeps the supply stable from a full to an almost empty LiPo cell.', es: 'Una etapa buck-boost mantiene la alimentación estable desde la celda LiPo llena hasta casi vacía.' } },
    ],
    results: [
      { value: '1–3 %', label: { en: 'dosing accuracy', es: 'exactitud de dosificación' } },
      { value: '25–300 mL', label: { en: 'dose range', es: 'rango de dosis' } },
      { value: { en: 'Field', es: 'Campo' }, label: { en: 'validated', es: 'validado' } },
    ],
  },

  {
    id: 'solar-sign',
    kind: 'case',
    title: { en: 'Solar LED road sign', es: 'Señal LED solar para vías' },
    cardTitle: { en: 'Solar LED road sign', es: 'Señal LED solar' },
    eyebrow: { en: 'PROFESSIONAL WORK · ROAD INFRASTRUCTURE', es: 'TRABAJO PROFESIONAL · INFRAESTRUCTURA VIAL' },
    line: {
      en: 'Unattended signaling with firmware-based solar charge management.',
      es: 'Señalización desatendida con gestión de carga solar en firmware.',
    },
    summary: {
      en: 'A solar-powered LED arrow sign for road work zones that runs day and night on its own, with the battery charger implemented in firmware and compliance with national road signage standards.',
      es: 'Una flecha LED con energía solar para zonas de obra en vías que funciona sola día y noche, con el cargador de batería implementado en firmware y cumplimiento de la normativa nacional de señalización.',
    },
    tags: ['AVR', 'Solar charging', 'PWM', 'LED matrix', 'Standards compliance'],
    cardTags: ['AVR', 'Solar', 'PWM'],
    diagram: [
      { tag: { en: 'ENERGY', es: 'ENERGÍA' }, title: { en: 'Solar + battery', es: 'Solar + batería' }, lines: { en: ['Solar panel', 'PWM charge stage', 'Battery'], es: ['Panel solar', 'Etapa de carga PWM', 'Batería'] } },
      { link: { en: 'charge control', es: 'control de carga' }, back: { en: 'bulk · absorption · float', es: 'bulk · absorción · flotación' } },
      { tag: { en: 'CONTROL', es: 'CONTROL' }, title: { en: 'Controller', es: 'Controlador' }, lines: { en: ['AVR · custom PCB', 'Charger in firmware', 'Signal patterns'], es: ['AVR · PCB propia', 'Cargador en firmware', 'Patrones de señal'] } },
      { link: { en: 'PWM', es: 'PWM' } },
      { tag: { en: 'OUTPUT', es: 'SALIDA' }, title: { en: 'LED arrow', es: 'Flecha LED' }, lines: { en: ['High-visibility LEDs', 'Standard patterns', 'Day and night'], es: ['LEDs de alta visibilidad', 'Patrones normativos', 'Día y noche'] }, accent: true },
    ],
    problem: {
      en: 'Road work zones need clear signaling around the clock, often where there is no power grid and nobody to check the equipment every day.',
      es: 'Las zonas de obra en vías necesitan señalización clara todo el día, muchas veces donde no hay red eléctrica ni alguien que revise el equipo a diario.',
    },
    role: {
      en: 'Electronics and firmware: power and charging design, LED control, compliance with road signage standards, and a design ready for third-party manufacturing.',
      es: 'Electrónica y firmware: diseño de potencia y carga, control de LEDs, cumplimiento de la normativa de señalización y un diseño listo para fabricación por un tercero.',
    },
    challenges: [
      { title: { en: 'Charger in firmware', es: 'Cargador en firmware' }, text: { en: 'A three-stage solar charger (bulk, absorption, float) implemented with PWM in the microcontroller, instead of a dedicated charger IC.', es: 'Un cargador solar de tres etapas (bulk, absorción y flotación) implementado con PWM en el microcontrolador, en lugar de un circuito integrado dedicado.' } },
      { title: { en: 'Unattended operation', es: 'Operación desatendida' }, text: { en: 'Designed to run outdoors day and night without daily maintenance.', es: 'Diseñada para funcionar a la intemperie, día y noche, sin mantenimiento diario.' } },
      { title: { en: 'Meets the standard', es: 'Cumple la norma' }, text: { en: 'Signal patterns and visibility designed to comply with Colombian road signage regulations.', es: 'Patrones y visibilidad diseñados para cumplir la normativa colombiana de señalización vial.' } },
    ],
    results: [
      { value: { en: 'Deployed', es: 'En operación' }, label: { en: 'on public roads', es: 'en vías públicas' } },
      { value: { en: '3-stage', es: '3 etapas' }, label: { en: 'solar charging in firmware', es: 'carga solar en firmware' } },
      { value: { en: 'Built', es: 'Fabricada' }, label: { en: 'by a third-party manufacturer', es: 'por un fabricante externo' } },
    ],
  },
]

export default projects
