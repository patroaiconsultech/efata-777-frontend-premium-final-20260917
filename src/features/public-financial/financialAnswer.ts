import { FINANCIAL_CORPUS } from "./financialCorpus";

type Intent = typeof FINANCIAL_CORPUS.intents[number];
export type FinancialAnswer = Readonly<{ id: string; question: string; answer: string; source: string }>;
const aliases = new Map<string, Intent>();

function normalize(input: string): string {
  return input.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .trim().replace(/[?.!,;:]+$/g, "").trim().replace(/\s+/g, " ");
}

for (const intent of FINANCIAL_CORPUS.intents) {
  for (const phrase of [intent.question, ...intent.aliases]) {
    const key = normalize(phrase);
    const previous = aliases.get(key);
    if (previous && previous.id !== intent.id) throw new Error("Ambiguous public financial intent");
    aliases.set(key, intent);
  }
}

// Narrow editorial paraphrases validated alongside the public R07 corpus.
const naturalPhrases: Record<string, readonly string[]> = {
  piloto: ["como funciona o piloto b2b", "como podemos testar a solucao", "como posso conhecer a demonstracao", "como posso contratar o software", "como seria uma parceria"],
  credito: ["como avaliam solvencia", "como voces medem solvencia", "como apoia a analise de credito", "como analisa capacidade de pagamento"],
  normas: ["voces ja tem integracao com a cvm", "voces ja tem integracao com cvm", "como acompanham as regras do bacen", "quais normas regulatorias acompanham", "a plataforma tem certificacao da cvm"],
  seguranca: ["como meus dados estao protegidos", "como protege os dados", "como garantem a seguranca dos dados", "voces guardam os dados da conversa"],
  b2b: ["o que oferecem para bancos", "o que a efata oferece para empresas", "como funciona a solucao b2b"],
  fundos: ["como pode ajudar uma gestora de fidc", "como voces podem ajudar uma gestora de fidc", "como ajudam as gestoras de fundos", "como apoiam securitizadoras", "o que oferecem para gestoras", "como apoiam fidcs"],
  fintech: ["voces concedem credito", "qual e a proposta da fintech", "como funciona a fintech"],
  construcao: ["como analisam o mercado imobiliario", "como calculam a viabilidade de um empreendimento", "quais fontes de precificacao usam"],
  agro: ["o que oferecem para o agronegocio", "como apoiam o agro"],
  home: ["como funciona o home equity", "o que e home equity"],
  recebiveis: ["como organizam os recebiveis", "como funciona a antecipacao de recebiveis"],
  valor: ["como medem os resultados", "quanto custa a plataforma", "como medem a geracao de valor"],
  lab: ["o que ja esta homologado", "a plataforma ja esta em producao", "quais funcionalidades estao prontas"],
  consent: ["preciso me cadastrar", "como funciona o consentimento", "como tratam a confidencialidade"],
  overview: ["qual e a diferenca entre as duas frentes", "o que a plataforma oferece", "como posso usar a plataforma", "quais sao as principais funcionalidades da plataforma", "quais as principais funcionalidades da plataforma", "quais sao as funcionalidades da plataforma", "principais funcionalidades", "funcionalidades da plataforma", "quais funcionalidades a plataforma oferece", "quais servicos oferecem", "quais servicos voces oferecem", "quais sao os servicos", "como a plataforma pode ajudar minha empresa", "de que forma a plataforma pode ajudar minha empresa", "como a efata funciona", "como a efata 777 funciona", "como funciona a efata", "como funciona a efata 777", "quais sao os principais recursos da plataforma"]
};
for (const [id, phrases] of Object.entries(naturalPhrases)) {
  const item = FINANCIAL_CORPUS.intents.find(i => i.id === id);
  if (!item) throw new Error("Unknown editorial ID");
  for (const phrase of phrases) {
    const previous = aliases.get(phrase);
    if (previous && previous.id !== id) throw new Error("Ambiguous editorial paraphrase");
    aliases.set(phrase, item);
  }
}

// Only known editorial phrases, optionally with one greeting and polite request.
// No broad keyword ranking, no arbitrary calculations, no model inference.
const REQUEST = /^(?:por favor[, ]+|(?:poderia|pode|consegue) (?:me )?(?:explicar|dizer|mostrar)(?:\s+sobre)?\s+|(?:gostaria|queria|quero) (?:de )?(?:saber|entender|conhecer)(?:\s+(?:sobre|mais sobre))?\s+|me fale sobre\s+)/;
const GREETING = /^(?:ola|oi|bom dia|boa tarde|boa noite)[, !]+\s*/;
const SUFFIX = /\s*[, ]+por favor$/;

export const FINANCIAL_FALLBACK = "Esta dúvida não está coberta nesta demonstração. Converse com a equipe PatroAI. Não envie informações pessoais nem dados de operações reais.";

export function answerFinancial(input: unknown): FinancialAnswer | null {
  if (typeof input !== "string" || input.length > 160 || input.length < 2) return null;
  // Institutional phrases are intentionally free of numbers except approved aliases
  // like B3 and Éfatà 777. Reject potentially sensitive input before matching.
  if (/[<>@\r\n]/.test(input) || /\d{3,}(?:[-.\s]\d{2,})|\b\d{5,}\b/.test(input)) return null;
  const raw = normalize(input);
  const key = raw.replace(GREETING, "").replace(REQUEST, "").replace(SUFFIX, "").trim();
  const item = aliases.get(raw) ?? aliases.get(key);
  if (!item) return null;
  return Object.freeze({ id: item.id, question: item.question, answer: item.answer, source: item.source_section });
}

export function selectFinancial(id: string): FinancialAnswer | null {
  const item = FINANCIAL_CORPUS.intents.find(i => i.id === id);
  if (!item) return null;
  return Object.freeze({ id: item.id, question: item.question, answer: item.answer, source: item.source_section });
}

export const PUBLIC_FINANCIAL_OPTIONS = FINANCIAL_CORPUS.intents.map(({id, question}) => Object.freeze({id, question}));
