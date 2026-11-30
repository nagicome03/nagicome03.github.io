// Interface strings. Each key has the four languages: ca, es, en, fr.
const dict = {
  'meta.title': {
    ca: 'Nayeli Córdova · Dissenyadora digital UX/UI',
    es: 'Nayeli Córdova · Diseñadora digital UX/UI',
    en: 'Nayeli Córdova · UX/UI digital designer',
    fr: 'Nayeli Córdova · Designer numérique UX/UI',
  },
  'nav.home': { ca: 'Inici', es: 'Inicio', en: 'Home', fr: 'Accueil' },
  'nav.projects': { ca: 'Projectes', es: 'Proyectos', en: 'Projects', fr: 'Projets' },
  'nav.about': { ca: 'NCM', es: 'NCM', en: 'NCM', fr: 'NCM' },
  'nav.main': { ca: 'Principal', es: 'Principal', en: 'Main', fr: 'Principal' },
  'nav.language': { ca: 'Idioma', es: 'Idioma', en: 'Language', fr: 'Langue' },

  'hero.role': {
    ca: 'Dissenyadora digital <em>enfocada en</em> UX/UI.',
    es: 'Diseñadora digital <em>enfocada en</em> UX/UI.',
    en: 'Digital designer <em>focused on</em> UX/UI.',
    fr: 'Designer numérique <em>spécialisée en</em> UX/UI.',
  },
  'hero.available': { ca: 'Disponible', es: 'Disponible', en: 'Available', fr: 'Disponible' },
  'hero.caption': { ca: 'hola, soc naye', es: 'hola, soy naye', en: 'hi, I’m naye', fr: 'salut, c’est naye' },

  'marquee': {
    ca: 'Disseny UX/UI|recerca|Branding|empatia|Web full stack|dades',
    es: 'Diseño UX/UI|investigación|Branding|empatía|Web full stack|datos',
    en: 'UX/UI design|research|Branding|empathy|Full stack web|data',
    fr: 'Design UX/UI|recherche|Branding|empathie|Web full stack|données',
  },

  'home.projects': { ca: 'Projectes', es: 'Proyectos', en: 'Projects', fr: 'Projets' },
  'home.quote': {
    ca: '“Creo solucions digitals clares, <em>humanes</em> i accessibles, arran d’una investigació a fons.”',
    es: '“Creo soluciones digitales claras, <em>humanas</em> y accesibles, a partir de una investigación a fondo.”',
    en: '“I create clear, <em>human</em> and accessible digital solutions, grounded in in-depth research.”',
    fr: '« Je crée des solutions numériques claires, <em>humaines</em> et accessibles, fondées sur une recherche approfondie. »',
  },
  'home.how': {
    ca: 'Dissenyo des de l’empatia, l’observació i la recerca. M’encanta endinsar-me en cada projecte per entendre el context a fons i traduir-ho en solucions úniques.',
    es: 'Diseño desde la empatía, la observación y la investigación. Me encanta sumergirme en cada proyecto para entender el contexto a fondo y traducirlo en soluciones únicas.',
    en: 'I design from empathy, observation and research. I love diving into each project to understand its context in depth and turn it into unique solutions.',
    fr: 'Je conçois à partir de l’empathie, de l’observation et de la recherche. J’adore plonger dans chaque projet pour en comprendre le contexte et le traduire en solutions uniques.',
  },
  'home.meet': { ca: 'Coneix-me →', es: 'Conóceme →', en: 'Meet me →', fr: 'Me connaître →' },
  'home.howLabel': { ca: 'Com treballo', es: 'Cómo trabajo', en: 'How I work', fr: 'Ma façon de travailler' },
  'home.tools': { ca: 'Eines', es: 'Herramientas', en: 'Tools', fr: 'Outils' },

  'projects.all': { ca: 'Tots', es: 'Todos', en: 'All', fr: 'Tous' },
  'projects.filter': { ca: 'Filtrar per categoria', es: 'Filtrar por categoría', en: 'Filter by category', fr: 'Filtrer par catégorie' },
  'projects.empty': {
    ca: 'Projectes del bootcamp en camí<em>…</em>',
    es: 'Proyectos del bootcamp en camino<em>…</em>',
    en: 'Bootcamp projects on the way<em>…</em>',
    fr: 'Projets du bootcamp en route<em>…</em>',
  },

  'case.back': { ca: '← Projectes', es: '← Proyectos', en: '← Projects', fr: '← Projets' },
  'case.file': { ca: 'Expedient', es: 'Expediente', en: 'File', fr: 'Dossier' },
  'case.draft': { ca: 'En procés', es: 'En proceso', en: 'In progress', fr: 'En cours' },
  'case.about': { ca: 'Sobre el projecte…', es: 'Sobre el proyecto…', en: 'About the project…', fr: 'À propos du projet…' },
  'case.role': { ca: 'Rol', es: 'Rol', en: 'Role', fr: 'Rôle' },
  'case.category': { ca: 'Categoria', es: 'Categoría', en: 'Category', fr: 'Catégorie' },
  'case.year': { ca: 'Any', es: 'Año', en: 'Year', fr: 'Année' },
  'case.cover': { ca: 'portada', es: 'portada', en: 'cover', fr: 'couverture' },
  'case.prototype': { ca: 'Prototip interactiu', es: 'Prototipo interactivo', en: 'Interactive prototype', fr: 'Prototype interactif' },
  'case.process': { ca: 'Procés de disseny', es: 'Proceso de diseño', en: 'Design process', fr: 'Processus de design' },
  'case.needs': { ca: 'Necessitats detectades', es: 'Necesidades detectadas', en: 'Needs found', fr: 'Besoins identifiés' },
  'case.next': { ca: 'Següent projecte', es: 'Siguiente proyecto', en: 'Next project', fr: 'Projet suivant' },

  'about.cv': { ca: 'Descarregar CV ↓', es: 'Descargar CV ↓', en: 'Download CV ↓', fr: 'Télécharger le CV ↓' },
  'about.caption': { ca: 'naye, de nit', es: 'naye, de noche', en: 'naye, at night', fr: 'naye, la nuit' },
  'about.education': { ca: 'Formació', es: 'Formación', en: 'Education', fr: 'Formation' },

  'footer.question': {
    ca: 'La teva empresa busca un perfil júnior amb capacitat per oferir solucions digitals centrades en els usuaris?',
    es: '¿Tu empresa busca un perfil júnior capaz de ofrecer soluciones digitales centradas en las personas usuarias?',
    en: 'Is your company looking for a junior profile who can deliver user-centred digital solutions?',
    fr: 'Votre entreprise cherche un profil junior capable de proposer des solutions numériques centrées sur les utilisateurs ?',
  },
  'footer.cta': { ca: 'Parlem', es: 'Hablemos', en: 'Let’s talk', fr: 'Parlons' },
  'footer.projects': { ca: 'Projectes', es: 'Proyectos', en: 'Projects', fr: 'Projets' },
  'footer.contact': { ca: 'Contacte', es: 'Contacto', en: 'Contact', fr: 'Contact' },
  'footer.email': { ca: 'Correu electrònic', es: 'Correo electrónico', en: 'Email', fr: 'E-mail' },

  'notfound.stamp': { ca: 'Expedient no trobat · 404', es: 'Expediente no encontrado · 404', en: 'File not found · 404', fr: 'Dossier introuvable · 404' },
  'notfound.back': { ca: '← Tornar a l’inici', es: '← Volver al inicio', en: '← Back home', fr: '← Retour à l’accueil' },
} as const

export type UiKey = keyof typeof dict
export const ui: Record<UiKey, { ca: string; es: string; en: string; fr: string }> = dict
