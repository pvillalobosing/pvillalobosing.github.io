// The portfolio projects (the carousel shows them in this order).
//
// kind: 'robot' -> full project page (photos, PCB viewer, video). Used for every
//                  project you can show openly, not only robots.
// links.code: false hides the GitHub button; links.press shows an article button.
// media.feature: a photo shown in the video slot when there is no video.
// kind: 'case'  -> confidential case study (block diagram + an illustrated board, no photos)
//
// IMAGES: put each file in public/media/<project id>/ with the exact name
// listed under `media`. While a file is missing, the site shows a placeholder
// with its description, so nothing breaks.
// VIDEO: paste the YouTube video ID in `media.youtube` (e.g. 'dQw4w9WgXcQ').

const projects = [
  {
    id: 'minisumo-rc',
    kind: 'robot',
    title: { en: 'RC mini-sumo robot', es: 'Robot minisumo RC' },
    cardTitle: { en: 'RC mini-sumo robot', es: 'Minisumo RC' },
    eyebrow: { en: 'COMPETITION ROBOTICS · UNIVERSITY', es: 'ROBÓTICA DE COMPETENCIA · UNIVERSIDAD' },
    line: {
      en: 'Radio-controlled 500 g fighter: ESP32, PlayStation controller over Bluetooth and a 4-layer PCB.',
      es: 'Luchador radiocontrolado de 500 g: ESP32, control de PlayStation por Bluetooth y PCB de 4 capas.',
    },
    summary: {
      en: 'A remote-controlled mini-sumo driven with a PlayStation controller over Bluetooth. I designed the 4-layer PCB in Altium and wrote the firmware, with smooth control and several driving modes. It won Robotic People in Cartagena and competed internationally at RSM in Brazil.',
      es: 'Un minisumo radiocontrolado que se maneja con un control de PlayStation por Bluetooth. Diseñé la PCB de 4 capas en Altium y escribí el firmware, con control suave y varios modos de manejo. Ganó Robotic People en Cartagena y compitió a nivel internacional en RSM, en Brasil.',
    },
    tags: ['ESP32', 'Bluetooth', '4-layer PCB', 'Motor drivers', 'Altium'],
    cardTags: ['ESP32', 'Bluetooth', 'Altium'],
    meta: [
      { label: { en: 'Role', es: 'Rol' }, value: { en: 'PCB + firmware', es: 'PCB + firmware' } },
      { label: { en: 'Result', es: 'Resultado' }, value: { en: 'Robotic People champion', es: 'Campeón Robotic People' }, accent: true },
      { label: { en: 'Tools', es: 'Herramientas' }, value: 'Altium · ESP32' },
    ],
    challenge: {
      en: 'A mini-sumo must fit in 10 × 10 cm and weigh at most 500 g. Two robots meet in a ring and the one that pushes the other out wins. In the RC category the driver decides the strategy, so the robot has to respond instantly and predictably to every command while it takes the hits.',
      es: 'Un minisumo debe caber en 10 × 10 cm y pesar máximo 500 g. Dos robots se enfrentan en un ring y gana el que saque al otro. En la categoría RC el piloto decide la estrategia, así que el robot tiene que responder al instante y de forma predecible a cada orden mientras recibe los golpes.',
    },
    approach: {
      en: 'An ESP32 receives the PlayStation controller directly over Bluetooth, with no separate receiver. A 4-layer board integrates the microcontroller, motor drivers and power stage, and the firmware turns the stick input into smooth motor commands with several driving modes.',
      es: 'Un ESP32 recibe el control de PlayStation directamente por Bluetooth, sin receptor aparte. Una tarjeta de 4 capas integra el microcontrolador, los drivers de motor y la etapa de potencia, y el firmware convierte la entrada del joystick en órdenes suaves para los motores, con varios modos de manejo.',
    },
    decisions: [
      {
        title: { en: '4 layers in 10 cm', es: '4 capas en 10 cm' },
        text: {
          en: 'A 4-layer board in Altium let me fit the ESP32, the regulation and the motor outputs on a single PCB narrower than the robot, with no loose wiring that fails under impacts.',
          es: 'Una tarjeta de 4 capas en Altium me permitió integrar el ESP32, la regulación y las salidas a motores en una sola PCB más angosta que el robot, sin cables sueltos que fallen con los golpes.',
        },
      },
      {
        title: { en: 'Controller over Bluetooth', es: 'Control por Bluetooth' },
        text: {
          en: 'A standard PlayStation controller paired straight to the ESP32 means no separate radio receiver is needed, saving space and weight and giving the driver a familiar controller.',
          es: 'Un control de PlayStation emparejado directo con el ESP32 evita depender de un receptor de radio aparte, ahorra espacio y peso y le da al piloto un control conocido.',
        },
      },
      {
        title: { en: 'Smooth control, several modes', es: 'Control suave y varios modos' },
        text: {
          en: 'The firmware smooths the response so the driver keeps precise control while pushing, and switches between driving modes depending on the moment of the fight.',
          es: 'El firmware suaviza la respuesta para que el piloto mantenga un control preciso al empujar, y cambia entre modos de manejo según el momento del combate.',
        },
      },
    ],
    results: [
      { value: { en: 'Champion', es: 'Campeón' }, label: 'Robotic People · Cartagena' },
      { value: { en: '2nd round', es: '2.ª ronda' }, label: { en: 'RSM · Brazil (international)', es: 'RSM · Brasil (internacional)' } },
      { value: { en: '4 layers', es: '4 capas' }, label: { en: 'PCB designed in Altium', es: 'PCB diseñada en Altium' } },
    ],
    links: { code: false },
    media: {
      cover: { file: 'cover.jpg', pos: '50% 48%', label: { en: 'The RC mini-sumo with its aluminium wedge', es: 'El minisumo RC con su cuchilla de aluminio' } },
      hero: { file: 'pcb-3d-clean.png', label: { en: '3D render of the PCB in Altium', es: 'Render 3D de la PCB en Altium' } },
      gallery: [
        { file: 'pcb-assembled.jpg', pos: '50% 38%', label: { en: 'Assembled board with the ESP32', es: 'Tarjeta ensamblada con el ESP32' } },
        { file: 'podium.jpg', pos: '50% 43%', label: { en: 'Champions at Robotic People, Cartagena', es: 'Campeones en Robotic People, Cartagena' } },
        { file: 'schematic-clean.png', wide: true, fit: 'contain', label: { en: 'Schematic: ESP32, regulation, reset and programming', es: 'Esquemático: ESP32, regulación, reset y programación' } },
      ],
      youtube: '',
      video: { file: 'combat-web.mp4', poster: 'combat-poster.jpg', label: { en: 'Video: RC mini-sumo match', es: 'Video: combate de minisumo RC' } },
      videoLabel: { en: 'Video: a full match, 15–30 s', es: 'Video: un combate completo, 15–30 s' },
      // Altium screenshots of each copper layer, shown one at a time.
      boardRatio: '376 / 780',
      layers: [
        { file: 'layer-top.png', chip: 'Top', color: '#E0443A', label: { en: 'Top layer', es: 'Capa superior' } },
        { file: 'layer-2.png', chip: 'L2', color: '#B8892E', label: { en: 'Inner layer 2', es: 'Capa interna 2' } },
        { file: 'layer-3.png', chip: 'L3', color: '#5FD3F0', label: { en: 'Inner layer 3', es: 'Capa interna 3' } },
        { file: 'layer-bottom.png', chip: 'Bottom', color: '#3D5BF0', label: { en: 'Bottom layer', es: 'Capa inferior' } },
      ],
      schematicPdf: '',
    },
    // Board viewer hotspots: x / y are percentages over the layer images.
    hotspots: [
      { x: 50, y: 42, title: { en: 'ESP32-WROOM-32', es: 'ESP32-WROOM-32' }, text: { en: 'Pairs with the PlayStation controller over Bluetooth and runs the control firmware and the driving modes.', es: 'Se empareja con el control de PlayStation por Bluetooth y ejecuta el firmware de control y los modos de manejo.' } },
      { x: 50, y: 10, title: { en: 'Antenna keep-out', es: 'Zona libre bajo la antena' }, text: { en: 'No copper on any of the four layers under the ESP32 antenna, so the Bluetooth link keeps its range inside the robot.', es: 'Ninguna de las cuatro capas lleva cobre bajo la antena del ESP32, para que el enlace Bluetooth no pierda alcance dentro del robot.' } },
      { x: 15, y: 77, title: { en: 'Motor outputs', es: 'Salidas a motores' }, text: { en: 'Pads M1A/M1B and M2A/M2B for the two drive motors.', es: 'Pads M1A/M1B y M2A/M2B para los dos motores de tracción.' } },
      { x: 15, y: 90, title: { en: 'Battery input', es: 'Entrada de batería' }, text: { en: 'VBAT and GND pads. From here the board regulates 5 V and 3.3 V for the logic.', es: 'Pads de VBAT y GND. Desde aquí la tarjeta regula 5 V y 3,3 V para la lógica.' } },
      { x: 75, y: 55, title: { en: '4-layer stack-up', es: 'Apilado de 4 capas' }, text: { en: 'Switch between the layers on the left: the two inner layers carry copper planes, which frees the outer layers for routing in a very small board.', es: 'Cambia de capa a la izquierda: las dos capas internas llevan planos de cobre, lo que libera las externas para el ruteo en una tarjeta muy pequeña.' } },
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
      { value: { en: 'Own PCB', es: 'PCB propia' }, label: { en: 'sensor array included', es: 'con la regleta integrada' } },
    ],
    media: {
      cover: { file: 'robot-web.jpg', pos: '50% 56%', label: { en: 'The line follower with its 16-sensor array', es: 'El velocista con su regleta de 16 sensores' } },
      hero: { file: 'robot-web.jpg', label: { en: 'The assembled line follower', es: 'El velocista ensamblado' } },
      // No PCB files for this robot yet: the photo replaces the board explorer.
      board: false,
      gallery: [],
      youtube: '',
      video: { file: 'race-web.mp4', poster: 'race-poster.jpg', label: { en: 'Video: the robot racing on the track', es: 'Video: el robot compitiendo en la pista' } },
      videoLabel: { en: 'Video: one lap on the track', es: 'Video: una vuelta a la pista' },
      layers: { top: 'layer-top.png', bottom: 'layer-bottom.png', silk: 'layer-silk.png' },
      schematicPdf: '',
    },
    hotspots: [
      { x: 50, y: 50, title: { en: 'Microcontroller', es: 'Microcontrolador' }, text: { en: 'Reads the sensor array and computes the steering correction for each motor.', es: 'Lee la regleta y calcula la corrección de dirección para cada motor.' } },
      { x: 52, y: 8, title: { en: 'Sensor array', es: 'Regleta de sensores' }, text: { en: '16 reflective sensors that give a fine reading of where the line is.', es: '16 sensores reflectivos que dan una lectura fina de dónde está la línea.' } },
      { x: 75, y: 47, title: { en: 'Motor driver', es: 'Driver de motores' }, text: { en: 'Drives both motors with PWM for independent speed on each wheel.', es: 'Controla ambos motores por PWM para manejar la velocidad de cada rueda.' } },
      { x: 20, y: 26, title: { en: 'Power input', es: 'Entrada de potencia' }, text: { en: 'Battery input and regulation for the logic and the sensors.', es: 'Entrada de batería y regulación para la lógica y los sensores.' } },
    ],
  },

  {
    id: 'venaguia',
    kind: 'robot',
    title: { en: 'Guided IV cannulation', es: 'Canalización guiada' },
    cardTitle: { en: 'Guided IV cannulation', es: 'Canalización guiada' },
    eyebrow: { en: 'UNDERGRADUATE THESIS · BIOMEDICAL DEVICE · 2024', es: 'PROYECTO DE GRADO · DISPOSITIVO BIOMÉDICO · 2024' },
    line: {
      en: 'Thesis: an infrared vein finder and a syringe clip that shows the insertion angle with LEDs.',
      es: 'Tesis: un detector de venas por infrarrojo y una guía en la jeringa que indica el ángulo con LEDs.',
    },
    summary: {
      en: 'A system to shorten the learning curve of nursing students when placing an IV line, designed with Design Thinking and feedback from nurses and doctors. A pencil-shaped device finds the vein with infrared light, and a clip on the syringe shows the insertion angle with LEDs. A three-student team project at Universidad Central; I was in charge of the PCB, the enclosure, the firmware and the tests.',
      es: 'Un sistema para acortar la curva de aprendizaje de los estudiantes de enfermería al canalizar una vena, diseñado con Design Thinking y con retroalimentación de enfermeros y médicos. Un dispositivo en forma de lápiz ubica la vena con luz infrarroja, y una guía anclada a la jeringa indica el ángulo de inserción con LEDs. Fue un proyecto de tres estudiantes en la Universidad Central; tuve a mi cargo la PCB, la carcasa, el firmware y las pruebas.',
    },
    tags: ['STM32F103', 'MPU-6050', 'I²C', 'Altium', '3D-printed enclosure'],
    cardTags: ['STM32', 'IMU', 'Biomedical'],
    meta: [
      { label: { en: 'Role', es: 'Rol' }, value: { en: 'PCB · enclosure · firmware · tests', es: 'PCB · carcasa · firmware · pruebas' } },
      { label: { en: 'Context', es: 'Contexto' }, value: { en: 'Thesis · Universidad Central', es: 'Tesis · Universidad Central' }, accent: true },
      { label: { en: 'Year', es: 'Año' }, value: '2024' },
    ],
    challenge: {
      en: 'Placing an IV line depends on inserting the needle at the right angle, and nursing students learn it mostly by trial and error on real patients. The goal was objective, immediate feedback while they practice.',
      es: 'Canalizar una vena depende de insertar la aguja en el ángulo correcto, y los estudiantes de enfermería lo aprenden sobre todo por ensayo y error con pacientes reales. El objetivo era darles una referencia objetiva e inmediata mientras practican.',
    },
    approach: {
      en: 'A small device clips onto the syringe. An STM32F103 reads the inclination from an MPU-6050 over I²C and drives five LEDs (red, yellow, green, yellow, red) that show how close the needle is to the correct angle. A second prototype tested infrared light to make veins visible.',
      es: 'Un dispositivo pequeño se ancla a la jeringa. Un STM32F103 lee la inclinación de un MPU-6050 por I²C y maneja cinco LEDs (rojo, amarillo, verde, amarillo, rojo) que muestran qué tan cerca está la aguja del ángulo correcto. Un segundo prototipo probó la luz infrarroja para hacer visibles las venas.',
    },
    decisions: [
      {
        title: { en: 'Feedback without looking away', es: 'Referencia sin apartar la vista' },
        text: {
          en: 'The LED indicator sits on the syringe itself, so the user confirms the angle without taking their eyes off the insertion point.',
          es: 'La indicación LED va en la misma jeringa, así que el usuario confirma el ángulo sin quitar la vista del punto de inserción.',
        },
      },
      {
        title: { en: 'Small enough to hold', es: 'Lo bastante pequeño para sostenerlo' },
        text: {
          en: 'I designed the PCB and the enclosure together so the device stays light and does not change how the syringe is held.',
          es: 'Diseñé la PCB y la carcasa en conjunto para que el dispositivo fuera liviano y no cambiara la forma de sostener la jeringa.',
        },
      },
      {
        title: { en: 'Honest about the IR prototype', es: 'Lo que enseñó el prototipo infrarrojo' },
        text: {
          en: 'Infrared vein detection did not reach the expected performance. It stayed as an exploratory prototype and a clear line for future work.',
          es: 'La detección de venas por infrarrojo no alcanzó el desempeño esperado. Quedó como prototipo exploratorio y como una línea clara de trabajo futuro.',
        },
      },
    ],
    results: [
      { value: '2024', label: { en: 'thesis defended', es: 'proyecto sustentado' } },
      { value: { en: 'Published', es: 'Publicado' }, label: { en: 'Noticentral · Aug 2024', es: 'Noticentral · ago. 2024' } },
      { value: { en: 'Lead', es: 'A mi cargo' }, label: { en: 'PCB, enclosure, firmware, tests', es: 'PCB, carcasa, firmware, pruebas' } },
    ],
    links: {
      code: false,
      press: 'https://www.ucentral.edu.co/noticentral/unicentralistas-crean-dispositivo-para-canalizacion-intravenosa',
    },
    media: {
      cover: { file: 'prototype.webp', pos: '70% 60%', label: { en: 'Pencil-shaped infrared vein finder (left) and the angle guide on the syringe (right)', es: 'Detector infrarrojo en forma de lápiz (izq.) y la guía de ángulo en la jeringa (der.)' } },
      hero: { file: 'pcb-3d-clean.png', label: { en: '3D render of the PCB in Altium', es: 'Render 3D de la PCB en Altium' } },
      feature: { file: 'prototype.webp', label: { en: 'Pencil-shaped infrared vein finder (left) and the angle guide on the syringe (right)', es: 'Detector infrarrojo en forma de lápiz (izq.) y la guía de ángulo en la jeringa (der.)' } },
      gallery: [
        { file: 'enclosure.png', wide: true, fit: 'contain', label: { en: 'Enclosure render: the board clips onto the syringe', es: 'Render de la carcasa: la tarjeta se ancla a la jeringa' } },
        { file: 'schematic.png', wide: true, fit: 'contain', label: { en: 'Schematic: STM32, MPU-6050, LEDs, regulation and ST-Link', es: 'Esquemático: STM32, MPU-6050, LEDs, regulación y ST-Link' } },
      ],
      youtube: '',
      boardRatio: '662 / 799',
      layers: [
        { file: 'layer-top.png', chip: 'Top', color: '#E0443A', label: { en: 'Top layer', es: 'Capa superior' } },
        { file: 'layer-bottom.png', chip: 'Bottom', color: '#3D5BF0', label: { en: 'Bottom layer', es: 'Capa inferior' } },
      ],
      schematicPdf: '',
    },
    hotspots: [
      { x: 33, y: 64, title: { en: 'STM32F103 microcontroller', es: 'Microcontrolador STM32F103' }, text: { en: 'Reads the MPU-6050 over I²C, computes the syringe angle and decides which LED to light.', es: 'Lee el MPU-6050 por I²C, calcula el ángulo de la jeringa y decide qué LED encender.' } },
      { x: 57, y: 52, title: { en: 'Five-LED angle indicator', es: 'Indicador de ángulo con 5 LEDs' }, text: { en: 'Red, yellow, green, yellow, red, on the bottom side of the board so they face the user.', es: 'Rojo, amarillo, verde, amarillo y rojo, en la cara inferior de la tarjeta para que queden hacia el usuario.' } },
      { x: 90, y: 62, title: { en: 'ST-Link (SWD) header', es: 'Conector ST-Link (SWD)' }, text: { en: 'SWDIO, SWCLK, 3V and GND for programming and debugging the STM32.', es: 'SWDIO, SWCLK, 3V y GND para programar y depurar el STM32.' } },
      { x: 23, y: 5, title: { en: 'Power input', es: 'Entrada de alimentación' }, text: { en: '5 V input to an RT9193 regulator that supplies 3.3 V to the microcontroller and the sensor.', es: 'Entrada de 5 V hacia un regulador RT9193 que entrega 3,3 V al microcontrolador y al sensor.' } },
    ],
  },

  {
    id: 'field-monitoring',
    kind: 'case',
    // Generic drawing in the site's style, not the real board (public/media/<id>/).
    illustration: 'illustration.svg',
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
    // Generic drawing in the site's style, not the real board (public/media/<id>/).
    illustration: 'illustration.svg',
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
    // Generic drawing in the site's style, not the real board (public/media/<id>/).
    illustration: 'illustration.svg',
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
