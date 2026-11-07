import type { Locale } from "./portfolio-content";

export type ProjectCategory = "web" | "database" | "automation" | "design";

/** Dados de um projeto que não mudam com o idioma. */
type ProjectBase = {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  stack: string[];
  /** A primeira imagem é a capa do card. */
  images: string[];
  /** Vídeo (mp4) no lugar da capa: roda mudo no card e com som no primeiro slide da galeria. */
  video?: string;
  link?: string;
  repo?: string;
  featured?: boolean;
  /**
   * "case": estudo de caso em destaque; "other": faixa "Outros trabalhos";
   * "business": só na página /negocios (fora do portfólio de desenvolvedor).
   */
  group: "case" | "other" | "business";
};

/** Textos de um projeto, por idioma. `captions` segue a ordem de `images`. */
type ProjectCopy = {
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
  captions: string[];
  note?: string;
  /** Estudo de caso: o problema, as decisões, o resultado e um desafio real. */
  caseStudy?: { problem: string; decisions: string[]; result: string; challenge: string };
};

export type Project = ProjectBase & ProjectCopy;

const projectBase: ProjectBase[] = [
  {
    slug: "deskbuddy",
    group: "case",
    title: "DeskBuddy",
    categories: ["web", "database", "design"],
    stack: ["Tauri", "Rust", "React 19", "TypeScript", "Tailwind CSS v4", "Dexie (IndexedDB)", "Vitest"],
    images: [
      "/projects/deskbuddy/cover.webp",
      "/projects/deskbuddy/inicio.webp",
      "/projects/deskbuddy/missoes.webp",
      "/projects/deskbuddy/foco.webp",
      "/projects/deskbuddy/habitos.webp",
      "/projects/deskbuddy/lembretes.webp",
      "/projects/deskbuddy/calendario.webp",
      "/projects/deskbuddy/notas.webp",
    ],
    video: "/projects/deskbuddy/reel.mp4",
    link: "https://mateozord.github.io/DeskBuddy/",
    featured: true,
  },
  {
    slug: "cozylog",
    group: "case",
    title: "CozyLog",
    categories: ["web", "database", "design"],
    stack: ["React", "Vite", "Tailwind CSS v4", "Framer Motion", "Supabase", "RAWG API", "Steam Web API"],
    images: [
      "/projects/cozylog/cover.webp",
      "/projects/cozylog/diary.webp",
      "/projects/cozylog/rainbow-cards.webp",
      "/projects/cozylog/game-page.webp",
      "/projects/cozylog/community-feed.webp",
      "/projects/cozylog/responsive.webp",
    ],
    link: "https://cozylog.vercel.app",
    repo: "https://github.com/mateozord/cozylog",
  },
  {
    slug: "aeropulse",
    group: "case",
    title: "AeroPulse",
    categories: ["web", "database", "automation"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "MapLibre GL", "Recharts", "Supabase", "GitHub Actions"],
    images: [
      "/projects/aeropulse/home.webp",
      "/projects/aeropulse/war-room.webp",
      "/projects/aeropulse/airport-detail.webp",
      "/projects/aeropulse/airports.webp",
    ],
    link: "https://aeropulse-eight.vercel.app",
    repo: "https://github.com/mateozord/aeropulse",
  },
  {
    slug: "pulso",
    group: "case",
    title: "PULSO",
    categories: ["web", "database", "design"],
    stack: ["React", "Vite", "React Router", "Supabase", "Ticketmaster API", "Netlify Functions"],
    images: ["/projects/pulso/home.webp", "/projects/pulso/explore.webp", "/projects/pulso/event.webp"],
    repo: "https://github.com/mateozord/pulso",
  },
  {
    slug: "shinnoi-kohi",
    group: "other",
    title: "Shinnoi Kohi",
    categories: ["design"],
    stack: ["Remotion", "React", "TypeScript", "Motion design"],
    images: ["/projects/shinnoi-kohi/cover.webp", "/projects/shinnoi-kohi/menu.webp"],
    video: "/projects/shinnoi-kohi/reel.mp4",
  },
  {
    slug: "porao-grafico",
    group: "other",
    title: "Porão Gráfico",
    categories: ["design", "web"],
    stack: ["React", "Vite", "Tailwind CSS", "Context API", "Netlify Forms"],
    images: [
      "/projects/porao-grafico/cover.webp",
      "/projects/porao-grafico/lightbox.webp",
      "/projects/porao-grafico/checkout.webp",
      "/projects/porao-grafico/mobile.webp",
      "/projects/porao-grafico/bilingual.webp",
      "/projects/porao-grafico/landing.webp",
      "/projects/porao-grafico/poster-shinnoi.webp",
      "/projects/porao-grafico/poster-wolf-altar.webp",
      "/projects/porao-grafico/poster-furia-ancestral.webp",
      "/projects/porao-grafico/poster-grave-riot.webp",
      "/projects/porao-grafico/poster-black-claw-ritual.webp",
    ],
    link: "https://porao-grafico.netlify.app",
    repo: "https://github.com/mateozord/porao-grafico",
  },
  {
    slug: "vistamed",
    group: "business",
    title: "Vistamed",
    categories: ["web", "design"],
    stack: ["HTML", "CSS", "JavaScript", "WhatsApp"],
    images: ["/projects/vistamed/home.webp"],
    link: "https://vistamednovo.netlify.app",
    repo: "https://github.com/mateozord/vistamed",
  },
];

const projectCopy: Record<Locale, Record<string, ProjectCopy>> = {
  pt: {
    deskbuddy: {
      tagline: "Seu dia organizado, com o Mochi do lado.",
      summary:
        "App gratuito para Windows com missões, hábitos, foco, lembretes e notas, acompanhado por um mascote em pixel art. Sem conta e sem nuvem.",
      description:
        "O DeskBuddy é um app de produtividade para Windows que deixa o dia mais leve: missões no lugar de tarefas, hábitos, timer de foco, lembretes com notificação, calendário e notas que viram bloquinhos flutuantes na tela. O Mochi, um bolinho de arroz em pixel art, reage ao seu dia. Tudo fica no seu computador.",
      highlights: [
        "App de desktop de verdade: instalador, bandeja do sistema e início com o Windows",
        "Bloquinhos flutuantes em janelas nativas, fixáveis por cima de tudo",
        "Lembretes com notificação do Windows e frases naturais (\"toda segunda 9h…\")",
        "Atualização automática assinada e backup semanal automático",
        "312 testes automatizados",
      ],
      captions: ["Vídeo de apresentação", "Início", "Missões", "Foco", "Hábitos", "Lembretes", "Calendário", "Notas"],
      caseStudy: {
        problem: "Apps de produtividade costumam exigir conta e nuvem, cobrar assinatura e transformar a lista de tarefas em culpa. Eu queria um app leve para o Windows, que funcionasse sem internet e deixasse o dia mais gentil.",
        decisions: [
          "Tauri em vez de Electron: a interface é React, mas o app usa o navegador que já vem no Windows, fica leve e não precisa de servidor nem de conta.",
          "Dados locais com Dexie (IndexedDB), backup em arquivo validado campo a campo e cópia automática toda semana: nada se perde e nada sai do computador.",
          "Notas viram bloquinhos em janelas nativas do Windows, sincronizados com o editor nos dois sentidos e com aviso de conflito em vez de sobrescrever.",
          "Todos os sons (lofi, teclado mecânico, chuva) são sintetizados no próprio app: nenhum arquivo de áudio e nada de direitos autorais.",
        ],
        result: "Versão 0.3 publicada com instalador e atualização automática assinada: missões, hábitos, foco, lembretes, calendário, notas e o Mochi, cobertos por 312 testes automatizados.",
        challenge: "Lembretes precisavam funcionar com a janela fechada: o app vai para a bandeja, dispara notificações do Windows e, ao ser reaberto depois de um tempo, mostra um resumo do que passou sem repetir avisos.",
      },
    },
    cozylog: {
      tagline: "Um diário de jogos aconchegante — e social.",
      summary:
        "Rede social para registrar, avaliar e compartilhar jogos, com perfis, conquistas, feed da comunidade e cards de review prontos para postar.",
      description:
        "O CozyLog nasceu como um diário pessoal de jogos e virou uma rede social completa: perfis públicos com conquistas automáticas, feed da comunidade com curtidas, reações e comentários, listas temáticas, página de cada jogo com estatísticas da comunidade e busca em todo o catálogo da RAWG. Tudo embrulhado numa interface quente e cheia de microinterações, em que cada clique tem resposta.",
      highlights: [
        "Cards com inclinação 3D que segue o cursor, borda em gradiente girando e partículas: o selo Rainbow Masterpiece",
        "Supabase com Postgres, login e RLS por usuário, triggers e uma Edge Function que protege a chave da Steam",
        "Status “Jogando agora” ao vivo, direto da Steam Web API",
        "Cards de review em 1080×1350 gerados no navegador, prontos para compartilhar",
        "Bilíngue (PT/EN), tema claro e escuro e termos de uso e privacidade alinhados à LGPD",
      ],
      captions: [
        "Visão geral do CozyLog",
        "Diário com o que está sendo jogado agora",
        "Cards Rainbow Masterpiece animados",
        "Página do jogo com estatísticas da comunidade",
        "Feed da comunidade",
        "Versão mobile, clara e escura",
      ],
      caseStudy: {
        problem: "Apps de jogos ou são catálogos frios ou planilhas pessoais. Eu queria um diário com cara de casa que também fosse social, sem virar mais uma rede barulhenta.",
        decisions: [
          "Supabase com Row Level Security: quem pode editar um jogo ou comentar é regra do banco, não só do front-end.",
          "A chave da Steam não pode ir para o navegador: uma Edge Function faz de proxy seguro e o app recebe só o status já tratado.",
          "Curtidas e reações otimistas: a interface responde na hora e volta atrás se o servidor recusar.",
          "Tradução no estilo gettext, com o texto em português como chave e aviso no console para frases sem tradução.",
        ],
        result: "Produto no ar com perfis públicos, feed, listas, página de cada jogo, conquistas automáticas, termos e privacidade (LGPD) e versão em inglês.",
        challenge: "Virar social sem perder o que já existia: os jogos criados antes do login ficaram sem dono, e a migração do banco atribui cada um à conta certa.",
      },
    },
    aeropulse: {
      tagline: "Inteligência experimental em aviação.",
      summary:
        "Cruza clima, tráfego aéreo e histórico para gerar um score explicável de 0 a 100 para 10 grandes aeroportos brasileiros.",
      description:
        "Painéis de aviação costumam mostrar um mar de números que ninguém fora do setor entende, ou previsões confiantes sem raciocínio visível. O AeroPulse cruza fontes reais e independentes (clima, tráfego aéreo observado e tendência histórica) em um score de 0 a 100 por aeroporto e sempre mostra o porquê do número. Ele deixa claro o que é ao vivo, o que é um retrato de 30 minutos e o que não está disponível: uma leitura indisponível nunca aparece como zero.",
      highlights: [
        "Mapa ao vivo com MapLibre GL e sala de operações com os aeroportos que pedem atenção",
        "Score explicável: cada número vem com os fatores que o formaram",
        "Histórico guardado no Supabase e atualizado automaticamente com GitHub Actions",
        "Explicação em linguagem natural gerada por IA (experimental)",
        "Honesto por design: não prevê atrasos nem cancelamentos, e diz isso com todas as letras",
      ],
      captions: [
        "Visão geral com o mapa do Brasil",
        "Sala de operações",
        "Detalhe de um aeroporto com score e tendência",
        "Lista de aeroportos monitorados",
      ],
      caseStudy: {
        problem: "Painéis de aviação mostram números que ninguém entende ou previsões confiantes sem raciocínio visível. Os dois quebram a confiança.",
        decisions: [
          "Um score de 0 a 100 que sempre mostra os fatores que o formaram, com peso limitado para nenhum fator dominar.",
          "O tráfego aéreo fica fora do score de propósito: sem histórico de base por aeroporto, contar aviões não significa nada.",
          "A OpenSky bloqueia o navegador e trava em funções serverless: uma rotina no GitHub Actions captura os dados a cada 30 minutos e o site lê esse retrato.",
          "A IA (Gemini) só explica números já calculados e é instruída a nunca inventar causa nem prever voos.",
        ],
        result: "10 aeroportos monitorados, histórico real crescendo a cada 30 minutos, página de metodologia e uma sala de operações em tela cheia, tudo em planos gratuitos.",
        challenge: "Ser honesto com o dado: uma leitura indisponível aparece como “N/D”, nunca como zero, e o site diz o que é ao vivo e o que é um retrato de 30 minutos.",
      },
    },
    pulso: {
      tagline: "A cidade toca aqui.",
      summary:
        "Descoberta de shows, artistas e casas de show com dados reais da Ticketmaster, filtros compartilháveis e favoritos por usuário.",
      description:
        "“O que está tocando na minha cidade essa semana?” é uma pergunta surpreendentemente difícil de responder. Sites de ingresso são feitos para vender, redes sociais são ruído. O PULSO fica no meio do caminho: uma curadoria de shows reais organizada por cidade, período, gênero e artista, com identidade visual urbana e editorial, e nenhum dado inventado.",
      highlights: [
        "Eventos reais em tempo real pela Ticketmaster Discovery API",
        "Proxy serverless que mantém a chave da API fora do navegador",
        "Busca geográfica para contornar cidades vazias nos dados brasileiros da API",
        "Filtros guardados na URL: qualquer busca vira um link compartilhável",
        "Favoritos por usuário com Supabase Auth e Row Level Security",
      ],
      captions: ["Página inicial", "Explorar com filtros", "Página de um evento"],
      caseStudy: {
        problem: "“O que toca na minha cidade essa semana?” é difícil de responder: sites de ingresso são feitos para vender e redes sociais são ruído.",
        decisions: [
          "Dados reais da Ticketmaster, sem nada inventado, com um proxy no servidor que guarda a chave e resolve o bloqueio de CORS.",
          "Filtros na URL: qualquer busca vira um link compartilhável.",
          "Sem bibliotecas de UI, estado ou animação: um dropdown próprio (o select nativo não deixa estilizar o menu) e animações em CSS que respeitam “reduzir movimento”.",
          "Favoritos por usuário com Row Level Security: a regra de quem vê o quê fica no banco.",
        ],
        result: "Home, explorar, evento, artista, login e favoritos, com estados de carregando, erro, vazio e imagem quebrada tratados em todas as telas.",
        challenge: "A API devolve a cidade vazia para a maioria dos locais brasileiros, então o filtro por cidade não achava nada. Só apareceu testando com dados reais; a solução foi buscar por coordenadas e raio.",
      },
    },
    "shinnoi-kohi": {
      tagline: "Motion design para uma cafeteria com alma de oni.",
      summary: "Vídeo de 30 segundos para uma marca de café fictícia, animado em código: logo, cardápio, endereço e avaliações.",
      description:
        "Um filme curto de marca para a Shinnoi Kohi, uma cafeteria fictícia com mascote oni. Feito inteiro em código com Remotion: cada movimento é uma animação em React, renderizada em vídeo 1080p a 60 quadros, com versões horizontal e vertical para redes sociais.",
      highlights: [
        "Animado em código com Remotion e React, sem After Effects",
        "Ritmo pensado para redes sociais: 30 segundos, com versão vertical",
        "Identidade em preto e branco com mascote, cardápio e endereço",
      ],
      captions: ["Vídeo de marca", "Cardápio animado"],
      note: "Marca fictícia criada para estudo de motion design.",
    },
    "porao-grafico": {
      tagline: "Arte para banda, evento ou lançamento.",
      summary:
        "Loja de serviços de design gráfico, com pôsteres, capas e identidade visual, do catálogo ao checkout, sem negociação manual no WhatsApp.",
      description:
        "Loja e portfólio bilíngue para um artista underground: pôsteres de show, capas de single e álbum, pacotes de divulgação e identidade visual com cara de xerox colada na parede. O cliente navega pelo catálogo, abre cada arte em tela cheia, monta o carrinho e fecha o pedido escolhendo Pix, link de cartão ou pagamento na entrega. Para trabalhos sob medida, um formulário de orçamento já pergunta tipo de arte, prazo e investimento.",
      highlights: [
        "Catálogo com lightbox em tela cheia, navegável pelas setas do teclado",
        "Carrinho com Context API que sobrevive ao recarregar a página, com limite por item e subtotal ao vivo",
        "Pedidos e orçamentos chegam pelo Netlify Forms, sem precisar de servidor",
        "Bilíngue (PT/EN), com idioma detectado pelo navegador e compartilhável por link",
        "Identidade visual própria: textura de papel, rachaduras e molduras feitas só com CSS",
      ],
      captions: [
        "Visão geral do Porão Gráfico",
        "Catálogo com lightbox em tela cheia",
        "Carrinho e checkout",
        "Versão mobile",
        "Bilíngue: português e inglês",
        "Landing page completa, do hero ao orçamento",
        "Pôster SHINNOI, do catálogo",
        "Pôster WOLF ALTAR, do catálogo",
        "Pôster FÚRIA ANCESTRAL, do catálogo",
        "Pôster GRAVE RIOT, do catálogo",
        "Pôster BLACK CLAW RITUAL, do catálogo",
      ],
    },
    vistamed: {
      tagline: "Redesign para um hospital de olhos com 33 anos de história.",
      summary:
        "Proposta de redesign que reorganiza mais de 30 procedimentos e leva o agendamento direto para o WhatsApp.",
      description:
        "Proposta de redesign para o Hospital de Olhos Vistamed. Reorganiza mais de 30 procedimentos de diagnóstico e cirurgia por categoria, propõe agendamento direto pelo WhatsApp, sem intermediários, e detalha os convênios aceitos nas duas unidades da Grande São Paulo. Design limpo, com listas expansíveis pensadas para leitura rápida em qualquer aparelho.",
      highlights: [
        "Mais de 30 procedimentos organizados em listas expansíveis",
        "Agendamento direto pelo WhatsApp",
        "Convênios e unidades detalhados, com leitura rápida no celular",
        "Tema claro e escuro",
      ],
      captions: ["Página inicial"],
      note: "Proposta conceitual criada para uma apresentação interna, não é o site oficial.",
    },
  },
  en: {
    deskbuddy: {
      tagline: "Your day organized, with Mochi by your side.",
      summary:
        "A free Windows app with quests, habits, focus, reminders and notes, kept company by a pixel-art mascot. No account, no cloud.",
      description:
        "DeskBuddy is a productivity app for Windows that makes the day lighter: quests instead of tasks, habits, a focus timer, reminders with notifications, a calendar and notes that become floating sticky notes on your screen. Mochi, a pixel-art rice cake, reacts to your day. Everything stays on your computer.",
      highlights: [
        "A real desktop app: installer, system tray and launch with Windows",
        "Floating sticky notes in native windows, pinnable on top of everything",
        "Reminders with Windows notifications and natural phrases (\"every Monday 9am…\")",
        "Signed auto-updates and automatic weekly backups",
        "312 automated tests",
      ],
      captions: ["Intro video", "Home", "Quests", "Focus", "Habits", "Reminders", "Calendar", "Notes"],
      caseStudy: {
        problem: "Productivity apps usually demand an account and the cloud, charge a subscription and turn the to-do list into guilt. I wanted a light Windows app that works offline and makes the day gentler.",
        decisions: [
          "Tauri instead of Electron: the UI is React, but the app uses the browser that ships with Windows, stays light and needs no server or account.",
          "Local data with Dexie (IndexedDB), backups validated field by field and an automatic weekly copy: nothing gets lost and nothing leaves the computer.",
          "Notes become sticky notes in native Windows windows, synced with the editor both ways, with a conflict warning instead of overwriting.",
          "Every sound (lofi, mechanical keyboard, rain) is synthesized by the app: no audio files and no licensing.",
        ],
        result: "Version 0.3 shipped with an installer and signed auto-updates: quests, habits, focus, reminders, calendar, notes and Mochi, covered by 312 automated tests.",
        challenge: "Reminders had to work with the window closed: the app goes to the tray, fires Windows notifications and, when reopened later, shows a summary of what was missed without repeating alerts.",
      },
    },
    cozylog: {
      tagline: "A cozy game diary, and a social one.",
      summary:
        "A social network to log, rate and share games, with profiles, achievements, a community feed and review cards ready to post.",
      description:
        "CozyLog started as a personal game diary and grew into a full social network: public profiles with automatic achievements, a community feed with likes, reactions and comments, themed lists, a page for every game with community stats, and search across the whole RAWG catalog. It's all wrapped in a warm interface full of micro-interactions, where every click gets a response.",
      highlights: [
        "Cards with a 3D tilt that follows the cursor, a rotating gradient border and sparkles: the Rainbow Masterpiece badge",
        "Supabase with Postgres, auth and per-user RLS, triggers, and an Edge Function that keeps the Steam key safe",
        "Live “Now playing” status straight from the Steam Web API",
        "1080×1350 review cards generated in the browser, ready to share",
        "Bilingual (PT/EN), light and dark themes, and LGPD-aligned terms and privacy pages",
      ],
      captions: [
        "CozyLog overview",
        "Diary with what's being played right now",
        "Animated Rainbow Masterpiece cards",
        "Game page with community stats",
        "Community feed",
        "Mobile version, light and dark",
      ],
      caseStudy: {
        problem: "Game apps are either cold catalogs or personal spreadsheets. I wanted a diary that feels like home and is also social, without becoming another noisy network.",
        decisions: [
          "Supabase with Row Level Security: who can edit a game or comment is a database rule, not just a front-end check.",
          "The Steam key can't reach the browser: an Edge Function acts as a secure proxy and the app only gets the processed status.",
          "Optimistic likes and reactions: the UI responds instantly and rolls back if the server refuses.",
          "Gettext-style translation, with the Portuguese text as the key and a console warning for missing translations.",
        ],
        result: "A live product with public profiles, feed, lists, a page for every game, automatic achievements, terms and privacy (LGPD) and an English version.",
        challenge: "Going social without losing what existed: games created before login had no owner, and the database migration assigns each one to the right account.",
      },
    },
    aeropulse: {
      tagline: "Experimental intelligence for aviation.",
      summary:
        "Cross-references weather, air traffic and history into an explainable 0–100 score for 10 major Brazilian airports.",
      description:
        "Aviation dashboards usually show a wall of numbers nobody outside the industry can read, or confident predictions with no visible reasoning. AeroPulse cross-references real, independent sources (weather, observed air traffic and historical trend) into a 0–100 score per airport, and always shows why the number is what it is. It's explicit about what's live, what's a 30-minute snapshot and what's unavailable: a missing reading is never shown as zero.",
      highlights: [
        "Live map built with MapLibre GL and an operations room for airports that need attention",
        "Explainable score: every number comes with the factors behind it",
        "History stored in Supabase and refreshed automatically with GitHub Actions",
        "Plain-language explanation generated by AI (experimental)",
        "Honest by design: it doesn't predict delays or cancellations, and says so",
      ],
      captions: [
        "Overview with the map of Brazil",
        "Operations room",
        "Airport detail with score and trend",
        "Monitored airports",
      ],
      caseStudy: {
        problem: "Aviation dashboards show numbers nobody understands, or confident predictions with no visible reasoning. Both break trust.",
        decisions: [
          "A 0–100 score that always shows the factors behind it, with capped weights so no single factor dominates.",
          "Air traffic is left out of the score on purpose: without a per-airport baseline, counting planes means nothing.",
          "OpenSky blocks browsers and stalls in serverless functions: a GitHub Actions job captures data every 30 minutes and the site reads that snapshot.",
          "The AI (Gemini) only explains numbers already computed and is told never to invent causes or predict flights.",
        ],
        result: "10 monitored airports, real history growing every 30 minutes, a methodology page and a fullscreen war room, all on free tiers.",
        challenge: "Being honest about data: a missing reading shows as “N/A”, never as zero, and the site says what is live and what is a 30-minute snapshot.",
      },
    },
    pulso: {
      tagline: "The city plays here.",
      summary:
        "Discover shows, artists and venues with real Ticketmaster data, shareable filters and per-user favorites.",
      description:
        "“What's playing in my city this week?” is a surprisingly hard question to answer well. Ticketing sites are built to sell, social media is noise. PULSO sits in between: a curated view of real shows organized by city, date, genre and artist, with an urban, editorial visual identity and zero made-up data.",
      highlights: [
        "Real events in real time from the Ticketmaster Discovery API",
        "Serverless proxy that keeps the API key out of the browser",
        "Geographic search to work around empty city fields in Brazilian API data",
        "Filters live in the URL, so every search is a shareable link",
        "Per-user favorites with Supabase Auth and Row Level Security",
      ],
      captions: ["Home page", "Explore with filters", "Event page"],
      caseStudy: {
        problem: "“What's playing in my city this week?” is hard to answer: ticket sites are built to sell, social media is noise.",
        decisions: [
          "Real Ticketmaster data, nothing made up, with a server-side proxy that keeps the key and solves the CORS block.",
          "Filters live in the URL: any search becomes a shareable link.",
          "No UI, state or animation libraries: a custom dropdown (native selects can't style the open menu) and CSS animations that respect reduced motion.",
          "Per-user favorites with Row Level Security: who sees what is enforced in the database.",
        ],
        result: "Home, explore, event, artist, login and favorites, with loading, error, empty and broken-image states handled on every screen.",
        challenge: "The API returns an empty city for most Brazilian venues, so the city filter found nothing. It only showed up with real data; the fix was searching by coordinates and radius.",
      },
    },
    "shinnoi-kohi": {
      tagline: "Motion design for a café with an oni soul.",
      summary: "A 30-second video for a fictional coffee brand, animated in code: logo, menu, address and reviews.",
      description:
        "A short brand film for Shinnoi Kohi, a fictional café with an oni mascot. Built entirely in code with Remotion: every movement is a React animation, rendered to 1080p video at 60 fps, with horizontal and vertical cuts for social media.",
      highlights: [
        "Animated in code with Remotion and React, no After Effects",
        "Paced for social media: 30 seconds, with a vertical cut",
        "Black-and-white identity with mascot, menu and address",
      ],
      captions: ["Brand video", "Animated menu"],
      note: "A fictional brand made as a motion design study.",
    },
    "porao-grafico": {
      tagline: "Art for bands, events and releases.",
      summary:
        "A graphic design store for posters, covers and visual identity, from catalog to checkout, with no back-and-forth over WhatsApp.",
      description:
        "A bilingual shop and portfolio for an underground artist: gig posters, single and album covers, promo packs and visual identity that looks like a photocopy glued to a wall. Clients browse the catalog, open each piece full screen, fill a cart and check out with Pix, a card payment link or pay on delivery. For custom work, a quote form already asks for the type of art, deadline and budget.",
      highlights: [
        "Catalog with a full-screen lightbox you can browse with the arrow keys",
        "Cart built on the Context API that survives page reloads, with per-item limits and a live subtotal",
        "Orders and quotes delivered through Netlify Forms, no server needed",
        "Bilingual (PT/EN), with browser language detection and shareable language links",
        "Original visual identity: paper texture, wall cracks and poster frames made purely in CSS",
      ],
      captions: [
        "Porão Gráfico overview",
        "Catalog with a full-screen lightbox",
        "Cart and checkout",
        "Mobile version",
        "Bilingual: Portuguese and English",
        "Full landing page, from hero to quote form",
        "SHINNOI poster, from the catalog",
        "WOLF ALTAR poster, from the catalog",
        "FÚRIA ANCESTRAL poster, from the catalog",
        "GRAVE RIOT poster, from the catalog",
        "BLACK CLAW RITUAL poster, from the catalog",
      ],
    },
    vistamed: {
      tagline: "A redesign for an eye hospital with 33 years of history.",
      summary:
        "A redesign proposal that reorganizes 30+ procedures and moves scheduling straight to WhatsApp.",
      description:
        "A redesign proposal for Vistamed Eye Hospital. It reorganizes 30+ diagnostic and surgical procedures by category, proposes direct WhatsApp scheduling with no middleman, and details the insurance plans accepted at both São Paulo-area locations. A clean design with expandable lists built for quick reading on any device.",
      highlights: [
        "30+ procedures organized in expandable lists",
        "Direct scheduling through WhatsApp",
        "Insurance plans and locations laid out for quick mobile reading",
        "Light and dark themes",
      ],
      captions: ["Home page"],
      note: "A concept proposal made for an internal pitch, not the official website.",
    },
  },
};

export function buildProjects(locale: Locale): Project[] {
  return projectBase.map((base) => ({ ...base, ...projectCopy[locale][base.slug] }));
}
