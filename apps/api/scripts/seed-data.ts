import type { ContentBlock, ProjectDetail, TimelineEvent } from "@kelianc/shared";

/**
 * Initial bilingual content for the Semester 3 PPP portfolio.
 * French is the graded artifact and takes priority; English is a faithful
 * translation. Every claim is traceable to Kélian's verified sources
 * (CV, BUT1 portfolio, PPP drafts, project repositories, referential).
 * Kélian reviews and corrects everything in the admin interface.
 *
 * French typography: non-breaking spaces (U+00A0) before : ; ? ! and inside
 * « » guillemets are written as literal characters in the fr strings.
 */
const logoCarousel = [
  { name: "Parlement Européen des Lycéens", url: "https://pelhq.eu", logo: "/logos/pel.png" },
  { name: "Let's Promote Europe", url: "https://lpehq.eu", logo: "/logos/lpe.png" },
  { name: "IUT de Montpellier-Sète", url: "https://iut-montpellier-sete.edu.umontpellier.fr", logo: "/logos/iut.png" },
  { name: "Université de Montpellier", url: "https://www.umontpellier.fr", logo: "/logos/um.svg" },
  { name: "Enedis", url: "https://www.enedis.fr", logo: "/logos/enedis.svg" },
  { name: "Decathlon", url: "https://www.decathlon.fr", logo: "/logos/decathlon.png" },
];

export const contentBlocks: ContentBlock[] = [
  {
    key: "meta",
    value: {
      en: {
        title: "Kélian Chalier · Portfolio",
        description:
          "Portfolio of Kélian Chalier, BUT Informatique student at IUT de Montpellier-Sète. Presentation, projects, background and contact.",
      },
      fr: {
        title: "Kélian Chalier · Portfolio",
        description:
          "Portfolio de Kélian Chalier, étudiant en BUT Informatique à l'IUT de Montpellier-Sète. Présentation, projets, parcours et contact.",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "nav",
    value: {
      en: {
        home: "Home", about: "About", projects: "Projects", beyond: "Beyond code",
        learning: "Learning", contact: "Contact",
        skipToContent: "Skip to content", openMenu: "Open menu", closeMenu: "Close menu",
        toggleTheme: "Toggle dark mode",
      },
      fr: {
        home: "Accueil", about: "À propos", projects: "Projets", beyond: "Au-delà du code",
        learning: "Apprentissage", contact: "Contact",
        skipToContent: "Aller au contenu", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu",
        toggleTheme: "Basculer le thème sombre",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "home.hero",
    value: {
      en: {
        kicker: "BUT Informatique · IUT de Montpellier-Sète",
        name: "Kélian Chalier",
        role: "Full-stack web developer in training",
        pitch:
          "In middle school, a friend sent me the tutorial that had let him build his first website in one week. I followed it, and I have hardly stopped programming since. Today I build complete web applications and I run my own server. Outside of code, I sing and I run.",
        ctaProjects: "See my projects",
        ctaContact: "Get in touch",
      },
      fr: {
        kicker: "BUT Informatique · IUT de Montpellier-Sète",
        name: "Kélian Chalier",
        role: "Développeur web full-stack en formation",
        pitch:
          "Au collège, un ami m'a envoyé le tutoriel qui lui avait permis de construire son premier site en une semaine. Je l'ai suivi, et je n'ai presque pas arrêté de programmer depuis. Aujourd'hui, je développe des applications web complètes et j'administre mon propre serveur. En dehors du code, je chante et je cours.",
        ctaProjects: "Voir mes projets",
        ctaContact: "Me contacter",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "home.heroCaption",
    value: {
      en: "A world to build,\nfusion with nature,\na man at peace.\n(My haiku, translated from French.)",
      fr: "« Un monde à bâtir,\nFusion avec la nature,\nUn homme apaisé. »",
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "home.quiJeSuis",
    value: {
      en: {
        title: "Who I am",
        text: "I am in my second year of the BUT Informatique at the IUT de Montpellier-Sète, in the application development track. I learned most of what I know by building complete web applications, by administering my own server and by working in teams. This site presents my projects, my background and what I do beyond code.",
        linkLabel: "For the full story, see the About page.",
      },
      fr: {
        title: "Qui je suis",
        text: "Je suis en deuxième année de BUT Informatique à l'IUT de Montpellier-Sète, dans le parcours développement d'applications. J'ai appris la plupart de ce que je sais en construisant des applications web complètes, en administrant mon serveur personnel et en travaillant en équipe. Ce site présente mes projets, mon parcours et ce que je fais en dehors du code.",
        linkLabel: "Pour mon histoire complète, voir la page À propos.",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "home.sections",
    value: {
      en: {
        featuredKicker: "Selected work",
        featuredTitle: "What I have built",
        viewAllProjects: "All projects",
        skillsKicker: "Capabilities",
        skillsTitle: "What I can do",
        skillsSubtitle: "Concretely, on my projects.",
        githubKicker: "Open source",
        githubTitle: "On GitHub",
        githubSubtitle: "My public repositories.",
        ribbonTitle: "Experience and commitments",
        ribbonSubtitle: "A few organisations I have worked or studied with. Click a logo to visit their website.",
        cvDownload: "Download my CV (PDF)",
        cvUnavailable: "My CV will be available here soon.",
      },
      fr: {
        featuredKicker: "Réalisations",
        featuredTitle: "Ce que j'ai construit",
        viewAllProjects: "Tous les projets",
        skillsKicker: "Compétences",
        skillsTitle: "Ce que je sais faire",
        skillsSubtitle: "Concrètement, sur mes projets.",
        githubKicker: "Open source",
        githubTitle: "Sur GitHub",
        githubSubtitle: "Mes dépôts publics.",
        ribbonTitle: "Expériences et engagements",
        ribbonSubtitle: "Quelques organisations avec lesquelles j'ai travaillé ou étudié. Cliquez sur un logo pour visiter leur site.",
        cvDownload: "Télécharger mon CV (PDF)",
        cvUnavailable: "Mon CV sera disponible ici prochainement.",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "home.logos",
    value: {
      en: logoCarousel,
      fr: logoCarousel,
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "capabilities",
    value: {
      en: [
        { title: "Building complete applications", detail: "From the database schema to the interface, on Parloir, Site Builder and this portfolio." },
        { title: "Learning a technology on my own", detail: "Jetpack Compose to rebuild LPE Events. Self-taught (non-exhaustive list): Roadmap.sh, CS50, Princeton's \"Algorithms, Part 1\" course and the Clean Code book." },
        { title: "Working in a team with Scrum", detail: "Product Owner on AlumnIUT, between user stories, backlog and client relations." },
        { title: "Administering systems", detail: "My own server on Ubuntu Server, exposed via Caddy and a Cloudflare Tunnel on kelianc.eu, with regular updates and backups." },
        { title: "Testing and securing", detail: "Unit tests on Dominion Seaside. Authentication and hashed passwords on Parloir and AlumnIUT." },
      ],
      fr: [
        { title: "Développer des applications complètes", detail: "Du schéma de base de données à l'interface, sur Parloir, Site Builder et ce portfolio." },
        { title: "Apprendre une technologie en autonomie", detail: "Jetpack Compose pour refondre LPE Events. En autodidacte (liste non exhaustive) : Roadmap.sh, CS50, le cours « Algorithms, Part 1 » de Princeton et le livre Clean Code." },
        { title: "Travailler en équipe avec Scrum", detail: "Product Owner sur AlumnIUT, entre user stories, backlog et relation client." },
        { title: "Administrer des systèmes", detail: "Mon serveur personnel sous Ubuntu Server, exposé via Caddy et un tunnel Cloudflare sur kelianc.eu, avec mises à jour et sauvegardes régulières." },
        { title: "Tester et sécuriser", detail: "Tests unitaires sur Dominion Seaside. Authentification et mots de passe hachés sur Parloir et AlumnIUT." },
      ],
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "about.page",
    value: {
      en: {
        kicker: "About",
        title: "Developer, opera singer and runner",
        lead: "In middle school, a friend came back from his observation internship with a static website about Chuck Norris, built in HTML and CSS in one week by following a course. He, who knew nothing about it, had managed in one week. I asked him to send me the tutorial, and I followed it.",
        paragraphs: [
          "I have been largely self-taught since. The Full-Stack path on Roadmap.sh, the CS50 course, Princeton University's \"Algorithms, Part 1\", the Clean Code book, and above all my own projects, including a small project I built for my father. In high school, I devoted a large part of my free time to it.",
          "Patient and methodical, I finish what I start, from singing at the conservatory since 2018 to running every week. I am not one for flashy feats. I progress at my own pace, but I do not stop. Curious, almost against my will. When something is beyond me, I go and see how it works. Demanding with myself, I would rather admit when I aimed too high and start again from what I learned.",
          "Outside of code, I have been practising opera singing and piano at the Alès conservatory since 2018. I run every week and I lift weights. Since 2024, I have also been volunteering for the organisation of the Parlement Européen des Lycéens in Strasbourg, via the association Let's Promote Europe. I coordinated the logistics of 520 participants and teachers during the 2026 session. I seek happiness more than pleasure.",
        ],
        visionTitle: "After the BUT",
        vision: [
          "From January 2027 to June 2028, I will go on an internship. From September 2028 onwards, I plan to join an engineering school.",
          "Initially, I wanted to become a developer. The IT landscape is changing a lot right now, and my wish is evolving with it. Today, I am increasingly interested in the possibility of working in artificial intelligence or cybersecurity.",
        ],
        languagesTitle: "Languages",
        languages: [
          { name: "French", level: "Native" },
          { name: "English", level: "C1" },
          { name: "German", level: "B2" },
        ],
        timelineTitle: "My background",
      },
      fr: {
        kicker: "À propos",
        title: "Développeur, chanteur lyrique et coureur",
        lead: "Au collège, un ami est revenu de son stage d'observation avec un site statique sur Chuck Norris, construit en HTML et CSS en une semaine en suivant un cours. Lui qui n'y connaissait rien y était arrivé en une semaine. Je lui ai demandé de m'envoyer le tutoriel, et je l'ai suivi.",
        paragraphs: [
          "Je suis largement autodidacte depuis. Le parcours Full-Stack de Roadmap.sh, le cours CS50, « Algorithms, Part 1 » de l'université de Princeton, le livre Clean Code, et surtout mes projets personnels, dont un petit projet développé pour mon père. Au lycée, j'y ai consacré une grande partie de mon temps libre.",
          "Patient et méthodique, je finis ce que je commence, du chant au conservatoire depuis 2018 à la course à pied chaque semaine. Je ne suis pas du genre aux coups d'éclat. Je progresse à mon rythme, mais je ne m'arrête pas. Curieux, presque malgré moi. Quand quelque chose me dépasse, je vais voir comment cela fonctionne. Exigeant avec moi-même, je préfère reconnaître quand j'ai visé trop haut et repartir de ce que j'ai appris.",
          "En dehors du code, je pratique le chant lyrique et le piano au conservatoire d'Alès depuis 2018. Je cours chaque semaine et je fais de la musculation. Depuis 2024, je suis aussi bénévole pour l'organisation du Parlement Européen des Lycéens à Strasbourg, via l'association Let's Promote Europe. J'y ai coordonné la logistique de 520 participants et professeurs lors de la session 2026. Je cherche plus le bonheur que le plaisir.",
        ],
        visionTitle: "Après le BUT",
        vision: [
          "De janvier 2027 à juin 2028, je pars en stage. À partir de septembre 2028, je souhaite intégrer une école d'ingénieurs.",
          "Au départ, je voulais devenir développeur. Le paysage de l'informatique change beaucoup en ce moment, et mon envie évolue avec lui. Aujourd'hui, je m'intéresse de plus en plus à la possibilité de travailler dans l'intelligence artificielle ou la cybersécurité.",
        ],
        languagesTitle: "Langues",
        languages: [
          { name: "Français", level: "Langue maternelle" },
          { name: "Anglais", level: "C1" },
          { name: "Allemand", level: "B2" },
        ],
        timelineTitle: "Mon parcours",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "projects.page",
    value: {
      en: {
        kicker: "Projects",
        title: "All my projects",
        subtitle:
          "Academic, personal and professional projects, carried out during the BUT and outside it. Each page details the context, my way of working and the results, with references.",
        filterLabel: "Filter projects",
        filterAll: "All", filterAcademic: "Academic", filterPersonal: "Personal", filterProfessional: "Professional",
        empty: "No project in this category yet.",
        readMore: "Read the full story",
        notFound: "Project not found",
        backToProjects: "Back to projects",
        viewRepo: "Repository",
        viewDemo: "View online",
        techLabel: "Technologies",
        contextTitle: "Context",
        methodsTitle: "What I did",
        resultsTitle: "Results",
        contributionTitle: "My contribution",
        reuseTitle: "What I will reuse",
        traceTitle: "References",
      },
      fr: {
        kicker: "Projets",
        title: "Tous mes projets",
        subtitle:
          "Projets académiques, personnels et professionnels, menés pendant le BUT et en dehors. Chaque page détaille le contexte, ma méthode de travail et les résultats, avec des références.",
        filterLabel: "Filtrer les projets",
        filterAll: "Tous", filterAcademic: "Académique", filterPersonal: "Personnel", filterProfessional: "Professionnel",
        empty: "Pas encore de projet dans cette catégorie.",
        readMore: "Lire le récit complet",
        notFound: "Projet introuvable",
        backToProjects: "Retour aux projets",
        viewRepo: "Dépôt",
        viewDemo: "Voir en ligne",
        techLabel: "Technologies",
        contextTitle: "Contexte",
        methodsTitle: "Ce que j'ai fait",
        resultsTitle: "Résultats",
        contributionTitle: "Ma contribution",
        reuseTitle: "Ce que je réutiliserai",
        traceTitle: "Références",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "beyond.page",
    value: {
      en: {
        kicker: "Beyond code",
        title: "The rest of my life",
        intro: "Code takes up a large part of my week, but not all of it. Here is what fills the rest.",
        sections: [
          {
            id: "singing",
            kicker: "Alès Conservatory",
            title: "Operatic singing and piano",
            text: "I have been practising opera singing and piano at the Alès conservatory since 2018. Every summer, I also take part in the Fous Chantants d'Alès, mainly as a hobby.",
            media: null,
            link: null,
          },
          {
            id: "running",
            kicker: "Sport",
            title: "Running and weight training",
            text: "I run every week and have taken part in 10 km, 8 km and 5 km races. I also lift weights. Sport takes up a large place in my life.",
            media: null,
            link: null,
          },
          {
            id: "pel",
            kicker: "Volunteering",
            title: "The Parlement Européen des Lycéens",
            text: "Since 2024, I have been volunteering for the organisation of the PEL in Strasbourg, via the association Let's Promote Europe. I took part in the logistics coordination of 520 participants and teachers during the 2026 session, in a multicultural environment.",
            media: null,
            link: { label: "PEL website", url: "https://pelhq.eu" },
          },
        ],
      },
      fr: {
        kicker: "Au-delà du code",
        title: "Le reste de ma vie",
        intro: "Le code occupe une grande partie de ma semaine, mais pas tout. Voici ce qui remplit le reste.",
        sections: [
          {
            id: "singing",
            kicker: "Conservatoire d'Alès",
            title: "Chant lyrique et piano",
            text: "Je pratique le chant lyrique et le piano au conservatoire d'Alès depuis 2018. Chaque été, je participe aussi aux Fous Chantants d'Alès, avant tout comme un loisir.",
            media: null,
            link: null,
          },
          {
            id: "running",
            kicker: "Sport",
            title: "Course à pied et musculation",
            text: "Je cours chaque semaine et j'ai participé à des courses de 10 km, 8 km et 5 km. Je fais aussi de la musculation. Le sport occupe une grande place dans ma vie.",
            media: null,
            link: null,
          },
          {
            id: "pel",
            kicker: "Bénévolat",
            title: "Le Parlement Européen des Lycéens",
            text: "Depuis 2024, je suis bénévole pour l'organisation du PEL à Strasbourg, via l'association Let's Promote Europe. J'y ai participé à la coordination logistique de 520 participants et professeurs lors de la session 2026, dans un environnement multiculturel.",
            media: null,
            link: { label: "Site du PEL", url: "https://pelhq.eu" },
          },
        ],
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "contact.page",
    value: {
      en: {
        kicker: "Contact",
        title: "Contact me",
        intro: "A question about one of my projects, an internship opportunity, or just to chat? Write to me by email.",
        revealLabel: "Show my email address",
        copyLabel: "Copy address",
        copiedLabel: "Address copied",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
      },
      fr: {
        kicker: "Contact",
        title: "Me contacter",
        intro: "Une question sur un de mes projets, une opportunité de stage, ou simplement envie d'échanger ? Écrivez-moi par e-mail.",
        revealLabel: "Afficher mon adresse e-mail",
        copyLabel: "Copier l'adresse",
        copiedLabel: "Adresse copiée",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "learning.page",
    value: {
      en: {
        kicker: "Semester 4",
        title: "Learning portfolio",
        intro: "This page will host my semester 4 learning portfolio.",
        backHome: "Back to home",
      },
      fr: {
        kicker: "Semestre 4",
        title: "Portfolio d'apprentissage",
        intro: "Cette page accueillera mon portfolio d'apprentissage du semestre 4.",
        backHome: "Retour à l'accueil",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "footer",
    value: {
      en: {
        rights: "© {year} Kélian Chalier. All rights reserved.",
        githubLabel: "GitHub profile",
        linkedinLabel: "LinkedIn profile",
      },
      fr: {
        rights: "© {year} Kélian Chalier. Tous droits réservés.",
        githubLabel: "Profil GitHub",
        linkedinLabel: "Profil LinkedIn",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "errors",
    value: {
      en: {
        notFoundTitle: "Page not found",
        notFoundText: "The page you are looking for does not exist (or has moved).",
        backHome: "Back to home",
      },
      fr: {
        notFoundTitle: "Page introuvable",
        notFoundText: "La page que vous cherchez n'existe pas (ou a été déplacée).",
        backHome: "Retour à l'accueil",
      },
    },
    updatedAt: new Date().toISOString(),
  },
  {
    key: "timeline.labels",
    value: {
      en: { education: "Education", experience: "Experience", certification: "Certifications", present: "Present" },
      fr: { education: "Formation", experience: "Expérience", certification: "Certifications", present: "Aujourd'hui" },
    },
    updatedAt: new Date().toISOString(),
  },
];

export const projects: ProjectDetail[] = [
  {
    slug: "lpe-events",
    category: "professional",
    tech: ["Kotlin", "Jetpack Compose", "MVVM"],
    image: null,
    repoUrl: null,
    demoUrl: "https://play.google.com/store/apps/details?id=eu.lpehq.lpe_events",
    featured: true,
    order: 1,
    title: { en: "LPE Events", fr: "LPE Events" },
    summary: {
      en: "Android app developed as a volunteer for Let's Promote Europe since 2025, published on the Play Store and used by the 520 participants of the 2026 Parlement Européen des Lycéens.",
      fr: "Application Android développée bénévolement pour Let's Promote Europe depuis 2025, publiée sur le Play Store et utilisée par les 520 participants du Parlement Européen des Lycéens 2026.",
    },
    context: {
      en: "The association Let's Promote Europe (LPE) organises the Parlement Européen des Lycéens. Its Android app relied on an old Flutter version, dated and behind the iOS one. The presidency entrusted me with rebuilding it as a native Android app. I had to learn Jetpack Compose and rebuild the application, adding the missing features. The users are the PEL participants, students and teachers who rely on the app throughout the session. A volunteer project.",
      fr: "L'association Let's Promote Europe (LPE) organise le Parlement Européen des Lycéens. Son application Android reposait sur une ancienne version Flutter, vieillissante et en retard sur la version iOS. La présidence m'a confié sa refonte en application native Android. J'ai dû apprendre Jetpack Compose et reconstruire l'application, en y ajoutant les fonctionnalités manquantes. Les utilisateurs sont les participants du PEL, lycéens et professeurs qui s'appuient sur l'application pendant toute la session. Projet bénévole.",
    },
    methods: {
      en: "It was my first Android application. On the development side, I was on my own. I taught myself Jetpack Compose and rebuilt the app in Kotlin, with an MVVM architecture. But I was not alone on the project. I gathered the specifications from the LPE team and asked the backend developer many questions about the API. There I learned to skill up on a framework on my own, starting from a real need.",
      fr: "C'était ma première application Android. Côté développement, j'étais seul. J'ai appris Jetpack Compose par moi-même et reconstruit l'application en Kotlin, avec une architecture MVVM. Mais je n'étais pas seul sur le projet. J'ai recueilli les spécifications auprès de l'équipe de LPE et posé beaucoup de questions au développeur du back-end sur l'API. J'y ai appris à me former seul à un framework, à partir d'un besoin réel.",
    },
    results: {
      en: "The app is published on the Play Store. I handled the whole release process, from the developer account to the store listing. It was used by the 520 participants of the 2026 session of the Parlement Européen des Lycéens to follow current events.",
      fr: "L'application est publiée sur le Play Store. J'ai géré toute la publication, du compte développeur à la fiche du store. Elle a servi aux 520 participants de la session 2026 du Parlement Européen des Lycéens pour suivre les événements en cours.",
    },
    skills: [],
    contribution: null,
    reuse: {
      en: "Being able to learn a technology on my own and to work with an existing API will serve me directly during my internship.",
      fr: "Savoir apprendre une technologie seul et dialoguer avec une API existante me servira directement pendant mon stage.",
    },
    trace: null,
  },
  {
    slug: "alumniut",
    category: "academic",
    tech: ["PHP", "PostgreSQL", "Docker"],
    image: null,
    repoUrl: null,
    demoUrl: null,
    featured: false,
    order: 2,
    title: { en: "AlumnIUT", fr: "AlumnIUT" },
    summary: {
      en: "A web platform to manage the alumni of IUT de Montpellier-Sète, built by a team of six for a real client from the university. Work in progress.",
      fr: "Plateforme web de gestion des alumni de l'IUT de Montpellier-Sète, en équipe de six pour un client réel de l'université. Projet en cours.",
    },
    context: {
      en: "Semester 3 university project. We had to design a web platform to manage and connect the IUT's alumni. The client is a real person from the PREA (Pôle Relations Entreprises et Alternance), the company relations and work-study office of the IUT. Their requests evolved from one sprint to the next and we had to adapt continuously, like in a real Scrum project. A shared functional guide set the business rules for the eight teams on the project. The imposed constraints were PHP without a framework and the Scrum method. Carried out by a team of six.",
      fr: "Projet universitaire de semestre 3. Nous devions concevoir une plateforme web de gestion et de mise en relation des alumni de l'IUT. Le client est une personne réelle du PREA (Pôle Relations Entreprises et Alternance) de l'IUT. Ses demandes évoluaient d'un sprint à l'autre et nous avons dû nous adapter en continu, comme dans un vrai projet Scrum. Un guide fonctionnel commun fixait les règles métier pour les huit équipes sur le projet. Les contraintes imposées étaient PHP sans framework et la méthode Scrum. Projet mené en équipe de six.",
    },
    methods: {
      en: "We worked with Scrum, with story mapping, sprint planning, progress check-ins and reviews. As Product Owner, I wrote the user stories and their acceptance tests, prepared the planning pokers, defined the sprint goals and put questions to the client. On the technical side, the team built the application in PHP without a framework, with PostgreSQL and Docker. Particular attention was paid to security. The site is closed to unauthenticated visitors and handles personal data, which makes the GDPR apply. There I learned to turn a client need into stories a team can directly use.",
      fr: "Nous avons travaillé en Scrum, avec story mapping, planification de sprint, points d'avancement et revues. Comme Product Owner, j'ai rédigé les user stories et leurs tests d'acceptation, préparé les planning poker, défini les sprint goals et posé les questions au client. Côté technique, l'équipe a construit l'application en PHP sans framework, avec PostgreSQL et Docker. Une attention particulière a été portée à la sécurité. Le site est fermé aux visiteurs non authentifiés et traite des données personnelles, ce qui le soumet au RGPD. J'y ai appris à transformer un besoin client en histoires directement utilisables par une équipe.",
    },
    results: {
      en: "Work in progress. The final review is expected mid-January 2027. At this stage, the application lets users submit an alumni application, log in, browse a filterable alumni directory (with rights depending on the department or the PREA) and accept or reject these requests.",
      fr: "Projet en cours. La revue finale est prévue mi-janvier 2027. À ce stade, l'application permet de soumettre une candidature alumni, de se connecter, de consulter un annuaire filtrable des alumni (avec des droits selon le département ou le PREA) et d'accepter ou de refuser ces demandes.",
    },
    skills: [],
    contribution: {
      en: "I took part in the development of the application. I was also the team's Product Owner, between writing user stories, preparing sprints and client relations.",
      fr: "J'ai participé au développement de l'application. J'étais aussi le Product Owner de l'équipe, entre rédaction des user stories, préparation des sprints et relation client.",
    },
    reuse: {
      en: "This experience will help me frame my next projects. Listen to a client, prioritise, and check that what is delivered matches the request.",
      fr: "Cette expérience me servira pour cadrer mes prochains projets. Écouter un client, prioriser, et vérifier que ce qui est livré correspond à la demande.",
    },
    trace: null,
  },
  {
    slug: "parloir-blog",
    category: "personal",
    tech: ["JavaScript", "React", "Express", "PostgreSQL"],
    image: null,
    repoUrl: "https://github.com/Stormax181iq/parloir-blog",
    demoUrl: null,
    featured: false,
    order: 3,
    title: { en: "Parloir", fr: "Parloir" },
    summary: {
      en: "My first complete project. A blogging application where anyone can register, set up their blog and publish posts. Full-stack JavaScript, public code on GitHub.",
      fr: "Mon premier projet complet. Une application de blog où chacun peut s'inscrire, créer son blog et publier des articles. Full-stack JavaScript, code public sur GitHub.",
    },
    context: {
      en: "A personal project, carried out on my own in my free time to learn full-stack development. The idea and the design are heavily inspired by Medium. No technology was imposed on me and I had to make my own choices. It is my first complete application, designed from A to Z from a personal idea.",
      fr: "Projet personnel, mené seul sur mon temps libre pour apprendre le développement full-stack. L'idée et le design sont fortement inspirés de Medium. Aucune technologie ne m'était imposée et j'ai dû faire mes choix moi-même. C'est ma première application complète, pensée de A à Z à partir d'une idée personnelle.",
    },
    methods: {
      en: "I designed the PostgreSQL database, built an API in Node.js with Express (JWT token authentication, passwords hashed with bcrypt) and developed the interface in React with Tailwind CSS, with a Markdown editor for posts. The repository is organised into two folders, client/ and server/, and the API into routes, controllers and models. There I learned to carry a full-stack project end to end.",
      fr: "J'ai conçu la base PostgreSQL, construit une API en Node.js avec Express (authentification par jetons JWT, mots de passe hachés avec bcrypt) et développé l'interface en React avec Tailwind CSS, avec un éditeur Markdown pour les articles. Le dépôt est organisé en deux dossiers, client/ et server/, et l'API en routes, contrôleurs et modèles. J'y ai appris à mener un projet full-stack de bout en bout.",
    },
    results: {
      en: "The application runs locally. Registration, login, blog creation and post publishing. I did not put it online, it was a project to learn. The code is public on GitHub.",
      fr: "L'application fonctionne en local. Inscription, connexion, création de son blog et publication d'articles. Je ne l'ai pas mise en ligne, c'était un projet pour apprendre. Le code est public sur GitHub.",
    },
    skills: [],
    contribution: null,
    reuse: {
      en: "The foundations laid here, database, API and authentication, will be my starting point for my next projects.",
      fr: "Les bases posées ici, base de données, API et authentification, me serviront de point de départ pour mes prochains projets.",
    },
    trace: null,
  },
  {
    slug: "dominion-seaside",
    category: "academic",
    tech: ["Java", "JavaFX", "Git"],
    image: null,
    repoUrl: null,
    demoUrl: null,
    featured: false,
    order: 4,
    title: { en: "Dominion Seaside", fr: "Dominion Seaside" },
    summary: {
      en: "The Dominion card game (Seaside expansion) implemented in Java then JavaFX, in a pair, as a semester 2 university project. Graded 14.8/20.",
      fr: "Le jeu de cartes Dominion (extension Seaside) implémenté en Java puis en JavaFX, en binôme, dans le cadre d'un projet universitaire de semestre 2. Noté 14,8/20.",
    },
    context: {
      en: "Semester 2 university project. The task was to implement the Dominion card game, Seaside expansion, in a pair. A code skeleton was provided, but the architecture remained free as long as certain return values were respected. The project ran in two phases. The game mechanics in Java, from March to April 2026, then the graphical interface in JavaFX, from May to June 2026.",
      fr: "Projet universitaire de semestre 2. Il s'agissait d'implémenter le jeu de cartes Dominion, extension Seaside, en binôme. Un squelette de code était fourni, mais l'architecture restait libre tant que certaines valeurs de retour étaient respectées. Le projet se déroulait en deux phases. La mécanique du jeu en Java, de mars à avril 2026, puis l'interface graphique en JavaFX, de mai à juin 2026.",
    },
    methods: {
      en: "The main difficulty lay in the richness of the rules and their many edge cases. We relied on the game's official wiki, the Dominion Strategy Wiki (https://wiki.dominionstrategy.com/index.php/Seaside), to identify each edge case, write the corresponding unit tests and check the code's behaviour. Grading relied partly on secret automated tests and on each partner's individual contribution. There I learned to turn detailed rules into tested code.",
      fr: "La difficulté principale tenait à la richesse des règles et à leurs nombreux cas particuliers. Nous nous sommes appuyés sur le wiki officiel du jeu, le Dominion Strategy Wiki (https://wiki.dominionstrategy.com/index.php/Seaside), pour identifier chaque cas limite, écrire les tests unitaires correspondants et vérifier le comportement du code. La notation reposait en partie sur des tests automatisés secrets et sur la contribution individuelle de chacun. J'y ai appris à transformer des règles détaillées en code testé.",
    },
    results: {
      en: "A playable application end to end, graded 14.8/20. With so many rules and edge cases, clear and tested code was not a luxury but a necessity to move forward.",
      fr: "Une application jouable de bout en bout, notée 14,8/20. Avec autant de règles et de cas particuliers, un code clair et testé n'était pas un luxe mais une nécessité pour avancer.",
    },
    skills: [],
    contribution: {
      en: "In a pair, I took charge of 25 of the 35 cards and the game's four interface types (Attack, Duration, Reaction, Watcher). The tests were shared.",
      fr: "En binôme, j'ai pris en charge 25 des 35 cartes et les quatre types d'interfaces du jeu (Attack, Duration, Reaction, Watcher). Les tests étaient partagés.",
    },
    reuse: {
      en: "I reuse this method on my other projects. Spot the edge cases in the documentation and cover them with tests.",
      fr: "Je réutilise cette méthode sur mes autres projets. Repérer les cas limites dans la documentation et les couvrir par des tests.",
    },
    trace: null,
  },
  {
    slug: "home-server",
    category: "personal",
    tech: ["Linux", "Cloudflare Tunnel", "Caddy"],
    image: null,
    repoUrl: null,
    demoUrl: null,
    featured: false,
    order: 5,
    title: { en: "My home server", fr: "Mon serveur personnel" },
    summary: {
      en: "My old laptop turned into a Linux server. My everyday self-hosted applications, available on my domain kelianc.eu behind Caddy and a Cloudflare Tunnel.",
      fr: "Mon vieux portable reconverti en serveur Linux. Mes applications du quotidien auto-hébergées, accessibles sur mon domaine kelianc.eu derrière Caddy et un tunnel Cloudflare.",
    },
    context: {
      en: "A personal project, outside any school framework. Turning an old laptop into a server to host my own services and learn system administration in real conditions.",
      fr: "Projet personnel, hors de tout cadre scolaire. Transformer un ancien ordinateur portable en serveur pour héberger mes propres services et apprendre l'administration système en conditions réelles.",
    },
    methods: {
      en: "I installed Ubuntu Server, then my applications, Nextcloud for files, Immich for photos, ClipCascade for clipboard sync, and others. The services are exposed on my domain kelianc.eu via Caddy and a Cloudflare Tunnel, set up instead of port forwarding. My home IP address is no longer exposed and only the necessary services are published. On the security side, I keep everything updated and run regular backups. After the PHP2Shell incident, a critical PHP vulnerability, I updated my instance and hardened its configuration.",
      fr: "J'ai installé Ubuntu Server, puis mes applications, Nextcloud pour les fichiers, Immich pour les photos, ClipCascade pour la synchronisation de presse-papiers, et d'autres encore. Les services sont exposés sur mon domaine kelianc.eu via Caddy et un tunnel Cloudflare, mis en place à la place de la redirection de ports. Mon adresse IP personnelle n'est plus exposée et seuls les services nécessaires sont publiés. Côté sécurité, je maintiens tout à jour et je fais des sauvegardes régulières. Après l'incident PHP2Shell, une faille critique de PHP, j'ai mis à jour mon instance et durci sa configuration.",
    },
    results: {
      en: "Every day, this server runs real applications that I use for everything, such as Home Assistant, Ente, Immich and Nextcloud, all under my own control. It is also a permanent learning ground for networking, Linux and security.",
      fr: "Au quotidien, ce serveur fait tourner de vraies applications que j'utilise pour tout, comme Home Assistant, Ente, Immich et Nextcloud, toutes sous mon propre contrôle. C'est aussi un terrain d'apprentissage permanent pour le réseau, Linux et la sécurité.",
    },
    skills: [],
    contribution: null,
    reuse: {
      en: "Knowing how an application is deployed, exposed and secured makes me more rigorous in my development work.",
      fr: "Savoir comment une application est déployée, exposée et sécurisée me rend plus rigoureux dans mes développements.",
    },
    trace: null,
  },
  {
    slug: "single-page-site-builder",
    category: "personal",
    tech: ["JavaScript", "React", "Express", "PostgreSQL"],
    image: null,
    repoUrl: "https://github.com/Stormax181iq/single-page-site-builder",
    demoUrl: null,
    featured: false,
    order: 6,
    title: { en: "Site Builder", fr: "Site Builder" },
    summary: {
      en: "My second personal application. Composing a web page from templates and selectable blocks. Full-stack JavaScript, public code on GitHub.",
      fr: "Ma deuxième application personnelle. Composer une page web à partir de templates et de blocs sélectionnables. Full-stack JavaScript, code public sur GitHub.",
    },
    context: {
      en: "The second personal project of my full-stack learning, carried out on my own after Parloir.",
      fr: "Deuxième projet personnel de mon apprentissage full-stack, mené seul après Parloir.",
    },
    methods: {
      en: "Same technical family as Parloir. React interface, Node.js API with Express, PostgreSQL database. The user picks a template, then the blocks that make up their page.",
      fr: "Même famille technique que Parloir. Interface React, API Node.js avec Express, base PostgreSQL. L'utilisateur choisit un template, puis les blocs qui composent sa page.",
    },
    results: {
      en: "A learning project, not deployed. The code is public on GitHub.",
      fr: "Un projet d'apprentissage, non déployé. Le code est public sur GitHub.",
    },
    skills: [],
    contribution: null,
    reuse: null,
    trace: null,
  },
  {
    slug: "bip-ai-study-coach",
    category: "academic",
    tech: ["Python", "Generative AI"],
    image: null,
    repoUrl: "https://github.com/Stormax181iq/bip-ai-study-coach",
    demoUrl: null,
    featured: false,
    order: 7,
    title: { en: "AI Study Coach", fr: "Coach d'étude IA" },
    summary: {
      en: "A study coach prototype in Python, built in one week during an Erasmus programme in Tallinn. Public code on GitHub.",
      fr: "Un prototype de coach d'étude en Python, construit en une semaine pendant un programme Erasmus à Tallinn. Code public sur GitHub.",
    },
    context: {
      en: "An academic project carried out during an intensive Erasmus week (BIP) in Tallinn, Estonia, in 2026, on the theme of generative AI.",
      fr: "Projet académique mené pendant une semaine intensive Erasmus (BIP) à Tallinn, en Estonie, en 2026, sur le thème de l'IA générative.",
    },
    methods: {
      en: "A Python prototype that uses generative AI to help students revise more efficiently.",
      fr: "Un prototype en Python qui s'appuie sur l'IA générative pour aider les étudiants à réviser plus efficacement.",
    },
    results: {
      en: "A working prototype developed in one week. The code is public on GitHub.",
      fr: "Un prototype fonctionnel développé en une semaine. Le code est public sur GitHub.",
    },
    skills: [],
    contribution: null,
    reuse: null,
    trace: null,
  },
];

export const timelineEvents: Array<Omit<TimelineEvent, "id">> = [
  {
    kind: "education",
    startDate: "2025-09",
    endDate: null,
    order: 1,
    title: { en: "BUT Informatique", fr: "BUT Informatique" },
    organization: { en: "IUT de Montpellier-Sète", fr: "IUT de Montpellier-Sète" },
    description: {
      en: "Three-year degree, application development track. Currently in second year, semester 3.",
      fr: "Diplôme en trois ans, parcours développement d'applications. Actuellement en deuxième année, semestre 3.",
    },
  },
  {
    kind: "education",
    startDate: "2022-09",
    endDate: "2025-07",
    order: 2,
    title: { en: "French Baccalauréat (General)", fr: "Bac général" },
    organization: { en: "Lycée J.B. Dumas, Alès", fr: "Lycée J.B. Dumas, Alès" },
    description: {
      en: "With highest honours (mention très bien). Specialities: mathematics, physics-chemistry and engineering sciences, and Euro-engineer class.",
      fr: "Mention très bien. Spécialités mathématiques, physique-chimie et sciences de l'ingénieur, et classe Euro-ingénieur.",
    },
  },
  {
    kind: "experience",
    startDate: "2025-08",
    endDate: "2025-08",
    order: 2,
    title: { en: "Omnichannel sales associate (summer job)", fr: "Vendeur omnicanal (job d'été)" },
    organization: { en: "Decathlon", fr: "Decathlon" },
    description: {
      en: "Customer advice, maintaining an 80-linear-metre department and handling peak crowds.",
      fr: "Conseil client, tenue d'un rayon de 80 mètres linéaires et gestion des pics d'affluence.",
    },
  },
  {
    kind: "experience",
    startDate: "2024-08",
    endDate: null,
    order: 1,
    title: { en: "Volunteer at the Parlement Européen des Lycéens", fr: "Bénévole au Parlement Européen des Lycéens" },
    organization: { en: "Let's Promote Europe (LPE), Strasbourg", fr: "Let's Promote Europe (LPE), Strasbourg" },
    description: {
      en: "Organisation of the PEL in Strasbourg (pelhq.eu). Logistics coordination of 520 participants and teachers during the 2026 session.",
      fr: "Organisation du PEL à Strasbourg (pelhq.eu). Coordination logistique de 520 participants et professeurs lors de la session 2026.",
    },
  },
  {
    kind: "experience",
    startDate: "2022-02",
    endDate: "2022-02",
    order: 3,
    title: { en: "Observation internship", fr: "Stage d'observation" },
    organization: { en: "Enedis", fr: "Enedis" },
    description: {
      en: "One week of immersion in a company, during middle school.",
      fr: "Une semaine d'immersion en entreprise, au collège.",
    },
  },
  {
    kind: "certification",
    startDate: "2025-07",
    endDate: "2025-07",
    order: 1,
    title: { en: "Driving licence (B)", fr: "Permis de conduire B" },
    organization: { en: "France", fr: "France" },
    description: { en: "Category B licence, personal vehicle.", fr: "Permis B, véhicule personnel." },
  },
  {
    kind: "certification",
    startDate: "2022-06",
    endDate: "2022-06",
    order: 2,
    title: { en: "BIA (aviation initiation certificate)", fr: "BIA" },
    organization: { en: "France", fr: "France" },
    description: {
      en: "Aviation initiation certificate, with highest honours.",
      fr: "Brevet d'initiation aéronautique, mention très bien.",
    },
  },
];

export const settings: Record<string, unknown> = {
  siteTitle: "Kélian Chalier - Portfolio",
  githubUsername: "Stormax181iq",
  githubUrl: "https://github.com/Stormax181iq",
  linkedinUrl: "https://www.linkedin.com/in/kelianc",
  learningPortfolioPublished: false,
  // The CV PDF is managed by Kélian outside git (see apps/web/public/files/README.md).
  // Both locales currently serve the French CV until an English version exists.
  cvEn: "/files/cv-fr.pdf",
  cvFr: "/files/cv-fr.pdf",
};
