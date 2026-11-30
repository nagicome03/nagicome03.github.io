// Texts from the "NCM - Sobre mi" frame in Figma, in ca / es / en / fr.
import type { ReactNode } from 'react'
import type { L } from '../i18n'

export const facts: { label: L; value: L }[] = [
  {
    label: { ca: 'Ubicació', es: 'Ubicación', en: 'Location', fr: 'Lieu' },
    value: { ca: 'Roses, Girona', es: 'Roses, Girona', en: 'Roses, Girona', fr: 'Roses, Gérone' },
  },
  {
    label: { ca: 'Disponibilitat', es: 'Disponibilidad', en: 'Availability', fr: 'Disponibilité' },
    value: { ca: 'Contracte de pràctiques', es: 'Contrato de prácticas', en: 'Internship', fr: 'Stage' },
  },
  {
    label: { ca: 'Interès', es: 'Interés', en: 'Interest', fr: 'Intérêt' },
    value: { ca: 'Disseny UX/UI', es: 'Diseño UX/UI', en: 'UX/UI design', fr: 'Design UX/UI' },
  },
]

export const intro: L<ReactNode> = {
  ca: (
    <>
      Per a mi el disseny és iteratiu: valoro el <em>feedback</em> i rebre noves perspectives. L’aprenentatge és continu
      per estar al dia i adaptar-me a cada projecte, aportant un toc personal i comunicant per a les persones.
    </>
  ),
  es: (
    <>
      Para mí el diseño es iterativo: valoro el <em>feedback</em> y recibir nuevas perspectivas. El aprendizaje es
      continuo para estar al día y adaptarme a cada proyecto, aportando un toque personal y comunicando para las personas.
    </>
  ),
  en: (
    <>
      To me, design is iterative: I value <em>feedback</em> and fresh perspectives. Learning never stops, so I keep up to
      date and adapt to each project, adding a personal touch and designing for people.
    </>
  ),
  fr: (
    <>
      Pour moi, le design est itératif : j’apprécie le <em>feedback</em> et les nouvelles perspectives. J’apprends en
      continu pour rester à jour et m’adapter à chaque projet, avec une touche personnelle et en communiquant pour les
      gens.
    </>
  ),
}

type Section = { title: string; body: ReactNode }

export const sections: L<Section[]> = {
  ca: [
    {
      title: 'La meva història',
      body: (
        <>
          <p>
            Nascuda al <strong>Perú</strong> i criada a <strong>Espanya</strong>, sempre he viscut entre dues cultures.
            Adaptar-me a nous costums i idiomes m’ha fet una persona <strong>adaptable</strong> i <strong>versàtil</strong>
            , i m’ha ajudat a veure el món des de diferents perspectives. De petita sempre portava una llibreta i colors per
            dibuixar el que observava.
          </p>
          <p>
            Vaig estudiar a la <strong>UOC</strong> perquè em permetia estudiar mentre treballava caps de setmana i estius.
            En una perfumeria i un supermercat vaig entrenar la mirada analitzant embalatges i gràfics. Avui soc una
            dissenyadora <strong>curiosa</strong>, <strong>perseverant</strong> i <strong>ambiciosa</strong>, acostumada a
            complir <em>deadlines</em> exigents.
          </p>
          <p>
            M’encantaria treballar en un <strong>entorn agradable</strong>, on un bon ambient generi un flux d’idees. Crec
            en l’<strong>aprenentatge continu</strong>, per això m’he format en <strong>desenvolupament web i IA</strong>.
          </p>
        </>
      ),
    },
    {
      title: 'Què soluciono?',
      body: (
        <p>
          Transformo necessitats reals d’usuaris o empreses en solucions digitals intuïtives, empàtiques i estètiques.
          Aporto valor en recerca, estudi de mercat, prototipatge i identitat visual, convertint complexitat en simplicitat.
        </p>
      ),
    },
    {
      title: 'Per què jo?',
      body: (
        <p>
          Aporto una perspectiva sensible i analítica: m’endinso als projectes, trobo <em>insights</em> diferencials i tinc
          un estil elemental i orgànic. L’empatia i la passió pel detall em permeten convertir dades i context en solucions
          funcionals.
        </p>
      ),
    },
    {
      title: 'Amb quin propòsit?',
      body: (
        <p>
          Unir anàlisi i sensibilitat per crear dissenys que connectin amb les persones. Soc una dissenyadora nocturna i
          empàtica, que troba inspiració en la calma, la naturalesa i la bellesa de la simplicitat.
        </p>
      ),
    },
    {
      title: 'Passions i hobbies',
      body: (
        <p>
          Maquillatge creatiu, argila, dibuix, ballar bachata, videojocs, pilates, nedar, senderisme i surf de rem. Viatjar
          a la natura, sèries, pel·lícules i llibres. Tot això alimenta la meva creativitat.
        </p>
      ),
    },
  ],
  es: [
    {
      title: 'Mi historia',
      body: (
        <>
          <p>
            Nacida en <strong>Perú</strong> y criada en <strong>España</strong>, siempre he vivido entre dos culturas.
            Adaptarme a nuevas costumbres e idiomas me ha hecho una persona <strong>adaptable</strong> y{' '}
            <strong>versátil</strong>, y me ha ayudado a ver el mundo desde diferentes perspectivas. De pequeña siempre
            llevaba una libreta y colores para dibujar lo que observaba.
          </p>
          <p>
            Estudié en la <strong>UOC</strong> porque me permitía estudiar mientras trabajaba fines de semana y veranos. En
            una perfumería y un supermercado entrené la mirada analizando envases y gráficos. Hoy soy una diseñadora{' '}
            <strong>curiosa</strong>, <strong>perseverante</strong> y <strong>ambiciosa</strong>, acostumbrada a cumplir{' '}
            <em>deadlines</em> exigentes.
          </p>
          <p>
            Me encantaría trabajar en un <strong>entorno agradable</strong>, donde un buen ambiente genere un flujo de
            ideas. Creo en el <strong>aprendizaje continuo</strong>, por eso me he formado en{' '}
            <strong>desarrollo web e IA</strong>.
          </p>
        </>
      ),
    },
    {
      title: '¿Qué soluciono?',
      body: (
        <p>
          Transformo necesidades reales de usuarios o empresas en soluciones digitales intuitivas, empáticas y estéticas.
          Aporto valor en investigación, estudio de mercado, prototipado e identidad visual, convirtiendo la complejidad en
          simplicidad.
        </p>
      ),
    },
    {
      title: '¿Por qué yo?',
      body: (
        <p>
          Aporto una perspectiva sensible y analítica: me sumerjo en los proyectos, encuentro <em>insights</em>{' '}
          diferenciales y tengo un estilo elemental y orgánico. La empatía y la pasión por el detalle me permiten convertir
          datos y contexto en soluciones funcionales.
        </p>
      ),
    },
    {
      title: '¿Con qué propósito?',
      body: (
        <p>
          Unir análisis y sensibilidad para crear diseños que conecten con las personas. Soy una diseñadora nocturna y
          empática, que encuentra inspiración en la calma, la naturaleza y la belleza de la simplicidad.
        </p>
      ),
    },
    {
      title: 'Pasiones y hobbies',
      body: (
        <p>
          Maquillaje creativo, arcilla, dibujo, bailar bachata, videojuegos, pilates, nadar, senderismo y paddle surf.
          Viajar a la naturaleza, series, películas y libros. Todo esto alimenta mi creatividad.
        </p>
      ),
    },
  ],
  en: [
    {
      title: 'My story',
      body: (
        <>
          <p>
            Born in <strong>Peru</strong> and raised in <strong>Spain</strong>, I’ve always lived between two cultures.
            Adapting to new customs and languages made me <strong>adaptable</strong> and <strong>versatile</strong>, and
            taught me to see the world from different angles. As a child I always carried a notebook and pencils to draw
            what I saw.
          </p>
          <p>
            I studied at the <strong>UOC</strong> because it let me study while working weekends and summers. At a perfume
            shop and a supermarket I trained my eye by analysing packaging and graphics. Today I’m a{' '}
            <strong>curious</strong>, <strong>persistent</strong> and <strong>ambitious</strong> designer, used to meeting
            tight deadlines.
          </p>
          <p>
            I’d love to work in a <strong>friendly team</strong>, where a good atmosphere keeps ideas flowing. I believe in{' '}
            <strong>continuous learning</strong>, which is why I trained in <strong>web development and AI</strong>.
          </p>
        </>
      ),
    },
    {
      title: 'What do I solve?',
      body: (
        <p>
          I turn real needs of users and businesses into intuitive, empathetic and beautiful digital solutions. I add value
          in research, market analysis, prototyping and visual identity, turning complexity into simplicity.
        </p>
      ),
    },
    {
      title: 'Why me?',
      body: (
        <p>
          I bring a sensitive and analytical eye: I dig deep into projects, find standout <em>insights</em> and have an
          elemental, organic style. Empathy and attention to detail help me turn data and context into functional
          solutions.
        </p>
      ),
    },
    {
      title: 'What for?',
      body: (
        <p>
          To combine analysis and sensitivity in designs that connect with people. I’m a night-owl, empathetic designer who
          finds inspiration in calm, nature and the beauty of simplicity.
        </p>
      ),
    },
    {
      title: 'Passions and hobbies',
      body: (
        <p>
          Creative make-up, clay, drawing, bachata, video games, pilates, swimming, hiking and paddle boarding. Trips into
          nature, series, films and books. All of it feeds my creativity.
        </p>
      ),
    },
  ],
  fr: [
    {
      title: 'Mon histoire',
      body: (
        <>
          <p>
            Née au <strong>Pérou</strong> et élevée en <strong>Espagne</strong>, j’ai toujours vécu entre deux cultures.
            M’adapter à de nouvelles coutumes et langues m’a rendue <strong>adaptable</strong> et <strong>polyvalente</strong>
            , et m’a appris à voir le monde sous différents angles. Petite, j’avais toujours un carnet et des crayons pour
            dessiner ce que j’observais.
          </p>
          <p>
            J’ai étudié à l’<strong>UOC</strong> car je pouvais étudier tout en travaillant les week-ends et l’été. Dans une
            parfumerie et un supermarché, j’ai entraîné mon regard en analysant emballages et graphismes. Aujourd’hui, je
            suis une designer <strong>curieuse</strong>, <strong>persévérante</strong> et <strong>ambitieuse</strong>,
            habituée aux délais serrés.
          </p>
          <p>
            J’aimerais travailler dans un <strong>environnement agréable</strong>, où une bonne ambiance fait circuler les
            idées. Je crois en l’<strong>apprentissage continu</strong>, c’est pourquoi je me suis formée au{' '}
            <strong>développement web et à l’IA</strong>.
          </p>
        </>
      ),
    },
    {
      title: 'Ce que je résous',
      body: (
        <p>
          Je transforme les besoins réels des utilisateurs et des entreprises en solutions numériques intuitives,
          empathiques et esthétiques. J’apporte de la valeur en recherche, étude de marché, prototypage et identité
          visuelle, en transformant la complexité en simplicité.
        </p>
      ),
    },
    {
      title: 'Pourquoi moi ?',
      body: (
        <p>
          J’apporte un regard sensible et analytique : je plonge dans les projets, je trouve des <em>insights</em>{' '}
          différenciants et j’ai un style élémentaire et organique. L’empathie et le souci du détail m’aident à transformer
          données et contexte en solutions fonctionnelles.
        </p>
      ),
    },
    {
      title: 'Dans quel but ?',
      body: (
        <p>
          Unir analyse et sensibilité pour créer des designs qui touchent les gens. Je suis une designer nocturne et
          empathique, inspirée par le calme, la nature et la beauté de la simplicité.
        </p>
      ),
    },
    {
      title: 'Passions et loisirs',
      body: (
        <p>
          Maquillage créatif, argile, dessin, bachata, jeux vidéo, pilates, natation, randonnée et paddle. Voyages en
          nature, séries, films et livres. Tout cela nourrit ma créativité.
        </p>
      ),
    },
  ],
}

export const education: { year: string; title: L; place: string; tag: L }[] = [
  {
    year: '2022–26',
    title: { ca: 'Grau en Disseny i Creació Digital', es: 'Grado en Diseño y Creación Digital', en: 'BA in Digital Design and Creation', fr: 'Licence en Design et Création Numérique' },
    place: 'UOC',
    tag: { ca: 'UX/UI', es: 'UX/UI', en: 'UX/UI', fr: 'UX/UI' },
  },
  {
    year: '2025',
    title: { ca: 'Bootcamp Full Stack + IA', es: 'Bootcamp Full Stack + IA', en: 'Full Stack + AI Bootcamp', fr: 'Bootcamp Full Stack + IA' },
    place: 'Factoría F5',
    tag: { ca: 'Web', es: 'Web', en: 'Web', fr: 'Web' },
  },
  {
    year: '2026–27',
    title: { ca: 'Bootcamp IA + Ciència de Dades', es: 'Bootcamp IA + Ciencia de Datos', en: 'AI + Data Science Bootcamp', fr: 'Bootcamp IA + Science des Données' },
    place: 'Factoría F5 Barcelona',
    tag: { ca: 'En curs', es: 'En curso', en: 'Ongoing', fr: 'En cours' },
  },
]
