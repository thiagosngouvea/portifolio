/**
 * ============================================================================
 * ARQUIVO CENTRAL DE DADOS DO PORTFÓLIO — THIAGO GOUVÊA
 * ============================================================================
 * Dados reais alinhados ao currículo (PT-BR e EN).
 * Edite apenas este arquivo para atualizar informações pessoais, projetos,
 * habilidades, experiências profissionais, formação acadêmica e textos da UI.
 * ============================================================================
 */

export type Language = "pt" | "en";

export type ProjectCategory = "fullstack" | "frontend" | "backend" | "cloud";

export type ProjectVisualType =
  | "realtime"
  | "commerce"
  | "mesh"
  | "ai"
  | "devops"
  | "fintech";

export type SkillDomain = "frontend" | "backend" | "devops";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  visualType: ProjectVisualType;
  year: string;
  metric: string;
  organization?: string;
  summary: string;
  challenge: string;
  solution: string;
  architecture: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  domain: SkillDomain;
  level: number;
  tier: "Core" | "Avançado" | "Produção" | "Advanced" | "Production";
  years: string;
  summary: string;
  highlights: string[];
  relatedProjectIds: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    handle: string;
    roleBadge: string;
    location: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    availability: string;
    socials: {
      linkedin: string;
      // Adicione seu link do GitHub abaixo quando desejar exibir o botão no site
      github?: string;
    };
  };
  nav: {
    items: { id: string; label: string }[];
    commandHint: string;
    langToggleLabel: string;
  };
  hero: {
    statusLabel: string;
    greeting: string;
    headlinePrefix: string;
    headlineHighlight: string;
    roles: string[];
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    paletteCta: string;
    kpis: { label: string; value: string; accent: "cyan" | "emerald" | "violet" }[];
  };
  terminal: {
    title: string;
    welcomeLines: string[];
    placeholder: string;
    quickCommands: string[];
    helpText: string[];
    whoamiText: string[];
    educationText: string[];
    unknownCommand: string;
    navigatingText: string;
    openingProjectText: string;
    projectNotFoundText: string;
    matrixText: string;
    switchedLangText: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    inspectLabel: string;
    emptyState: string;
    categories: { key: "all" | ProjectCategory; label: string }[];
    modal: {
      challengeTitle: string;
      solutionTitle: string;
      architectureTitle: string;
      stackTitle: string;
      liveDemoLabel: string;
      repoLabel: string;
      privateCodeBadge: string;
      discussProjectLabel: string;
      closeLabel: string;
      metricLabel: string;
    };
    items: Project[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pipelineTitle: string;
    allLayersLabel: string;
    domains: {
      key: SkillDomain;
      step: string;
      label: string;
      shortDesc: string;
    }[];
    inspector: {
      title: string;
      proficiencyLabel: string;
      experienceLabel: string;
      highlightsTitle: string;
      relatedProjectsTitle: string;
      noProjectsLabel: string;
    };
    items: SkillItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    degree: string;
    institution: string;
    period: string;
    location: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    availabilityTitle: string;
    availabilityDetail: string;
    socialsTitle: string;
    locationLabel: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      successTitle: string;
      successSubtitle: string;
      signalIdLabel: string;
      resetLabel: string;
      errorGeneric: string;
    };
  };
  palette: {
    placeholder: string;
    empty: string;
    groups: {
      navigation: string;
      projects: string;
      actions: string;
    };
    actions: {
      toggleLang: string;
      copyEmail: string;
      triggerMatrix: string;
      openWhatsapp: string;
      openLinkedin: string;
      openGithub: string;
    };
    footerHint: string;
  };
  footer: {
    status: string;
    builtWith: string;
    copyright: string;
    backToTop: string;
  };
  toast: {
    emailCopied: string;
    matrixActivated: string;
  };
  mj: {
    stageTag: string;
    clickHint: string;
    quickDanceLabel: string;
    modalSummonCallout: string;
    hoverHints: {
      hat: string;
      glove: string;
      body: string;
    };
    modeLabels: Record<
      | "idle"
      | "moonwalk"
      | "dance"
      | "impatient"
      | "lean"
      | "spin"
      | "thriller"
      | "toeStand"
      | "dodge"
      | "hatTip"
      | "gloveWave"
      | "pullUp",
      string
    >;
    impatientLines: string[];
    dodgeTaunts: string[];
    dodgeSurrender: string;
    heroInteractiveTitle: string;
    heroTriggers: { trigger: string; reaction: string }[];
    secrets: {
      title: string;
      subtitle: string;
      unlockedLabel: string;
      lockedLabel: string;
      replayLabel: string;
      hintFooter: string;
      unlockAllLabel: string;
    };
    paletteActions: {
      spin: string;
      lean: string;
      thriller: string;
      toeStand: string;
      soundOn: string;
      soundOff: string;
      openSecrets: string;
    };
  };
}

export const PORTFOLIO_DATA: Record<Language, PortfolioData> = {
  pt: {
    profile: {
      name: "Thiago Gouvêa",
      handle: "thiago.gouvea",
      roleBadge: "Software Engineer | Full Stack Developer",
      location: "Caruaru, Pernambuco, Brasil • Remoto",
      email: "thiagonunes026@gmail.com",
      phone: "+55 81 99678-3933",
      whatsappUrl: "https://wa.me/5581996783933",
      availability: "Disponível para projetos & oportunidades Full Stack",
      socials: {
        linkedin: "https://www.linkedin.com/in/thiago-gouv%C3%AAa-aa3bb915a",
        github: "",
      },
    },
    nav: {
      items: [
        { id: "hero", label: "Início" },
        { id: "projects", label: "Cases" },
        { id: "skills", label: "Skills" },
        { id: "experience", label: "Experiência" },
        { id: "contact", label: "Contato" },
      ],
      commandHint: "Buscar",
      langToggleLabel: "Alternar idioma",
    },
    hero: {
      statusLabel: "ON STAGE • CARUARU, PE • MOONWALK EDITION",
      greeting: "Olá, eu sou Thiago Gouvêa",
      headlinePrefix: "Engenharia Full Stack para ",
      headlineHighlight: "Web, Mobile, Automação e IA",
      roles: [
        "Engenheiro Full Stack Web & Mobile (React / React Native / Next.js)",
        "Especialista em APIs, Automação & WhatsApp (Node.js / Baileys)",
        "Integrações de IA com MCP & WebMCP",
        "Migração de Dados Cloud (Firestore → PostgreSQL & BigQuery)",
      ],
      bio: "Engenheiro de Software Full Stack desenvolvendo aplicações web e mobile desde 2021 com React, React Native, Next.js, Node.js e TypeScript — com foco em APIs, automação, integrações com IA, migração de dados em nuvem, Clean Code, práticas Ágeis e CI/CD.",
      primaryCta: "Explorar Cases",
      secondaryCta: "Falar Comigo",
      paletteCta: "Command Palette",
      kpis: [
        { label: "Web & Mobile", value: "Desde 2021", accent: "cyan" },
        { label: "Entregas em Prod", value: "5 Empresas", accent: "emerald" },
        { label: "SendAPI & WebMCP", value: "MCP & IA", accent: "violet" },
        { label: "App Store & Play", value: "Web + App", accent: "cyan" },
      ],
    },
    terminal: {
      title: "thiago@moonwalk: ~/backstage",
      welcomeLines: [
        "BOOT :: Thiago Gouvêa — Moonwalk Edition (Three.js + R3F + GSAP + Zustand).",
        "HINT :: Digite 'help' ou teste segredos como 'heehee', 'smooth' ou 'thriller'.",
      ],
      placeholder: "comando ou segredo (ex: help, heehee, smooth, projects)...",
      quickCommands: ["help", "heehee", "smooth", "thriller", "projects", "education"],
      helpText: [
        "Comandos do Portfólio:",
        "  whoami        -> Resumo profissional de Thiago Gouvêa",
        "  projects      -> Lista os cases e entregas em produção",
        "  open <id>     -> Abre detalhes (ex: open sendapi-mcp)",
        "  skills        -> Mostra as camadas Frontend, Backend & Tools",
        "  experience    -> Navega para trajetória profissional",
        "  education     -> Exibe formação acadêmica (Unifavip Wyden)",
        "  goto <seção>  -> Ir para hero|projects|skills|experience|contact",
        "  lang          -> Alterna entre PT-BR e EN",
        "Comandos Secretos MJ:",
        "  heehee | smooth | thriller | billie | king | choreos",
        "  clear         -> Limpa o console",
      ],
      whoamiText: [
        "NAME   : Thiago Gouvêa",
        "ROLE   : Software Engineer | Full Stack Developer (Web & Mobile)",
        "BASE   : Caruaru, Pernambuco, Brasil",
        "STACK  : React, Next.js, React Native, Node.js, TypeScript, MCP/WebMCP",
      ],
      educationText: [
        "DEGREE : Bacharelado em Ciência da Computação",
        "INST   : Unifavip Wyden",
        "PERIOD : Fev 2018 — Dez 2021",
      ],
      unknownCommand: "Comando não reconhecido. Digite 'help' para ver os comandos válidos.",
      navigatingText: "Redirecionando viewport para a seção:",
      openingProjectText: "Carregando telemetria do case:",
      projectNotFoundText: "Case não encontrado. IDs válidos:",
      matrixText: "SURGE :: Pulso Cyber Matrix ativado no grid neural!",
      switchedLangText: "Idioma alternado para:",
    },
    projects: {
      eyebrow: "01 // ENTREGAS & ARQUITETURA",
      title: "Cases em Produção",
      subtitle:
        "Sistemas reais construídos na SendFlow, Estech e CreativeCode — de rotas MCP para agentes de IA e automações WhatsApp até apps publicados nas lojas.",
      searchPlaceholder: "Filtrar por tecnologia ou empresa (ex: MCP, Baileys, BigQuery)...",
      inspectLabel: "Inspecionar Case",
      emptyState: "Nenhum case encontrado para esse filtro. Limpe a busca para visualizar todos.",
      categories: [
        { key: "all", label: "Todos" },
        { key: "fullstack", label: "Full Stack" },
        { key: "frontend", label: "Frontend & Mobile" },
        { key: "backend", label: "Backend & MCP" },
        { key: "cloud", label: "Cloud & Dados" },
      ],
      modal: {
        challengeTitle: "Contexto & Desafio",
        solutionTitle: "Solução Implementada",
        architectureTitle: "Destaques Técnicos",
        stackTitle: "Stack Utilizada",
        liveDemoLabel: "Acessar Demo",
        repoLabel: "Código no GitHub",
        privateCodeBadge: "Projeto corporativo • Repositório privado sob NDA",
        discussProjectLabel: "Conversar sobre este case",
        closeLabel: "Fechar",
        metricLabel: "Foco / Escopo",
      },
      items: [
        {
          id: "sendapi-mcp",
          title: "SendAPI & Rotas MCP",
          tagline: "API e rotas Model Context Protocol (MCP) conectando agentes de IA à plataforma",
          category: "backend",
          visualType: "mesh",
          year: "2024 — Atual",
          metric: "MCP • Agentes & Assistentes de IA",
          organization: "SendFlow",
          summary:
            "Construção da SendAPI e implementação de rotas acessíveis via Model Context Protocol (MCP), permitindo que agentes e assistentes de IA executem fluxos e integrações na plataforma SendFlow.",
          challenge:
            "Expor funcionalidades e fluxos operacionais da plataforma para agentes de IA externos de forma padronizada, segura e previsível.",
          solution:
            "Desenvolvi a SendAPI em Node.js e TypeScript com rotas estruturadas pelo protocolo MCP, padronizando schemas, autenticação e respostas para consumo direto por assistentes.",
          architecture: [
            "Endpoints REST e rotas compatíveis com Model Context Protocol (MCP)",
            "Contratos tipados em TypeScript para exposição segura de ações a agentes",
            "Deploy contínuo e containerizado com Docker e Vercel",
          ],
          stack: ["Node.js", "TypeScript", "MCP", "REST APIs", "Docker", "Vercel"],
          featured: true,
        },
        {
          id: "webmcp-chat",
          title: "Chat Integrado com WebMCP",
          tagline: "Interface conversacional in-platform conectada a ferramentas via WebMCP",
          category: "frontend",
          visualType: "ai",
          year: "2025",
          metric: "WebMCP • Chat in-platform",
          organization: "SendFlow",
          summary:
            "Desenvolvimento de um chat integrado dentro da plataforma utilizando WebMCP, permitindo interação fluida entre usuários, assistentes de IA e ações internas da aplicação.",
          challenge:
            "Permitir que o usuário acione ferramentas e fluxos da própria interface web através de linguagem natural sem sair do contexto da página.",
          solution:
            "Implementei a interface de chat em React, Next.js e Tailwind CSS integrada ao protocolo WebMCP para conectar prompts diretamente às capacidades da plataforma.",
          architecture: [
            "Comunicação direta entre interface React/Next.js e ferramentas expostas via WebMCP",
            "Componentes responsivos e modulares com Tailwind CSS e TypeScript",
            "Fluxo assistido de desenvolvimento com Codex e Cursor multi-modelo",
          ],
          stack: ["React", "Next.js", "TypeScript", "WebMCP", "Tailwind CSS", "Vite"],
          featured: true,
        },
        {
          id: "sendflow-whatsapp",
          title: "Automação WhatsApp & Push Engine",
          tagline: "Interfaces multi-plataforma, integrações Baileys e notificações com FCM",
          category: "fullstack",
          visualType: "realtime",
          year: "2024 — Atual",
          metric: "Baileys + Firebase Cloud Messaging",
          organization: "SendFlow",
          summary:
            "Evolução ponta a ponta da plataforma SendFlow unindo interfaces em React, Next.js, Vite, Ionic e Tailwind CSS a APIs Node.js, automações WhatsApp com Baileys e push via FCM.",
          challenge:
            "Orquestrar sessões, eventos em tempo real do WhatsApp e disparo de notificações push com estabilidade entre clientes web e mobile.",
          solution:
            "Construí APIs dedicadas em Node.js integradas à biblioteca Baileys e ao Firebase Cloud Messaging (FCM), mantendo conectores confiáveis e UI responsiva.",
          architecture: [
            "Conectores Node.js para mensageria e automação via Baileys",
            "Disparo de notificações push em tempo real com Firebase Cloud Messaging",
            "Frontend web e híbrido em React, Next.js, Vite, Ionic e Tailwind CSS",
          ],
          stack: ["Next.js", "React", "Ionic", "Node.js", "Baileys", "FCM", "TypeScript"],
          featured: true,
        },
        {
          id: "cloud-data-migration",
          title: "Migração Firestore → PostgreSQL & BigQuery",
          tagline: "Reestruturação de dados em nuvem para performance e redução de custos",
          category: "cloud",
          visualType: "devops",
          year: "2024 — Atual",
          metric: "Performance & Otimização de Custos",
          organization: "SendFlow",
          summary:
            "Migração de volumes de dados do Firestore para PostgreSQL e BigQuery com foco em eficiência de leitura, modelagem analítica e otimização de custos em cloud.",
          challenge:
            "Consultas complexas e alto volume de leituras no Firestore elevavam custos operacionais e limitavam análises históricas.",
          solution:
            "Planejei e executei rotinas de migração para PostgreSQL (operação relacional) e BigQuery (analytics), mantendo conectores e deploys em Firebase Hosting, Vercel e Docker.",
          architecture: [
            "Extração e transformação consistente de coleções Firestore para PostgreSQL e BigQuery",
            "Modelagem voltada à redução de custos de leitura e ganho de performance",
            "Infraestrutura e pipelines mantidos com Docker, Vercel e Firebase Hosting",
          ],
          stack: ["PostgreSQL", "BigQuery", "Firestore", "Node.js", "Docker", "Firebase Hosting", "Vercel"],
          featured: false,
        },
        {
          id: "estech-dashboards-mobile",
          title: "Dashboards & Suite Mobile Estech",
          tagline: "Painéis interativos web e aplicativo mobile publicado na App Store e Google Play",
          category: "frontend",
          visualType: "fintech",
          year: "2022 — 2024",
          metric: "App Store & Google Play + Dashboards",
          organization: "Estech ESCO & Engenharia",
          summary:
            "Liderança no desenvolvimento de interfaces em React, Next.js e React Native, com dashboards em Chart.js/Recharts e funcionalidades mobile com Expo, Zustand e Firebase.",
          challenge:
            "Apresentar indicadores técnicos complexos de engenharia em gráficos responsivos e entregar uma experiência mobile nativa unificada em iOS e Android.",
          solution:
            "Construí UIs com Ant Design e Tailwind CSS, gerenciamento de dados com React Query e Context API, e app Expo/React Native com Firebase Auth, notificações e Firestore.",
          architecture: [
            "Dashboards analíticos interativos construídos com Chart.js e Recharts",
            "Sincronização eficiente de API e cache com React Query e Context API",
            "App mobile em React Native + Expo + Zustand publicado na App Store e Google Play",
          ],
          stack: ["React", "Next.js", "React Native", "Expo", "Recharts", "Chart.js", "Ant Design", "Firebase"],
          featured: false,
        },
        {
          id: "creativecode-delivery",
          title: "Plataformas Web & Mobile com Mapas",
          tagline: "Aplicações Full Stack sob demanda com geolocalização, TypeORM e CI/CD",
          category: "fullstack",
          visualType: "commerce",
          year: "2022 — 2024",
          metric: "Outsourcing Ágil • Clean Code & CI/CD",
          organization: "CreativeCode",
          summary:
            "Desenvolvimento de aplicações web e mobile em times de outsourcing utilizando React, Next.js, React Native, Node.js, TypeScript, TypeORM, Zustand e Google Maps API.",
          challenge:
            "Entregar funcionalidades críticas para múltiplos clientes com prazos ágeis, alta manutenibilidade e fluxos de geolocalização precisos.",
          solution:
            "Apliquei Clean Code e práticas Ágeis com backends Node.js + TypeORM, estado previsível em Zustand, Google Maps API e esteiras automatizadas com Docker e CI/CD.",
          architecture: [
            "Integrações de mapas e rotas em tempo real com Google Maps API",
            "Persistência estruturada em Node.js com TypeORM e TypeScript",
            "Fluxos automatizados de build e entrega contínua via CI/CD e Docker",
          ],
          stack: ["React", "Next.js", "React Native", "Node.js", "TypeORM", "Zustand", "Google Maps API", "Docker"],
          featured: false,
        },
      ],
    },
    skills: {
      eyebrow: "02 // ARQUITETURA & STACK TÉCNICA",
      title: "Matriz Interativa de Skills",
      subtitle:
        "Explore as tecnologias do meu dia a dia em Frontend & Mobile, Backend & Dados e Ferramentas & Integrações — com vínculo direto aos cases.",
      pipelineTitle: "Camadas Full Stack — Clique para filtrar:",
      allLayersLabel: "Ver Todas (18)",
      domains: [
        {
          key: "frontend",
          step: "01",
          label: "Frontend & Mobile",
          shortDesc: "React, Next.js, React Native, Expo, Ionic, UI",
        },
        {
          key: "backend",
          step: "02",
          label: "Backend & Data",
          shortDesc: "Node.js, PHP, MCP, WebMCP, PostgreSQL, BigQuery",
        },
        {
          key: "devops",
          step: "03",
          label: "Tools & Integrations",
          shortDesc: "Docker, CI/CD, Vercel, Baileys, FCM, AI Tools",
        },
      ],
      inspector: {
        title: "Inspetor de Telemetria",
        proficiencyLabel: "Nível de Domínio",
        experienceLabel: "Atuação Prática",
        highlightsTitle: "Aplicação em projetos reais",
        relatedProjectsTitle: "Cases relacionados",
        noProjectsLabel: "Aplicada transversalmente nas entregas.",
      },
      items: [
        {
          id: "react-nextjs",
          name: "React & Next.js",
          domain: "frontend",
          level: 96,
          tier: "Core",
          years: "Desde 2021",
          summary: "Desenvolvimento de plataformas web modernas, SSR/SSG, painéis administrativos e interfaces interativas.",
          highlights: [
            "Arquitetura de componentes reutilizáveis e performance em produção",
            "Aplicações web corporativas na SendFlow, Estech, CreativeCode e Adasi",
            "Integração contínua com APIs REST, WebMCP e dashboards analíticos",
          ],
          relatedProjectIds: ["webmcp-chat", "sendflow-whatsapp", "estech-dashboards-mobile"],
        },
        {
          id: "react-native-expo-ionic",
          name: "React Native, Expo & Ionic",
          domain: "frontend",
          level: 93,
          tier: "Core",
          years: "Desde 2021",
          summary: "Construção de aplicativos iOS e Android completos, desde apps híbridos Ionic até publicações nativas com Expo.",
          highlights: [
            "Publicação e evolução de apps na App Store e Google Play",
            "Integração com Firebase Auth, Firestore, notificações e mapas",
            "Desenvolvimento híbrido com Ionic na plataforma SendFlow",
          ],
          relatedProjectIds: ["estech-dashboards-mobile", "creativecode-delivery", "sendflow-whatsapp"],
        },
        {
          id: "typescript-javascript",
          name: "TypeScript & JavaScript",
          domain: "frontend",
          level: 95,
          tier: "Core",
          years: "Desde 2021",
          summary: "Tipagem estrita ponta a ponta entre frontend web/mobile e APIs Node.js com foco em Clean Code.",
          highlights: [
            "Contratos compartilhados entre APIs Node.js, TypeORM e interfaces React",
            "Refatoração segura e manutenção de plataformas em crescimento",
            "Boas práticas de versionamento e código limpo em times Ágeis",
          ],
          relatedProjectIds: ["sendapi-mcp", "webmcp-chat", "creativecode-delivery"],
        },
        {
          id: "ui-tailwind-antd",
          name: "Tailwind CSS, Ant Design & Styled Components",
          domain: "frontend",
          level: 94,
          tier: "Core",
          years: "Desde 2021",
          summary: "Construção de interfaces responsivas e consistentes combinando utilitários Tailwind e bibliotecas enterprise.",
          highlights: [
            "UIs rápidas e responsivas com Tailwind CSS na SendFlow e Estech",
            "Painéis ricos com Ant Design na Estech e OBRA NA MÃO",
            "Estilização modular e temas customizados com Styled Components",
          ],
          relatedProjectIds: ["webmcp-chat", "sendflow-whatsapp", "estech-dashboards-mobile"],
        },
        {
          id: "state-query-zustand",
          name: "React Query, Zustand & Context API",
          domain: "frontend",
          level: 92,
          tier: "Produção",
          years: "3+ anos",
          summary: "Gerenciamento previsível de estado global, cache de requisições e sincronização de dados assíncronos.",
          highlights: [
            "Cache, invalidação e controle de estado servidor com React Query",
            "Stores enxutas e performáticas com Zustand em web e mobile",
            "Composição limpa de fluxos compartilhados com Context API",
          ],
          relatedProjectIds: ["estech-dashboards-mobile", "creativecode-delivery"],
        },
        {
          id: "vite-charts",
          name: "Vite, Chart.js & Recharts",
          domain: "frontend",
          level: 90,
          tier: "Produção",
          years: "3+ anos",
          summary: "Bundling ágil com Vite e visualização de dados em dashboards interativos de alta legibilidade.",
          highlights: [
            "Builds rápidos e DX fluida com Vite em módulos da SendFlow",
            "Gráficos responsivos e séries de engenharia com Chart.js e Recharts",
            "Componentes visuais orientados a métricas operacionais",
          ],
          relatedProjectIds: ["webmcp-chat", "estech-dashboards-mobile"],
        },
        {
          id: "node-rest",
          name: "Node.js & REST APIs",
          domain: "backend",
          level: 94,
          tier: "Core",
          years: "Desde 2021",
          summary: "Criação de serviços backend, APIs REST escaláveis, automações e conectores de integração.",
          highlights: [
            "Arquitetura e evolução da SendAPI e serviços internos da SendFlow",
            "Integração com webhooks, filas de mensageria e serviços externos",
            "Desenvolvimento de APIs em times de outsourcing na CreativeCode",
          ],
          relatedProjectIds: ["sendapi-mcp", "sendflow-whatsapp", "creativecode-delivery"],
        },
        {
          id: "mcp-webmcp",
          name: "MCP & WebMCP (Agentes de IA)",
          domain: "backend",
          level: 92,
          tier: "Avançado",
          years: "2+ anos",
          summary: "Implementação de rotas Model Context Protocol (MCP) e experiências in-platform com WebMCP.",
          highlights: [
            "Rotas MCP na SendAPI para integração com agentes e assistentes de IA",
            "Chat in-platform desenvolvido com WebMCP na SendFlow",
            "Desenho de ferramentas e contratos preparados para LLMs",
          ],
          relatedProjectIds: ["sendapi-mcp", "webmcp-chat"],
        },
        {
          id: "postgres-typeorm",
          name: "PostgreSQL & TypeORM",
          domain: "backend",
          level: 90,
          tier: "Produção",
          years: "3+ anos",
          summary: "Modelagem relacional, consultas otimizadas, TypeORM e migrações de bases em produção.",
          highlights: [
            "Migração estratégica de dados do Firestore para PostgreSQL",
            "Mapeamento objeto-relacional seguro com TypeORM e TypeScript",
            "Otimização de queries visando performance e custo operacional",
          ],
          relatedProjectIds: ["cloud-data-migration", "creativecode-delivery"],
        },
        {
          id: "firebase-firestore",
          name: "Firebase & Firestore",
          domain: "backend",
          level: 91,
          tier: "Produção",
          years: "3+ anos",
          summary: "Uso completo do ecossistema Firebase (Auth, Firestore, Hosting) em apps mobile e plataformas web.",
          highlights: [
            "Autenticação, persistência NoSQL e notificações em apps React Native/Expo",
            "Manutenção de hospedagem e conectores no Firebase Hosting",
            "Planejamento e execução de migrações de dados a partir do Firestore",
          ],
          relatedProjectIds: ["cloud-data-migration", "estech-dashboards-mobile"],
        },
        {
          id: "bigquery-migration",
          name: "BigQuery & Migração Cloud",
          domain: "backend",
          level: 87,
          tier: "Avançado",
          years: "2+ anos",
          summary: "Estruturação de dados analíticos no Google BigQuery e redução de custos em arquiteturas em nuvem.",
          highlights: [
            "Migração de volumes históricos do Firestore para BigQuery",
            "Separação entre carga transacional (PostgreSQL) e analítica (BigQuery)",
            "Foco direto em performance de consulta e economia em nuvem",
          ],
          relatedProjectIds: ["cloud-data-migration"],
        },
        {
          id: "php-backend",
          name: "PHP",
          domain: "backend",
          level: 82,
          tier: "Produção",
          years: "Experiência Base",
          summary: "Desenvolvimento e manutenção de soluções web e integrações backend utilizando PHP.",
          highlights: [
            "Entrega de soluções web regionais combinando PHP, React e Node.js",
            "Manutenção de endpoints REST e regras de negócio legadas",
            "Integração limpa com interfaces modernas em React",
          ],
          relatedProjectIds: ["creativecode-delivery"],
        },
        {
          id: "docker-git-cicd",
          name: "Docker, Git & CI/CD",
          domain: "devops",
          level: 90,
          tier: "Produção",
          years: "3+ anos",
          summary: "Containerização de aplicações, versionamento disciplinado e pipelines de entrega contínua.",
          highlights: [
            "Workflows automatizados de CI/CD em projetos web e mobile",
            "Ambientes padronizados e deploys com Docker na SendFlow e Estech",
            "Controle de versão colaborativo com Git em times Ágeis",
          ],
          relatedProjectIds: ["sendapi-mcp", "cloud-data-migration", "creativecode-delivery"],
        },
        {
          id: "vercel-firebase-hosting",
          name: "Vercel & Firebase Hosting",
          domain: "devops",
          level: 91,
          tier: "Core",
          years: "3+ anos",
          summary: "Deploy contínuo, gerenciamento de ambientes e manutenção de conectores em nuvem.",
          highlights: [
            "Publicação e manutenção de frontends Next.js/React na Vercel",
            "Hospedagem de módulos e serviços no Firebase Hosting",
            "Configuração de variáveis, builds e rollbacks seguros",
          ],
          relatedProjectIds: ["sendapi-mcp", "cloud-data-migration"],
        },
        {
          id: "baileys-whatsapp",
          name: "WhatsApp Automation (Baileys)",
          domain: "devops",
          level: 92,
          tier: "Avançado",
          years: "2+ anos",
          summary: "Integrações robustas com WhatsApp via Baileys para mensageria, sessões e automações.",
          highlights: [
            "Implementação de fluxos de WhatsApp em Node.js na SendFlow",
            "Tratamento de eventos de conexão, mensagens e webhooks",
            "Integração direta com automações e recursos de IA da plataforma",
          ],
          relatedProjectIds: ["sendflow-whatsapp"],
        },
        {
          id: "fcm-push",
          name: "Firebase Cloud Messaging (FCM)",
          domain: "devops",
          level: 88,
          tier: "Produção",
          years: "2+ anos",
          summary: "Implementação de notificações push confiáveis para web e dispositivos móveis.",
          highlights: [
            "Configuração ponta a ponta de push notifications na SendFlow e Estech",
            "Gerenciamento de tokens de dispositivos e disparo via APIs Node.js",
            "Suporte a entregas em iOS, Android e navegadores",
          ],
          relatedProjectIds: ["sendflow-whatsapp", "estech-dashboards-mobile"],
        },
        {
          id: "google-maps-api",
          name: "Google Maps API",
          domain: "devops",
          level: 87,
          tier: "Produção",
          years: "2+ anos",
          summary: "Integração de mapas interativos, marcadores e geolocalização em aplicativos web e mobile.",
          highlights: [
            "Experiências de mapa integradas em apps React e React Native",
            "Geolocalização e visualização de rotas em projetos da CreativeCode",
            "Otimização de renderização e consumo de chamadas da API",
          ],
          relatedProjectIds: ["creativecode-delivery"],
        },
        {
          id: "codex-cursor-ai",
          name: "Codex & Cursor (Multi-Model AI)",
          domain: "devops",
          level: 93,
          tier: "Core",
          years: "Uso Diário",
          summary: "Uso avançado de Codex e Cursor com múltiplos modelos de IA para acelerar entrega com qualidade.",
          highlights: [
            "Desenvolvimento de features complexas, refatoração e troubleshooting",
            "Revisão de código assistida por IA mantendo padrões de Clean Code",
            "Prototipagem rápida e validação arquitetural em fluxo Full Stack",
          ],
          relatedProjectIds: ["sendapi-mcp", "webmcp-chat"],
        },
      ],
    },
    experience: {
      eyebrow: "03 // TRAJETÓRIA PROFISSIONAL",
      title: "Experiência & Carreira",
      subtitle:
        "Evolução contínua desde 2021 construindo produtos web e mobile, APIs, automações e integrações com IA.",
      items: [
        {
          id: "sendflow",
          role: "Full Stack Developer",
          company: "SendFlow",
          period: "Mai 2024 — Atual",
          location: "Remoto",
          summary:
            "Desenvolvimento e evolução ponta a ponta da plataforma SendFlow (frontend e backend), com foco em integrações, automação e recursos de Inteligência Artificial.",
          achievements: [
            "Construí a SendAPI e implementei rotas acessíveis via Model Context Protocol (MCP) para integração com agentes e assistentes de IA; desenvolvi um chat in-platform usando WebMCP.",
            "Desenvolvo interfaces com React, Next.js, TypeScript, Vite, Ionic e Tailwind CSS; implemento APIs Node.js, integrações WhatsApp com Baileys e push notifications com Firebase Cloud Messaging.",
            "Lidero migração de dados do Firestore para PostgreSQL e BigQuery com foco em performance e otimização de custos; mantenho conectores e deploys com Firebase Hosting, Vercel e Docker.",
            "Utilizo Codex e Cursor com múltiplos modelos de IA para apoiar desenvolvimento de features, troubleshooting, refatoração e code review.",
          ],
          stack: ["React", "Next.js", "TypeScript", "Node.js", "MCP", "WebMCP", "Baileys", "PostgreSQL", "BigQuery", "Docker"],
        },
        {
          id: "creativecode",
          role: "Full Stack Developer",
          company: "CreativeCode",
          period: "Jun 2022 — Mai 2024",
          location: "Remoto / Outsourcing",
          summary:
            "Desenvolvimento de aplicações web e mobile em equipes de outsourcing, atuando do frontend ao backend em produtos para clientes.",
          achievements: [
            "Desenvolvi aplicações web e mobile com React, Next.js, React Native e Node.js usando TypeScript, TypeORM, Zustand e Google Maps API.",
            "Apliquei Clean Code e práticas Ágeis, além de automatizar fluxos de entrega com CI/CD e Docker.",
          ],
          stack: ["React", "Next.js", "React Native", "Node.js", "TypeScript", "TypeORM", "Zustand", "Google Maps API", "CI/CD"],
        },
        {
          id: "estech",
          role: "Front-End Developer",
          company: "Estech ESCO & Engenharia",
          period: "Fev 2022 — Mai 2024",
          location: "Caruaru / Híbrido",
          summary:
            "Liderança no desenvolvimento de interfaces web e aplicações mobile para soluções de engenharia e monitoramento.",
          achievements: [
            "Liderei o desenvolvimento de interfaces com React, Next.js e React Native; construí UIs responsivas com Ant Design e Tailwind CSS e dashboards interativos com Chart.js e Recharts.",
            "Gerenciei estado e dados de API com Context API e React Query, utilizando Docker e CI/CD para deploy contínuo.",
            "Desenvolvi recursos mobile com Expo, Zustand e Firebase (notificações, autenticação e Firestore), contribuindo para publicações na App Store e Google Play.",
          ],
          stack: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "Ant Design", "Recharts", "React Query", "Firebase"],
        },
        {
          id: "obra-na-mao",
          role: "Software Developer",
          company: "OBRA NA MÃO",
          period: "Nov 2021 — Fev 2022",
          location: "Brasil",
          summary:
            "Desenvolvimento e manutenção de aplicações web e mobile com integração a APIs REST e foco em reusabilidade.",
          achievements: [
            "Desenvolvi e mantive aplicações em React e React Native, integrando APIs REST e construindo interfaces responsivas com Ant Design e Styled Components.",
            "Contribuí para a performance das aplicações por meio de reuso de componentes e boas práticas de controle de versão.",
          ],
          stack: ["React", "React Native", "REST APIs", "Ant Design", "Styled Components", "Git"],
        },
        {
          id: "adasi-software",
          role: "Full Stack Developer",
          company: "Adasi Software",
          period: "Mai 2021 — Nov 2021",
          location: "Caruaru, PE",
          summary:
            "Desenvolvimento de soluções web e mobile para clientes regionais atuando em frontend e backend.",
          achievements: [
            "Desenvolvi soluções web e mobile com React, React Native, PHP e Node.js.",
            "Colaborei com o time usando Git para entregar aplicações responsivas alinhadas às necessidades dos clientes.",
          ],
          stack: ["React", "React Native", "Node.js", "PHP", "Git"],
        },
      ],
    },
    education: {
      eyebrow: "FORMAÇÃO ACADÊMICA",
      title: "Educação",
      degree: "Bacharelado em Ciência da Computação",
      institution: "Unifavip Wyden",
      period: "Fev 2018 — Dez 2021",
      location: "Caruaru, Pernambuco, Brasil",
    },
    contact: {
      eyebrow: "04 // CANAL DE TRANSMISSÃO",
      title: "Vamos Construir Algo Juntos",
      subtitle:
        "Aberto a oportunidades Full Stack (Web & Mobile), projetos de automação, integrações de IA com MCP e consultoria técnica.",
      directTitle: "Conexão Direta",
      directSubtitle: "Copie meu e-mail com um clique ou fale comigo pelo WhatsApp e LinkedIn.",
      copyEmailLabel: "Copiar e-mail",
      copiedEmailLabel: "E-mail copiado!",
      availabilityTitle: "Status Operacional",
      availabilityDetail: "Caruaru, PE • Disponível para atuação remota",
      socialsTitle: "Canais & Redes",
      locationLabel: "Localização",
      form: {
        title: "Enviar Mensagem Direta",
        nameLabel: "Seu Nome",
        namePlaceholder: "Ex: Mariana Silva",
        emailLabel: "Seu E-mail",
        emailPlaceholder: "mariana@empresa.com",
        topicLabel: "Assunto da Transmissão",
        topics: ["Vaga Full Stack", "Projeto Web / Mobile", "Integrações IA & MCP", "Networking"],
        messageLabel: "Mensagem",
        messagePlaceholder: "Conte brevemente sobre o projeto, vaga ou desafio técnico...",
        submitLabel: "Transmitir Mensagem",
        submittingLabel: "Transmitindo sinal...",
        successTitle: "Transmissão Confirmada",
        successSubtitle: "Sua mensagem foi registrada no terminal. Responderei em breve!",
        signalIdLabel: "ID do Sinal",
        resetLabel: "Enviar nova mensagem",
        errorGeneric: "Verifique os campos preenchidos e tente novamente.",
      },
    },
    palette: {
      placeholder: "Digite um comando, seção ou case (ex: SendAPI, WebMCP, EN)...",
      empty: "Nenhum resultado encontrado para essa busca.",
      groups: {
        navigation: "Navegação Rápida",
        projects: "Inspecionar Cases",
        actions: "Ações do Sistema",
      },
      actions: {
        toggleLang: "Alternar idioma (PT-BR / EN)",
        copyEmail: "Copiar e-mail (thiagonunes026@gmail.com)",
        triggerMatrix: "Ativar Pulso Cyber Matrix no fundo 3D",
        openWhatsapp: "Conversar no WhatsApp (+55 81 99678-3933)",
        openLinkedin: "Abrir perfil no LinkedIn",
        openGithub: "Abrir perfil no GitHub",
      },
      footerHint: "↑↓ navegar • Enter executar • Esc fechar",
    },
    footer: {
      status: "ON STAGE • THREE.JS + R3F + GSAP + ZUSTAND",
      builtWith: "Portfólio de Thiago Gouvêa — Full Stack Developer (Moonwalk Edition).",
      copyright: "© 2026 Thiago Gouvêa. Caruaru, PE — Brasil.",
      backToTop: "Topo",
    },
    toast: {
      emailCopied: "E-mail thiagonunes026@gmail.com copiado!",
      matrixActivated: "Pulso Billie Jean ativado!",
    },
    mj: {
      stageTag: "PALCO 3D INTERATIVO",
      clickHint: "Clique no chapéu, luva ou corpo do MJ!",
      quickDanceLabel: "Dançar",
      modalSummonCallout: "PUXANDO DO PALCO! HEE-HEE! ✨",
      hoverHints: {
        hat: "🎩 Clique no chapéu!",
        glove: "✨ Clique na luva branca!",
        body: "🕺 Clique para dançar!",
      },
      modeLabels: {
        idle: "NO PALCO",
        moonwalk: "MOONWALK",
        dance: "DANÇANDO",
        impatient: "IMPACIENTE",
        lean: "LEAN 45°",
        spin: "GIRO 360°",
        thriller: "THRILLER",
        toeStand: "TIP-TOE",
        dodge: "DESVIOU!",
        hatTip: "CHAPÉU!",
        gloveWave: "LUVA BRANCA!",
        pullUp: "PUXANDO!",
      },
      impatientLines: [
        "Bate o pé... ei, ainda aí?",
        "Sem ritmo? Rola a página!",
        "Hee-hee... clica 3x pra dançar!",
      ],
      dodgeTaunts: [
        "Hee-hee! Não tão rápido!",
        "Shamone! Quase pegou!",
        "Smooth Criminal! Última chance...",
      ],
      dodgeSurrender: "Ok, pode fechar! 😉",
      heroInteractiveTitle: "Palco Interativo MJ — Tudo reage a você:",
      heroTriggers: [
        { trigger: "Cursor", reaction: "Rastro Billie Jean no piso" },
        { trigger: "Rolar página", reaction: "Moonwalk em tempo real" },
        { trigger: "3+ Cliques", reaction: "Modo Dança + Batida" },
        { trigger: "Ficar parado", reaction: "Bate o pé impaciente" },
        { trigger: "Fechar modal", reaction: "Botão foge do mouse" },
        { trigger: "Segredos", reaction: "heehee • smooth • thriller" },
      ],
      secrets: {
        title: "Coreografias Secretas",
        subtitle:
          "Digite os códigos secretos em qualquer lugar da página ou no Terminal Backstage para desbloquear passos icônicos no palco 3D.",
        unlockedLabel: "Desbloqueada",
        lockedLabel: "Bloqueada",
        replayLabel: "Executar no Palco",
        hintFooter: 'Dica extra: tente digitar "king" ou o Código Konami!',
        unlockAllLabel: "Desbloquear Todas (king)",
      },
      paletteActions: {
        spin: "Coreografia: Giro 360° (heehee)",
        lean: "Coreografia: Inclinação 45° Smooth Criminal (smooth)",
        thriller: "Coreografia: Thriller Groove (thriller)",
        toeStand: "Coreografia: Billie Jean Tip-Toe (billie)",
        soundOn: "Ativar efeitos sonoros do palco",
        soundOff: "Silenciar efeitos sonoros do palco",
        openSecrets: "Abrir Coreografias Secretas",
      },
    },
  },
  en: {
    profile: {
      name: "Thiago Gouvêa",
      handle: "thiago.gouvea",
      roleBadge: "Software Engineer | Full Stack Developer",
      location: "Caruaru, Pernambuco, Brazil • Remote",
      email: "thiagonunes026@gmail.com",
      phone: "+55 81 99678-3933",
      whatsappUrl: "https://wa.me/5581996783933",
      availability: "Open to Full Stack roles & high-impact projects",
      socials: {
        linkedin: "https://www.linkedin.com/in/thiago-gouv%C3%AAa-aa3bb915a",
        github: "",
      },
    },
    nav: {
      items: [
        { id: "hero", label: "Home" },
        { id: "projects", label: "Cases" },
        { id: "skills", label: "Skills" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
      ],
      commandHint: "Search",
      langToggleLabel: "Switch language",
    },
    hero: {
      statusLabel: "ON STAGE • CARUARU, BR • MOONWALK EDITION",
      greeting: "Hi, I'm Thiago Gouvêa",
      headlinePrefix: "Full Stack Engineering for ",
      headlineHighlight: "Web, Mobile, Automation & AI",
      roles: [
        "Full Stack Web & Mobile Engineer (React / React Native / Next.js)",
        "APIs, Automation & WhatsApp Integrations (Node.js / Baileys)",
        "AI Integrations with Model Context Protocol (MCP & WebMCP)",
        "Cloud Data Migration (Firestore → PostgreSQL & BigQuery)",
      ],
      bio: "Full stack software engineer developing web and mobile applications since 2021 with React, React Native, Next.js, Node.js, and TypeScript — focused on APIs, automation, AI integrations, cloud data migration, Clean Code, Agile practices, and CI/CD.",
      primaryCta: "Explore Cases",
      secondaryCta: "Get in Touch",
      paletteCta: "Command Palette",
      kpis: [
        { label: "Web & Mobile Exp", value: "Since 2021", accent: "cyan" },
        { label: "Prod Track Record", value: "5 Companies", accent: "emerald" },
        { label: "SendAPI & WebMCP", value: "MCP & AI", accent: "violet" },
        { label: "App Store & Play", value: "Web + App", accent: "cyan" },
      ],
    },
    terminal: {
      title: "thiago@moonwalk: ~/backstage",
      welcomeLines: [
        "BOOT :: Thiago Gouvêa — Moonwalk Edition (Three.js + R3F + GSAP + Zustand).",
        "HINT :: Type 'help' or try secret codes like 'heehee', 'smooth', or 'thriller'.",
      ],
      placeholder: "command or secret (e.g. help, heehee, smooth, projects)...",
      quickCommands: ["help", "heehee", "smooth", "thriller", "projects", "education"],
      helpText: [
        "Portfolio Commands:",
        "  whoami        -> Quick overview about Thiago Gouvêa",
        "  projects      -> List production engineering cases",
        "  open <id>     -> Open case modal (e.g. open sendapi-mcp)",
        "  skills        -> View Frontend, Backend & Tools layers",
        "  experience    -> Jump to career timeline",
        "  education     -> Print academic background (Unifavip Wyden)",
        "  goto <sec>    -> Jump to hero|projects|skills|experience|contact",
        "  lang          -> Toggle PT-BR / EN",
        "Secret MJ Commands:",
        "  heehee | smooth | thriller | billie | king | choreos",
        "  clear         -> Clear terminal output",
      ],
      whoamiText: [
        "NAME   : Thiago Gouvêa",
        "ROLE   : Software Engineer | Full Stack Developer (Web & Mobile)",
        "BASE   : Caruaru, Pernambuco, Brazil",
        "STACK  : React, Next.js, React Native, Node.js, TypeScript, MCP/WebMCP",
      ],
      educationText: [
        "DEGREE : Bachelor's Degree in Computer Science",
        "INST   : Unifavip Wyden",
        "PERIOD : Feb 2018 — Dec 2021",
      ],
      unknownCommand: "Unknown command. Type 'help' to see available commands.",
      navigatingText: "Scrolling viewport to section:",
      openingProjectText: "Loading case telemetry:",
      projectNotFoundText: "Case not found. Valid IDs:",
      matrixText: "SURGE :: Cyber Matrix pulse triggered on the 3D neural grid!",
      switchedLangText: "Language switched to:",
    },
    projects: {
      eyebrow: "01 // DELIVERABLES & ARCHITECTURE",
      title: "Production Cases",
      subtitle:
        "Real systems built across SendFlow, Estech, and CreativeCode — from MCP AI agent routes and WhatsApp automation to App Store & Google Play mobile releases.",
      searchPlaceholder: "Filter by stack or company (e.g. MCP, Baileys, BigQuery)...",
      inspectLabel: "Inspect Case",
      emptyState: "No cases matched your current filter. Clear the search to view all.",
      categories: [
        { key: "all", label: "All" },
        { key: "fullstack", label: "Full Stack" },
        { key: "frontend", label: "Frontend & Mobile" },
        { key: "backend", label: "Backend & MCP" },
        { key: "cloud", label: "Cloud & Data" },
      ],
      modal: {
        challengeTitle: "Context & Challenge",
        solutionTitle: "Implemented Solution",
        architectureTitle: "Technical Highlights",
        stackTitle: "Tech Stack",
        liveDemoLabel: "Live Demo",
        repoLabel: "GitHub Repo",
        privateCodeBadge: "Corporate project • Private repository under NDA",
        discussProjectLabel: "Discuss this case",
        closeLabel: "Close",
        metricLabel: "Focus / Scope",
      },
      items: [
        {
          id: "sendapi-mcp",
          title: "SendAPI & MCP Routes",
          tagline: "API and Model Context Protocol (MCP) routes connecting AI agents to SendFlow",
          category: "backend",
          visualType: "mesh",
          year: "2024 — Present",
          metric: "MCP • AI Agents & Assistants",
          organization: "SendFlow",
          summary:
            "Built SendAPI and implemented routes accessible through Model Context Protocol (MCP), enabling AI agents and assistants to integrate directly with SendFlow.",
          challenge:
            "Exposing core platform capabilities and workflows to external AI agents in a standardized, typed, and reliable way.",
          solution:
            "Engineered SendAPI in Node.js and TypeScript with MCP-compatible routes, standardizing schemas, auth, and responses for assistant consumption.",
          architecture: [
            "REST endpoints paired with Model Context Protocol (MCP) routes",
            "Strongly typed TypeScript contracts for safe AI agent execution",
            "Containerized continuous deployment with Docker and Vercel",
          ],
          stack: ["Node.js", "TypeScript", "MCP", "REST APIs", "Docker", "Vercel"],
          featured: true,
        },
        {
          id: "webmcp-chat",
          title: "In-Platform WebMCP Chat",
          tagline: "Embedded AI chat wired directly to platform capabilities via WebMCP",
          category: "frontend",
          visualType: "ai",
          year: "2025",
          metric: "WebMCP • In-Platform Chat",
          organization: "SendFlow",
          summary:
            "Developed an in-platform chat using WebMCP so users and AI assistants can seamlessly interact with application workflows directly inside the UI.",
          challenge:
            "Allowing users to trigger in-app actions via natural language while staying grounded in the active web interface context.",
          solution:
            "Built a responsive chat experience with React, Next.js, and Tailwind CSS wired into WebMCP tools for real-time assistant orchestration.",
          architecture: [
            "Direct WebMCP bridge between React/Next.js views and platform actions",
            "Modular, responsive UI components built with Tailwind CSS & TypeScript",
            "Multi-model AI-assisted workflows using Codex and Cursor",
          ],
          stack: ["React", "Next.js", "TypeScript", "WebMCP", "Tailwind CSS", "Vite"],
          featured: true,
        },
        {
          id: "sendflow-whatsapp",
          title: "WhatsApp Automation & Push Engine",
          tagline: "Multi-platform UIs, Baileys WhatsApp integrations & FCM push notifications",
          category: "fullstack",
          visualType: "realtime",
          year: "2024 — Present",
          metric: "Baileys + Firebase Cloud Messaging",
          organization: "SendFlow",
          summary:
            "End-to-end development of the SendFlow platform pairing React, Next.js, Vite, Ionic, and Tailwind CSS interfaces with Node.js APIs, Baileys WhatsApp integrations, and FCM push.",
          challenge:
            "Orchestrating WhatsApp sessions, real-time messaging events, and push delivery reliably across web and hybrid clients.",
          solution:
            "Implemented Node.js APIs integrated with Baileys and Firebase Cloud Messaging (FCM), maintaining dependable connectors and responsive UIs.",
          architecture: [
            "Node.js connectors powering WhatsApp messaging workflows via Baileys",
            "Real-time push notification delivery using Firebase Cloud Messaging",
            "Web and hybrid interfaces crafted with React, Next.js, Vite, Ionic, and Tailwind CSS",
          ],
          stack: ["Next.js", "React", "Ionic", "Node.js", "Baileys", "FCM", "TypeScript"],
          featured: true,
        },
        {
          id: "cloud-data-migration",
          title: "Firestore → PostgreSQL & BigQuery Migration",
          tagline: "Cloud data migration engineered for query performance and cost optimization",
          category: "cloud",
          visualType: "devops",
          year: "2024 — Present",
          metric: "Performance & Cost Optimization",
          organization: "SendFlow",
          summary:
            "Migrated operational and analytical datasets from Firestore to PostgreSQL and BigQuery while maintaining connectors and deployments on Firebase Hosting, Vercel, and Docker.",
          challenge:
            "Complex queries and high read volume in Firestore drove up cloud costs and constrained analytical reporting.",
          solution:
            "Designed and executed data migration pipelines splitting relational workloads into PostgreSQL and analytics into BigQuery for speed and lower spend.",
          architecture: [
            "Consistent data extraction and transformation from Firestore to PostgreSQL & BigQuery",
            "Schema design focused on read-cost reduction and query throughput",
            "Connectors and deployments maintained across Firebase Hosting, Vercel, and Docker",
          ],
          stack: ["PostgreSQL", "BigQuery", "Firestore", "Node.js", "Docker", "Firebase Hosting", "Vercel"],
          featured: false,
        },
        {
          id: "estech-dashboards-mobile",
          title: "Estech Analytics & Mobile Suite",
          tagline: "Interactive web dashboards & React Native/Expo apps shipped to App Store and Play",
          category: "frontend",
          visualType: "fintech",
          year: "2022 — 2024",
          metric: "App Store & Google Play + Dashboards",
          organization: "Estech ESCO & Engenharia",
          summary:
            "Led UI development with React, Next.js, and React Native — delivering interactive Chart.js/Recharts dashboards and Expo mobile features backed by Firebase.",
          challenge:
            "Visualizing dense engineering telemetry cleanly on the web while shipping reliable cross-platform mobile releases for iOS and Android.",
          solution:
            "Built responsive web UIs with Ant Design and Tailwind CSS, state via React Query & Context API, and Expo mobile features with Zustand and Firebase.",
          architecture: [
            "Interactive data visualizations built with Chart.js and Recharts",
            "Declarative API caching and state flows with React Query and Context API",
            "Expo + React Native + Zustand mobile features released to App Store & Google Play",
          ],
          stack: ["React", "Next.js", "React Native", "Expo", "Recharts", "Chart.js", "Ant Design", "Firebase"],
          featured: false,
        },
        {
          id: "creativecode-delivery",
          title: "Geo-Enabled Web & Mobile Platforms",
          tagline: "Full-stack client applications with Google Maps API, TypeORM & Docker CI/CD",
          category: "fullstack",
          visualType: "commerce",
          year: "2022 — 2024",
          metric: "Agile Outsourcing • Clean Code & CI/CD",
          organization: "CreativeCode",
          summary:
            "Built web and mobile client applications in outsourcing teams using React, Next.js, React Native, Node.js, TypeScript, TypeORM, Zustand, and Google Maps API.",
          challenge:
            "Delivering production features across multiple client products on Agile timelines without compromising maintainability.",
          solution:
            "Applied Clean Code and Agile workflows with TypeORM-backed Node.js APIs, Zustand client stores, Google Maps integrations, and Docker CI/CD.",
          architecture: [
            "Interactive geolocation and mapping powered by Google Maps API",
            "Relational persistence in Node.js using TypeORM and TypeScript",
            "Automated build and deployment workflows via CI/CD and Docker",
          ],
          stack: ["React", "Next.js", "React Native", "Node.js", "TypeORM", "Zustand", "Google Maps API", "Docker"],
          featured: false,
        },
      ],
    },
    skills: {
      eyebrow: "02 // ARCHITECTURE & TECH STACK",
      title: "Interactive Skills Matrix",
      subtitle:
        "Inspect my hands-on stack across Frontend & Mobile, Backend & Data, and Tools & Integrations — linked directly to production cases.",
      pipelineTitle: "Full Stack Layers — Click to filter:",
      allLayersLabel: "View All (18)",
      domains: [
        {
          key: "frontend",
          step: "01",
          label: "Frontend & Mobile",
          shortDesc: "React, Next.js, React Native, Expo, Ionic, UI",
        },
        {
          key: "backend",
          step: "02",
          label: "Backend & Data",
          shortDesc: "Node.js, PHP, MCP, WebMCP, PostgreSQL, BigQuery",
        },
        {
          key: "devops",
          step: "03",
          label: "Tools & Integrations",
          shortDesc: "Docker, CI/CD, Vercel, Baileys, FCM, AI Tools",
        },
      ],
      inspector: {
        title: "Telemetry Inspector",
        proficiencyLabel: "Proficiency",
        experienceLabel: "Hands-on Experience",
        highlightsTitle: "Production usage",
        relatedProjectsTitle: "Related cases",
        noProjectsLabel: "Applied across end-to-end deliverables.",
      },
      items: [
        {
          id: "react-nextjs",
          name: "React & Next.js",
          domain: "frontend",
          level: 96,
          tier: "Core",
          years: "Since 2021",
          summary: "Modern web application engineering, responsive dashboards, SSR/SSG, and modular component systems.",
          highlights: [
            "Reusable UI architecture across SendFlow, Estech, CreativeCode, and Adasi",
            "Seamless integration with REST APIs, WebMCP, and analytics libraries",
            "Strong focus on responsiveness and maintainable component trees",
          ],
          relatedProjectIds: ["webmcp-chat", "sendflow-whatsapp", "estech-dashboards-mobile"],
        },
        {
          id: "react-native-expo-ionic",
          name: "React Native, Expo & Ionic",
          domain: "frontend",
          level: 93,
          tier: "Core",
          years: "Since 2021",
          summary: "Cross-platform mobile development from hybrid Ionic views to native iOS/Android releases via Expo.",
          highlights: [
            "Contributed to App Store and Google Play production releases",
            "Integrated Firebase Authentication, Firestore, and push notifications",
            "Hybrid mobile interfaces built with Ionic on SendFlow",
          ],
          relatedProjectIds: ["estech-dashboards-mobile", "creativecode-delivery", "sendflow-whatsapp"],
        },
        {
          id: "typescript-javascript",
          name: "TypeScript & JavaScript",
          domain: "frontend",
          level: 95,
          tier: "Core",
          years: "Since 2021",
          summary: "End-to-end type safety bridging web/mobile frontends and Node.js APIs with Clean Code standards.",
          highlights: [
            "Shared contracts across Node.js, TypeORM, and React applications",
            "Safe refactoring and long-term platform evolution",
            "Disciplined version control and Agile delivery practices",
          ],
          relatedProjectIds: ["sendapi-mcp", "webmcp-chat", "creativecode-delivery"],
        },
        {
          id: "ui-tailwind-antd",
          name: "Tailwind CSS, Ant Design & Styled Components",
          domain: "frontend",
          level: 94,
          tier: "Core",
          years: "Since 2021",
          summary: "Responsive UI craft blending Tailwind utility velocity with enterprise Ant Design and Styled Components.",
          highlights: [
            "Fast, consistent responsive UIs with Tailwind CSS at SendFlow and Estech",
            "Data-dense admin views powered by Ant Design at Estech and OBRA NA MÃO",
            "Scoped, themeable components with Styled Components",
          ],
          relatedProjectIds: ["webmcp-chat", "sendflow-whatsapp", "estech-dashboards-mobile"],
        },
        {
          id: "state-query-zustand",
          name: "React Query, Zustand & Context API",
          domain: "frontend",
          level: 92,
          tier: "Production",
          years: "3+ yrs",
          summary: "Predictable client state management, server-cache synchronization, and clean async data flows.",
          highlights: [
            "Server-state caching and request lifecycle control with React Query",
            "Lightweight Zustand stores across web and React Native apps",
            "Clean cross-tree state sharing via Context API",
          ],
          relatedProjectIds: ["estech-dashboards-mobile", "creativecode-delivery"],
        },
        {
          id: "vite-charts",
          name: "Vite, Chart.js & Recharts",
          domain: "frontend",
          level: 90,
          tier: "Production",
          years: "3+ yrs",
          summary: "Fast Vite frontend tooling paired with interactive data visualization dashboards.",
          highlights: [
            "High-speed bundling and DX with Vite on SendFlow modules",
            "Interactive engineering charts built with Chart.js and Recharts",
            "Responsive metric visualizations tailored for operational teams",
          ],
          relatedProjectIds: ["webmcp-chat", "estech-dashboards-mobile"],
        },
        {
          id: "node-rest",
          name: "Node.js & REST APIs",
          domain: "backend",
          level: 94,
          tier: "Core",
          years: "Since 2021",
          summary: "Backend APIs, automation services, webhooks, and external system connectors.",
          highlights: [
            "Built SendAPI and backend services powering SendFlow",
            "Integrated messaging, notifications, and third-party APIs",
            "Delivered full-stack client backends in outsourcing squads",
          ],
          relatedProjectIds: ["sendapi-mcp", "sendflow-whatsapp", "creativecode-delivery"],
        },
        {
          id: "mcp-webmcp",
          name: "MCP & WebMCP (AI Agents)",
          domain: "backend",
          level: 92,
          tier: "Advanced",
          years: "2+ yrs",
          summary: "Model Context Protocol (MCP) server routes and in-platform WebMCP conversational integrations.",
          highlights: [
            "Exposed SendAPI routes via MCP for AI agents and assistants",
            "Built an in-platform AI chat powered by WebMCP at SendFlow",
            "Structured tool contracts designed for reliable LLM invocation",
          ],
          relatedProjectIds: ["sendapi-mcp", "webmcp-chat"],
        },
        {
          id: "postgres-typeorm",
          name: "PostgreSQL & TypeORM",
          domain: "backend",
          level: 90,
          tier: "Production",
          years: "3+ yrs",
          summary: "Relational modeling, TypeORM persistence, query optimization, and production cloud migrations.",
          highlights: [
            "Migrated production datasets from Firestore to PostgreSQL",
            "Type-safe relational entities and repositories with TypeORM",
            "Tuned queries for performance and lower operational spend",
          ],
          relatedProjectIds: ["cloud-data-migration", "creativecode-delivery"],
        },
        {
          id: "firebase-firestore",
          name: "Firebase & Firestore",
          domain: "backend",
          level: 91,
          tier: "Production",
          years: "3+ yrs",
          summary: "Full Firebase ecosystem experience across Auth, Firestore, Hosting, and mobile notifications.",
          highlights: [
            "Mobile authentication, Firestore sync, and notifications in Expo apps",
            "Connector maintenance and deployments on Firebase Hosting",
            "Executed structured migrations out of Firestore to SQL/analytical stores",
          ],
          relatedProjectIds: ["cloud-data-migration", "estech-dashboards-mobile"],
        },
        {
          id: "bigquery-migration",
          name: "BigQuery & Cloud Data Migration",
          domain: "backend",
          level: 87,
          tier: "Advanced",
          years: "2+ yrs",
          summary: "Analytical warehousing in Google BigQuery and cost-conscious cloud data architecture.",
          highlights: [
            "Migrated historical data from Firestore into Google BigQuery",
            "Separated transactional (PostgreSQL) and analytical (BigQuery) paths",
            "Focused directly on query latency and cloud cost optimization",
          ],
          relatedProjectIds: ["cloud-data-migration"],
        },
        {
          id: "php-backend",
          name: "PHP",
          domain: "backend",
          level: 82,
          tier: "Production",
          years: "Foundation",
          summary: "Backend web development and API maintenance using PHP alongside modern JS stacks.",
          highlights: [
            "Delivered regional client web solutions with PHP, React, and Node.js",
            "Maintained REST endpoints and business logic integrations",
            "Bridged PHP backends with responsive React frontends",
          ],
          relatedProjectIds: ["creativecode-delivery"],
        },
        {
          id: "docker-git-cicd",
          name: "Docker, Git & CI/CD",
          domain: "devops",
          level: 90,
          tier: "Production",
          years: "3+ yrs",
          summary: "Containerized builds, disciplined Git workflows, and automated continuous deployment pipelines.",
          highlights: [
            "Automated CI/CD delivery workflows across web and mobile projects",
            "Containerized deployments and connectors with Docker",
            "Collaborative Git branching and code review practices",
          ],
          relatedProjectIds: ["sendapi-mcp", "cloud-data-migration", "creativecode-delivery"],
        },
        {
          id: "vercel-firebase-hosting",
          name: "Vercel & Firebase Hosting",
          domain: "devops",
          level: 91,
          tier: "Core",
          years: "3+ yrs",
          summary: "Continuous cloud deployments, environment management, and production connector upkeep.",
          highlights: [
            "Zero-friction Next.js/React production deployments on Vercel",
            "Hosted web services and static assets on Firebase Hosting",
            "Reliable environment variables and release management",
          ],
          relatedProjectIds: ["sendapi-mcp", "cloud-data-migration"],
        },
        {
          id: "baileys-whatsapp",
          name: "WhatsApp Automation (Baileys)",
          domain: "devops",
          level: 92,
          tier: "Advanced",
          years: "2+ yrs",
          summary: "Resilient WhatsApp integrations powered by Baileys for messaging and platform automation.",
          highlights: [
            "Implemented WhatsApp automation connectors in Node.js at SendFlow",
            "Handled session lifecycle, message events, and webhook triggers",
            "Connected messaging flows with AI and platform automation",
          ],
          relatedProjectIds: ["sendflow-whatsapp"],
        },
        {
          id: "fcm-push",
          name: "Firebase Cloud Messaging (FCM)",
          domain: "devops",
          level: 88,
          tier: "Production",
          years: "2+ yrs",
          summary: "End-to-end push notification pipelines across web and mobile devices.",
          highlights: [
            "Implemented push notifications with FCM at SendFlow and Estech",
            "Managed device tokens and server-side dispatch in Node.js",
            "Supported iOS, Android, and web notification channels",
          ],
          relatedProjectIds: ["sendflow-whatsapp", "estech-dashboards-mobile"],
        },
        {
          id: "google-maps-api",
          name: "Google Maps API",
          domain: "devops",
          level: 87,
          tier: "Production",
          years: "2+ yrs",
          summary: "Interactive mapping, markers, and geolocation experiences for web and mobile products.",
          highlights: [
            "Integrated Google Maps API across React and React Native apps",
            "Built location-aware user journeys for CreativeCode clients",
            "Optimized map rendering and API call efficiency",
          ],
          relatedProjectIds: ["creativecode-delivery"],
        },
        {
          id: "codex-cursor-ai",
          name: "Codex & Cursor (Multi-Model AI)",
          domain: "devops",
          level: 93,
          tier: "Core",
          years: "Daily Workflow",
          summary: "Using Codex and Cursor with multiple AI models to accelerate engineering without sacrificing quality.",
          highlights: [
            "Feature development, troubleshooting, and safe refactoring",
            "AI-assisted code reviews enforcing Clean Code standards",
            "Rapid exploration and multi-model verification in daily sprints",
          ],
          relatedProjectIds: ["sendapi-mcp", "webmcp-chat"],
        },
      ],
    },
    experience: {
      eyebrow: "03 // PROFESSIONAL EXPERIENCE",
      title: "Career Timeline",
      subtitle:
        "Consistent progression since 2021 shipping web and mobile apps, APIs, automation, and AI integrations.",
      items: [
        {
          id: "sendflow",
          role: "Full Stack Developer",
          company: "SendFlow",
          period: "May 2024 — Present",
          location: "Remote",
          summary:
            "Develop and evolve the SendFlow platform across frontend and backend, focusing on integrations, automation, and AI features.",
          achievements: [
            "Built SendAPI and implemented routes accessible through Model Context Protocol (MCP), enabling integrations with AI agents and assistants; developed an in-platform chat using WebMCP.",
            "Build interfaces with React, Next.js, TypeScript, Vite, Ionic, and Tailwind CSS; implement Node.js APIs, WhatsApp integrations through Baileys, and push notifications with Firebase Cloud Messaging.",
            "Migrate data from Firestore to PostgreSQL and BigQuery with a focus on performance and cost optimization; maintain connectors and deployments with Firebase Hosting, Vercel, and Docker.",
            "Use Codex and Cursor with multiple AI models to support feature development, troubleshooting, refactoring, and code review.",
          ],
          stack: ["React", "Next.js", "TypeScript", "Node.js", "MCP", "WebMCP", "Baileys", "PostgreSQL", "BigQuery", "Docker"],
        },
        {
          id: "creativecode",
          role: "Full Stack Developer",
          company: "CreativeCode",
          period: "Jun 2022 — May 2024",
          location: "Remote / Outsourcing",
          summary:
            "Developed web and mobile applications in outsourcing teams across full-stack client deliverables.",
          achievements: [
            "Developed web and mobile applications with React, Next.js, React Native, and Node.js in outsourcing teams using TypeScript, TypeORM, Zustand, and Google Maps API.",
            "Applied Clean Code and Agile practices; automated delivery workflows with CI/CD and Docker.",
          ],
          stack: ["React", "Next.js", "React Native", "Node.js", "TypeScript", "TypeORM", "Zustand", "Google Maps API", "CI/CD"],
        },
        {
          id: "estech",
          role: "Front-End Developer",
          company: "Estech ESCO & Engenharia",
          period: "Feb 2022 — May 2024",
          location: "Caruaru / Hybrid",
          summary:
            "Led web interface development and cross-platform mobile engineering with analytics dashboards and Firebase.",
          achievements: [
            "Led interface development with React, Next.js, and React Native; built responsive UIs with Ant Design and Tailwind CSS and interactive dashboards with Chart.js and Recharts.",
            "Managed state and API data with Context API and React Query; used Docker and CI/CD for continuous deployment.",
            "Developed mobile features with Expo, Zustand, and Firebase (notifications, authentication, and Firestore); contributed to App Store and Google Play releases.",
          ],
          stack: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "Ant Design", "Recharts", "React Query", "Firebase"],
        },
        {
          id: "obra-na-mao",
          role: "Software Developer",
          company: "OBRA NA MÃO",
          period: "Nov 2021 — Feb 2022",
          location: "Brazil",
          summary:
            "Developed and maintained React and React Native applications with REST API integrations.",
          achievements: [
            "Developed and maintained React and React Native applications, integrated REST APIs, and built responsive interfaces with Ant Design and Styled Components.",
            "Contributed to application performance through component reuse and sound version control practices.",
          ],
          stack: ["React", "React Native", "REST APIs", "Ant Design", "Styled Components", "Git"],
        },
        {
          id: "adasi-software",
          role: "Full Stack Developer",
          company: "Adasi Software",
          period: "May 2021 — Nov 2021",
          location: "Caruaru, PE",
          summary:
            "Delivered full-stack web and mobile solutions for regional clients.",
          achievements: [
            "Developed web and mobile solutions with React, React Native, PHP, and Node.js.",
            "Collaborated using Git to deliver responsive applications for regional clients.",
          ],
          stack: ["React", "React Native", "Node.js", "PHP", "Git"],
        },
      ],
    },
    education: {
      eyebrow: "ACADEMIC BACKGROUND",
      title: "Education",
      degree: "Bachelor's Degree in Computer Science",
      institution: "Unifavip Wyden",
      period: "Feb 2018 — Dec 2021",
      location: "Caruaru, Pernambuco, Brazil",
    },
    contact: {
      eyebrow: "04 // TRANSMISSION CHANNEL",
      title: "Let's Build Something Together",
      subtitle:
        "Open to Full Stack (Web & Mobile) opportunities, automation engineering, and AI/MCP integrations.",
      directTitle: "Direct Link",
      directSubtitle: "Copy my email in one click or reach me directly on WhatsApp and LinkedIn.",
      copyEmailLabel: "Copy email",
      copiedEmailLabel: "Email copied!",
      availabilityTitle: "Operational Status",
      availabilityDetail: "Caruaru, Pernambuco, Brazil • Available for remote work",
      socialsTitle: "Channels & Networks",
      locationLabel: "Location",
      form: {
        title: "Send Direct Transmission",
        nameLabel: "Your Name",
        namePlaceholder: "e.g. Alex Morgan",
        emailLabel: "Your Email",
        emailPlaceholder: "alex@company.com",
        topicLabel: "Transmission Topic",
        topics: ["Full Stack Role", "Web / Mobile Project", "AI & MCP Integrations", "Networking"],
        messageLabel: "Message",
        messagePlaceholder: "Tell me briefly about the project, role, or technical challenge...",
        submitLabel: "Transmit Message",
        submittingLabel: "Transmitting signal...",
        successTitle: "Transmission Confirmed",
        successSubtitle: "Your message reached my terminal. I'll reply soon!",
        signalIdLabel: "Signal ID",
        resetLabel: "Send another message",
        errorGeneric: "Please check your inputs and try again.",
      },
    },
    palette: {
      placeholder: "Type a command, section, or case (e.g. SendAPI, WebMCP, PT)...",
      empty: "No matching results found.",
      groups: {
        navigation: "Quick Navigation",
        projects: "Inspect Cases",
        actions: "System Actions",
      },
      actions: {
        toggleLang: "Toggle Language (PT-BR / EN)",
        copyEmail: "Copy email (thiagonunes026@gmail.com)",
        triggerMatrix: "Trigger Cyber Matrix pulse on 3D grid",
        openWhatsapp: "Chat on WhatsApp (+55 81 99678-3933)",
        openLinkedin: "Open LinkedIn profile",
        openGithub: "Open GitHub profile",
      },
      footerHint: "↑↓ navigate • Enter run • Esc close",
    },
    footer: {
      status: "ON STAGE • THREE.JS + R3F + GSAP + ZUSTAND",
      builtWith: "Portfolio of Thiago Gouvêa — Full Stack Developer (Moonwalk Edition).",
      copyright: "© 2026 Thiago Gouvêa. Caruaru, Pernambuco — Brazil.",
      backToTop: "Top",
    },
    toast: {
      emailCopied: "Email thiagonunes026@gmail.com copied!",
      matrixActivated: "Billie Jean Floor Pulse activated!",
    },
    mj: {
      stageTag: "3D INTERACTIVE STAGE",
      clickHint: "Click MJ's hat, white glove, or body!",
      quickDanceLabel: "Dance",
      modalSummonCallout: "PULLING IT UP! HEE-HEE! ✨",
      hoverHints: {
        hat: "🎩 Click the fedora!",
        glove: "✨ Click the white glove!",
        body: "🕺 Click to dance!",
      },
      modeLabels: {
        idle: "ON STAGE",
        moonwalk: "MOONWALK",
        dance: "DANCING",
        impatient: "IMPATIENT",
        lean: "45° LEAN",
        spin: "360° SPIN",
        thriller: "THRILLER",
        toeStand: "TIP-TOE",
        dodge: "DODGED!",
        hatTip: "HAT TIP!",
        gloveWave: "WHITE GLOVE!",
        pullUp: "PULLING UP!",
      },
      impatientLines: [
        "Tapping foot... still there?",
        "No groove? Scroll the page!",
        "Hee-hee... click 3x to dance!",
      ],
      dodgeTaunts: [
        "Hee-hee! Not so fast!",
        "Shamone! Almost got me!",
        "Smooth Criminal! Last dodge...",
      ],
      dodgeSurrender: "Alright, you got me! 😉",
      heroInteractiveTitle: "MJ Interactive Stage — Everything reacts to you:",
      heroTriggers: [
        { trigger: "Cursor", reaction: "Billie Jean lit floor trail" },
        { trigger: "Scroll page", reaction: "Live 3D Moonwalk" },
        { trigger: "3+ Clicks", reaction: "Dance Mode + Beat Pulse" },
        { trigger: "Stay idle", reaction: "Impatient foot tapping" },
        { trigger: "Close modal", reaction: "Button dodges pointer" },
        { trigger: "Secret codes", reaction: "heehee • smooth • thriller" },
      ],
      secrets: {
        title: "Secret Choreographies",
        subtitle:
          "Type secret codes anywhere on the page or inside the Backstage Terminal to unlock iconic moves on the 3D stage.",
        unlockedLabel: "Unlocked",
        lockedLabel: "Locked",
        replayLabel: "Perform on Stage",
        hintFooter: 'Bonus hint: try typing "king" or the Konami Code!',
        unlockAllLabel: "Unlock All (king)",
      },
      paletteActions: {
        spin: "Choreography: 360° Spin (heehee)",
        lean: "Choreography: Smooth Criminal 45° Lean (smooth)",
        thriller: "Choreography: Thriller Groove (thriller)",
        toeStand: "Choreography: Billie Jean Tip-Toe (billie)",
        soundOn: "Enable stage sound effects",
        soundOff: "Mute stage sound effects",
        openSecrets: "Open Secret Choreographies",
      },
    },
  },
};
