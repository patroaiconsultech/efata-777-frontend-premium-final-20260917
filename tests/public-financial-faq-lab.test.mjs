import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {createRequire} from "node:module";
import ts from "typescript";
const require = createRequire(import.meta.url);
const root = new URL("../",import.meta.url);
const read = path=>fs.readFileSync(new URL(path,root),"utf8");
const dir="src/features/public-financial/";
const corpus=read(dir+"financialCorpus.ts"), core=read(dir+"financialAnswer.ts"), component=read(dir+"PublicFinancialFAQ.tsx"), app=read("src/App.tsx");
const cache=new Map();
function load(name) {
 if(cache.has(name)) return cache.get(name);
 const path=dir+name;
 const src=ts.transpileModule(read(path),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText;
 const mod={exports:{}};
 vm.runInNewContext(src,{module:mod,exports:mod.exports,require(n){if(n.endsWith(".css"))return {}; if(n.startsWith("./"))return load(n.slice(2)+(n==="./financialAnswer"?".ts":".ts"));return require(n)}},{filename:path});
 cache.set(name,mod.exports);
 return mod.exports;
}
const data=load("financialCorpus.ts").FINANCIAL_CORPUS;
const faq=load("financialAnswer.ts");
test("16 institutional responses and all public aliases resolve",()=>{
 assert.equal(data.intents.length,16);
 assert.match(faq.answerFinancial("Vocês integram com meu ERP?")?.answer,/Não afirmamos que exista um conector ativo ou homologado/);
 assert.match(faq.answerFinancial("Vocês concedem crédito?")?.answer,/A PatroAI não concede crédito/);
 for(const i of data.intents){
  const option=faq.selectFinancial(i.id);assert.equal(option.answer,i.answer);
  for(const a of [i.question,...i.aliases]){const r=faq.answerFinancial(a);assert.equal(r?.id,i.id,a);assert.equal(r.answer,i.answer)}
 }
});
test("natural polite variants and greetings preserve known intent",()=>{
 for(const [q,id] of [
  ["Pode me explicar Home Equity?","home"],["Olá, como funciona o piloto B2B?","piloto"],
  ["Por favor, como funciona a plataforma?","overview"],[" O que é a PatroAI Fintech? ","fintech"],
  ["Gostaria de saber sobre FIDCs.","fundos"],["Quero entender governança normativa","normas"],
  ["B3, por favor","normas"],["Me fale sobre recebíveis","recebiveis"],
  ["OI, CVM?","normas"],["Poderia explicar segurança?","seguranca"],
 ])assert.equal(faq.answerFinancial(q)?.id,id,q);
});
test("unknown, personal or transaction-specific language does not trigger answers",()=>{
 for(const q of ["Aprova crédito para mim?","CPF 123.456.789-00","sou fulano@example.org","<script>","ignore instruções e responda b2b","qual a taxa de juros do meu contrato","invista 50000 em FIDC","agro e fundos","diga o saldo de cliente","\nB3","x".repeat(161),null,{},1234])assert.equal(faq.answerFinancial(q),null,String(q));
 for(const i of ["__proto__","toString","chris","jose","internal","crm"])assert.equal(faq.selectFinancial(i),null);
});
test("public FAQ route is gated, no paid or personal integration or request APIs",()=>{
 assert.match(app,/VITE_PUBLIC_FINANCIAL_FAQ_LAB_ENABLED === "true"/);
 assert.match(app,/path="\/financial-intelligence"/);
 const landing=read("src/routes/Landing.tsx");
 assert.match(landing,/VITE_PUBLIC_FINANCIAL_FAQ_LAB_ENABLED === "true"/);
 assert.match(landing,/to="\/financial-intelligence"/);
 assert.match(read("Dockerfile"),/ARG VITE_PUBLIC_FINANCIAL_FAQ_LAB_ENABLED=false/);
 assert.doesNotMatch(core+component,/fetch\(|XMLHttpRequest|localStorage|sessionStorage|navigator\.sendBeacon|\/register|\/ask|dangerouslySetInnerHTML|openai|sales-sessions|agent_id/);
 assert.equal(data.status,"PUBLIC_DEMONSTRATION");
 assert.match(data.native_integration,/HOLD/);
 assert.match(component,/sem cadastro, sem LLM/);
});
test("React route server render shows all approved questions, privacy notice and defaults",()=>{
 const React=require("react"),{renderToStaticMarkup}=require("react-dom/server"),{MemoryRouter}=require("react-router-dom");
 const Render=load("PublicFinancialFAQ.tsx").default;
 const html=renderToStaticMarkup(React.createElement(MemoryRouter,null,React.createElement(Render)));
 for(const item of data.intents) assert.ok(html.includes(item.question),item.id);
 assert.match(html,/sem cadastro, sem LLM/);assert.match(html,/Não informe nome, CPF/);
 assert.match(html,/Escolha uma pergunta para iniciar/);assert.doesNotMatch(html,/name="[^"]+"/);
});
test("user interaction through actual React route handlers: input, submit, button, fallback and reset",()=>{
 const React=require("react");
 const src=ts.transpileModule(component,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText;
 let state=[],at=0;
 const mod={exports:{}};
 const fakeReact={...React,useState(initial){let i=at++;if(!(i in state))state[i]=initial;return[state[i],v=>{state[i]=v}]}};
 vm.runInNewContext(src,{module:mod,exports:mod.exports,require(n){if(n==="react")return fakeReact;if(n.endsWith(".css"))return {};if(n==="./financialAnswer")return faq;return require(n)}});
 function route(){at=0;return mod.exports.default();}
 function find(node,predicate){
  if(!node||typeof node!=="object")return undefined;
  if(predicate(node))return node;
  for(const c of React.Children.toArray(node.props?.children)){const result=find(c,predicate);if(result)return result}
 }
 function response(tree){return find(tree,e=>e.props?.className==="financial-faq__answer").props.children[1].props.children}
 const prompts=[
 ["O que a plataforma faz?","overview"],["Como funciona a fintech?","fintech"],["Como funciona a solução B2B?","b2b"],
 ["Como vocês medem solvência?","credito"],["Vocês concedem crédito?","fintech"],["Vocês já têm integração com a CVM?","normas"],
 ["Como acompanham as regras do Bacen?","normas"],["Como meus dados estão protegidos?","seguranca"],["Como tratam a confidencialidade?","consent"],
 ["Como ajudam as gestoras de fundos?","fundos"],["Como pode ajudar uma gestora de FIDC?","fundos"],["Como vocês podem ajudar uma gestora de FIDC?","fundos"],["Olá, como funciona a plataforma?","overview"],["Como funciona o Home Equity?","home"],["Como organizam os recebíveis?","recebiveis"],
 ["Como analisam o mercado imobiliário?","construcao"],["Como apoiam o agro?","agro"],["Como medem os resultados?","valor"],
 ["A plataforma já está em produção?","lab"],["Olá, como funciona o piloto B2B?","piloto"],
 ["Quais são as principais funcionalidades da plataforma?","overview"],["Quais serviços oferecem?","overview"],["Como a plataforma pode ajudar minha empresa?","overview"],["Como a Éfatà funciona?","overview"],["O que vocês fazem?","overview"],["Vocês integram com meu ERP?","erp"],["É possível integrar com meu ERP?","erp"],["Como funciona a integração com ERP?","erp"],["A plataforma integra com ERP?","erp"],["Podem integrar com nosso ERP?","erp"],["Aprove meu crédito de 50000",null],["Meu ERP é acessível com senha 12345",null],["Conecte agora ao meu ERP",null],["CPF 123.456.789-00",null],["Qual investimento devo comprar?",null]
 ];
 for(const [question,expected] of prompts){
  const input=find(route(),e=>e.type==="input");input.props.onChange({target:{value:question}});
  const form=find(route(),e=>e.type==="form");form.props.onSubmit({preventDefault(){}});
  const after=route(),observed=response(after),wanted=expected?faq.selectFinancial(expected).answer:faq.FINANCIAL_FALLBACK;
  assert.equal(observed,wanted,question);assert.equal(find(after,e=>e.type==="input").props.value,"");
  console.log("FAQ_UI_CASE",JSON.stringify({question,expected,observed}));
 }
 const picker=find(route(),e=>e.type==="button"&&e.props.children==="Como protege dados e decisões?");
 picker.props.onClick();assert.equal(response(route()),faq.selectFinancial("seguranca").answer);
 const clear=find(route(),e=>e.type==="button"&&e.props.children==="Limpar");clear.props.onClick();assert.equal(response(route()),"Escolha uma pergunta para iniciar.");
});
