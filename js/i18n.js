/**
 * Kintsu v1.0.2 — Bilingual Dictionary (ES / EN)
 * Strict parity · Tone: Lotus Neo / Anderson-Oloroso (sober, technical, honest)
 */

const ES = {
  // Navegación
  'nav.philosophy': 'Filosofía',
  'nav.benefits': 'Arquitectura',
  'nav.rescue': 'Modo Rescate',
  'nav.privacy': 'Privacidad',
  'nav.download': 'Descargar APK',

  // Hero
  'hero.eyebrow': 'SISTEMA OPERATIVO DE IDENTIDAD ADAPTATIVA · ANDROID',
  'hero.title': 'Forja tu carácter, a tu ritmo.',
  'hero.subtitle':
    'Gestor de hábitos y ejecución diaria 100% offline-first para Android. Limita cada jornada a 3 Victorias Troncales, recalibra la carga en días de baja energía con Modo Rescate y protege tus datos sin permiso INTERNET.',
  'hero.ctaDownload': 'Descargar APK v1.0.2',
  'hero.ctaGuide': 'Guía de instalación',
  'hero.meta': 'Android 8.0+ (API 26–35) · 92.25 MB · SQLite WAL · Cero telemetría',

  // Filosofía, Misión y Visión
  'philosophy.eyebrow': '01 · FILOSOFÍA KINTSUGI',
  'philosophy.title': 'Las grietas no invalidan la pieza; repararla con oro la vuelve más sólida.',
  'philosophy.lead':
    'Frente a listas infinitas y contadores punitivos que castigan un mal día, Kintsu aplica sobriedad visual y disciplina adaptable a tu energía real.',
  'philosophy.missionLabel': 'MISIÓN',
  'philosophy.missionTitle': 'Sostener la constancia sin romper el criterio',
  'philosophy.missionBody':
    'Traducir metas de largo plazo en un máximo manejable de tres acciones esenciales por día, ajustando la duración a tu estado real en lugar de abandonar el sistema.',
  'philosophy.visionLabel': 'VISIÓN',
  'philosophy.visionTitle': 'Productividad sobria y propiedad total de tus registros',
  'philosophy.visionBody':
    'Demostrar que una herramienta personal de alto rigor no necesita servidores, cuentas ni rastreadores: solo buen modelado de datos, diseño legible y control local.',
  'philosophy.ethosLabel': 'ETHOS LOTUS NEO',
  'philosophy.ethosTitle': 'Cero ruido, cero culpa, datos verificables',
  'philosophy.ethosBody':
    'Sin gamificación estridente ni notificaciones invasivas. El oro se reserva exclusivamente para el foco, el progreso real y tus Victorias Troncales.',

  // Beneficios & Pilares
  'benefits.eyebrow': '02 · ARQUITECTURA DE HÁBITOS',
  'benefits.title': 'Cuatro pilares y seis piezas diseñadas para durar',
  'benefits.subtitle':
    'Cada módulo responde a una restricción real de tiempo, atención o energía en la rutina diaria.',
  'benefits.pillarsTitle': 'Los 4 pilares de identidad',
  'pillars.craft.name': 'Oficio',
  'pillars.craft.desc': 'Maestría técnica, estudio profundo, código y proyectos propios.',
  'pillars.body.name': 'Cuerpo y Temple',
  'pillars.body.desc': 'Entrenamiento físico, descanso regular y resistencia cotidiana.',
  'pillars.mind.name': 'Mente y Voz',
  'pillars.mind.desc': 'Lectura, escritura reflexiva, claridad mental y expresión verbal.',
  'pillars.anchor.name': 'Ancla',
  'pillars.anchor.desc': 'Vínculos presenciales, familia, fe, propósito y pausa consciente.',

  'benefits.card1.tag': 'ANTI-SATURACIÓN',
  'benefits.card1.title': '3 Victorias Troncales',
  'benefits.card1.body':
    'Límite estricto de 3 victorias esenciales por día en base de datos y store. Las tareas secundarias suman sin bloquear ni penalizar tu Día Ganado.',
  'benefits.card2.tag': 'RITMO SEMANAL',
  'benefits.card2.title': '5 Perfiles de Jornada',
  'benefits.card2.body':
    'Configura cada día de la semana entre Construcción Intensa, Jornada Completa, Media Jornada, Ancla Dominical o Sobretiempo según tu carga real.',
  'benefits.card3.tag': 'TEMPLE PRÁCTICO',
  'benefits.card3.title': 'Incomodidad Voluntaria',
  'benefits.card3.body':
    'Bitácora sobria para documentar 1 reto semanal o mensual fuera de tu zona de confort, clasificado por categoría y acompañado de reflexión breve.',
  'benefits.card4.tag': 'CIERRE DOMINICAL',
  'benefits.card4.title': 'Espejo Semanal en 3 min',
  'benefits.card4.body':
    'Tres preguntas concretas cada semana: qué sostuvo tu carácter, dónde hubo fricción real y cuál será el único ajuste para la siguiente.',
  'benefits.card5.tag': 'ERGONOMÍA VISUAL',
  'benefits.card5.title': 'Bitema + Letra 90%–130%',
  'benefits.card5.body':
    'Alternancia nativa entre Laca Obsidiana y Papel Washi con contraste WCAG verificado y cuatro escalas tipográficas (90%, 100%, 115%, 130%).',
  'benefits.card6.tag': 'EJECUCIÓN PRECISA',
  'benefits.card6.title': 'Temporizador determinista',
  'benefits.card6.body':
    'Cálculo por marcas de tiempo monotónicas inmune al modo Doze de Android. Las alarmas locales se programan solo si asignas una hora ancla fija.',

  // Simulador Interactivo Modo Rescate
  'rescue.eyebrow': '03 · SIMULADOR INTERACTIVO',
  'rescue.title': 'Prueba el Modo Rescate según tu energía',
  'rescue.subtitle':
    'Registra cómo amaneciste hoy (1 a 5). Cuando la energía cae a 1 o 2, Kintsu recalibra automáticamente tus 3 Victorias Troncales a su duración mínima viable para sostener el ritmo sin romper el día.',
  'rescue.energyPrompt': 'Selecciona tu nivel de energía (1–5)',
  'rescue.statusNormal': 'Jornada estándar · Duración completa planificada',
  'rescue.statusRescue': 'Modo Rescate activo · Recalibrado a mínimo viable',
  'rescue.dayWon': '3/3 completadas = Día Ganado sin culpa',
  'rescue.loadLabel': 'Carga estimada de las 3 Victorias',

  // Privacidad & Arquitectura Offline
  'privacy.eyebrow': '04 · PRIVACIDAD Y SEGURIDAD',
  'privacy.title': 'Tus hábitos no salen de tu teléfono.',
  'privacy.subtitle':
    'La arquitectura offline-first no es un discurso comercial: está compilada y restringida en el manifiesto nativo de Android.',
  'privacy.p1.title': 'SQLite WAL Local',
  'privacy.p1.body':
    'Persistencia íntegra en kintsu.db mediante expo-sqlite en modo Write-Ahead Logging, transacciones atómicas y consultas SQL parametrizadas.',
  'privacy.p2.title': 'Sin permiso INTERNET',
  'privacy.p2.body':
    'Los builds de lanzamiento bloquean android.permission.INTERNET, ubicación, contactos, cámara, micrófono y almacenamiento externo.',
  'privacy.p3.title': 'Sin cuentas ni telemetría',
  'privacy.p3.body':
    'No existe registro de usuario, analítica oculta, AD_ID ni actualizaciones OTA silenciosas (updates.enabled = false).',
  'privacy.p4.title': 'allowBackup=false · aapt2 auditado',
  'privacy.p4.body':
    'Respaldo automático en nube deshabilitado en AndroidManifest y permisos finales verificados mediante inspección binaria con aapt2.',

  // Descarga e Instalación APK
  'download.eyebrow': '05 · DISTRIBUCIÓN DIRECTA ANDROID',
  'download.title': 'Descarga Kintsu v1.0.2',
  'download.subtitle':
    'Paquete APK standalone firmado para Android 8.0+ (API 26–35). Verifica la huella criptográfica antes de instalar.',
  'download.primaryBtn': 'Descargar APK (92.25 MB)',
  'download.copySha': 'Copiar SHA-256',
  'download.copiedSha': 'SHA-256 copiado',
  'download.qrCaption': 'Escanea desde tu teléfono Android para iniciar la descarga directa del APK.',
  'download.stepsTitle': 'Instalación paso a paso en Android',
  'download.step1.title': '1. Descarga y verifica',
  'download.step1.body':
    'Obtén el archivo .apk desde el enlace directo o código QR y comprueba si deseas la suma SHA-256 publicada arriba.',
  'download.step2.title': '2. Habilita origen confiable',
  'download.step2.body':
    'Al abrir el APK, Android solicitará permiso para instalar aplicaciones desconocidas desde tu navegador o gestor de archivos.',
  'download.step3.title': '3. Ejecuta sin conexión',
  'download.step3.body':
    'Abre Kintsu, define tus 3 Victorias Troncales y ajusta tu mapa semanal. Todo opera en SQLite local desde el primer segundo.',
  'download.easNote':
    'Nota de transparencia: el botón descarga directamente el artefacto APK firmado generado en EAS Cloud (build v1.0.2) e íntegro respecto al hash SHA-256 mostrado.',

  // Modal de instalación y Footer
  'modal.title': 'Guía rápida de instalación (APK v1.0.2)',
  'modal.close': 'Cerrar',
  'modal.startDownload': 'Iniciar descarga del APK',
  'footer.tagline': 'Kintsu — Sistema Operativo de Identidad Adaptativa para Android.',
  'footer.builtBy': 'Diseñado y desarrollado por Henrik Anderson Oloroso García · Lotus Neo.',
  'footer.rights': 'Distribución directa verificada · Sin cuentas ni rastreo.',
};

const EN = {
  // Navigation
  'nav.philosophy': 'Philosophy',
  'nav.benefits': 'Architecture',
  'nav.rescue': 'Rescue Mode',
  'nav.privacy': 'Privacy',
  'nav.download': 'Download APK',

  // Hero
  'hero.eyebrow': 'ADAPTIVE IDENTITY OPERATING SYSTEM · ANDROID',
  'hero.title': 'Forge your character, at your own pace.',
  'hero.subtitle':
    'A 100% offline-first daily execution and habit system for Android. Cap every day at 3 Core Victories, recalibrate workload on low-energy days with Rescue Mode, and keep your data private without the INTERNET permission.',
  'hero.ctaDownload': 'Download APK v1.0.2',
  'hero.ctaGuide': 'Install guide',
  'hero.meta': 'Android 8.0+ (API 26–35) · 92.25 MB · Local SQLite WAL · Zero telemetry',

  // Philosophy, Mission & Vision
  'philosophy.eyebrow': '01 · KINTSUGI PHILOSOPHY',
  'philosophy.title': 'Cracks do not ruin the vessel; repairing them with gold makes it stronger.',
  'philosophy.lead':
    'Instead of endless to-do lists and punitive streak counters that break on hard days, Kintsu pairs visual restraint with discipline tailored to your actual energy.',
  'philosophy.missionLabel': 'MISSION',
  'philosophy.missionTitle': 'Sustain consistency without losing judgment',
  'philosophy.missionBody':
    'Turn long-term goals into a manageable ceiling of three essential actions per day, scaling duration to your current capacity instead of abandoning the system.',
  'philosophy.visionLabel': 'VISION',
  'philosophy.visionTitle': 'Sober productivity and full ownership of your records',
  'philosophy.visionBody':
    'Prove that a rigorous personal tool needs no cloud accounts, servers, or trackers—only disciplined data modeling, readable typography, and local control.',
  'philosophy.ethosLabel': 'LOTUS NEO ETHOS',
  'philosophy.ethosTitle': 'Zero noise, zero guilt, verifiable engineering',
  'philosophy.ethosBody':
    'No loud gamification or intrusive nudges. Gold is strictly reserved for focus, honest progress, and your Core Victories.',

  // Benefits & Pillars
  'benefits.eyebrow': '02 · HABIT ARCHITECTURE',
  'benefits.title': 'Four pillars and six mechanisms built to endure',
  'benefits.subtitle':
    'Every module addresses a concrete constraint of time, attention, or energy in daily execution.',
  'benefits.pillarsTitle': 'The 4 identity pillars',
  'pillars.craft.name': 'Craft',
  'pillars.craft.desc': 'Technical mastery, deep study, code, and personal builds.',
  'pillars.body.name': 'Body & Grit',
  'pillars.body.desc': 'Physical training, steady sleep, and everyday resilience.',
  'pillars.mind.name': 'Mind & Voice',
  'pillars.mind.desc': 'Reading, reflective writing, mental clarity, and articulation.',
  'pillars.anchor.name': 'Anchor',
  'pillars.anchor.desc': 'In-person bonds, family, faith, purpose, and intentional rest.',

  'benefits.card1.tag': 'ANTI-OVERLOAD',
  'benefits.card1.title': '3 Core Victories',
  'benefits.card1.body':
    'Hard limit of 3 essential victories per day enforced across UI, store, and SQLite. Secondary tasks add value without blocking or penalizing Day Won.',
  'benefits.card2.tag': 'WEEKLY CADENCE',
  'benefits.card2.title': '5 Day Profiles',
  'benefits.card2.body':
    'Map each weekday across Intensive Build, Full Workday, Half Day, Sunday Anchor, or Overtime to match your real schedule.',
  'benefits.card3.tag': 'PRACTICAL GRIT',
  'benefits.card3.title': 'Voluntary Discomfort',
  'benefits.card3.body':
    'A sober log to document 1 weekly or monthly challenge outside your comfort zone, tagged by category with a concise reflection.',
  'benefits.card4.tag': 'SUNDAY REVIEW',
  'benefits.card4.title': '3-Min Weekly Mirror',
  'benefits.card4.body':
    'Three focused prompts each week: what anchored your character, where real friction occurred, and one concrete adjustment for next week.',
  'benefits.card5.tag': 'VISUAL ERGONOMICS',
  'benefits.card5.title': 'Dual Theme + 90%–130% Type',
  'benefits.card5.body':
    'Native switching between Obsidian Lacquer and Washi Paper with verified WCAG contrast and four font scales (90%, 100%, 115%, 130%).',
  'benefits.card6.tag': 'DETERMINISTIC TIMING',
  'benefits.card6.title': 'Resilient Timer & Optional Alarms',
  'benefits.card6.body':
    'Monotonic timestamp math immune to Android Doze jumps. Exact local alarms are scheduled only when you explicitly set a fixed anchor window.',

  // Rescue Mode Interactive Simulator
  'rescue.eyebrow': '03 · INTERACTIVE SIMULATOR',
  'rescue.title': 'Test Rescue Mode against your energy level',
  'rescue.subtitle':
    'Log how you feel today (1 to 5). When energy drops to 1 or 2, Kintsu recalibrates your 3 Core Victories to their minimum viable duration so you protect momentum without burnout.',
  'rescue.energyPrompt': 'Select your energy level (1–5)',
  'rescue.statusNormal': 'Standard day · Full planned duration',
  'rescue.statusRescue': 'Rescue Mode active · Scaled to minimum viable',
  'rescue.dayWon': '3/3 completed = Day Won without guilt',
  'rescue.loadLabel': 'Estimated load across 3 Victories',

  // Privacy & Offline Architecture
  'privacy.eyebrow': '04 · PRIVACY & SECURITY',
  'privacy.title': 'Your habits never leave your device.',
  'privacy.subtitle':
    'Offline-first is not marketing copy—it is enforced at build time in the Android native manifest.',
  'privacy.p1.title': 'Local SQLite WAL',
  'privacy.p1.body':
    'All state lives in kintsu.db via expo-sqlite in Write-Ahead Logging mode, atomic transactions, and parameterized SQL queries.',
  'privacy.p2.title': 'No INTERNET Permission',
  'privacy.p2.body':
    'Release builds strip android.permission.INTERNET along with location, contacts, camera, microphone, and external storage access.',
  'privacy.p3.title': 'No Accounts or Telemetry',
  'privacy.p3.body':
    'Zero user sign-ups, hidden analytics, AD_ID tracking, or silent OTA updates (updates.enabled = false).',
  'privacy.p4.title': 'allowBackup=false · aapt2 Audited',
  'privacy.p4.body':
    'Automatic Android cloud backup is disabled in the manifest and final permissions are verified via binary aapt2 inspection.',

  // APK Download & Installation
  'download.eyebrow': '05 · DIRECT ANDROID DISTRIBUTION',
  'download.title': 'Download Kintsu v1.0.2',
  'download.subtitle':
    'Signed standalone APK for Android 8.0+ (API 26–35). Verify the cryptographic digest before installing.',
  'download.primaryBtn': 'Download APK (92.25 MB)',
  'download.copySha': 'Copy SHA-256',
  'download.copiedSha': 'SHA-256 copied',
  'download.qrCaption': 'Scan from your Android device to start the direct APK download.',
  'download.stepsTitle': 'Step-by-step Android installation',
  'download.step1.title': '1. Download & verify',
  'download.step1.body':
    'Fetch the .apk file via the direct link or QR code and optionally verify the SHA-256 checksum published above.',
  'download.step2.title': '2. Allow trusted source',
  'download.step2.body':
    'When opening the APK, Android will prompt you to allow installing unknown apps from your browser or file manager.',
  'download.step3.title': '3. Run completely offline',
  'download.step3.body':
    'Launch Kintsu, define your 3 Core Victories, and set your weekly day profile map. Everything runs in local SQLite immediately.',
  'download.easNote':
    'Transparency note: this button downloads the signed APK artifact built on EAS Cloud (v1.0.2) matching the published SHA-256 digest.',

  // Install Modal & Footer
  'modal.title': 'Quick Install Guide (APK v1.0.2)',
  'modal.close': 'Close',
  'modal.startDownload': 'Start APK download',
  'footer.tagline': 'Kintsu — Adaptive Identity Operating System for Android.',
  'footer.builtBy': 'Designed and built by Henrik Anderson Oloroso García · Lotus Neo.',
  'footer.rights': 'Verified direct release · No accounts, no tracking.',
};

/**
 * Wraps a flat translation dictionary so callers can access keys either via
 * flat dot-notation (`dict['nav.philosophy']`) or nested traversal (`dict.nav.philosophy`).
 */
function createDualLookupDictionary(flatDict, prefix = '') {
  return new Proxy(flatDict, {
    get(target, prop) {
      if (typeof prop !== 'string' || prop === 'then') {
        return undefined;
      }
      if (prefix === '' && Object.prototype.hasOwnProperty.call(target, prop)) {
        return target[prop];
      }
      const fullKey = prefix ? `${prefix}.${prop}` : prop;
      if (Object.prototype.hasOwnProperty.call(target, fullKey)) {
        return target[fullKey];
      }
      const nestedPrefix = `${fullKey}.`;
      const hasNested = Object.keys(target).some((k) => k.startsWith(nestedPrefix));
      if (hasNested) {
        return createDualLookupDictionary(target, fullKey);
      }
      return Reflect.get(target, prop);
    },
    has(target, prop) {
      if (typeof prop !== 'string') return false;
      const fullKey = prefix ? `${prefix}.${prop}` : prop;
      if (Object.prototype.hasOwnProperty.call(target, fullKey)) return true;
      const nestedPrefix = `${fullKey}.`;
      return Object.keys(target).some((k) => k.startsWith(nestedPrefix));
    },
    ownKeys(target) {
      if (prefix === '') {
        return Object.keys(target);
      }
      const nestedPrefix = `${prefix}.`;
      const segments = new Set();
      for (const k of Object.keys(target)) {
        if (k.startsWith(nestedPrefix)) {
          const rest = k.slice(nestedPrefix.length);
          const first = rest.split('.')[0];
          if (first) segments.add(first);
        }
      }
      return Array.from(segments);
    },
    getOwnPropertyDescriptor(target, prop) {
      if (typeof prop !== 'string') return undefined;
      const fullKey = prefix ? `${prefix}.${prop}` : prop;
      if (Object.prototype.hasOwnProperty.call(target, fullKey)) {
        return { enumerable: true, configurable: true, value: target[fullKey] };
      }
      const nestedPrefix = `${fullKey}.`;
      if (Object.keys(target).some((k) => k.startsWith(nestedPrefix))) {
        return { enumerable: true, configurable: true, value: createDualLookupDictionary(target, fullKey) };
      }
      return undefined;
    },
  });
}

export const TRANSLATIONS = Object.freeze({
  es: createDualLookupDictionary(ES),
  en: createDualLookupDictionary(EN),
});
