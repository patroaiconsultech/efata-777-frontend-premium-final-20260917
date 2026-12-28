/* Approved R07 public institutional corpus + R08.2 editorial ERP clarification; no private agent identity or customer data. */
export const FINANCIAL_CORPUS = {
  "schema": "patroai.efata.financial-faq.v1",
  "revision": "R07-DEMO+R08.2",
  "status": "PUBLIC_DEMONSTRATION",
  "language": "pt-BR",
  "purpose": "FAQ institucional pública de demonstração; sem dados pessoais ou transações.",
  "native_integration": "HOLD: validar catálogo/contrato e autorização no núcleo Efatà existente antes de integrar. Não criar agente paralelo.",
  "scope": "respostas institucionais fixas; não decisões de crédito, recomendação de investimento, consulta a clientes, API externa ou coleta de dados",
  "fallback": "Posso explicar as duas frentes da PatroAI, crédito, recebíveis, garantias, FIDCs, viabilidade, agro, governança, segurança e pilotos. Qual desses assuntos você gostaria de conhecer? Não posso avaliar operações ou dados reais nesta demonstração.",
  "intents": [
    {
      "id": "fintech",
      "question": "O que é a PatroAI Fintech?",
      "aliases": [
        "o que e a fintech",
        "o que e a patroai fintech",
        "que fintech e essa",
        "patroai fintech",
        "originacao de credito",
        "o que e uma fintech",
        "originação e estruturação de credito",
        "qual a diferenca entre fintech e b2b"
      ],
      "answer": "A PatroAI Fintech é uma fintech de originação e estruturação de crédito em desenvolvimento. Organiza informações e premissas para estudos de viabilidade, Home Equity, recebíveis, crédito estruturado e agro. Atividades reguladas e encaminhamentos dependem do enquadramento e de parceiros habilitados. A PatroAI não concede crédito nem promete aprovação.",
      "source_section": "fintech"
    },
    {
      "id": "b2b",
      "question": "O que a Éfatà 777 oferece às instituições?",
      "aliases": [
        "o que a efata oferece",
        "o que a efata 777 oferece as instituicoes",
        "o que a efata oferece as instituicoes",
        "b2b",
        "financial intelligence",
        "o que e o b2b",
        "plataforma b2b",
        "como funciona o b2b",
        "inteligencia financeira"
      ],
      "answer": "A Éfatà 777 Financial Intelligence é uma oferta B2B de software e inteligência supervisionada para gestoras, administradoras fiduciárias, securitizadoras e bancos. Apoia documentação, crédito, garantias, recebíveis, carteiras e cenários de viabilidade, com responsabilidade regulada e decisão humana mantidas na instituição.",
      "source_section": "b2b"
    },
    {
      "id": "credito",
      "question": "Como apoia crédito e solvência?",
      "aliases": [
        "como apoia credito e solvencia",
        "credito e solvencia",
        "solvencia",
        "analise de credito",
        "como funciona o credito"
      ],
      "answer": "A tecnologia apoia a organização documental, a análise de premissas e os cenários de fluxo de caixa, garantias e capacidade de pagamento. Solvência e assertividade são indicadores a validar; não há análise individual, aprovação de crédito, promessa de retorno ou recomendação de investimento nesta demonstração.",
      "source_section": "b2b"
    },
    {
      "id": "construcao",
      "question": "Como analisa empreendimentos imobiliários?",
      "aliases": [
        "como analisa empreendimentos imobiliarios",
        "construcao",
        "construcao civil",
        "mercado imobiliario",
        "viabilidade imobiliaria"
      ],
      "answer": "A demonstração considera receita e custo de um empreendimento fictício. FipeZAP, IGMI-R, IVG-R e SINAPI são fontes de mercado e custo a homologar. A plataforma pretende distinguir localização, comparáveis, preços anunciados, índices e custos, com avaliação profissional e sem afirmar preço de mercado de um imóvel concreto.",
      "source_section": "inteligencia"
    },
    {
      "id": "agro",
      "question": "Como funciona a frente agro?",
      "aliases": [
        "como funciona a frente agro",
        "agro",
        "agronegocio",
        "conab"
      ],
      "answer": "A frente agro está em evolução e pretende usar informações setoriais, incluindo a Conab como referência a homologar, para estruturar cenários, documentação, recebíveis e viabilidade. Não concede financiamento rural, emite títulos ou oferece recomendações de investimento.",
      "source_section": "inteligencia"
    },
    {
      "id": "normas",
      "question": "Como trata as regras do BCB, CVM e B3?",
      "aliases": [
        "como trata as regras do bcb cvm e b3",
        "regulacao",
        "governanca normativa",
        "bacen",
        "cvm",
        "b3",
        "reguladores"
      ],
      "answer": "O núcleo em validação de laboratório prevê fontes oficiais de BCB, CMN, CVM e DOU, além das regras operacionais da B3. Registra fonte, versão, publicação e vigência, com revisão humana antes de aplicar alterações. Conexões automáticas e cobertura regulatória estão em homologação; não há certificação ou aprovação desses órgãos.",
      "source_section": "inteligencia"
    },
    {
      "id": "seguranca",
      "question": "Como protege dados e decisões?",
      "aliases": [
        "como protege dados e decisoes",
        "seguranca",
        "privacidade",
        "governanca",
        "dados pessoais"
      ],
      "answer": "O desenho B2B prevê controles de acesso, segregação de dados, trilhas de auditoria, rastreabilidade e revisão profissional, sujeitos à homologação por instituição. Este assistente local não envia nem persiste perguntas; não informe CPF, documentos, dados de clientes ou valores de operações reais.",
      "source_section": "b2b"
    },
    {
      "id": "lab",
      "question": "O que está pronto hoje?",
      "aliases": [
        "o que esta pronto hoje",
        "estagio do produto",
        "esta pronto",
        "laboratorio",
        "status",
        "lab"
      ],
      "answer": "Esta é uma demonstração pública de validação. O simulador de viabilidade com dados fictícios funciona localmente e o núcleo normativo possui validação de laboratório. As integrações e a oferta comercial ainda dependem de homologação. Este assistente é uma demonstração fechada por intenções, não o Josué nativo nem um modelo de linguagem.",
      "source_section": "demonstracao"
    },
    {
      "id": "piloto",
      "question": "Como funciona um piloto B2B?",
      "aliases": [
        "como funciona um piloto b2b",
        "piloto b2b",
        "piloto",
        "proposta b2b",
        "parceria",
        "como contratar"
      ],
      "answer": "O próximo passo proposto é uma conversa institucional, uma demonstração com dados fictícios e a definição de escopo, governança e critérios de aceite do piloto. Indicadores podem incluir tempo de análise, completude documental, retrabalho, divergências e rastreabilidade. Não há contratação ou coleta de contatos nesta versão.",
      "source_section": "piloto"
    },
    {
      "id": "overview",
      "question": "Como funciona a plataforma?",
      "aliases": [
        "como funciona a plataforma",
        "o que a plataforma faz",
        "o que voces fazem",
        "como posso usar",
        "o que e a patroai",
        "como funciona",
        "como a tecnologia funciona",
        "o que o sistema faz",
        "ola",
        "oi",
        "bom dia",
        "boa tarde",
        "boa noite",
        "quais os beneficios",
        "qual a proposta",
        "me explique a plataforma"
      ],
      "answer": "Olá! A PatroAI desenvolve duas frentes: uma fintech de originação e estruturação de crédito e a Éfatà 777 Financial Intelligence, tecnologia B2B para instituições. A base reúne inteligência documental, cenários de viabilidade, crédito, garantias e recebíveis, com governança e revisão humana. Nesta demonstração, você pode testar a viabilidade fictícia e conversar sobre o conceito. Qual frente interessa mais?",
      "source_section": "frentes"
    },
    {
      "id": "fundos",
      "question": "Como apoia gestoras, FIDCs e securitizadoras?",
      "aliases": [
        "gestoras de fundos",
        "gestora",
        "gestoras",
        "fidc",
        "fidcs",
        "securitizadoras",
        "securitizadora",
        "administracao de fundos",
        "administradora fiduciaria",
        "carteira de credito",
        "catalise"
      ],
      "answer": "Para gestoras, administradoras e securitizadoras, a proposta B2B é estruturar dossiês de crédito e recebíveis, conferir completude, premissas e divergências, apoiar análise de carteira e rastrear cada revisão. A instituição mantém seus controles, obrigações e decisões reguladas. O piloto mede tempo, retrabalho, completude e rastreabilidade; não presumimos ganho realizado nem integração homologada.",
      "source_section": "b2b"
    },
    {
      "id": "home",
      "question": "Como funciona Home Equity?",
      "aliases": [
        "home equity",
        "credito com garantia imobiliaria",
        "garantia imobiliaria",
        "credito imobiliario",
        "imovel como garantia"
      ],
      "answer": "Home Equity é uma linha de crédito com garantia imobiliária. A tecnologia proposta organiza documentação do imóvel, premissas de valor, comparáveis e cenários de financiamento para avaliação do parceiro habilitado. Não realiza laudo, oferta, concessão, aprovação ou promessa de crédito.",
      "source_section": "home-equity"
    },
    {
      "id": "recebiveis",
      "question": "Como apoia recebíveis e operações estruturadas?",
      "aliases": [
        "recebiveis",
        "antecipacao de recebiveis",
        "credito estruturado",
        "operacoes estruturadas",
        "duplicatas",
        "contratos e faturas",
        "cri"
      ],
      "answer": "A proposta organiza contratos, duplicatas, faturas, vencimentos, concentração, garantias e cenários de fluxo de caixa. A instituição habilitada conduz análise, estruturação e decisão, incluindo eventual emissão de títulos quando cabível. A PatroAI não realiza antecipação de recursos, oferta ou emissão.",
      "source_section": "recebiveis"
    },
    {
      "id": "valor",
      "question": "Como mede geração de valor?",
      "aliases": [
        "geracao de valor",
        "retorno",
        "roi",
        "indicadores",
        "assertividade",
        "quais resultados",
        "ganhos",
        "quanto custa",
        "preco",
        "valores",
        "precos"
      ],
      "answer": "Medimos valor em piloto comparando uma linha de base combinada com a instituição: tempo de processamento, completude documental, divergências, retrabalho, rastreabilidade e qualidade da revisão. Preços, metas de economia e ganhos precisam de escopo e dados validados; não há valores ou resultados garantidos.",
      "source_section": "piloto"
    },
    {
      "id": "consent",
      "question": "Como trata consentimento e confidencialidade?",
      "aliases": [
        "confidencialidade",
        "consentimento",
        "termo de confidencialidade",
        "lgpd",
        "termo de consentimento",
        "nda"
      ],
      "answer": "O desenho prevê termos versionados, aceite explícito, controle de acesso e trilha de auditoria. A demonstração pública não recolhe dados nem estabelece um acordo de confidencialidade formal. Um piloto com informações reais exige instrumento apropriado, identificação, registro de aceite e autorização da instituição.",
      "source_section": "assistente-financeiro"
    },
    {
      "id": "erp",
      "question": "Vocês integram com meu ERP?",
      "aliases": [
        "erp",
        "voces integram com meu erp",
        "voces integram com o meu erp",
        "como funciona a integracao com erp",
        "como funciona a integracao com meu erp",
        "e possivel integrar com meu erp",
        "e possivel integrar com o erp",
        "a plataforma integra com erp",
        "a plataforma integra com meu erp",
        "o sistema integra com meu erp",
        "voces tem integracao com erp",
        "voces tem integracao com meu erp",
        "conseguem integrar com nosso erp",
        "podem integrar com nosso erp",
        "como integrar com meu sistema"
      ],
      "answer": "Podemos avaliar a integração da Éfatà 777 com o ERP da sua empresa em um piloto B2B. O primeiro passo é conhecer as APIs e interfaces disponíveis, delimitar o escopo e verificar requisitos de segurança, permissões, proteção de dados e homologação em ambiente controlado. Não afirmamos que exista um conector ativo ou homologado para o seu ERP. Não informe credenciais ou dados de clientes nesta demonstração; a integração exige autorização da instituição e validação técnica específica.",
      "source_section": "b2b · orientação editorial R08.2 (base R07)"
    }
  ]
} as const;
