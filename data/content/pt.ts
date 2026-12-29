import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Gabriel Moraes Franco | Operations Analyst & Developer",
    description:
      "Analista Jr na Eletromidia e pesquisador de IA na Creative AIx. Desenvolvo aplicações com Python, FastAPI, TypeScript e modelos de linguagem para resolver problemas de operação.",
  },
  nav: {
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    skills: "Skills",
    certifications: "Cursos",
    journey: "Jornada",
    contact: "Contatos",
  },
  ui: {
    skipToContent: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    language: "Idioma",
    toggleTheme: "Alternar tema claro e escuro",
    backToTop: "Voltar ao topo",
    home: "Início",
    newTab: "abre em nova aba",
    current: "Atual",
    recent: "Novo",
    credentialId: "Credencial",
    viewCode: "Ver código",
    repository: "Repositório",
    privateCode: "Código privado, sob sigilo do cliente",
    relatedProject: "Ver o projeto",
    verifyOnLinkedin: "Conferir certificados no LinkedIn",
    sourceCode: "Código deste site",
  },
  hero: {
    status: "Sistema online",
    identity: "identidade verificada",
    role: "Operations Analyst & Developer",
    affiliation: "Pesquisa em IA na Creative AIx",
    summary:
      "Transformo rotina de operação em software: aplicações com Python, TypeScript e IA que rodam, têm testes e resolvem um problema concreto.",
    location: "Osasco, São Paulo, Brasil",
    projectsCta: "Ver projetos",
    contactCta: "Entrar em contato",
  },
  sections: {
    about: { title: "Identidade", cmd: "cat ./identidade.log" },
    experience: { title: "Experiência", cmd: "cat ./historico_profissional.log" },
    projects: { title: "Projetos", cmd: "ls ./projetos --sort=destaque" },
    skills: { title: "Skills", cmd: "ls -la ./skills/" },
    certifications: { title: "Certificações", cmd: "ls ./credenciais --por=instituicao" },
    journey: { title: "Linha do tempo", cmd: "git log --oneline ./carreira" },
    contact: { title: "Contatos", cmd: "cat ./contatos.txt" },
  },
  about: {
    photoAlt: "Gabriel Moraes Franco de perfil, de óculos e camiseta preta",
    paragraphs: [
      "Sou Analista Jr na Eletromidia e pesquisador e desenvolvedor na Creative AIx. Curso Ciência da Computação na UNIP e passei por suporte a sistemas corporativos na Atrys Brasil e por desenvolvimento web na Prefeitura de Osasco.",
      "Trabalho entre a operação e o código. Vejo onde o processo trava e construo a ferramenta, da API à interface. Nos projetos com IA, o modelo sugere e a pessoa decide.",
      "Desde pequeno desmonto aparelhos e testo softwares por curiosidade. Hoje uso a mesma curiosidade para aprender uma tecnologia nova a cada projeto.",
    ],
    facts: [
      { label: "Agora", value: "Eletromidia · Creative AIx" },
      { label: "Formação", value: "Ciência da Computação, UNIP" },
      { label: "Período", value: "2025 a 2028" },
      { label: "Base", value: "Osasco, SP" },
    ],
  },
  experiences: {
    "creative-aix": {
      role: "Pesquisador & Desenvolvedor",
      period: "Nov 2026 - hoje",
      location: "Autônomo",
      description:
        "Pesquisa e desenvolvimento em inteligência artificial no Creative AIx, projeto que toco em parceria com meu irmão: um assistente para Windows que transforma pedidos em linguagem natural em ações planejadas e verificadas.",
      tags: ["Inteligência artificial", "Pesquisa científica", "Agentes"],
    },
    eletromidia: {
      role: "Analista Jr",
      period: "Out 2026 - hoje",
      location: "São Paulo, SP · Híbrido",
      description:
        "Análise de operações. Desenvolvi o Eletromidia Workspace, aplicação que leva o acompanhamento de instalações das planilhas para um quadro Kanban, uma agenda de campo e um consultor com IA local.",
      tags: ["Operações", "Python", "IA local", "Automação"],
    },
    atrys: {
      role: "Estagiário Analista de Sistemas",
      period: "Abr 2026 - Ago 2026",
      location: "São Paulo, SP · Híbrido",
      description:
        "Suporte e manutenção de sistemas corporativos, com análise, testes e documentação técnica. Investigação de incidentes, reprodução de erros e reteste de bugs, com apoio à homologação junto aos usuários finais.",
      tags: ["Análise de sistemas", "Testes", "Homologação", "Documentação"],
    },
    osasco: {
      role: "Estagiário Analista de Sistemas",
      period: "Abr 2025 - Abr 2026",
      location: "Osasco, SP",
      description:
        "Desenvolvimento e manutenção de aplicações web com HTML5, CSS3 e JavaScript, com foco em responsividade, UX e acessibilidade. Monitoramento e atualização do portal participa.osasco.sp.gov.br.",
      tags: ["Front-end", "Acessibilidade", "UX", "Setor público"],
    },
  },
  projects: {
    "eletromidia-workspace": {
      role: "Autor",
      description:
        "Aplicação desktop que transforma planilhas de instalação em Kanban, agenda semanal por instalador e um consultor que responde em português. Funciona offline: o modelo de linguagem roda na própria máquina.",
      highlights: [
        "A IA só propõe. Nada é gravado sem aprovação de uma pessoa.",
        "Importa .xlsx e .csv sem duplicar nem apagar o que foi editado no app.",
        "611 testes automatizados no CI: 525 no backend e 86 no frontend.",
      ],
      imageAlt: "Capa do Eletromidia Workspace em folha de caderno, com o quadro Kanban e obras fictícias",
    },
    "bi-dashboard-agent": {
      role: "Autor",
      description:
        "Envie uma planilha e receba um dashboard com KPIs, gráficos e insights. Os números são calculados no Pandas; o modelo de linguagem apenas interpreta o resultado, para não inventar valores.",
      imageAlt: "Dashboard do BI Dashboard Agent com cartões de KPI e gráficos de barras",
    },
    "creative-aix": {
      role: "Projeto próprio, em parceria com meu irmão",
      description:
        "Pesquisa científica e desenvolvimento em IA. O projeto é um assistente para Windows que planeja e executa tarefas no computador, no navegador e em arquivos. Usa um modelo local por padrão e valida cada plano com regras em código antes de agir.",
      imageAlt: "Pessoa de costas em um campo à noite, diante de três telas no céu e da frase Você é o criador",
    },
    "investment-portal": {
      role: "Em dupla · cliente privado",
      description:
        "Plataforma web em que os clientes de uma gestora de investimentos acompanham a própria conta: saldo, rentabilidade, operações e relatórios. O gestor vê todas as contas em um só painel.",
      highlights: [
        "A integração com a corretora é somente leitura. O sistema não envia ordens.",
        "Todo valor financeiro é calculado no backend com precisão decimal; a interface só formata.",
        "Um cliente nunca vê a conta de outro: a API autoriza cada consulta e o banco aplica uma segunda barreira.",
        "Mais de 150 testes automatizados, com as regras de acesso e de cálculo cobertas.",
      ],
    },
    aiworkbench: {
      role: "Em dupla",
      description:
        "Catálogo aberto com 15 skills para agentes de código, da arquitetura à revisão. Instala no Claude Code e no Codex e traz casos de avaliação para cada skill.",
    },
    "cloudops-copilot": {
      role: "Colaborador",
      description:
        "Assistente web que gera planos de deploy, segurança e troubleshooting para AWS, com passos, comandos e estimativa de custo.",
    },
    ecocity: {
      role: "Projeto acadêmico em grupo",
      description:
        "RPG de texto em Java sobre consciência ambiental, com cinco níveis e 15 missões. Trabalho de Programação Orientada a Objetos na UNIP.",
    },
  },
  skillGroups: {
    ai: { title: "Inteligência artificial", evidence: "Eletromidia Workspace, BI Dashboard Agent e Creative AIx" },
    backend: { title: "Back-end e dados", evidence: "Eletromidia Workspace, BI Dashboard Agent e EcoCity" },
    frontend: { title: "Front-end", evidence: "BI Dashboard Agent, Eletromidia Workspace e este site" },
    cloud: { title: "Cloud e ferramentas", evidence: "certificações, CI dos projetos e deploy deste site" },
  },
  journey: [
    {
      year: "2026",
      items: [
        { date: "Nov", title: "Creative AIx", description: "Início como pesquisador e desenvolvedor em IA." },
        { date: "Nov", title: "Eletromidia Workspace", description: "Primeira versão da aplicação com IA local." },
        { date: "Out", title: "Eletromidia", description: "Início como Analista Jr." },
        { date: "Set", title: "AIWorkbench", description: "Catálogo aberto de skills para agentes de código." },
        { date: "Jul", title: "BI Dashboard Agent", description: "De planilha a dashboard com insights por IA." },
        { date: "Jun", title: "IBM e EcoCity", description: "AI Fundamentals e entrega do projeto em Java na UNIP." },
        { date: "Mai", title: "Microsoft e Oracle", description: "Agentes de IA no Azure, GitHub e AI Foundations Associate." },
        { date: "Abr", title: "Atrys Brasil", description: "Estágio em análise de sistemas corporativos." },
        { date: "Mar", title: "FIAP", description: "Chatbots e, em abril, Big Data e Analytics." },
      ],
    },
    {
      year: "2025",
      items: [
        { date: "Abr", title: "Prefeitura de Osasco", description: "Primeiro estágio em TI, com desenvolvimento web." },
        { date: "Jan", title: "Linux no SENAI", description: "Instalação e configuração de sistemas Linux." },
        { date: "2025", title: "UNIP", description: "Início da graduação em Ciência da Computação." },
      ],
    },
    {
      year: "2024",
      items: [
        { date: "Jul", title: "Nuvem e IA", description: "Curso de AZ-900 no SENAI e Inteligência Artificial na USP." },
        { date: "Mar", title: "Informática Básica", description: "Primeiro certificado técnico, no SENAI." },
      ],
    },
  ],
  contact: {
    email: "E-mail",
  },
  footer: "Fim da transmissão",
};
