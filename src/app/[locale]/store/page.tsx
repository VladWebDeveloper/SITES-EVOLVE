import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/shell";
import { isLocale } from "@/lib/site";

const copy = {
 en:{heading:"Build smarter. Work with clarity.",eyebrow:"DIGITAL STORE / PREVIEW",intro:"Original business tools for freelancers, agencies and small teams. One-time purchases, without required subscriptions.",collection:"The essentials",details:"What's included",status:"Catalog preview. Checkout is not active. Proposed prices in USD.",unavailable:"Not available for purchase yet",labels:["OPERATIONS","FINANCE","DELIVERY","AUTOMATION","COMPLETE SYSTEM"],titles:["Freelancer CRM Dashboard","Website Pricing Calculator","Client Onboarding Kit","AI Business Automation Kit","Ultimate Agency Business Bundle"],descriptions:["Offline HTML CRM with pipeline, search, follow-up tracking and CSV/JSON export.","Offline HTML calculator for estimated costs, contingency and target gross margin.","Eight editable Markdown and CSV templates for discovery, scope, kickoff and handover.","Eight agent role mandates, approval matrix and scorecard. Requires your own AI platform; agents are not included.","All four products in one organized ZIP package."],faq:"Before you buy",answer:"Payment, delivery, seller verification and refund terms must be confirmed before sales open. The AI kit contains instructions, not an active AI service."},
 ro:{heading:"Construiește inteligent. Lucrează organizat.",eyebrow:"MAGAZIN DIGITAL / PREVIZUALIZARE",intro:"Instrumente originale pentru freelanceri, agenții și echipe mici. Plată unică, fără abonament obligatoriu.",collection:"Colecția esențială",details:"Ce include",status:"Previzualizare catalog. Plățile sunt inactive. Prețuri propuse în USD.",unavailable:"Indisponibil pentru achiziție momentan",labels:["OPERAȚIUNI","FINANȚE","LIVRARE","AUTOMATIZARE","SISTEM COMPLET"],titles:["CRM pentru freelanceri","Calculator de preț pentru website","Kit de onboarding pentru clienți","Kit de automatizare AI","Pachet complet pentru agenții"],descriptions:["CRM HTML offline cu pipeline, căutare, urmărirea clienților și export CSV/JSON.","Calculator HTML offline pentru costuri, rezervă și marjă brută țintă.","Opt șabloane editabile Markdown și CSV pentru analiză, scope, kickoff și predare.","Opt mandate AI, matrice de aprobare și scor. Necesită propria platformă AI; agenții nu sunt incluși.","Toate cele patru produse într-un pachet ZIP organizat."],faq:"Înainte de achiziție",answer:"Plățile, livrarea, verificarea vânzătorului și condițiile de rambursare trebuie confirmate înainte de lansare. Kitul AI conține instrucțiuni, nu un serviciu AI activ."},
 ru:{heading:"Работайте умнее. Управляйте яснее.",eyebrow:"ЦИФРОВОЙ МАГАЗИН / ПРЕДПРОСМОТР",intro:"Оригинальные инструменты для фрилансеров, агентств и небольших команд. Разовая покупка без обязательной подписки.",collection:"Основная коллекция",details:"Что входит",status:"Предпросмотр каталога. Оплата недоступна. Предлагаемые цены в USD.",unavailable:"Пока недоступно для покупки",labels:["ОПЕРАЦИИ","ФИНАНСЫ","ПРОЕКТЫ","АВТОМАТИЗАЦИЯ","ПОЛНЫЙ НАБОР"],titles:["CRM для фрилансеров","Калькулятор стоимости сайта","Комплект для работы с клиентами","Комплект AI-автоматизации","Полный комплект для агентства"],descriptions:["Офлайн CRM в HTML: сделки, поиск, задачи, экспорт CSV/JSON.","Офлайн HTML-калькулятор затрат, резерва и целевой маржи.","Восемь редактируемых шаблонов Markdown и CSV для брифа, запуска и передачи проекта.","Восемь ролей AI, матрица согласований и метрики. Требуется собственная AI-платформа; агенты не включены.","Все четыре инструмента в одном ZIP-комплекте."],faq:"Перед покупкой",answer:"До запуска нужно подтвердить платежи, доставку, проверку продавца и условия возврата. AI-комплект содержит инструкции, а не действующий сервис."}
} as const;
const prices = [9,12,19,29,49] as const;
const marks = ["CRM","EUR","01—08","AI","ALL"] as const;
type Params = {params:Promise<{locale:string}>};
export async function generateMetadata({params}:Params):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {robots:{index:false,follow:false}};
 return {title:copy[locale].eyebrow,description:copy[locale].intro,robots:{index:false,follow:false}};
}
export default async function StorePreview({params}:Params){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 const t=copy[locale];
 return <Shell locale={locale}><div className="evstore"><style>{`
.evstore{background:#0b0e16;color:#f0f3ff;padding:clamp(45px,7vw,96px) 20px 80px;line-height:1.55}
.evstore *{box-sizing:border-box}.evstore-inner{max-width:1150px;margin:auto}
.evstore-hero{display:grid;grid-template-columns:1.2fr .8fr;align-items:center;gap:44px;padding-bottom:64px;border-bottom:1px solid #2a3447}
.evstore-kicker{font-size:11px;letter-spacing:.18em;color:#b3b7ff;font-weight:750}
.evstore h1{font-size:clamp(40px,6vw,78px);line-height:1.02;letter-spacing:-.05em;margin:20px 0}
.evstore h2{font-size:clamp(30px,4vw,46px);letter-spacing:-.04em;margin:10px 0 24px}
.evstore p{color:#a7b3cc;max-width:620px}
.evstore-art{min-height:260px;background:radial-gradient(ellipse at center,#34416c,#121824 75%);border:1px solid #2a3447;border-radius:20px;display:grid;place-items:center;padding:25px}
.evstore-art svg{max-width:100%;height:auto}
.evstore-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.evstore-card{border:1px solid #2a3447;border-radius:16px;background:#121824;overflow:hidden;display:flex;flex-direction:column}
.evstore-visual{aspect-ratio:1.65;display:grid;place-items:center;background:radial-gradient(ellipse at center,#34416c,#171d31);font-weight:800;font-size:clamp(22px,4vw,46px);letter-spacing:.1em;color:#c5ccff}
.evstore-detail{padding:21px;display:flex;flex-direction:column;flex:1}
.evstore-detail h3{font-size:21px;line-height:1.2;margin:8px 0}
.evstore-detail p{font-size:14px;flex:1}
.evstore-price{font-size:25px;font-weight:750}
.evstore-disabled{background:#1d2536;color:#a7b3cc;border:1px solid #2a3447;border-radius:8px;padding:10px;margin-top:12px;text-align:center;font:inherit;cursor:not-allowed}
.evstore-note{border:1px solid #2a3447;background:#121824;border-radius:12px;padding:18px;margin-top:32px}
.evstore-section{padding-top:50px}
@media(max-width:800px){.evstore-hero{grid-template-columns:1fr;gap:24px}.evstore-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:520px){.evstore-grid{grid-template-columns:1fr}.evstore{padding-inline:16px}.evstore-art{min-height:210px}}
`}</style><div className="evstore-inner"><section className="evstore-hero"><div><span className="evstore-kicker">{t.eyebrow}</span><h1>{t.heading}</h1><p>{t.intro}</p><p>{t.status}</p></div><div className="evstore-art"><svg viewBox="0 0 400 260" aria-hidden="true"><rect x="25" y="25" width="350" height="210" rx="15" fill="#141a2e" stroke="#7787bd"/><rect x="43" y="43" width="314" height="23" rx="4" fill="#252e4a"/>{[0,1,2].map(i=><rect key={i} x={43+i*107} y="82" width="94" height="48" rx="6" fill={i===0?"#3b497f":"#30395c"}/>)}<path d="M53 207l52-24 52 12 52-37 52 15 80-40" fill="none" stroke="#b5b8ff" strokeWidth="4" strokeLinecap="round"/></svg></div></section><section className="evstore-section"><span className="evstore-kicker">01 / SITES EVOLVE</span><h2>{t.collection}</h2><div className="evstore-grid">{t.titles.map((title,i)=><article className="evstore-card" key={title}><div className="evstore-visual" aria-hidden="true">{marks[i]}</div><div className="evstore-detail"><span className="evstore-kicker">{t.labels[i]}</span><h3>{title}</h3><p>{t.descriptions[i]}</p><span className="evstore-price">${prices[i]}</span><button type="button" disabled className="evstore-disabled">{t.unavailable}</button></div></article>)}</div></section><section className="evstore-note"><h2>{t.faq}</h2><p>{t.answer}</p></section></div></div></Shell>;
}
