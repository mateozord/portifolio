
import { buildProjects, type Project, type ProjectCategory } from "./projects";

export type Locale = "pt" | "en";

export type { Project, ProjectCategory } from "./projects";

export type PortfolioDictionary = {
  nav: {
    services: string;
    projects: string;
    about: string;
    process: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  theme: { toLight: string; toDark: string };
  hero: {
    availability: string;
    /** Trechos entre *asteriscos* ganham destaque. */
    title: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proof: string[];
    floatingLive: string;
    floatingMasterpiece: string;
    floatingStack: string;
  };
  marqueeLabel: string;
  /** Showreel entre o hero e os serviços: duas palavras que se afastam. */
  reel: { words: [string, string]; cta: string; caption: string };
  /** Preços de referência ("a partir de") para negócios locais. */
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    from: string;
    perMonth: string;
    popular: string;
    /** Prazo médio de produção, mostrado abaixo do título. */
    deadline: string;
    cta: string;
    /** Mensagem pronta do WhatsApp; {plan} vira o nome do plano. */
    whatsappMessage: string;
    plans: { name: string; price: number; description: string; features: string[]; popular?: boolean }[];
    maintenance: { name: string; price: number; description: string; features: string[] };
    note: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; tags: string[] }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<"all" | ProjectCategory, string>;
    otherTitle: string;
    otherSubtitle: string;
    caseLabels: { problem: string; decisions: string; result: string; challenge: string };
    featuredBadge: string;
    liveBadge: string;
    openCase: string;
    live: string;
    code: string;
    highlightsTitle: string;
    stackTitle: string;
    close: string;
    previous: string;
    next: string;
    items: Project[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    photoAlt: string;
    location: string;
    stats: { value: number; suffix?: string; label: string }[];
    journey: { title: string; detail: string }[];
    stackTitle: string;
    stack: { label: string; items: string[] }[];
    educationTitle: string;
    degree: string;
    school: string;
    period: string;
    status: string;
    coursesTitle: string;
    courses: string[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  /** Processo voltado a clientes, usado só em /negocios. */
  processBusiness: PortfolioDictionary["process"];
  contact: {
    /** Dica do lago de koi no fundo do card. */
    pondHint: string;
    eyebrow: string;
    title: string;
    body: string;
    whatsappLabel: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    copy: string;
    copied: string;
    /** `{project}` é trocado pelo nome do projeto. */
    form: {
      title: string;
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submitEmail: string;
      hint: string;
    };
  };
  footer: { tagline: string; builtWith: string; backToTop: string };
};

export const profile = {
  name: "Mateus Fantin",
  email: "matfp3@hotmail.com",
  whatsappDisplay: "11 98015-7119",
  whatsappLink: "https://wa.me/5511980157119",
  linkedin: "https://www.linkedin.com/in/mateus-fantin/",
  github: "https://github.com/mateozord",
};

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Framer Motion",
  "Vite",
  "Supabase",
  "PostgreSQL",
  "SQL",
  "Python",
  "FastAPI",
  "Recharts",
  "MapLibre GL",
  "Power BI",
  "Excel",
  "Git",
  "Vercel",
  "Netlify",
];

export const portfolioContent: Record<Locale, PortfolioDictionary> = {
  pt: {
    nav: {
      services: "Competências",
      projects: "Projetos",
      about: "Sobre",
      process: "Processo",
      contact: "Contato",
      cta: "Contato",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
    },
    theme: { toLight: "Mudar para o tema claro", toDark: "Mudar para o tema escuro" },
    hero: {
      availability: "Desenvolvedor RPA · Python · Front-end",
      title: "Automatizo processos e construo *interfaces claras.*",
      intro:
        "Sou Mateus Fantin, desenvolvedor RPA em São Paulo e formado em Análise e Desenvolvimento de Sistemas. No trabalho, construo robôs em Python que automatizam processos; nos projetos pessoais, crio interfaces com React e TypeScript.",
      ctaPrimary: "Ver projetos",
      ctaSecondary: "Ver GitHub",
      proof: ["6 projetos no ar", "Python · React · TypeScript", "São Paulo, BR"],
      floatingLive: "Dados ao vivo",
      floatingMasterpiece: "Rainbow Masterpiece",
      floatingStack: "Supabase · RLS",
    },
    marqueeLabel: "Ferramentas que uso no dia a dia",
    pricing: {
      eyebrow: "Investimento",
      title: "Quanto custa um *site para o seu negócio*",
      subtitle:
        "Valores de referência para negócios locais como academias, restaurantes, mercados e clínicas. O orçamento é gratuito e sem compromisso: o preço final depende do que o seu negócio precisa.",
      from: "a partir de",
      perMonth: "/mês",
      popular: "Mais procurado",
      deadline: "Prazo médio de produção: 3 semanas",
      cta: "Pedir orçamento",
      whatsappMessage: "Olá, Mateus! Vi seu portfólio e tenho interesse no plano {plan}.",
      plans: [
        {
          name: "Landing page",
          price: 1200,
          description: "Uma página completa para o seu negócio ser encontrado e receber clientes direto no WhatsApp.",
          features: [
            "Horários, serviços e preços",
            "Localização com Google Maps",
            "Botão direto para o WhatsApp",
            "Feita para funcionar bem no celular",
          ],
        },
        {
          name: "Site institucional",
          price: 2500,
          description: "Várias páginas para apresentar sua empresa por completo e aparecer no Google da sua região.",
          features: [
            "Tudo da landing page",
            "Páginas de sobre, serviços, equipe e contato",
            "Mural de novidades ou blog",
            "SEO local para aparecer nas buscas da região",
          ],
          popular: true,
        },
        {
          name: "Site com sistema",
          price: 5000,
          description: "Para quem quer automatizar o atendimento: cadastro, agendamento e integrações.",
          features: [
            "Tudo do site institucional",
            "Pré-cadastro ou matrícula online",
            "Agendamento de horários ou aulas",
            "Integração com o sistema de gestão",
          ],
        },
      ],
      maintenance: {
        name: "Manutenção mensal",
        price: 150,
        description: "Seu site sempre atualizado, rápido e seguro, sem você precisar se preocupar.",
        features: ["Atualização de horários, preços e avisos", "Backups", "Velocidade e segurança em dia"],
      },
      note: "Valores de referência. Cada negócio é diferente: me conte o que você precisa e eu te passo um orçamento fechado.",
    },
    reel: { words: ["Projetos", "reais"], cta: "Ver projetos", caption: "Sites e sistemas no ar, feitos do zero" },
    services: {
      eyebrow: "Competências",
      title: "O que eu *levo para o time*",
      subtitle:
        "Do layout ao banco de dados: entrego a funcionalidade inteira e sei explicar cada decisão.",
      items: [
        {
          title: "Automação e RPA",
          description:
            "Robôs em Python que automatizam processos de ponta a ponta: é o que faço profissionalmente hoje, com agendamento, tratamento de erros e execução em Linux.",
          tags: ["Python", "RPA", "Linux", "SQL"],
        },
        {
          title: "Front-end",
          description:
            "Interfaces em React, Next.js e TypeScript: responsivas, acessíveis e rápidas, com animações que ajudam a entender em vez de só enfeitar.",
          tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          title: "Dados e back-end",
          description:
            "APIs e bancos de dados com Supabase, PostgreSQL e FastAPI, regras de acesso no próprio banco (RLS) e integração com APIs externas.",
          tags: ["PostgreSQL", "Supabase", "FastAPI"],
        },
        {
          title: "UX/UI e motion",
          description:
            "Design de interface pensado em quem usa, e motion design feito em código com Framer Motion e Remotion.",
          tags: ["UI", "Framer Motion", "Remotion"],
        },
      ],
    },
    projects: {
      eyebrow: "Portfólio",
      title: "Interfaces que deixam *o complexo simples*",
      subtitle:
        "Quatro produtos completos, do problema ao código no ar: dados confusos viram uma experiência clara. Abra cada um para ver as decisões por trás.",
      filters: {
        all: "Todos",
        web: "Web",
        database: "Dados",
        automation: "Automação",
        design: "Design",
      },
      otherTitle: "Outros trabalhos",
      otherSubtitle: "Motion design e uma loja para artistas.",
      caseLabels: { problem: "O problema", decisions: "Minhas decisões", result: "O resultado", challenge: "Um desafio real" },
      featuredBadge: "Mais recente",
      liveBadge: "No ar",
      openCase: "Ver detalhes",
      live: "Ver ao vivo",
      code: "Código",
      highlightsTitle: "Destaques",
      stackTitle: "Tecnologias",
      close: "Fechar",
      previous: "Imagem anterior",
      next: "Próxima imagem",
      items: buildProjects("pt"),
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Das operações *à automação*",
      paragraphs: [
        "Trabalho na CVC Corp, onde comecei em operações e hoje sou desenvolvedor RPA: crio robôs em Python que automatizam processos do dia a dia, com Linux e bancos de dados no caminho.",
        "Sou formado em Análise e Desenvolvimento de Sistemas. Fora do trabalho, construo produtos completos para estudar e me desafiar: interfaces em React e TypeScript, dados e animação. Uso IA no dia a dia para acelerar e reviso tudo o que vai para produção.",
      ],
      photoAlt: "Foto de Mateus Fantin",
      location: "São Paulo, BR",
      stats: [
        { value: 6, label: "projetos construídos" },
        { value: 312, label: "testes automatizados no DeskBuddy" },
        { value: 15, suffix: "+", label: "tecnologias no dia a dia" },
      ],
      journey: [
        { title: "Operações no turismo", detail: "CVC Corp" },
        { title: "Análise e Desenvolvimento de Sistemas", detail: "Impacta · 2024–2026" },
        { title: "Projetos pessoais", detail: "Produtos web e desktop no ar" },
        { title: "Desenvolvedor RPA", detail: "CVC Corp · hoje" },
      ],
      stackTitle: "Stack",
      stack: [
        { label: "Automação", items: ["Python", "RPA", "Linux", "GitHub Actions"] },
        { label: "Front-end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
        { label: "Dados", items: ["SQL", "PostgreSQL", "Supabase", "Power BI", "Excel"] },
        { label: "Ferramentas", items: ["Git", "Claude (IA)", "Tauri", "Remotion", "Figma"] },
      ],
      educationTitle: "Formação",
      degree: "Análise e Desenvolvimento de Sistemas",
      school: "Impacta Tecnologia",
      period: "fev/2024 – jun/2026",
      status: "Concluído",
      coursesTitle: "Cursos",
      courses: [
        "Excel: Domine o Editor de Planilhas · Alura (2024)",
        "Power BI Desktop: construindo meu primeiro dashboard · Alura (2024)",
        "SQLite online: conhecendo instruções SQL · Alura (2024)",
      ],
    },
    process: {
      eyebrow: "Como trabalho",
      title: "Do problema *ao código no ar*",
      subtitle: "Como eu conduzo uma funcionalidade, sozinho ou em time.",
      steps: [
        {
          title: "Entender",
          description: "Antes do código: qual é o problema real, quem usa e de onde vêm os dados.",
        },
        {
          title: "Desenhar",
          description: "Protótipo da interface e as decisões técnicas registradas, para o time poder revisar.",
        },
        {
          title: "Construir",
          description: "TypeScript estrito, linter e testes automatizados, com IA (Claude) para acelerar e revisão humana em tudo que vai para produção.",
        },
        {
          title: "Medir",
          description: "Teste no celular e no computador, medição de desempenho e ajuste do que os números mostrarem.",
        },
      ],
    },
    processBusiness: {
      eyebrow: "Como trabalho",
      title: "Um processo *simples e transparente*",
      subtitle: "Você sabe o que está acontecendo em cada etapa, sem surpresas no meio do caminho.",
      steps: [
        {
          title: "Conversa",
          description: "Entendo seu negócio, seu público e o problema real, antes de escrever uma linha de código.",
        },
        {
          title: "Proposta",
          description: "Escopo, prazo e investimento definidos com clareza, sem letras miúdas.",
        },
        {
          title: "Construção",
          description: "Design e desenvolvimento com prévias frequentes, para você acompanhar tudo de perto.",
        },
        {
          title: "Entrega",
          description: "Projeto no ar, testado no celular e no computador, e eu continuo por perto para ajustes.",
        },
      ],
    },
    contact: {
      pondHint: "Clique na água para alimentar os peixes",
      eyebrow: "Contato",
      title: "Vamos *conversar?*",
      body: "Para conversar sobre automação, front-end ou algum dos projetos acima. O jeito mais rápido é pelo LinkedIn ou e-mail.",
      whatsappLabel: "WhatsApp",
      emailLabel: "E-mail",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      copy: "Copiar e-mail",
      copied: "Copiado!",
      form: {
        title: "Ou me mande uma mensagem",
        name: "Nome",
        namePlaceholder: "Como posso te chamar?",
        email: "E-mail",
        emailPlaceholder: "voce@empresa.com",
        subject: "Assunto",
        subjectPlaceholder: "Ex.: automação, front-end ou um dos projetos",
        message: "Mensagem",
        messagePlaceholder: "Sobre o que você quer conversar?",
        submitEmail: "Enviar por e-mail",
        hint: "O botão abre seu e-mail com a mensagem pronta.",
      },
    },
    footer: {
      tagline: "Desenvolvedor RPA e front-end em São Paulo.",
      builtWith: "Feito com Next.js, Tailwind CSS e Framer Motion.",
      backToTop: "Voltar ao topo",
    },
  },
  en: {
    nav: {
      services: "Skills",
      projects: "Projects",
      about: "About",
      process: "Process",
      contact: "Contact",
      cta: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },
    hero: {
      availability: "RPA developer · Python · Front-end",
      title: "I automate processes and build *clear interfaces.*",
      intro:
        "I'm Mateus Fantin, an RPA developer in São Paulo with a degree in Systems Analysis and Development. At work I build Python bots that automate processes; in my own projects I build interfaces with React and TypeScript.",
      ctaPrimary: "See projects",
      ctaSecondary: "See GitHub",
      proof: ["6 projects live", "Python · React · TypeScript", "São Paulo, Brazil"],
      floatingLive: "Live data",
      floatingMasterpiece: "Rainbow Masterpiece",
      floatingStack: "Supabase · RLS",
    },
    marqueeLabel: "Tools I use every day",
    pricing: {
      eyebrow: "Pricing",
      title: "What a *website for your business* costs",
      subtitle:
        "Reference prices for local businesses like gyms, restaurants, markets and clinics. Quotes are free with no strings attached: the final price depends on what your business needs.",
      from: "from",
      perMonth: "/mo",
      popular: "Most popular",
      deadline: "Average production time: 3 weeks",
      cta: "Get a quote",
      whatsappMessage: "Hi Mateus! I saw your portfolio and I'm interested in the {plan} plan.",
      plans: [
        {
          name: "Landing page",
          price: 1200,
          description: "One complete page so your business gets found and customers reach you on WhatsApp.",
          features: ["Opening hours, services and prices", "Location with Google Maps", "Direct WhatsApp button", "Built to work great on phones"],
        },
        {
          name: "Business website",
          price: 2500,
          description: "Multiple pages to fully present your business and show up on Google in your area.",
          features: [
            "Everything in the landing page",
            "About, services, team and contact pages",
            "News board or blog",
            "Local SEO to show up in nearby searches",
          ],
          popular: true,
        },
        {
          name: "Website + system",
          price: 5000,
          description: "For businesses that want to automate: sign-ups, bookings and integrations.",
          features: [
            "Everything in the business website",
            "Online pre-registration or enrollment",
            "Booking for appointments or classes",
            "Integration with your management system",
          ],
        },
      ],
      maintenance: {
        name: "Monthly maintenance",
        price: 150,
        description: "Your site always up to date, fast and secure, without you having to worry.",
        features: ["Updates to hours, prices and notices", "Backups", "Speed and security kept in check"],
      },
      note: "Reference prices. Every business is different: tell me what you need and I'll send you a fixed quote.",
    },
    reel: { words: ["Real", "work"], cta: "See projects", caption: "Live sites and systems, built from scratch" },
    services: {
      eyebrow: "Skills",
      title: "What I *bring to the team*",
      subtitle:
        "From layout to database: I ship the whole feature and can explain every decision.",
      items: [
        {
          title: "Automation and RPA",
          description:
            "Python bots that automate processes end to end: it's what I do professionally today, with scheduling, error handling and runs on Linux.",
          tags: ["Python", "RPA", "Linux", "SQL"],
        },
        {
          title: "Front-end",
          description:
            "Interfaces in React, Next.js and TypeScript: responsive, accessible and fast, with motion that helps people understand instead of just decorating.",
          tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          title: "Data and back-end",
          description:
            "APIs and databases with Supabase, PostgreSQL and FastAPI, access rules enforced in the database (RLS) and integrations with external APIs.",
          tags: ["PostgreSQL", "Supabase", "FastAPI"],
        },
        {
          title: "UX/UI and motion",
          description:
            "Interface design built around the people who use it, and motion design written in code with Framer Motion and Remotion.",
          tags: ["UI", "Framer Motion", "Remotion"],
        },
      ],
    },
    projects: {
      eyebrow: "Portfolio",
      title: "Interfaces that make *the complex simple*",
      subtitle:
        "Four complete products, from problem to shipped code: messy data becomes a clear experience. Open each one to see the decisions behind it.",
      filters: {
        all: "All",
        web: "Web",
        database: "Data",
        automation: "Automation",
        design: "Design",
      },
      otherTitle: "Other work",
      otherSubtitle: "Motion design and a store for artists.",
      caseLabels: { problem: "The problem", decisions: "My decisions", result: "The result", challenge: "A real challenge" },
      featuredBadge: "Latest",
      liveBadge: "Live",
      openCase: "See details",
      live: "View live",
      code: "Code",
      highlightsTitle: "Highlights",
      stackTitle: "Tech stack",
      close: "Close",
      previous: "Previous image",
      next: "Next image",
      items: buildProjects("en"),
    },
    about: {
      eyebrow: "About me",
      title: "From operations *to automation*",
      paragraphs: [
        "I work at CVC Corp, where I started in operations and am now an RPA developer: I build Python bots that automate day-to-day processes, with Linux and databases along the way.",
        "I have a degree in Systems Analysis and Development. Outside work, I build complete products to learn and challenge myself: interfaces in React and TypeScript, data and motion. I use AI every day to move faster and I review everything that ships.",
      ],
      photoAlt: "Photo of Mateus Fantin",
      location: "São Paulo, Brazil",
      stats: [
        { value: 6, label: "projects built" },
        { value: 312, label: "automated tests in DeskBuddy" },
        { value: 15, suffix: "+", label: "tools used daily" },
      ],
      journey: [
        { title: "Travel operations", detail: "CVC Corp" },
        { title: "Systems Analysis and Development", detail: "Impacta · 2024–2026" },
        { title: "Personal projects", detail: "Web and desktop products, live" },
        { title: "RPA developer", detail: "CVC Corp · today" },
      ],
      stackTitle: "Stack",
      stack: [
        { label: "Automation", items: ["Python", "RPA", "Linux", "GitHub Actions"] },
        { label: "Front-end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
        { label: "Data", items: ["SQL", "PostgreSQL", "Supabase", "Power BI", "Excel"] },
        { label: "Tools", items: ["Git", "Claude (AI)", "Tauri", "Remotion", "Figma"] },
      ],
      educationTitle: "Education",
      degree: "Systems Analysis and Development",
      school: "Impacta Tecnologia",
      period: "Feb 2024 – Jun 2026",
      status: "Completed",
      coursesTitle: "Courses",
      courses: [
        "Excel: Master the Spreadsheet Editor · Alura (2024)",
        "Power BI Desktop: building my first dashboard · Alura (2024)",
        "SQLite online: learning SQL statements · Alura (2024)",
      ],
    },
    process: {
      eyebrow: "How I work",
      title: "From problem *to shipped code*",
      subtitle: "How I take a feature through, on my own or in a team.",
      steps: [
        {
          title: "Understand",
          description: "Before any code: what the real problem is, who uses it and where the data comes from.",
        },
        {
          title: "Design",
          description: "A prototype of the interface and the technical decisions written down so the team can review them.",
        },
        {
          title: "Build",
          description: "Strict TypeScript, a linter and automated tests, with AI (Claude) to move faster and human review on everything that ships.",
        },
        {
          title: "Measure",
          description: "Testing on phone and desktop, measuring performance and fixing whatever the numbers point to.",
        },
      ],
    },
    processBusiness: {
      eyebrow: "How I work",
      title: "A *simple, transparent* process",
      subtitle: "You know what's happening at every step, with no surprises along the way.",
      steps: [
        {
          title: "Conversation",
          description: "I learn about your business, your audience and the real problem before writing a line of code.",
        },
        {
          title: "Proposal",
          description: "Scope, timeline and budget laid out clearly, with no fine print.",
        },
        {
          title: "Build",
          description: "Design and development with frequent previews, so you can follow along closely.",
        },
        {
          title: "Launch",
          description: "Your project goes live, tested on phone and desktop, and I stay around for adjustments.",
        },
      ],
    },
    contact: {
      pondHint: "Click the water to feed the fish",
      eyebrow: "Contact",
      title: "Let's *talk?*",
      body: "To talk about automation, front-end or any of the projects above. The fastest way is LinkedIn or email.",
      whatsappLabel: "WhatsApp",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      copy: "Copy email",
      copied: "Copied!",
      form: {
        title: "Or send me a message",
        name: "Name",
        namePlaceholder: "What should I call you?",
        email: "Email",
        emailPlaceholder: "you@company.com",
        subject: "Subject",
        subjectPlaceholder: "e.g. automation, front-end or one of the projects",
        message: "Message",
        messagePlaceholder: "What would you like to talk about?",
        submitEmail: "Send by email",
        hint: "The button opens your email with the message ready to go.",
      },
    },
    footer: {
      tagline: "RPA and front-end developer in São Paulo.",
      builtWith: "Built with Next.js, Tailwind CSS and Framer Motion.",
      backToTop: "Back to top",
    },
  },
};
