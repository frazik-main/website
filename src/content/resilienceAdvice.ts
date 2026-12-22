import type { Locale } from "./site";

export type ResilienceProfile =
  | "admin"
  | "finance"
  | "legal"
  | "content"
  | "sales"
  | "tech"
  | "security"
  | "management"
  | "education"
  | "logistics"
  | "aviation";

export const resilienceThreshold = 60;

export const resilienceProfileByProfession: Record<string, ResilienceProfile> = {
  "asistentka": "admin",
  "administrativny-pracovnik": "admin",
  "mzdovy-uctovnik": "finance",
  "uctovnik": "finance",
  "fakturant": "finance",
  "pravny-asistent": "legal",
  "copywriter": "content",
  "obsahovy-tvorca": "content",
  "prekladatel": "content",
  "telemarketing": "sales",
  "data-analytik": "tech",
  "zakaznicka-podpora": "sales",
  "dauovy-poradca": "finance",
  "auditor": "finance",
  "social-media-manazer": "content",
  "advokatsky-koncipient": "legal",
  "seo-specialista": "content",
  "statistik": "tech",
  "financny-analytik": "finance",
  "colny-deklarant": "admin",
  "datovy-operator": "admin",
  "ppc-specialista": "content",
  "personalista": "management",
  "bankovy-uradnik": "admin",
  "web-developer": "tech",
  "marketingovy-specialista": "content",
  "datovy-vedec": "tech",
  "rozpoctar": "finance",
  "programator": "tech",
  "it-tester": "tech",
  "danovy-kontrolor": "finance",
  "it-podpora": "tech",
  "novinar": "content",
  "mobilny-vyvojar": "tech",
  "grafik": "content",
  "uverovy-specialista": "finance",
  "pr-specialista": "content",
  "manazer-eshopu": "sales",
  "bezpecnostny-analytik": "security",
  "qa-automatizator": "tech",
  "inzinier-strojoveho-ucenia": "tech",
  "devops-inzinier": "tech",
  "administrativny-manazer": "management",
  "ai-developer": "tech",
  "erp-konzultant": "tech",
  "specialista-kyberbezpecnosti": "security",
  "pravnik": "legal",
  "exekutor": "legal",
  "marketingovy-manazer": "management",
  "it-administrator": "tech",
  "databazovy-administrator": "tech",
  "personalny-manazer": "management",
  "letecky-dispecer": "aviation",
  "kategoriovy-manazer": "sales",
  "bezpecnostny-inzinier": "security",
  "knihovnik": "education",
  "cloud-architekt": "tech",
  "eticky-hacker": "security",
  "systemovy-administrator": "tech",
  "produktovy-manazer": "tech",
  "financny-riaditel": "management",
  "vedecky-pracovnik": "education",
  "ux-ui-dizajner": "tech",
  "nakupca": "sales",
  "manazer-predaja": "sales",
  "projektovy-manazer": "management",
  "brand-manazer": "content",
  "obchodny-zastupca": "sales",
  "archivar": "education",
  "riaditel-it": "management",
  "bankovy-poradca": "finance",
  "manazer-klucovych-zakaznikov": "sales",
  "recepcny": "admin",
  "logistik": "logistics",
  "strihac-videa": "content",
  "notar": "legal",
  "embedded-vyvojar": "tech",
  "agile-kouc": "management",
  "event-manazer": "content",
  "moderator": "content",
  "ilustrator": "content",
  "spediter": "logistics",
  "poistovaci-agent": "sales",
  "prevadzkovy-manazer": "management",
  "ciso": "security",
  "vysokoskolsky-ucitel": "education",
  "obchodny-riaditel": "sales",
  "lektor-jazykov": "education",
  "skolitel": "education",
  "dispecer": "logistics",
};

interface ResilienceLabels {
  kicker: string;
  title: string;
  focus: string;
  training: string;
  leverage: string;
  pivot: string;
}

interface ResilienceProfileText {
  focus: string;
  training: string;
  leverage: string;
}

const labels: Record<Locale, ResilienceLabels> = {
  sk: {
    kicker: "Odporúčanie pre ohrozené profesie",
    title: "Ako zvýšiť odolnosť na trhu práce",
    focus: "Zamerajte sa na",
    training: "Školte sa v",
    leverage: "Najväčší zmysel má",
    pivot: "Kam smerovať a na čo sa preskoliť",
  },
  en: {
    kicker: "Advice for exposed professions",
    title: "How to become more resilient on the labour market",
    focus: "Focus on",
    training: "Train in",
    leverage: "Highest leverage move",
    pivot: "Where to move and what to reskill into",
  },
  sr: {
    kicker: "Savet za izložene profesije",
    title: "Kako povećati otpornost na tržištu rada",
    focus: "Fokusirajte se na",
    training: "Obucite se u",
    leverage: "Najveći efekat ima",
    pivot: "Kuda se usmeriti i na šta se prekvalifikovati",
  },
};

const profiles: Record<Locale, Record<ResilienceProfile, ResilienceProfileText>> = {
  sk: {
    admin: {
      focus: "zvládanie výnimiek, kontrolu kvality a vlastníctvo celého procesu namiesto manuálneho prepisovania údajov",
      training: "AI nástroje na prácu s dokumentmi a tabuľkami, automatizácia procesov (Power Automate, Power BI), základy SQL a procesné mapovanie",
      leverage: "staňte sa človekom, ktorý automatizovaný proces navrhuje, kontroluje a ručí za jeho výsledok",
    },
    finance: {
      focus: "interpretáciu čísel, vnútorné kontroly, riadenie rizík a poradenstvo pre klienta",
      training: "AI a reporting nástroje (Power BI, SQL), aktuálna daňová a účtovná legislatíva, špecializácia na audit, dane alebo kontroling",
      leverage: "presuňte sa od prípravy podkladov k ich vysvetľovaniu, rozhodovaniu a zodpovednosti za výsledok",
    },
    legal: {
      focus: "zložité prípady, vyjednávanie, procesnú stratégiu a vzťah s klientom",
      training: "AI nástroje na rešerš a tvorbu dokumentov, zmluvné a procesné právo, rétorika a špecializácia na výnosnú oblasť",
      leverage: "nahraďte rutinné písanie vlastným úsudkom, vyjednávaním a zastupovaním klienta",
    },
    content: {
      focus: "stratégiu, originálne nápady, distribúciu a vzťah s publikom či klientom",
      training: "generatívne AI nástroje vo vlastnom workflow, dátová analytika, video a multimédiá, copywriting s dôrazom na výsledok",
      leverage: "nechajte AI robiť produkciu a predávajte víziu, koncept a merateľný výsledok",
    },
    sales: {
      focus: "komplexných zákazníkov, vyjednávanie, dlhodobé vzťahy a riešenie výnimiek",
      training: "CRM a dátová analytika, AI asistenti pre obchod, vyjednávacie techniky a cudzie jazyky",
      leverage: "posuňte sa od rutinného obvolávania ku konzultačnému predaju a správe kľúčových zákazníkov",
    },
    tech: {
      focus: "architektúru, bezpečnosť, produktové rozhodovanie a komunikáciu so stakeholdermi",
      training: "AI párové programovanie a agenti, cloud a bezpečnostné certifikácie, system design a hlbšia doménová expertíza",
      leverage: "vlastníte návrh a výsledok celého systému, nielen jednotlivé tikety alebo úlohy",
    },
    security: {
      focus: "rizikové rozhodovanie, bezpečnostnú architektúru, zvládanie incidentov a komunikáciu s biznisom",
      training: "AI nástroje na detekciu a triage, cloud security (AWS), threat modeling, regulácia a súlad",
      leverage: "buďte ten, kto riadi riziko a rozhoduje v kríze, kým AI triedi alerty a píše reporty",
    },
    management: {
      focus: "vedenie ľudí, stratégiu, rozhodovanie a zmenu procesov",
      training: "dátová gramotnosť, AI nástroje pre riadenie a reporting, koučing a change management",
      leverage: "administratívu a analýzu prenechajte AI a investujte do ľudí, vzťahov a zodpovednosti",
    },
    education: {
      focus: "mentoring, facilitáciu, hodnotenie a vzťah so študentmi či publikom",
      training: "AI nástroje na prípravu materiálov, dátová analytika, online výučba a verejné vystupovanie",
      leverage: "energiu z prípravy obsahu presuňte na interakciu, koučovanie a overovanie kvality",
    },
    logistics: {
      focus: "krízové situácie, výnimky a koordináciu viacerých strán",
      training: "optimalizačné a AI nástroje, dátová analytika, vyjednávanie s partnermi a cudzie jazyky",
      leverage: "zamerajte sa na riešenie komplikácií a vzťahy s partnermi, rutinné plánovanie prenechajte systému",
    },
    aviation: {
      focus: "bezpečnosť, rozhodovanie v reálnom čase a zodpovednosť za prevádzku",
      training: "automatizované letové a dispečerské systémy, krízové postupy, regulácia a ľudské faktory",
      leverage: "buďte odborníkom na dohľad nad automatizáciou a krízové rozhodnutia, ktoré AI neprevezme",
    },
  },
  en: {
    admin: {
      focus: "handling exceptions, quality control and owning the whole process instead of manually rekeying data",
      training: "AI tools for documents and spreadsheets, process automation (Power Automate, Power BI), SQL basics and process mapping",
      leverage: "become the person who designs, checks and takes responsibility for the automated process",
    },
    finance: {
      focus: "interpreting numbers, internal controls, risk management and advising clients",
      training: "AI and reporting tools (Power BI, SQL), current tax and accounting legislation, a specialisation in audit, tax or controlling",
      leverage: "move from preparing the numbers to explaining them, making decisions and owning the outcome",
    },
    legal: {
      focus: "complex cases, negotiation, procedural strategy and client relationships",
      training: "AI tools for research and document drafting, contract and procedural law, advocacy and a profitable specialisation",
      leverage: "replace routine drafting with your own judgement, negotiation and client representation",
    },
    content: {
      focus: "strategy, original ideas, distribution and the relationship with your audience or client",
      training: "generative AI tools in your own workflow, data analytics, video and multimedia, results driven copywriting",
      leverage: "let AI handle production and sell the vision, concept and measurable outcome",
    },
    sales: {
      focus: "complex customers, negotiation, long term relationships and resolving exceptions",
      training: "CRM and data analytics, AI sales assistants, negotiation techniques and foreign languages",
      leverage: "move from routine outreach to consultative selling and key account management",
    },
    tech: {
      focus: "architecture, security, product decisions and communication with stakeholders",
      training: "AI pair programming and agents, cloud and security certifications, system design and deeper domain expertise",
      leverage: "own the design and outcome of the whole system, not just individual tickets or tasks",
    },
    security: {
      focus: "risk decisions, security architecture, incident handling and communication with the business",
      training: "AI tools for detection and triage, cloud security (AWS), threat modeling, regulation and compliance",
      leverage: "be the person who manages risk and decides in a crisis while AI sorts alerts and writes reports",
    },
    management: {
      focus: "leading people, strategy, decision making and process change",
      training: "data literacy, AI tools for management and reporting, coaching and change management",
      leverage: "leave administration and analysis to AI and invest in people, relationships and accountability",
    },
    education: {
      focus: "mentoring, facilitation, assessment and the relationship with students or your audience",
      training: "AI tools for preparing materials, data analytics, online teaching and public speaking",
      leverage: "shift energy from content preparation to interaction, coaching and quality assurance",
    },
    logistics: {
      focus: "crisis situations, exceptions and coordinating multiple parties",
      training: "optimisation and AI tools, data analytics, negotiation with partners and foreign languages",
      leverage: "focus on resolving complications and partner relationships while routine planning is left to the system",
    },
    aviation: {
      focus: "safety, real time decision making and operational responsibility",
      training: "automated flight and dispatch systems, emergency procedures, regulation and human factors",
      leverage: "become the expert in automation oversight and crisis decisions that AI will not take over",
    },
  },
  sr: {
    admin: {
      focus: "rešavanje izuzetaka, kontrolu kvaliteta i vlasništvo nad celim procesom umesto ručnog prepisivanja podataka",
      training: "AI alate za dokumente i tabele, automatizaciju procesa (Power Automate, Power BI), osnove SQL-a i mapiranje procesa",
      leverage: "postanite osoba koja osmišljava, kontroliše i odgovara za automatizovani proces",
    },
    finance: {
      focus: "tumačenje brojeva, interne kontrole, upravljanje rizikom i savetovanje klijenata",
      training: "AI i reporting alate (Power BI, SQL), aktuelno poresko i računovodstveno zakonodavstvo, specijalizaciju za reviziju, poreze ili kontroling",
      leverage: "pređite sa pripreme podataka na njihovo objašnjavanje, odlučivanje i odgovornost za rezultat",
    },
    legal: {
      focus: "složene predmete, pregovaranje, procesnu strategiju i odnos sa klijentom",
      training: "AI alate za pravna istraživanja i sastavljanje dokumenata, ugovorno i procesno pravo, retoriku i unosnu specijalizaciju",
      leverage: "zamenite rutinsko pisanje sopstvenom procenom, pregovaranjem i zastupanjem klijenta",
    },
    content: {
      focus: "strategiju, originalne ideje, distribuciju i odnos sa publikom ili klijentom",
      training: "generativne AI alate u svom toku rada, analitiku podataka, video i multimediju, copywriting usmeren na rezultat",
      leverage: "prepustite produkciju AI-ju, a prodajte viziju, koncept i merljiv rezultat",
    },
    sales: {
      focus: "kompleksne klijente, pregovaranje, dugoročne odnose i rešavanje izuzetaka",
      training: "CRM i analitiku podataka, AI asistente za prodaju, tehnike pregovaranja i strane jezike",
      leverage: "pređite od rutinskog kontaktiranja ka konsultativnoj prodaji i upravljanju ključnim klijentima",
    },
    tech: {
      focus: "arhitekturu, bezbednost, produktne odluke i komunikaciju sa zainteresovanim stranama",
      training: "AI programiranje u paru i agente, cloud i bezbednosne sertifikate, system design i dublju domensku ekspertizu",
      leverage: "vlasništvo nad dizajnom i rezultatom celog sistema, ne samo pojedinačnih zadataka",
    },
    security: {
      focus: "odluke o riziku, bezbednosnu arhitekturu, upravljanje incidentima i komunikaciju sa biznisom",
      training: "AI alate za detekciju i trijažu, cloud security (AWS), threat modeling, regulativu i usklađenost",
      leverage: "budite osoba koja upravlja rizikom i odlučuje u krizi, dok AI sortira alarme i piše izveštaje",
    },
    management: {
      focus: "vođenje ljudi, strategiju, odlučivanje i promenu procesa",
      training: "podatkovnu pismenost, AI alate za upravljanje i izveštavanje, coaching i change management",
      leverage: "administraciju i analizu prepustite AI-ju, a uložite u ljude, odnose i odgovornost",
    },
    education: {
      focus: "mentorstvo, facilitaciju, ocenjivanje i odnos sa učenicima ili publikom",
      training: "AI alate za pripremu materijala, analitiku podataka, online nastavu i javni nastup",
      leverage: "energiju sa pripreme sadržaja preusmerite na interakciju, coaching i kontrolu kvaliteta",
    },
    logistics: {
      focus: "krizne situacije, izuzetke i koordinaciju više strana",
      training: "optimizacione i AI alate, analitiku podataka, pregovaranje sa partnerima i strane jezike",
      leverage: "fokusirajte se na rešavanje komplikacija i odnose sa partnerima, rutinsko planiranje prepustite sistemu",
    },
    aviation: {
      focus: "bezbednost, odlučivanje u realnom vremenu i odgovornost za operacije",
      training: "automatizovane sisteme letenja i dispečinga, krizne procedure, regulativu i ljudske faktore",
      leverage: "postanite stručnjak za nadzor automatizacije i krizne odluke koje AI neće preuzeti",
    },
  },
};

const pivots: Record<Locale, Record<ResilienceProfile, string>> = {
  sk: {
    admin: "Procesný špecialista, analytik prevádzkových dát alebo asistent projektového manažéra; pri záujme o IT tester softvéru, dátový analytik alebo správca nástrojov (Power Platform, ERP).",
    finance: "Kontrolór alebo interný audítor, finančný analytik v controllingu, dátový analytik v finance alebo daňový poradca; ďalej certifikácia ACCA, CIA alebo daňové poradenstvo.",
    legal: "Právnik s úzkou špecializáciou (IT a IP, compliance, M&A), mediátor, zmluvný alebo compliance špecialista; alternatíva je právna technológia a správa zmlúv.",
    content: "Content stratég, brand manažér, marketingový analytik alebo produktový marketér; technickejší smer je UX obsah, video s AI pipeline alebo performance marketing.",
    sales: "Správca kľúčových zákazníkov, obchodný alebo rozvojový manažér, produktový špecialista či nákupca; pomôže kurz vyjednávania a cudzí jazyk.",
    tech: "Senior vývojár, softvérový alebo cloud architekt, bezpečnostný inžinier, ML/AI inžinier alebo technický produktový manažér; alternatíva je rola tech leada alebo konzultanta.",
    security: "Bezpečnostný architekt, cloud security alebo AppSec inžinier, vedúci incident response alebo CISO; smerom k riadeniu rizika a súladu (GRC).",
    management: "Prevádzkový alebo obchodný riaditeľ, vlastník procesu či konzultant pre zmenu; pri záujme o dáta produktový alebo projektový manažér s dátovou expertízou.",
    education: "Edukačný dizajnér, tvorca kurzov, mentor alebo kouč, špecialista na vzdelávanie dospelých či online vzdelávanie; alternatíva je rozvoj ľudí v HR.",
    logistics: "Disponent alebo špeditér s medzinárodnou agendou, dispečer, špecialista na dodávateľský reťazec alebo controlling logistiky; doplniť analytiku a prácu s TMS/ERP.",
    aviation: "Bezpečnostný manažér alebo inšpektor, špecialista na ľudské faktory či automatizáciu riadenia; príbuzné je plánovanie a riadenie prevádzky (dispečing, ATC).",
  },
  en: {
    admin: "Process specialist, operations data analyst or project management assistant; if interested in IT, software tester, data analyst or low code tool administrator (Power Platform, ERP).",
    finance: "Controller or internal auditor, financial analyst in controlling, data analyst in finance or tax adviser; next step is ACCA, CIA or tax advisory certification.",
    legal: "Lawyer with a focused specialisation (IT and IP, compliance, M&A), mediator, contract or compliance specialist; an alternative is legal technology and contract management.",
    content: "Content strategist, brand manager, marketing analyst or product marketer; a more technical route is UX content, video with AI pipelines or performance marketing.",
    sales: "Key account manager, business development or sales manager, product specialist or buyer; negotiation training and a foreign language help.",
    tech: "Senior developer, software or cloud architect, security engineer, ML/AI engineer or technical product manager; an alternative is tech lead or consultant.",
    security: "Security architect, cloud security or AppSec engineer, incident response lead or CISO; move toward risk management and compliance (GRC).",
    management: "Operations or commercial director, process owner or change consultant; if you enjoy data, product or project manager with data expertise.",
    education: "Learning designer, course creator, mentor or coach, adult education or online learning specialist; an alternative is people development in HR.",
    logistics: "Freight forwarder or dispatcher with international accounts, supply chain specialist or logistics controller; add analytics and TMS/ERP skills.",
    aviation: "Safety manager or inspector, human factors or automation oversight specialist; related paths are operations planning and dispatch or air traffic control.",
  },
  sr: {
    admin: "Specijalista za procese, analitičar operativnih podataka ili asistent projektnog menadžera; ako vas zanima IT, tester softvera, analitičar podataka ili administrator low code alata (Power Platform, ERP).",
    finance: "Kontrolor ili interni revizor, finansijski analitičar u kontrolingu, analitičar podataka u finansijama ili poreski savetnik; sledeći korak je ACCA, CIA ili sertifikat za poresko savetovanje.",
    legal: "Pravnik sa uskom specijalizacijom (IT i IP, compliance, M&A), medijator, specijalista za ugovore ili compliance; alternativa je pravna tehnologija i upravljanje ugovorima.",
    content: "Content strateg, brend menadžer, marketing analitičar ili produkt marketing menadžer; tehničkiji smer je UX sadržaj, video sa AI pipeline-ovima ili performance marketing.",
    sales: "Menadžer ključnih klijenata, poslovni menadžer ili menadžer razvoja, produkt specijalista ili nabavljač; pomaže obuka iz pregovaranja i strani jezik.",
    tech: "Senior developer, softverski ili cloud arhitekta, bezbednosni inženjer, ML/AI inženjer ili tehnički produkt menadžer; alternativa je tech lead ili konsultant.",
    security: "Bezbednosni arhitekta, cloud security ili AppSec inženjer, vođa reakcije na incidente ili CISO; smer ka upravljanju rizikom i usklađenosti (GRC).",
    management: "Operativni ili komercijalni direktor, vlasnik procesa ili konsultant za promene; ako vas zanimaju podaci, produkt ili projekt menadžer sa podatkovnom ekspertizom.",
    education: "Dizajner učenja, tvorac kurseva, mentor ili coach, specijalista za obrazovanje odraslih ili online učenje; alternativa je razvoj ljudi u HR-u.",
    logistics: "Špediter ili dispečer sa međunarodnim klijentima, specijalista za lanac snabdevanja ili kontroling logistike; dodajte analitiku i rad u TMS/ERP sistemima.",
    aviation: "Bezbednosni menadžer ili inspektor, specijalista za ljudske faktore ili nadzor automatizacije; srodni smerovi su planiranje i upravljanje operacijama (dispečing, ATC).",
  },
};

export function getResilienceAdvice(locale: Locale, professionId: string, exposure: number) {
  if (exposure < resilienceThreshold) return null;
  const profileKey = resilienceProfileByProfession[professionId];
  if (!profileKey) return null;
  return {
    ...labels[locale],
    profile: {
      ...profiles[locale][profileKey],
      pivot: pivots[locale][profileKey],
    },
  };
}
