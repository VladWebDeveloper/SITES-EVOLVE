import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Shell from "@/components/shell";
import { PageRouter } from "@/components/pages";
import {publishedPosts} from "@/lib/server/posts";
import {getGuide} from "@/lib/academy";
import {founderSchema,fashionSchema,journalAuthorSchema,safeJsonLd,personalSeoCopy} from "@/lib/seo-person";
import { isLocale, journal, pathFor, services, works, type Locale, type PublishedPost } from "@/lib/site";
type Params={params:Promise<{locale:string;segments?:string[]}>};
const editorialDescriptions:Record<Locale,Record<string,string>>={
 en:{
  home:"SITES EVOLVE is an independent web development studio in Chișinău. Discover custom websites, online stores, apps, technical SEO and website care.",
  services:"Explore web development, e-commerce, custom apps, AI automation, SEO and ongoing website care. Choose the right digital solution for your business.",
  about:"Learn about SITES EVOLVE, an independent digital studio founded by Vlad Serbușco in Chișinău. Our approach brings together design, technology and business.",
  process:"See how SITES EVOLVE plans, designs, develops, tests and launches websites, and how we approach reviews, future updates and maintenance.",
  pricing:"Understand SITES EVOLVE starting prices, what affects website development costs, and how to plan a realistic project estimate.",
  contact:"Contact SITES EVOLVE in Chișinău for web development, redesign, SEO and website maintenance. Share your business, project goals and requirements."
 },
 ro:{
  home:"SITES EVOLVE este un studio de dezvoltare web din Chișinău. Creăm website-uri, magazine online, aplicații și oferim SEO tehnic și mentenanță.",
  services:"Descoperă serviciile SITES EVOLVE: dezvoltare web, magazine online, aplicații, automatizări AI, SEO și mentenanță pentru afaceri.",
  about:"Află povestea SITES EVOLVE, studio digital independent fondat de Vlad Serbușco la Chișinău, și modul în care îmbinăm designul și tehnologia.",
  process:"Vezi pașii colaborării cu SITES EVOLVE: analiză, design, dezvoltare, testare, lansare și îmbunătățiri ulterioare.",
  pricing:"Află prețurile de pornire pentru website-uri și factorii care influențează costul unui proiect web. Solicită o estimare personalizată.",
  contact:"Contactează SITES EVOLVE din Chișinău pentru website-uri, redesign, SEO și mentenanță. Descrie afacerea și obiectivele proiectului."
 },
 ru:{
  home:"SITES EVOLVE — студия веб-разработки в Кишинёве. Создаём сайты, интернет-магазины, приложения и предлагаем техническое SEO и поддержку.",
  services:"Веб-разработка, интернет-магазины, приложения, автоматизация ИИ, SEO и поддержка сайтов для бизнеса от SITES EVOLVE.",
  about:"Познакомьтесь с SITES EVOLVE — независимой цифровой студией, основанной Владом Сербушко в Кишинёве. Дизайн, технологии и бизнес.",
  process:"Как SITES EVOLVE планирует, проектирует, разрабатывает и запускает сайты. Этапы проверки, поддержки и улучшений.",
  pricing:"Стартовые цены SITES EVOLVE, факторы стоимости веб-разработки и процесс подготовки индивидуальной оценки проекта.",
  contact:"Свяжитесь с SITES EVOLVE в Кишинёве по вопросам создания сайтов, редизайна, SEO и поддержки. Расскажите о задачах бизнеса."
 }
};

const pageDescriptions:Record<Locale,Record<string,string>>={
 "en": {
  "journal": "Read practical website development, SEO and digital business articles from SITES EVOLVE, including project insights and lessons.",
  "quote": "Estimate the budget for a business website or web application. Share your project requirements for a tailored SITES EVOLVE quote.",
  "consultation": "Discuss your website, online store or application with SITES EVOLVE. Book a free consultation to clarify goals, scope and next steps.",
  "privacy": "Read how SITES EVOLVE handles personal data, contact requests and information submitted through its website and client services.",
  "terms": "Review SITES EVOLVE website terms, service conditions and responsibilities before starting a digital project.",
  "builder": "Explore a website layout with the interactive SITES EVOLVE builder simulator and discover how different sections fit together.",
  "demo": "Explore interactive website demonstrations and UI concepts from SITES EVOLVE before planning your own digital project.",
  "academy": "Learn how to plan, launch and maintain a business website with free practical guides on SEO, hosting, security and e-commerce.",
  "audit": "Request a technical SEO audit for your business website. Identify opportunities in indexability, metadata, performance and site structure.",
  "status": "Check the live availability of the SITES EVOLVE platform and review recorded service monitoring samples when available.",
  "privacy-center": "Manage your privacy preferences and find information about data protection and privacy-related requests on SITES EVOLVE.",
  "referrals": "Learn how to recommend SITES EVOLVE to businesses that need website development, redesign or ongoing technical support.",
  "partnerships": "Explore B2B, freelance and white-label web development partnerships with SITES EVOLVE, an independent studio based in Chișinău."
 },
 "ro": {
  "journal": "Citește articole practice despre dezvoltare web, SEO, afaceri digitale și lecții din proiectele SITES EVOLVE.",
  "quote": "Estimează bugetul pentru un site de prezentare, magazin online sau aplicație web și solicită o ofertă adaptată proiectului tău.",
  "consultation": "Programează o consultație gratuită cu SITES EVOLVE pentru a clarifica obiectivele, funcționalitățile și bugetul viitorului website.",
  "privacy": "Află cum SITES EVOLVE gestionează datele personale, cererile de contact și informațiile furnizate prin website și serviciile sale.",
  "terms": "Consultă termenii de utilizare ai SITES EVOLVE și condițiile aplicabile colaborării pentru proiecte digitale.",
  "builder": "Explorează structura unui website cu simulatorul interactiv SITES EVOLVE și descoperă cum se combină diferitele secțiuni.",
  "demo": "Descoperă demonstrații interactive de website-uri și concepte de interfață SITES EVOLVE pentru viitorul tău proiect digital.",
  "academy": "Ghiduri gratuite pentru planificarea și lansarea unui website: SEO, domenii, găzduire, securitate și magazine online.",
  "audit": "Solicită un audit SEO tehnic pentru site-ul afacerii tale și identifică oportunități de îmbunătățire a indexării, vitezei și structurii.",
  "status": "Verifică disponibilitatea platformei SITES EVOLVE și consultă istoricul verificărilor de monitorizare, atunci când este disponibil.",
  "privacy-center": "Gestionează preferințele de confidențialitate și află cum poți solicita informații despre protecția datelor la SITES EVOLVE.",
  "referrals": "Află cum poți recomanda SITES EVOLVE afacerilor care au nevoie de creare website, redesign sau mentenanță tehnică.",
  "partnerships": "Descoperă oportunități de colaborare B2B, freelance și white-label cu SITES EVOLVE, studio independent de dezvoltare web din Chișinău."
 },
 "ru": {
  "journal": "Читайте практические статьи SITES EVOLVE о веб-разработке, SEO, цифровом бизнесе и опыте работы над проектами.",
  "quote": "Оцените бюджет сайта, интернет-магазина или веб-приложения и запросите индивидуальное предложение SITES EVOLVE.",
  "consultation": "Запишитесь на бесплатную консультацию SITES EVOLVE, чтобы обсудить цели, функции и бюджет вашего будущего сайта.",
  "privacy": "Узнайте, как SITES EVOLVE обрабатывает персональные данные, обращения и информацию, предоставленную через сайт и сервисы.",
  "terms": "Ознакомьтесь с условиями использования сайта SITES EVOLVE и правилами сотрудничества по цифровым проектам.",
  "builder": "Изучите структуру будущего сайта в интерактивном симуляторе SITES EVOLVE и узнайте, как сочетаются разные разделы.",
  "demo": "Посмотрите интерактивные демонстрации сайтов и концепции интерфейсов SITES EVOLVE для вашего будущего проекта.",
  "academy": "Бесплатные практические руководства по созданию сайтов, SEO, доменам, хостингу, безопасности и интернет-магазинам.",
  "audit": "Запросите технический SEO-аудит сайта и определите возможности улучшения индексации, скорости и структуры страниц.",
  "status": "Проверьте доступность платформы SITES EVOLVE и историю мониторинга сервиса, когда данные доступны.",
  "privacy-center": "Управляйте настройками конфиденциальности и узнайте, как направить запрос о защите данных в SITES EVOLVE.",
  "referrals": "Узнайте, как рекомендовать SITES EVOLVE компаниям, которым нужны разработка, редизайн или техническая поддержка сайта.",
  "partnerships": "Узнайте о B2B, freelance и white-label сотрудничестве с SITES EVOLVE — независимой студией веб-разработки в Кишинёве."
 }
};
const serviceSeo:Record<Locale,Record<string,[string,string]>>={
 "en": {
  "web-development": [
   "Custom Web Development & Web Design",
   "Custom business websites, booking platforms and web apps from Chișinău, Moldova. Responsive design, integrations, SEO and ongoing support."
  ],
  "ai-automation": [
   "AI Chatbots & Business Automation",
   "Automate repetitive business tasks with AI chatbots, document workflows and API integrations designed around your team's needs."
  ],
  "applications": [
   "Custom Web Apps & Client Portals",
   "Develop custom web applications, internal tools and client portals with authentication, permissions, testing and deployment."
  ],
  "ecommerce": [
   "E-commerce Website Development",
   "Build an online store with a clear product catalogue, responsive storefront, checkout integrations and analytics for your business."
  ],
  "seo-growth": [
   "Technical SEO & Website Performance",
   "Improve website indexability, metadata, site structure and Core Web Vitals with a technical SEO audit and targeted optimization."
  ],
  "care": [
   "Website Maintenance & Support",
   "Keep your website healthy with managed updates, uptime monitoring, security checks, backups and ongoing technical support."
  ],
  "ui-ux-design": [
   "UI/UX Design & Prototyping",
   "Design clear responsive website and app interfaces with UX reviews, wireframes, interactive prototypes and developer handoff."
  ]
 },
 "ro": {
  "web-development": [
   "Creare site-uri web în Chișinău",
   "Creăm site-uri de prezentare, platforme de rezervări și aplicații web în Chișinău, Moldova, cu design responsive, SEO și integrări."
  ],
  "ai-automation": [
   "Chatboți AI și automatizări pentru afaceri",
   "Automatizează sarcinile repetitive cu chatboți AI, fluxuri documentare și integrări API adaptate proceselor afacerii tale."
  ],
  "applications": [
   "Aplicații web și portaluri personalizate",
   "Dezvoltăm aplicații web, portaluri pentru clienți și instrumente interne, cu autentificare, permisiuni, testare și lansare."
  ],
  "ecommerce": [
   "Creare magazine online în Moldova",
   "Dezvoltăm magazine online cu design responsive, catalog de produse, integrări de plată și analiză a conversiilor."
  ],
  "seo-growth": [
   "SEO tehnic și optimizare site în Moldova",
   "Îmbunătățește indexarea, metadatele, structura și viteza website-ului prin audit SEO tehnic și optimizări Core Web Vitals."
  ],
  "care": [
   "Mentenanță și administrare website",
   "Actualizări, monitorizare, verificări de securitate, copii de rezervă și suport tehnic pentru website-ul afacerii tale."
  ],
  "ui-ux-design": [
   "Design UI/UX și prototipuri interactive",
   "Proiectăm interfețe responsive pentru site-uri și aplicații: audit UX, wireframe-uri, prototipuri interactive și predare tehnică."
  ]
 },
 "ru": {
  "web-development": [
   "Создание сайтов в Кишинёве",
   "Разрабатываем корпоративные сайты, системы бронирования и веб-приложения в Молдове с адаптивным дизайном, SEO и интеграциями."
  ],
  "ai-automation": [
   "ИИ-чатботы и автоматизация бизнеса",
   "Автоматизируйте повторяющиеся задачи с помощью ИИ-чатботов, документооборота и API-интеграций под процессы вашей компании."
  ],
  "applications": [
   "Разработка веб-приложений и порталов",
   "Создаём веб-приложения, клиентские порталы и внутренние инструменты с авторизацией, правами доступа, тестированием и запуском."
  ],
  "ecommerce": [
   "Создание интернет-магазинов в Молдове",
   "Разрабатываем интернет-магазины с адаптивной витриной, каталогом товаров, интеграциями оплаты и аналитикой конверсий."
  ],
  "seo-growth": [
   "Техническое SEO и оптимизация сайтов",
   "Улучшайте индексацию, метаданные, структуру и скорость сайта с техническим SEO-аудитом и оптимизацией Core Web Vitals."
  ],
  "care": [
   "Обслуживание и поддержка сайтов",
   "Обновления, мониторинг доступности, проверки безопасности, резервное копирование и техническая поддержка сайта."
  ],
  "ui-ux-design": [
   "UI/UX-дизайн и прототипирование",
   "Проектируем адаптивные интерфейсы сайтов и приложений: UX-аудит, каркасы, интерактивные прототипы и передача разработчикам."
  ]
 }
};
const specialSeo:Record<Locale,Record<string,[string,string]>>={
 "en": {
  "home": [
   "Web Design & SEO in Chișinău, Moldova",
   ""
  ],
  "founder": [
   "Vlad Serbușco — Founder & CEO | SITES EVOLVE",
   "Meet Vlad Serbușco, founder of SITES EVOLVE and independent entrepreneur in Chișinău, Moldova, focused on web development and digital innovation."
  ],
  "fashion-model": [
   "Vlad Serbușco — Fashion Model | SITES EVOLVE",
   "Explore Vlad Serbușco's fashion modelling work, ADI Academy involvement and runway appearances in Romania and Dubai."
  ],
  "work": [
   "Web Design Portfolio | SITES EVOLVE",
   ""
  ]
 },
 "ro": {
  "home": [
   "Creare site-uri și SEO în Chișinău",
   ""
  ],
  "founder": [
   "Vlad Serbușco — Fondator și CEO | SITES EVOLVE",
   "Descoperă-l pe Vlad Serbușco, fondatorul SITES EVOLVE și antreprenor independent din Chișinău, dedicat dezvoltării web și inovației digitale."
  ],
  "fashion-model": [
   "Vlad Serbușco — Model de modă | SITES EVOLVE",
   "Descoperă activitatea de model a lui Vlad Serbușco, colaborarea cu ADI Academy și prezentările de modă din România și Dubai."
  ],
  "work": [
   "Portofoliu web | SITES EVOLVE",
   ""
  ]
 },
 "ru": {
  "home": [
   "Создание сайтов и SEO в Кишинёве",
   ""
  ],
  "founder": [
   "Влад Сербушко — основатель SITES EVOLVE",
   "Влад Сербушко — основатель SITES EVOLVE и независимый предприниматель из Кишинёва, занимающийся веб-разработкой и цифровыми инновациями."
  ],
  "fashion-model": [
   "Влад Сербушко — модель | SITES EVOLVE",
   "Модельная деятельность Влада Сербушко, участие в ADI Academy и модных показах в Румынии и Дубае."
  ],
  "work": [
   "Портфолио сайтов | SITES EVOLVE",
   ""
  ]
 }
};

const sectionNames=new Set(["about","founder","fashion-model","services","work","process","journal","pricing","quote","consultation","contact","privacy","terms","builder","demo","academy","audit","status","privacy-center","referrals","partnerships"]);
function isValid(locale:Locale,segments:string[],posts:PublishedPost[]){if(segments.length===0)return true;const [section,id]=segments;if(!sectionNames.has(section))return false;if(segments.length>2)return false;if(id){if(section==="services")return services[locale].some(s=>s.id===id);if(section==="work")return works[locale].some(w=>w.id===id);if(section==="journal")return journal.some(a=>a.slug===id)||posts.some(p=>p.slug===id);if(section==="academy")return Boolean(getGuide(id));return false;}return true;}
export async function generateMetadata({params}:Params):Promise<Metadata>{const {locale,segments=[]}=await params;if(!isLocale(locale))return {title:"Not found",robots:{index:false}};const posts=segments[0]==="journal"?await publishedPosts(locale):[];if(!isValid(locale,segments,posts))return {title:"Not found",robots:{index:false}};const [section,id]=segments;const s=services[locale].find(x=>x.id===id);const w=works[locale].find(x=>x.id===id);const a=journal.find(x=>x.slug===id);const guide=section==="academy"&&id?getGuide(id):undefined;const post=posts.find(x=>x.slug===id);const titles:Record<string,string>={about:"About our studio",founder:"Vlad Serbușco — Founder",services:"Our services",work:"Selected projects",process:"Our process",pricing:"Pricing & packages",journal:"Journal & insights",quote:"Project estimate",consultation:"Book a consultation",contact:"Contact",privacy:"Privacy",terms:"Terms"};const languageTitles:Record<Locale,Record<string,string>>={
ro:{about:"Despre SITES EVOLVE",founder:"Fondatorul studioului",services:"Dezvoltare website-uri și aplicații",work:"Portofoliu web",process:"Procesul de colaborare",pricing:"Pachete și prețuri",journal:"Articole și noutăți",quote:"Estimator pentru site",consultation:"Consultație gratuită",contact:"Contact SITES EVOLVE",privacy:"Confidențialitate",terms:"Termeni",builder:"Simulator de website",demo:"Demonstrații interactive",academy:"Ghiduri gratuite pentru website-uri",audit:"Audit SEO tehnic gratuit",status:"Status și disponibilitate", "privacy-center":"Centru de confidențialitate",referrals:"Recomandă SITES EVOLVE",partnerships:"Cariere și parteneriate B2B"},
en:{about:"About our studio",founder:"Studio founder",services:"Website and app development",work:"Web design portfolio",process:"Our process",pricing:"Packages & pricing",journal:"Guides and insights",quote:"Website cost estimator",consultation:"Free consultation",contact:"Contact SITES EVOLVE",privacy:"Privacy policy",terms:"Terms",builder:"Website builder simulator",demo:"Interactive website demos",academy:"Free website and SEO guides",audit:"Free technical SEO audit",status:"Platform status", "privacy-center":"Privacy center",referrals:"Refer SITES EVOLVE",partnerships:"Careers & B2B partnerships"},
ru:{about:"О студии",founder:"Основатель студии",services:"Разработка сайтов и приложений",work:"Портфолио сайтов",process:"Как мы работаем",pricing:"Тарифы и цены",journal:"Статьи и советы",quote:"Калькулятор стоимости сайта",consultation:"Бесплатная консультация",contact:"Связаться с SITES EVOLVE",privacy:"Конфиденциальность",terms:"Условия",builder:"Симулятор создания сайта",demo:"Демонстрации сайтов",academy:"Бесплатные руководства по сайтам и SEO",audit:"Бесплатный SEO-аудит",status:"Статус платформы", "privacy-center":"Центр конфиденциальности",referrals:"Рекомендуйте SITES EVOLVE",partnerships:"Карьера и B2B-партнёрство"}
};const title=guide?.meta[locale][0]||post?.title||s?.title||w?.title||a?.title[locale]||(section?languageTitles[locale][section]||titles[section]:locale==="ro"?"Dezvoltare website-uri, aplicații și SEO în Chișinău":locale==="ru"?"Создание сайтов, SEO и разработка приложений": "Web design, custom apps and SEO for businesses");const description=guide?.meta[locale][1]||post?.excerpt||(s?(locale==="ro"?s.title+" în Chișinău și online internațional: "+s.detail:locale==="ru"?s.title+" в Кишинёве и онлайн: "+s.detail:s.title+" in Chișinău and worldwide online: "+s.detail):undefined)||w?.description||a?.excerpt[locale]||(locale==="ro"?"SITES EVOLVE oferă dezvoltare website-uri, magazine online, SEO tehnic, aplicații și automatizări pentru afaceri din Chișinău și internațional.":locale==="ru"?"SITES EVOLVE разрабатывает сайты, магазины, приложения и цифровые решения для бизнеса.":"SITES EVOLVE builds business websites, online stores, software, AI automation and high-performance digital experiences.");const personalTitle=section==="founder"?personalSeoCopy.founderTitle[locale]:section==="fashion-model"?personalSeoCopy.fashionTitle[locale]:section==="work"?(id?`${works[locale].find(w=>w.id===id)?.title||"Project"} — SITES EVOLVE Case Study`:"SITES EVOLVE — Our Work & Web Design Portfolio"):null;const personalDescription=section==="founder"||section==="fashion-model"?personalSeoCopy.about[locale]:section==="work"&&id?works[locale].find(w=>w.id===id)?.description||null:section==="work"?locale==="ro"?"Descoperă toate proiectele SITES EVOLVE și funcționalitățile implementate în fiecare website.":locale==="ru"?"Портфолио SITES EVOLVE: все проекты, дизайн и реализованные функции.":"Explore SITES EVOLVE web projects, their design and implemented features.":null;const internationalService=locale==="en"&&section==="services"&&id==="web-development";
const serviceOverride=section==="services"&&id?serviceSeo[locale][id]:undefined;
const specialOverride=!id?specialSeo[locale][section||"home"]:undefined;
const seoTitle=serviceOverride?.[0]||specialOverride?.[0]||personalTitle||(internationalService?"Custom Website Development, Web Design & Apps":title);
const seoDescription=serviceOverride?.[1]||specialOverride?.[1]||personalDescription||(!id?pageDescriptions[locale][section]:undefined)||((!section||!id)&&editorialDescriptions[locale][section||"home"])||description;const seoImage=section==="founder"?{url:"/vlad-serbusco-founder.webp",width:640,height:800,alt:"Vlad Serbușco — Founder & CEO of SITES EVOLVE, Fashion Model at ADI Academy"}:section==="fashion-model"?{url:"/vlad-serbusco-founder.webp",width:640,height:800,alt:"Vlad Serbușco — Founder & CEO of SITES EVOLVE, Fashion Model at ADI Academy"}:{url:"/opengraph-image.png",width:1200,height:630,alt:"SITES EVOLVE — Digital Studio"};const suffix=segments.join("/");return {title:personalTitle?{absolute:seoTitle}:seoTitle,description:seoDescription,alternates:{canonical:pathFor(locale,suffix),languages:{en:pathFor("en",suffix),ro:pathFor("ro",suffix),ru:pathFor("ru",suffix),...(section==="services"&&id==="web-development"?{"en-US":"/en/markets/us","en-GB":"/en/markets/uk"}:{}),"x-default":pathFor("en",suffix)}},openGraph:{title:seoTitle,description:seoDescription,url:pathFor(locale,suffix),locale:locale==="ro"?"ro_RO":locale==="ru"?"ru_RU":"en_US",images:[seoImage]},twitter:{card:"summary_large_image",images:[seoImage.url]}};}
export default async function Page({params}:Params){const {locale,segments=[]}=await params;if(!isLocale(locale))notFound();const posts=segments[0]==="journal"?await publishedPosts(locale):[];if(!isValid(locale,segments,posts))notFound();const article=segments[0]==="journal"&&segments[1]?journal.find(a=>a.slug===segments[1]):undefined;const ld=segments[0]==="founder"?founderSchema(locale):segments[0]==="fashion-model"?fashionSchema(locale):article?journalAuthorSchema(locale,article):null;return <>{ld&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(ld)}}/>}<Shell locale={locale}><PageRouter locale={locale} segments={segments} posts={posts}/></Shell></>;}
