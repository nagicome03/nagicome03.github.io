// Project content from the Figma design, in ca / es / en / fr. Add new projects here.
import type { L } from '../i18n'

export type Category = 'ux-ui' | 'branding' | 'web' | 'data'

export interface Project {
  slug: string
  /** Short label shown above the title, e.g. "Redisseny del web". */
  kicker: L
  title: string
  client?: string
  category: Category
  year?: number
  role: L
  tags: L<string[]>
  summary: L
  /** Key findings shown as index cards on the case page. */
  highlights?: L<{ title: string; text: string }[]>
  process?: L<string[]>
  /** Placeholder color for the polaroid until a cover exists. */
  tone: string
  cover?: string
  /** Prototype video in /public, e.g. '/video/estarriol.mp4'. Shown on the case page. */
  video?: string
  /** True while the case text is still missing from the design. */
  draft?: boolean
}

export const categories: { id: Category; label: L; code: string }[] = [
  { id: 'ux-ui', code: 'A', label: { ca: 'Disseny UX/UI', es: 'Diseño UX/UI', en: 'UX/UI design', fr: 'Design UX/UI' } },
  { id: 'branding', code: 'B', label: { ca: 'Branding', es: 'Branding', en: 'Branding', fr: 'Branding' } },
  { id: 'web', code: 'C', label: { ca: 'Web full stack', es: 'Web full stack', en: 'Full stack web', fr: 'Web full stack' } },
  { id: 'data', code: 'D', label: { ca: 'IA + Dades', es: 'IA + Datos', en: 'AI + Data', fr: 'IA + Données' } },
]

export const projects: Project[] = [
  {
    slug: 'web-castello',
    kicker: { ca: 'Redisseny del web', es: 'Rediseño web', en: 'Website redesign', fr: 'Refonte du site' },
    title: 'Web Castelló',
    client: 'Ajuntament de Castelló de la Plana',
    category: 'ux-ui',
    role: { ca: 'UX/UI', es: 'UX/UI', en: 'UX/UI', fr: 'UX/UI' },
    tags: {
      ca: ['UI', 'Arquitectura de la informació', 'Prototipat', 'Disseny responsiu', 'Portal govern', 'Guia d’estil', 'Accessibilitat'],
      es: ['UI', 'Arquitectura de la información', 'Prototipado', 'Diseño responsive', 'Portal de gobierno', 'Guía de estilo', 'Accesibilidad'],
      en: ['UI', 'Information architecture', 'Prototyping', 'Responsive design', 'Government portal', 'Style guide', 'Accessibility'],
      fr: ['UI', 'Architecture de l’information', 'Prototypage', 'Design responsive', 'Portail public', 'Guide de style', 'Accessibilité'],
    },
    summary: {
      ca: 'Redisseny del portal municipal que soluciona problemes d’usabilitat, aplicant millores en l’arquitectura de la informació, disseny d’interfície i accessibilitat, donant com a resultat una experiència més clara, propera i funcional per a la ciutadania.',
      es: 'Rediseño del portal municipal que resuelve problemas de usabilidad con mejoras en la arquitectura de la información, el diseño de interfaz y la accesibilidad, para una experiencia más clara, cercana y funcional para la ciudadanía.',
      en: 'A redesign of the city council portal that fixes usability problems through better information architecture, interface design and accessibility, giving residents a clearer, friendlier and more functional experience.',
      fr: 'Refonte du portail municipal qui résout des problèmes d’utilisabilité grâce à une meilleure architecture de l’information, au design d’interface et à l’accessibilité, pour une expérience plus claire, proche et fonctionnelle pour les citoyens.',
    },
    tone: '#7d9b8a',
    cover: '/img/castello.jpg',
  },
  {
    slug: 'estarriol-bus',
    kicker: { ca: 'App', es: 'App', en: 'App', fr: 'App' },
    title: 'Estarriol Bus',
    category: 'ux-ui',
    role: { ca: 'UX research + UI', es: 'UX research + UI', en: 'UX research + UI', fr: 'UX research + UI' },
    tags: {
      ca: ['Entrevistes', 'Benchmarking', 'User persona', 'Card sorting', 'Prototip interactiu', 'Test d’usabilitat'],
      es: ['Entrevistas', 'Benchmarking', 'User persona', 'Card sorting', 'Prototipo interactivo', 'Test de usabilidad'],
      en: ['Interviews', 'Benchmarking', 'User persona', 'Card sorting', 'Interactive prototype', 'Usability testing'],
      fr: ['Entretiens', 'Benchmarking', 'Persona', 'Tri de cartes', 'Prototype interactif', 'Test d’utilisabilité'],
    },
    summary: {
      ca: 'Disseny d’una aplicació de transport públic per a Estarriol Bus, amb l’objectiu de millorar l’experiència de viatge, facilitar el pagament digital i oferir informació fiable en temps real. Basada en recerca UX amb entrevistes, benchmarking, modelatge d’usuaris i testatge final del prototip.',
      es: 'Diseño de una app de transporte público para Estarriol Bus, con el objetivo de mejorar la experiencia de viaje, facilitar el pago digital y ofrecer información fiable en tiempo real. Basada en investigación UX con entrevistas, benchmarking, modelado de usuarios y test final del prototipo.',
      en: 'A public transport app for Estarriol Bus, designed to improve the travel experience, make digital payment easy and give reliable real-time information. Built on UX research: interviews, benchmarking, user modelling and a final prototype test.',
      fr: 'Conception d’une application de transport public pour Estarriol Bus, pour améliorer l’expérience de voyage, faciliter le paiement numérique et offrir une information fiable en temps réel. Fondée sur une recherche UX : entretiens, benchmarking, modélisation des utilisateurs et test final du prototype.',
    },
    highlights: {
      ca: [
        { title: 'Informació poc fiable', text: 'Retards sense avisar i cap dada actualitzada sobre l’arribada del bus.' },
        { title: 'Pagament restrictiu', text: 'Sense targeta ni NFC, i sense saber quants viatges queden a l’abonament.' },
        { title: 'Aforament desconegut', text: 'No saps si el bus va ple fins que arriba, sobretot a l’estiu.' },
        { title: 'Manca d’accessibilitat', text: 'Persones grans o amb discapacitat tenen dificultats per accedir al servei.' },
      ],
      es: [
        { title: 'Información poco fiable', text: 'Retrasos sin aviso y ningún dato actualizado sobre la llegada del bus.' },
        { title: 'Pago restrictivo', text: 'Sin tarjeta ni NFC, y sin saber cuántos viajes quedan en el abono.' },
        { title: 'Aforo desconocido', text: 'No sabes si el bus va lleno hasta que llega, sobre todo en verano.' },
        { title: 'Falta de accesibilidad', text: 'Las personas mayores o con discapacidad tienen dificultades para acceder al servicio.' },
      ],
      en: [
        { title: 'Unreliable information', text: 'Unannounced delays and no up-to-date data on when the bus arrives.' },
        { title: 'Restrictive payment', text: 'No card or NFC, and no way to know how many trips are left on the pass.' },
        { title: 'Unknown capacity', text: 'You don’t know if the bus is full until it arrives, especially in summer.' },
        { title: 'Lack of accessibility', text: 'Older and disabled people struggle to access the service.' },
      ],
      fr: [
        { title: 'Information peu fiable', text: 'Retards sans préavis et aucune donnée à jour sur l’arrivée du bus.' },
        { title: 'Paiement restrictif', text: 'Ni carte ni NFC, et impossible de savoir combien de trajets restent sur l’abonnement.' },
        { title: 'Affluence inconnue', text: 'On ne sait pas si le bus est plein avant qu’il arrive, surtout en été.' },
        { title: 'Manque d’accessibilité', text: 'Les personnes âgées ou handicapées ont du mal à accéder au service.' },
      ],
    },
    process: {
      ca: ['Empatitzar', 'Definir', 'Idear', 'Dissenyar', 'Avaluar'],
      es: ['Empatizar', 'Definir', 'Idear', 'Diseñar', 'Evaluar'],
      en: ['Empathise', 'Define', 'Ideate', 'Design', 'Evaluate'],
      fr: ['Empathie', 'Définir', 'Idéer', 'Concevoir', 'Évaluer'],
    },
    tone: '#e07a2f',
    cover: '/img/estarriol.png',
  },
  {
    slug: 'rocreatiu',
    kicker: { ca: 'Branding', es: 'Branding', en: 'Branding', fr: 'Branding' },
    title: 'RoCreatiu',
    category: 'branding',
    role: { ca: 'Identitat visual', es: 'Identidad visual', en: 'Visual identity', fr: 'Identité visuelle' },
    tags: {
      ca: ['Branding', 'Identitat visual'],
      es: ['Branding', 'Identidad visual'],
      en: ['Branding', 'Visual identity'],
      fr: ['Branding', 'Identité visuelle'],
    },
    summary: {
      ca: 'Projecte de branding per a RoCreatiu. Text pendent de completar.',
      es: 'Proyecto de branding para RoCreatiu. Texto pendiente de completar.',
      en: 'Branding project for RoCreatiu. Text coming soon.',
      fr: 'Projet de branding pour RoCreatiu. Texte à compléter.',
    },
    tone: '#b5838d',
    draft: true,
  },
]

export const getCategory = (id: Category) => categories.find((c) => c.id === id)!

export const tools: { name: string; use: L }[] = [
  { name: 'Figma', use: { ca: 'Disseny i prototipat', es: 'Diseño y prototipado', en: 'Design and prototyping', fr: 'Design et prototypage' } },
  { name: 'Adobe Illustrator', use: { ca: 'Gràfics vectorials', es: 'Gráficos vectoriales', en: 'Vector graphics', fr: 'Graphisme vectoriel' } },
  { name: 'Adobe Photoshop', use: { ca: 'Edició i retoc fotogràfic', es: 'Edición y retoque fotográfico', en: 'Photo editing and retouching', fr: 'Retouche photo' } },
  { name: 'Adobe InDesign', use: { ca: 'Maquetació editorial', es: 'Maquetación editorial', en: 'Editorial layout', fr: 'Mise en page éditoriale' } },
  { name: 'Adobe Premiere', use: { ca: 'Edició audiovisual', es: 'Edición audiovisual', en: 'Video editing', fr: 'Montage vidéo' } },
  { name: 'Canva', use: { ca: 'Disseny multidisciplinari', es: 'Diseño multidisciplinar', en: 'Multidisciplinary design', fr: 'Design pluridisciplinaire' } },
  { name: 'Readymag', use: { ca: 'Creació de web no-code', es: 'Creación web no-code', en: 'No-code websites', fr: 'Sites web no-code' } },
  { name: 'Notion', use: { ca: 'Eina organitzativa completa', es: 'Herramienta organizativa completa', en: 'All-in-one organiser', fr: 'Outil d’organisation complet' } },
  { name: 'Trello', use: { ca: 'Gestió de projectes grupals', es: 'Gestión de proyectos en grupo', en: 'Team project management', fr: 'Gestion de projets en équipe' } },
  { name: 'Miro', use: { ca: 'Pissarra col·laborativa', es: 'Pizarra colaborativa', en: 'Collaborative whiteboard', fr: 'Tableau blanc collaboratif' } },
  { name: 'Google Workspace', use: { ca: 'Eines col·laboratives al núvol', es: 'Herramientas colaborativas en la nube', en: 'Cloud collaboration tools', fr: 'Outils collaboratifs en ligne' } },
  { name: 'ChatGPT', use: { ca: 'Assistent IA versàtil', es: 'Asistente de IA versátil', en: 'Versatile AI assistant', fr: 'Assistant IA polyvalent' } },
]
