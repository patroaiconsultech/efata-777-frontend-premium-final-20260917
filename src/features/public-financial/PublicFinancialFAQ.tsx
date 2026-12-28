import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { answerFinancial, selectFinancial, PUBLIC_FINANCIAL_OPTIONS, FINANCIAL_FALLBACK, type FinancialAnswer } from "./financialAnswer";
import "./PublicFinancialFAQ.css";

export default function PublicFinancialFAQ() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<FinancialAnswer | null>(null);
  const [attempted, setAttempted] = useState(false);
  function display(result: FinancialAnswer | null) {
    setAnswer(result); setAttempted(true); setQuestion("");
  }
  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    display(answerFinancial(question));
  }
  function reset() { setQuestion(""); setAnswer(null); setAttempted(false); }
  return (
    <main className="financial-faq" id="main-content">
      <Link to="/">Voltar à Éfatà 777</Link>
      <p className="financial-faq__eyebrow">PATROAI · INTELIGÊNCIA FINANCEIRA</p>
      <h1>Assistente institucional financeiro</h1>
      <p>Demonstração de duas frentes: PatroAI Fintech, fintech de originação e estruturação de crédito em desenvolvimento, e Éfatà 777 Financial Intelligence, tecnologia B2B para instituições financeiras.</p>
      <p>Respostas editoriais locais, sem cadastro, sem LLM e sem enviar perguntas a servidores. Não é acesso ao assistente interno da plataforma.</p>
      <p><a href="https://patroai-fintech-demonstracao.danielgraebin.chatgpt.site/?v=R07" target="_blank" rel="noopener noreferrer">Abrir a demonstração financeira com simulador fictício</a></p>
      <section aria-labelledby="financial-faq-questions">
        <h2 id="financial-faq-questions">Escolha uma pergunta</h2>
        <div className="financial-faq__chips">
          {PUBLIC_FINANCIAL_OPTIONS.map(item => <button type="button" key={item.id} onClick={() => display(selectFinancial(item.id))}>{item.question}</button>)}
        </div>
      </section>
      <form onSubmit={ask} className="financial-faq__form" autoComplete="off">
        <label htmlFor="financial-faq-query">Ou escreva uma dúvida institucional</label>
        <p id="financial-faq-privacy">Não informe nome, CPF, documentos, dados de clientes ou valores de operações reais.</p>
        <input id="financial-faq-query" maxLength={160} value={question} onChange={e => setQuestion(e.target.value)}
          autoComplete="off" spellCheck={false} aria-describedby="financial-faq-privacy"
          placeholder="Ex.: Pode me explicar Home Equity?" />
        <button type="submit">Perguntar</button>
        <button type="button" onClick={reset}>Limpar</button>
      </form>
      <article className="financial-faq__answer" aria-live="polite">
        <h2>{answer?.question || "Assistente institucional"}</h2>
        <p>{answer?.answer || (attempted ? FINANCIAL_FALLBACK : "Escolha uma pergunta para iniciar.")}</p>
        {answer ? <small>Fonte: corpus institucional PatroAI R07 · seção {answer.source}</small> : null}
      </article>
      <p>Prévia de laboratório. Não concede ou aprova crédito, não intermedeia operações, não oferece recomendações de investimento nem possui certificação regulatória. Operações reguladas dependem de enquadramento e instituições habilitadas.</p>
    </main>
  );
}
