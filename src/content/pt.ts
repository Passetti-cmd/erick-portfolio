// Portuguese versions of the content in profile.ts and projects.ts.
// Keep the two in sync: same order, same ids.
import type {
  Certification,
  EducationItem,
  ExperienceItem,
  Metric,
  SkillGroup,
} from "./profile";
import type { Project } from "./projects";
import { projects as projectsEn } from "./projects";

export const rolePt = "Engenheiro de Software, Backend e Automação";
export const locationPt = "São Paulo, Brasil";
export const summaryPt =
  "Engenheiro backend construindo sistemas de automação resilientes com Node.js, TypeScript e AWS.";

export const metricsPt: Metric[] = [
  { label: "Cotações geradas por semana", after: 6, unit: "", display: "1.000+" },
  { label: "Tempo médio de cotação depois da reconstrução", before: 7, after: 3, unit: "min", approx: true },
  { label: "Taxa de falha mensal depois da mesma reconstrução", before: 35, after: 4, unit: "%", approx: true },
];

export const aboutPt = [
  "Construo e opero sistemas backend com muita automação, em produção, usando Node.js, TypeScript e Python.",
  "Gosto de problemas em que o sistema do qual dependo muda o tempo todo: portais de terceiros, redes instáveis, seletores que mudam. Minha abordagem é primeiro deixar as falhas visíveis (logs, traces, métricas) e depois torná-las rotina (retries, idempotência, runbooks claros).",
  "Morei e estudei em Orlando, FL (2017–2019), e uso inglês profissionalmente. Concluí o tecnólogo em Análise e Desenvolvimento de Sistemas em dezembro de 2026.",
];

export const skillGroupsPt: SkillGroup[] = [
  {
    title: "Backend",
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "Node.js", "FastAPI", "Flask", "APIs REST"],
  },
  {
    title: "Automação e IA",
    skills: ["Playwright", "Puppeteer", "Web scraping", "Testes ponta a ponta", "Power Automate", "RAG", "API da OpenAI", "Agentes de IA"],
  },
  {
    title: "Cloud",
    skills: ["AWS ECS Fargate", "Lambda", "EC2", "S3", "IAM", "CloudWatch", "Docker", "GitHub Actions"],
  },
  {
    title: "Dados",
    skills: ["MySQL", "PostgreSQL", "SQLite", "DynamoDB", "MongoDB", "pandas", "ETL", "Power BI"],
  },
];

export const experiencePt: ExperienceItem[] = [
  {
    title: "Engenheiro de Software",
    company: "Saúde Bliss",
    start: "mar 2025",
    end: "atual",
    location: "São Paulo, remoto",
    type: "Tempo integral",
    current: true,
    summary: "Automação para corretores de planos de saúde.",
    highlights: [
      "Reconstruí um robô de cotação crítico em uma noite e validei com mais de 150 testes: o tempo médio caiu de ~7 para ~3 minutos e a taxa de falha mensal de ~35% para ~4%.",
      "Opero robôs em produção, em TypeScript e Python, que geram mais de 1.000 cotações por semana nos portais das operadoras.",
      "Construí do zero o sistema de cadastro de corretores (5 robôs, uma API e MySQL na AWS). Ele sincroniza mais de 2.500 corretores a cada hora e poupa cerca de 15 minutos de trabalho manual por corretor.",
      "Construí uma checagem de saúde que avisa no Slack e aciona um agente do Claude, que abre um pull request com uma proposta de correção. Algumas dessas correções já foram aprovadas.",
      "Levanto requisitos, faço demos e resolvo incidentes direto com o time de cotação e as corretoras.",
      "Ampliei o painel de monitoramento usado por cerca de 30 pessoas e apresentei a base de código a três engenheiros seniores novos.",
    ],
  },
  {
    title: "Estagiário de Análise de Dados",
    company: "SESI São Paulo",
    start: "jan 2025",
    end: "mar 2025",
    location: "São Paulo, presencial",
    type: "Estágio",
    highlights: [
      "Construí uma ferramenta com RAG e a API da OpenAI que transforma uma planilha em um relatório pronto. O time ainda usa como modelo.",
      "Construí pipelines ETL em SQL e Python, dashboards em Power BI e fluxos no Power Automate.",
      "Limpei e estruturei dados com pandas e um pouco de PySpark.",
    ],
  },
  {
    title: "Analista de Suporte e Infraestrutura de TI",
    company: "Preçolândia Comercial",
    start: "set 2023",
    end: "ago 2024",
    location: "São Paulo, presencial",
    type: "Tempo integral",
    highlights: [
      "Dei suporte a sistemas ERP e redes.",
      "Automatizei tarefas rotineiras com scripts em PowerShell.",
    ],
  },
];

export const educationPt: EducationItem[] = [
  {
    degree: "Tecnólogo",
    field: "Análise e Desenvolvimento de Sistemas",
    institution: "Universidade São Judas Tadeu",
    period: "jun 2024 – dez 2026",
    note: "Fundamentos de engenharia de software, desenvolvimento backend, bancos de dados e arquitetura de sistemas.",
  },
  {
    degree: "Ensino fundamental",
    field: "Educação básica",
    institution: "Bridgewater Middle School",
    period: "fev 2017 – fev 2019",
    location: "Orlando, FL, EUA",
    note: "Dois anos de escola nos Estados Unidos.",
  },
];

export const certificationsPt: Certification[] = [
  { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "Em andamento", skills: ["AWS", "Cloud"] },
  { title: "Google IT Automation with Python", issuer: "Google", date: "2026", skills: ["Python", "Automação"] },
  { title: "IBM Full Stack Software Developer", issuer: "IBM", date: "2025", skills: ["Node.js", "SQL", "DevOps", "Cloud"] },
  {
    title: "CS50’s Introduction to Artificial Intelligence with Python",
    issuer: "HarvardX",
    date: "2024",
    skills: ["Python", "Machine learning", "IA"],
  },
];

type ProjectText = Pick<
  Project,
  "title" | "tagline" | "description" | "kind" | "topics" | "problem" | "solution" | "challenges" | "architecture" | "security" | "takeaway"
>;

const projectTextPt: Record<string, ProjectText> = {
  "book-finds": {
    title: "Book Finds",
    tagline: "Descobre quais descontos de livros são reais e compartilha sozinho.",
    description: "Um robô que guarda o próprio histórico de preços de livros, barra preços suspeitos, cria a imagem de cada post e compartilha os bons com um grupo de WhatsApp de mais de 30 leitores.",
    kind: "Projeto pessoal",
    topics: [
      "Automação",
      "Web scraping",
      "Geração de mídia"
    ],
    problem: "Muita loja mostra um desconto grande ao lado de um preço que nunca foi cobrado. Sem o histórico, o leitor não tem como separar uma queda real de uma falsa.",
    solution: "O robô lê ofertas várias vezes por dia e guarda todo preço que vê. Ele compara cada oferta com o próprio histórico, escolhe as que passam, agrupa por tema, monta a imagem e o texto e publica no horário. Um grupo privado no Telegram funciona como painel de controle.",
    challenges: [
      "Separar uma queda real de um preço “de” inflado",
      "Perceber quando o layout da página mudou, em vez de salvar dado errado",
      "Reenviar um post que falhou sem mandar duas vezes",
      "Gerar imagens e vídeos curtos sem usar navegador",
      "Recuar depois de um bloqueio, em vez de insistir"
    ],
    architecture: {
      Pipeline: [
        "Agendador",
        "Coletor com Playwright",
        "Validação e regras",
        "Montagem do post"
      ],
      Dados: [
        "SQLite",
        "Histórico de preços",
        "Backup diário"
      ],
      Mídia: [
        "sharp para imagens",
        "FFmpeg para vídeo"
      ],
      Controle: [
        "Bot no Telegram",
        "Alertas e resumo diário"
      ]
    },
    security: [
      "Descontos de 90% ou mais são segurados como suspeitos",
      "Intervalo mínimo entre posts",
      "Uma checagem separada avisa quando o robô para",
      "Páginas com falha guardam um trace para depuração",
      "Segredos ficam fora do repositório"
    ],
    takeaway: "Um sistema completo que projetei, construí e operei sozinho, em que a maior parte do trabalho é decidir o que não publicar."
  },
  "library-star": {
    title: "Library Star",
    tagline: "Um app de leitura offline para Android e Windows.",
    description: "Acompanha o que você lê, importa grifos e histórico do Kindle, organiza os livros em uma tier list e fecha o ano com uma retrospectiva. Tudo fica no aparelho.",
    kind: "Projeto pessoal, em testes",
    topics: [
      "Mobile",
      "Offline-first",
      "Importação de dados"
    ],
    problem: "O histórico de um leitor fica espalhado: grifos no Kindle, sessões em um arquivo exportado, notas em um caderno. Juntar tudo na mão demora mais do que ler.",
    solution: "Uma única base em Next.js, exportada como site estático, roda como app Android pelo Capacitor e como app Windows pelo Tauri. Ele importa as exportações do Kindle e da Amazon, completa capas e sinopses com dados públicos e mantém a biblioteca no aparelho, sem precisar de conta.",
    challenges: [
      "Uma base de código em duas plataformas com bancos diferentes",
      "Importar o mesmo arquivo de novo sem criar duplicados",
      "Juntar livros duplicados mantendo notas e progresso",
      "Nunca perder dados quando um salvamento falha ou o app vai para segundo plano",
      "Ler código de barras de ISBN sem internet"
    ],
    architecture: {
      App: [
        "Next.js com export estático",
        "React e Framer Motion",
        "Capacitor no Android",
        "Tauri no Windows"
      ],
      Dados: [
        "IndexedDB no Android",
        "SQLite no Windows",
        "Uma camada de dados para os dois"
      ],
      Lógica: [
        "Funções puras e testadas para estatísticas, sequência e metas"
      ]
    },
    security: [
      "Os dados ficam no aparelho",
      "Cópias automáticas antes de importar e juntar",
      "Salvamento que falha tenta de novo e avisa o leitor",
      "Testes automatizados na lógica de leitura e nos importadores"
    ],
    takeaway: "Trabalho de produto do começo ao fim: design, duas plataformas e uma regra rígida de nunca perder os dados do leitor."
  },
  "legado-binario": {
    title: "Legado Binário",
    tagline: "Um mod de Minecraft em que você programa a fábrica em vez de construir.",
    description: "Tem linguagem própria parecida com Python, um editor de código com depurador dentro do jogo e robôs que executam o que você escreve para minerar, colher, carregar e construir.",
    kind: "Projeto pessoal, em alpha",
    topics: [
      "Design de linguagem",
      "Mod de jogo",
      "Ferramentas para devs"
    ],
    problem: "Mods de automação conectam máquinas que fazem sempre a mesma coisa. Elas não decidem: abastecer quando a fornalha esvazia, ou trocar de baú quando um enche.",
    solution: "O mod adiciona a Runa, uma linguagem pequena que parece Python e tem nomes curtos em português, para quem nunca programou. O jogador escreve código em um computador dentro do jogo, e robôs e máquinas executam. Algoritmos melhores rendem mais.",
    challenges: [
      "Desenhar uma linguagem que um iniciante entenda de primeira",
      "Rodar o código dos jogadores com segurança dentro do jogo",
      "Construir um editor com sublinhado de erro, breakpoints e variáveis",
      "Fazer código simples sempre funcionar e código bom valer a pena",
      "Funcionar junto com outros mods populares"
    ],
    architecture: {
      Linguagem: [
        "Runa",
        "Contador de instruções",
        "Depurador com breakpoints"
      ],
      Jogo: [
        "Java",
        "Robôs, sensores e rede de dados",
        "Máquinas animadas"
      ],
      Ferramentas: [
        "Gradle",
        "Modelos e receitas gerados",
        "Scripts Python para os assets"
      ]
    },
    security: [
      "Testes da linguagem rodam em todo build",
      "Testes de jogo rodam dentro de um servidor de verdade",
      "O tamanho do programa é limitado, medido em instruções",
      "Todo bloco tem dono, então ninguém mexe no robô de outro jogador"
    ],
    takeaway: "Uma linguagem, o editor dela e o mundo que ela controla, desenhados juntos."
  },
  "public-tender-radar": {
    title: "Public Tender Radar",
    tagline: "Encontra licitações públicas e calcula o quanto cada uma combina com a empresa.",
    description: "Busca suas palavras-chave no portal nacional de contratações, salva o que encontra e dá a cada licitação uma nota de 0 a 100, com o motivo.",
    kind: "Projeto pessoal",
    topics: [
      "Web scraping",
      "Matching",
      "Full stack"
    ],
    problem: "Os órgãos públicos publicam milhares de licitações, e a maioria não tem nada a ver com cada empresa. Lendo na mão, é fácil perder as que importam.",
    solution: "Um scraper em Playwright busca no portal PNCP, remove duplicados e detecta a categoria. Um backend em FastAPI guarda os resultados e dá a nota com regras ponderadas. Um app em React cuida de palavras-chave, filtros, favoritos e arquivados.",
    challenges: [
      "Fazer scraping de uma página dinâmica sem estrutura fixa",
      "Achar duplicados por ID, por título e órgão e por títulos parecidos",
      "Uma nota que sempre dá para explicar",
      "Uma interface comum, para adicionar outros portais depois"
    ],
    architecture: {
      Backend: [
        "FastAPI",
        "SQLAlchemy",
        "JWT e bcrypt"
      ],
      Scraping: [
        "Playwright",
        "Portal PNCP"
      ],
      Frontend: [
        "React e TypeScript",
        "Tailwind CSS"
      ],
      "Banco de dados": [
        "MySQL ou SQLite"
      ]
    },
    security: [
      "Toda rota de usuário exige login",
      "A API não sobe sem uma chave secreta forte",
      "Documentos só são baixados do portal oficial",
      "Links de troca de senha expiram e funcionam uma vez"
    ],
    takeaway: "O problema que resolvo no trabalho, ler portais que nunca foram feitos para isso, aplicado a outra área."
  }
};

export const projectsPt: Project[] = projectsEn.map((p) => ({
  ...p,
  ...(projectTextPt[p.id] ?? {}),
}));
