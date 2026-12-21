export const es = {
  skipLink: 'Saltar al contenido',
  nav: {
    home: 'Inicio',
    primary: 'Principal',
    links: [
      { id: 'about', label: 'Sobre mí' },
      { id: 'work', label: 'Proyectos' },
      { id: 'capabilities', label: 'Servicios' },
      { id: 'contact', label: 'Contacto' },
    ],
    cta: 'Contáctame',
    menu: 'Menú',
    close: 'Cerrar',
    theme: { toDark: 'Cambiar a tema oscuro', toLight: 'Cambiar a tema claro' },
  },
  hero: {
    eyebrow: 'Desarrollador independiente y creador',
    headline: { before: 'Ideas hechas', accent: 'experiencias', after: 'digitales.' },
    supporting:
      'Diseño y desarrollo sitios web, aplicaciones web y productos digitales que combinan funcionalidad, tecnología y creatividad.',
    primaryCta: 'Ver mis proyectos',
    secondaryCta: 'Contáctame',
    disciplines: ['Sitios web', 'Aplicaciones web', 'Software', 'Productos digitales', 'Sistemas backend', 'APIs e integraciones'],
    scroll: 'Desplazarse',
    visual: { from: 'idea', to: 'experiencia' },
  },
  about: {
    label: 'Sobre mí',
    /** Segments flagged with `accent` render in the editorial serif. */
    statement: [
      { text: 'Soy desarrollador de software y me apasiona construir' },
      { text: 'experiencias digitales.', accent: true },
      { text: 'Trabajo en frontend, backend y desarrollo de producto, convirtiendo ideas en soluciones funcionales y' },
      { text: 'cuidadosamente diseñadas.', accent: true },
    ],
    focus: [
      { title: 'Frontend', text: 'Interfaces pensadas al detalle.' },
      { title: 'Backend', text: 'Sistemas que lo sostienen todo.' },
      { title: 'Producto', text: 'Ideas convertidas en soluciones reales.' },
    ],
  },
  work: {
    label: 'Proyectos',
    heading: { before: 'Productos construidos', accent: 'de principio a fin.' },
    intro: 'Una mirada a proyectos donde se unen el diseño, la ingeniería y la visión de producto.',
    featuresTitle: 'Qué incluye',
    stackTitle: 'Tecnologías',
    architectureTitle: 'Capas del sistema',
    caseStudyCta: 'Ver caso de estudio',
  },
  experience: {
    label: 'Experiencia',
    workedFor: 'He trabajado para',
    role: 'Desarrollo web',
    heading: 'Aplicaciones web y herramientas digitales.',
    text: 'Desarrollé aplicaciones web y herramientas digitales para SJS, desde sistemas internos hasta su página web.',
    itemsTitle: 'Proyectos realizados',
  },
  caseStudy: {
    back: 'Proyectos',
    eyebrow: 'Caso de estudio',
    meta: { role: 'Rol', platforms: 'Plataformas', stack: 'Tecnologías', period: 'Periodo' },
    overview: 'Resumen',
    contribution: { label: 'Mi aporte', heading: 'Diseñado y desarrollado', accent: 'en todo el stack.' },
    product: { label: 'El producto', heading: 'Plataforma web y', accent: 'app móvil.' },
    web: 'Plataforma web',
    mobile: 'Aplicación móvil',
    conceptNote:
      'Esta interfaz es un concepto ilustrativo que se sustituirá por capturas reales del producto. Solo muestra funciones que existen en el producto.',
    architecture: { label: 'Arquitectura', heading: 'Cómo se', accent: 'conecta el sistema.' },
    stackByLayer: 'Tecnología por capa',
    next: { heading: '¿Tienes algo', accent: 'en mente?', cta: 'Contáctame', back: 'Volver a proyectos' },
  },
  media: {
    screenshot: 'Captura del producto',
    concept: 'Concepto de interfaz',
    pending: 'Espacio para captura',
  },
  capabilities: {
    label: 'Servicios',
    heading: { before: 'Lo que', accent: 'construyo.' },
    intro: 'Del primer boceto a producción: las áreas en las que trabajo.',
    items: [
      {
        id: 'web',
        title: 'Desarrollo web',
        text: 'Sitios web rápidos y adaptables, con código limpio, semántico y cuidado en cada detalle.',
        tags: ['Responsive', 'Rendimiento', 'SEO'],
      },
      {
        id: 'apps',
        title: 'Aplicaciones web',
        text: 'Aplicaciones interactivas con interfaces cuidadas, estado claro y flujos de datos fiables.',
        tags: ['Interfaces', 'Estado', 'Datos'],
      },
      {
        id: 'backend',
        title: 'Desarrollo backend',
        text: 'Lógica de servidor, modelos de datos y arquitectura pensados para crecer con el producto.',
        tags: ['Arquitectura', 'Modelos de datos', 'Lógica de negocio'],
      },
      {
        id: 'api',
        title: 'APIs e integración de sistemas',
        text: 'APIs que conectan servicios, plataformas y dispositivos en un sistema coherente.',
        tags: ['APIs REST', 'Integraciones', 'Servicios'],
      },
      {
        id: 'mobile',
        title: 'Desarrollo móvil',
        text: 'Apps móviles multiplataforma creadas con tecnologías web y capacidades nativas del dispositivo.',
        tags: ['Ionic', 'Capacitor', 'Multiplataforma'],
      },
      {
        id: 'experiences',
        title: 'Experiencias digitales',
        text: 'Experiencias interactivas y con movimiento, donde se unen el diseño visual y la tecnología.',
        tags: ['Movimiento', 'Interacción', 'Detalle visual'],
      },
    ],
  },
  contact: {
    label: 'Contacto',
    headline: { before: '¿Tienes algo', accent: 'en mente?' },
    supporting: 'Hagamos realidad tu idea.',
    cta: 'Contáctame',
    pendingCta: 'Datos de contacto próximamente',
    channelsTitle: 'Dónde encontrarme',
    placeholder: 'Pendiente',
    pendingHint: 'Solo en desarrollo: añade datos reales en src/data/site.ts. Los canales vacíos se ocultan en producción.',
  },
  footer: {
    rights: 'Diseñado y desarrollado de forma independiente.',
    backToTop: 'Volver arriba',
  },
} as const;

export type Dictionary = typeof es;
