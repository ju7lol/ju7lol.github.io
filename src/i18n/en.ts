export const en = {
  nav: {
    home: 'Home',
    links: [
      { id: 'about', label: 'About' },
      { id: 'work', label: 'Work' },
      { id: 'capabilities', label: 'Capabilities' },
      { id: 'contact', label: 'Contact' },
    ],
    cta: 'Get in touch',
    menu: 'Menu',
    close: 'Close',
    theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  },
  hero: {
    eyebrow: 'Independent Developer & Creator',
    headline: { before: 'Ideas into', accent: 'digital', after: 'experiences.' },
    supporting:
      'I design and develop websites, web applications and digital products that combine functionality, technology and creativity.',
    primaryCta: 'Explore my work',
    secondaryCta: 'Get in touch',
    disciplines: ['Websites', 'Web Applications', 'Software', 'Digital Products', 'Backend Systems', 'APIs & Integrations'],
    scroll: 'Scroll',
  },
  about: {
    label: 'About',
    /** Segments flagged with `accent` render in the editorial serif. */
    statement: [
      { text: "I'm a software developer passionate about building" },
      { text: 'digital experiences.', accent: true },
      { text: 'I work across frontend, backend and product development, turning ideas into functional and' },
      { text: 'thoughtfully designed', accent: true },
      { text: 'solutions.' },
    ],
    focus: [
      { title: 'Frontend', text: 'Interfaces that feel considered.' },
      { title: 'Backend', text: 'Systems that hold everything together.' },
      { title: 'Product', text: 'Ideas shaped into working solutions.' },
    ],
  },
  work: {
    label: 'Selected Work',
    heading: { before: 'Products built', accent: 'end to end.' },
    intro: 'A closer look at projects where design, engineering and product thinking meet.',
    featuresTitle: 'What it covers',
    stackTitle: 'Built with',
    architectureTitle: 'System layers',
    caseStudyCta: 'Read the case study',
  },
  caseStudy: {
    back: 'Selected work',
    eyebrow: 'Case study',
    meta: { role: 'Role', platforms: 'Platforms', stack: 'Stack', period: 'Period' },
    overview: 'Overview',
    contribution: { label: 'My contribution', heading: 'Designed and built', accent: 'across the stack.' },
    product: { label: 'The product', heading: 'Web platform &', accent: 'mobile app.' },
    web: 'Web platform',
    mobile: 'Mobile application',
    conceptNote:
      'Authentic product screenshots will replace this illustrative interface concept. It only depicts features that exist in the product.',
    architecture: { label: 'Architecture', heading: 'How the', accent: 'system connects.' },
    stackByLayer: 'Technology by layer',
    next: { heading: 'Have something', accent: 'in mind?', cta: 'Get in touch', back: 'Back to selected work' },
  },
  capabilities: {
    label: 'Capabilities',
    heading: { before: 'What I', accent: 'build.' },
    intro: 'From the first sketch to production — the areas I work across.',
    items: [
      {
        id: 'web',
        title: 'Web Development',
        text: 'Fast, responsive websites built with clean, semantic code and careful attention to detail.',
        tags: ['Responsive', 'Performance', 'SEO'],
      },
      {
        id: 'apps',
        title: 'Web Applications',
        text: 'Interactive applications with thoughtful interfaces, clear state and reliable data flows.',
        tags: ['Interfaces', 'State', 'Data'],
      },
      {
        id: 'backend',
        title: 'Backend Development',
        text: 'Server-side logic, data models and architecture designed to grow with the product.',
        tags: ['Architecture', 'Data models', 'Business logic'],
      },
      {
        id: 'api',
        title: 'API & System Integration',
        text: 'APIs that connect services, platforms and devices into one coherent system.',
        tags: ['REST APIs', 'Integrations', 'Services'],
      },
      {
        id: 'mobile',
        title: 'Mobile Development',
        text: 'Cross-platform mobile apps built with web technologies and native device capabilities.',
        tags: ['Ionic', 'Capacitor', 'Cross-platform'],
      },
      {
        id: 'experiences',
        title: 'Digital Experiences',
        text: 'Interactive, motion-driven experiences where visual design and technology meet.',
        tags: ['Motion', 'Interaction', 'Visual detail'],
      },
    ],
  },
  contact: {
    label: 'Contact',
    headline: { before: 'Have something', accent: 'in mind?' },
    supporting: "Let's turn your idea into something real.",
    cta: 'Get in touch',
    pendingCta: 'Contact details coming soon',
    channelsTitle: 'Elsewhere',
    pendingHint: 'Dev only — add real contact data in src/data/site.ts. Empty channels are hidden in production.',
  },
  footer: {
    rights: 'Designed and developed independently.',
    backToTop: 'Back to top',
  },
} as const;

export type Dictionary = typeof en;
