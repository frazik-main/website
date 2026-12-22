import type { Locale } from "./site";

export const calculatorCopy = {
  sk: {
    appName: "Je moja práca v bezpečí? — kalkulačka pre Frazik",
    appDescription: "Kalkulačka vystavenia práce voči umelej inteligencii pre slovenský trh práce.",
    seoTitle: "Je moja práca v bezpečí? — kalkulačka pre Frazik",
    seoDescription: (count: number) =>
      `Zistite, ako veľmi je vaša profesia vystavená umelej inteligencii. ${count} profesií slovenského trhu, rozklad úloh a dáta z Profesia.sk.`,
    seoProfessionTitle: (title: string, exposure: number) => `${title} a AI: vystavenie ${exposure}/100 — kalkulačka pre Frazik`,
    seoProfessionDescription: (title: string, why: string) => `${title}: ${why}`,
    hero: {
      brand: "Frazik",
      descriptor: "Kalkulačka pre Frazik",
      line1: "Je moja práca",
      line2: "v bezpečí?",
      lead: "Zistite, ako veľmi je vaša profesia na slovenskom trhu vystavená umelej inteligencii.",
      text: (count: number) =>
        `Vyberte si z ${count} povolaní, pozrite si mieru vystavenia, rozklad pracovných úloh a trhové údaje. Bez registrácie a bez odhadovania — výsledok hneď.`,
    },
    ui: {
      sectionLabel: "Kalkulačka vystavenia práce AI",
      featuredLabel: "Často hľadané",
      searchLabel: "Hľadať profesiu",
      searchPlaceholder: "Hľadať profesiu…",
      areaLabel: "Oblasť",
      allSectors: "Všetky",
      sortLabel: "Zoradenie",
      sortTitle: "Názov (A–Z)",
      sortExposureDesc: "Vystavenie: od najvyššieho",
      sortExposureAsc: "Vystavenie: od najnižšieho",
      countLabel: (shown: number, total: number) => `${shown} z ${total} profesií`,
      listLabel: "Profesie",
      emptyList: "Pre zadaný výraz sa nenašla žiadna profesia. Skúste iné slovo alebo zvoľte oblasť „Všetky“.",
      resultSector: "Výsledok",
      emptyTitle: "Zadajte iný výraz",
      emptyText: "Pre tento výraz momentálne nemáme profesiu v databáze. Skúste všeobecnejší názov, napríklad „učiteľ“, „účtovník“ alebo „vodič“.",
      scoreSuffix: "/ 100",
      scoreBand: (label: string) => `${label} miera vystavenia`,
      whyTitle: "Prečo tento výsledok",
      weightLabel: "váha",
      physicalNote: "znižuje vystavenie",
      formula: "0,38 × text a dáta + 0,27 × rutina + 0,20 × digitál + 0,15 × (100 − fyzická práca)",
      salaryLabel: "Priemerná ponúkaná mzda",
      salaryNote: "hrubá / mesiac, orientačne",
      demandLabel: "Dopyt na Profesii",
      demandNote: "orientačne",
      sectorLabel: "Oblasť",
      sectorNote: "celý trh SR",
      foot: "Vystavenie vyjadruje podiel úloh, ktoré AI zvládne zrýchliť alebo prebrať. Neznamená, že práca zmizne.",
      footLink: "Ako počítame vystavenie",
      copyLink: "Kopírovať odkaz",
      copiedLink: "Odkaz skopírovaný ✓",
      demandLabels: { "vysoký": "vysoký", "stredný": "stredný", "nízky": "nízky" },
      components: {
        textData: { label: "Práca s textom a dátami", note: "" },
        routine: { label: "Rutinnosť a opakovateľnosť", note: "" },
        digital: { label: "Digitálny výstup", note: "" },
        physical: { label: "Fyzická prítomnosť", note: "znižuje vystavenie" },
      },
    },
    bands: {
      "very-high": {
        label: "Veľmi vysoká",
        blurb: "Väčšina úloh sa dá zrýchliť alebo prebrať AI. Rozhoduje, ako si prácu prenastavíte.",
      },
      high: {
        label: "Vysoká",
        blurb: "AI zvládne veľkú časť rutiny a textu. Hodnota sa presúva na kontrolu, kontext a vzťahy.",
      },
      medium: {
        label: "Stredná",
        blurb: "AI pomôže s prípravou a analýzou, ale jadro práce zostáva na človeku.",
      },
      low: {
        label: "Nízka",
        blurb: "Práca stojí na fyzickej prítomnosti, rukách alebo bezpečnosti. AI skôr pomáha okolo.",
      },
      "very-low": {
        label: "Veľmi nízka",
        blurb: "Manuálna práca v reálnom prostredí. AI môže meniť len okrajové úlohy.",
      },
    },
    method: {
      kicker: "Metodika a zdroje",
      title: "Ako počítame vystavenie",
      lead: "Vystavenie nie je predpoveď, že práca zmizne. Je to odhad, akú veľkú časť pracovných úloh vie súčasná umelá inteligencia zrýchliť, prebrať alebo zásadne zmeniť.",
      items: [
        {
          number: "01",
          title: "Čo skóre znamená",
          text: "Číslo od 0 do 100 vyjadruje mieru vystavenia úloh voči AI. Vysoké číslo znamená, že AI dokáže ovplyvniť veľkú časť každodennej práce — nie automatické rušenie pozície. Nízke číslo znamená, že práca stojí na fyzickej prítomnosti, rukách alebo zodpovednosti v reálnom prostredí.",
        },
        {
          number: "02",
          title: "Model úloh",
          text: "Každú profesiu hodnotíme v štyroch zložkách: práca s textom a dátami, rutinnosť a opakovateľnosť, digitálny výstup a fyzická prítomnosť. Prvé tri vystavenie zvyšujú, fyzická práca ho znižuje. Hodnoty vychádzajú z odborného zaradenia typických úloh profesie podľa verejných klasifikácií.",
        },
        {
          number: "03",
          title: "Trh práce a mzdy",
          text: "Dopyt a mzdové pásma vychádzajú z verejných agregovaných údajov portálu Profesia.sk a Alma Career za rok 2025 (249 136 pracovných ponúk, priemerný ponúkaný plat 1 594 €, najčastejšie hľadané pozície a oblasti) a zo mzdových štatistík Platy.sk. Mzdy v kalkulačke sú zaokrúhlené orientačné hodnoty, nie oficiálna ponuka portálu.",
        },
        {
          number: "04",
          title: "Verejný výskum",
          text: "Klasifikácia úloh sa opiera o index vystavenia Medzinárodnej organizácie práce (ILO, 2025) pre ISCO-08, štúdiu „GPTs are GPTs“ (Eloundou et al., 2023), Frey & Osborne (2013) a meranie vystavenia OECD (2026).",
        },
      ],
      formula: "vystavenie = 0,38 × text a dáta + 0,27 × rutina + 0,20 × digitálny výstup + 0,15 × (100 − fyzická práca)",
      sources: [
        {
          title: "Profesia.sk / Alma Career — Rok 2025 na Profesii:",
          text: "249 136 ponúk, priemerný ponúkaný plat 1 594 €, najčastejšie pozície a oblasti.",
          links: [
            {
              label: "magazin.almacareer.com",
              href: "https://magazin.almacareer.com/sk/rok-2025-na-profesii-ponukany-plat-narastol-o-stovku-zaujem-bol-obrovsky",
            },
          ],
        },
        {
          title: "Profesia.sk / Platy.sk — mzdové štatistiky 2025:",
          text: "priemerná mzda 1 580 €, medián základného platu 1 690 €, vybrané pozície (psychiater 4 500 €, generálny riaditeľ takmer 4 100 €, riaditeľ IT 4 000 €).",
          links: [
            { label: "profesia.sk", href: "https://www.profesia.sk/kariera-v-kocke/mzdy/priemerna-mzda" },
            { label: "platy.sk", href: "https://platy.sk/" },
          ],
        },
        {
          title: "ILO (2025) — Generative AI and Jobs:",
          text: "gradienty vystavenia na úrovni ISCO-08 (napr. úradníci na zadávanie dát 0,70; pisári 0,65; účtovnícki úradníci 0,64; predajcovia v call centrách 0,61; vývojári webu 0,60; prekladatelia 0,59).",
          links: [
            {
              label: "ilo.org",
              href: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
            },
          ],
        },
        {
          title: "Eloundou et al. (2023) — GPTs are GPTs:",
          text: "približne 80 % pracovníkov by mohlo mať aspoň 10 % úloh zasiahnutých GPT a približne 19 % aspoň 50 % úloh.",
          links: [{ label: "openai.com", href: "https://openai.com/index/gpts-are-gpts" }],
        },
        {
          title: "Frey & Osborne (2013) — The Future of Employment:",
          text: "priekopnícka štúdia automatizácie profesií; v ére jazykových modelov sa dôraz presúva na kognitívne a textové úlohy.",
          links: [
            {
              label: "oxfordmartin.ox.ac.uk",
              href: "https://www.oxfordmartin.ox.ac.uk/downloads/academic/The_Future_of_Employment.pdf",
            },
          ],
        },
        {
          title: "OECD (2026) — The OECD AI Exposure Measure:",
          text: "rámec vystavenia s dôrazom na úsudok, zodpovednosť, sociálnu interakciu a fyzickú prácu.",
          links: [
            {
              label: "oecd.org",
              href: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/05/the-oecd-ai-exposure-measure_489cfd42/f3da0f0a-en.pdf",
            },
          ],
        },
      ],
      disclaimerStrong: "Dôležité:",
      disclaimer:
        "Je moja práca v bezpečí? (kalkulačka pre Frazik) je vzdelávacia pomôcka a experiment Frazika. Skóre je zjednodušený model určený na zamyslenie a rozhovor o budúcnosti práce — nie je kariérnym, investičným ani právnym poradenstvom a nepredpovedá stratu konkrétneho zamestnania. Profesia.sk je obchodná značka spoločnosti Alma Career; táto kalkulačka s ňou nie je nijako spojená ani ňou schválená.",
    },
    cta: {
      title: "Potrebujete s AI vo firme poradiť?",
      text: "Frazik pomáha slovenským firmám zaviesť AI prakticky a bezpečne — od auditu bezpečnosti a súkromnej AI infraštruktúry až po automatizáciu procesov.",
      services: "Služby Frazik →",
      security: "Kyberbezpečnosť",
      contact: "Napíšte nám",
    },
  },
  en: {
    appName: "Is my job safe? — calculator for Frazik",
    appDescription: "AI exposure calculator for the Slovak labour market.",
    seoTitle: "Is my job safe? — calculator for Frazik",
    seoDescription: (count: number) =>
      `See how exposed your profession is to artificial intelligence. ${count} Slovak labour-market roles, a task breakdown and data from Profesia.sk.`,
    seoProfessionTitle: (title: string, exposure: number) => `${title} and AI: ${exposure}/100 exposure — calculator for Frazik`,
    seoProfessionDescription: (title: string, why: string) => `${title}: ${why}`,
    hero: {
      brand: "Frazik",
      descriptor: "Calculator for Frazik",
      line1: "Is my job",
      line2: "safe?",
      lead: "See how exposed your profession is to artificial intelligence on the Slovak labour market.",
      text: (count: number) =>
        `Choose from ${count} professions, review the exposure score, the task breakdown and labour-market data. No registration and no guessing — get the result immediately.`,
    },
    ui: {
      sectionLabel: "Job exposure calculator",
      featuredLabel: "Popular searches",
      searchLabel: "Search professions",
      searchPlaceholder: "Search a profession…",
      areaLabel: "Sector",
      allSectors: "All sectors",
      sortLabel: "Sort by",
      sortTitle: "Name (A–Z)",
      sortExposureDesc: "Exposure: highest first",
      sortExposureAsc: "Exposure: lowest first",
      countLabel: (shown: number, total: number) => `${shown} of ${total} professions`,
      listLabel: "Professions",
      emptyList: "No profession matches your search. Try another word or choose the “All sectors” option.",
      resultSector: "Result",
      emptyTitle: "Try another search",
      emptyText: "We currently have no profession matching that phrase. Try a broader title, for example “teacher”, “accountant” or “driver”.",
      scoreSuffix: "/ 100",
      scoreBand: (label: string) => `${label} exposure`,
      whyTitle: "Why this result",
      weightLabel: "weight",
      physicalNote: "reduces exposure",
      formula: "0.38 × text & data + 0.27 × routine + 0.20 × digital output + 0.15 × (100 − physical work)",
      salaryLabel: "Average offered salary",
      salaryNote: "gross / month, indicative",
      demandLabel: "Demand on Profesia",
      demandNote: "indicative",
      sectorLabel: "Sector",
      sectorNote: "whole Slovak market",
      foot: "Exposure describes the share of tasks AI can speed up or take over. It does not mean the job will disappear.",
      footLink: "How we calculate exposure",
      copyLink: "Copy link",
      copiedLink: "Link copied ✓",
      demandLabels: { "vysoký": "high", "stredný": "medium", "nízky": "low" },
      components: {
        textData: { label: "Working with text and data", note: "" },
        routine: { label: "Routine and repetition", note: "" },
        digital: { label: "Digital output", note: "" },
        physical: { label: "Physical presence", note: "reduces exposure" },
      },
    },
    bands: {
      "very-high": {
        label: "Very high",
        blurb: "Most tasks can be accelerated or taken over by AI. What matters is how you redesign your work.",
      },
      high: {
        label: "High",
        blurb: "AI can handle much of the routine and text work. Value shifts to review, context and relationships.",
      },
      medium: {
        label: "Medium",
        blurb: "AI helps with preparation and analysis, but the core of the work stays with people.",
      },
      low: {
        label: "Low",
        blurb: "The work depends on physical presence, hands-on skill or safety. AI mainly helps around the edges.",
      },
      "very-low": {
        label: "Very low",
        blurb: "Manual work in a real environment. AI can change only peripheral tasks.",
      },
    },
    method: {
      kicker: "Methodology and sources",
      title: "How we calculate exposure",
      lead: "Exposure is not a prediction that a job will disappear. It is an estimate of how much of the work can be accelerated, taken over or fundamentally changed by current artificial intelligence.",
      items: [
        {
          number: "01",
          title: "What the score means",
          text: "A number from 0 to 100 expresses the exposure of a profession's tasks. A high number means AI can affect a large part of everyday work — not that the position is automatically removed. A low number means the work relies on physical presence, hands-on skill or responsibility in a real environment.",
        },
        {
          number: "02",
          title: "Task model",
          text: "Each profession is scored across four components: working with text and data, routine and repetition, digital output and physical presence. The first three increase exposure, physical work reduces it. Values are based on an expert classification of typical tasks using public occupational frameworks.",
        },
        {
          number: "03",
          title: "Labour market and salaries",
          text: "Demand and salary bands draw on public aggregate data from Profesia.sk and Alma Career for 2025 (249,136 job offers, average offered salary €1,594, most frequently advertised roles and sectors) and salary statistics from Platy.sk. Salaries in the calculator are rounded indicative values, not an official offer from the portal.",
        },
        {
          number: "04",
          title: "Public research",
          text: "The task classification draws on the International Labour Organization's exposure index (ILO, 2025) for ISCO-08, the study “GPTs are GPTs” (Eloundou et al., 2023), Frey & Osborne (2013) and the OECD AI exposure measure (2026).",
        },
      ],
      formula: "exposure = 0.38 × text & data + 0.27 × routine + 0.20 × digital output + 0.15 × (100 − physical work)",
      sources: [
        {
          title: "Profesia.sk / Alma Career — 2025 on Profesia:",
          text: "249,136 offers, average offered salary €1,594, most frequently advertised roles and sectors.",
          links: [
            {
              label: "magazin.almacareer.com",
              href: "https://magazin.almacareer.com/sk/rok-2025-na-profesii-ponukany-plat-narastol-o-stovku-zaujem-bol-obrovsky",
            },
          ],
        },
        {
          title: "Profesia.sk / Platy.sk — salary statistics 2025:",
          text: "average salary €1,580, median basic salary €1,690, selected roles (psychiatrist €4,500, CEO almost €4,100, IT director €4,000).",
          links: [
            { label: "profesia.sk", href: "https://www.profesia.sk/kariera-v-kocke/mzdy/priemerna-mzda" },
            { label: "platy.sk", href: "https://platy.sk/" },
          ],
        },
        {
          title: "ILO (2025) — Generative AI and Jobs:",
          text: "ISCO-08 exposure gradients (e.g. data entry clerks 0.70; typists 0.65; accounting clerks 0.64; contact-centre salespeople 0.61; web developers 0.60; translators 0.59).",
          links: [
            {
              label: "ilo.org",
              href: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
            },
          ],
        },
        {
          title: "Eloundou et al. (2023) — GPTs are GPTs:",
          text: "roughly 80% of workers could have at least 10% of their tasks affected by GPT and about 19% at least 50% of their tasks.",
          links: [{ label: "openai.com", href: "https://openai.com/index/gpts-are-gpts" }],
        },
        {
          title: "Frey & Osborne (2013) — The Future of Employment:",
          text: "a pioneering study of occupational automation; in the age of language models the focus shifts to cognitive and text-based tasks.",
          links: [
            {
              label: "oxfordmartin.ox.ac.uk",
              href: "https://www.oxfordmartin.ox.ac.uk/downloads/academic/The_Future_of_Employment.pdf",
            },
          ],
        },
        {
          title: "OECD (2026) — The OECD AI Exposure Measure:",
          text: "an exposure framework emphasising judgement, responsibility, social interaction and physical work.",
          links: [
            {
              label: "oecd.org",
              href: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/05/the-oecd-ai-exposure-measure_489cfd42/f3da0f0a-en.pdf",
            },
          ],
        },
      ],
      disclaimerStrong: "Important:",
      disclaimer:
        "Is my job safe? (calculator for Frazik) is an educational tool and an experiment by Frazik. The score is a simplified model meant to prompt reflection and conversation about the future of work — it is not career, investment or legal advice and does not predict the loss of any specific job. Profesia.sk is a trademark of Alma Career; this calculator is not affiliated with or endorsed by the company.",
    },
    cta: {
      title: "Need advice on AI in your company?",
      text: "Frazik helps Slovak companies adopt AI practically and securely — from security audits and private AI infrastructure to process automation.",
      services: "Frazik services →",
      security: "Cybersecurity",
      contact: "Contact us",
    },
  },
  sr: {
    appName: "Da li je moj posao bezbedan? — kalkulator za Frazik",
    appDescription: "Kalkulator izloženosti posla veštačkoj inteligenciji za tržište rada Slovačke.",
    seoTitle: "Da li je moj posao bezbedan? — kalkulator za Frazik",
    seoDescription: (count: number) =>
      `Saznajte koliko je vaša profesija izložena veštačkoj inteligenciji. ${count} zanimanja sa slovačkog tržišta rada, razlaganje zadataka i podaci sa Profesia.sk.`,
    seoProfessionTitle: (title: string, exposure: number) => `${title} i AI: izloženost ${exposure}/100 — kalkulator za Frazik`,
    seoProfessionDescription: (title: string, why: string) => `${title}: ${why}`,
    hero: {
      brand: "Frazik",
      descriptor: "Kalkulator za Frazik",
      line1: "Da li je moj posao",
      line2: "bezbedan?",
      lead: "Saznajte koliko je vaša profesija izložena veštačkoj inteligenciji na slovačkom tržištu rada.",
      text: (count: number) =>
        `Izaberite jednu od ${count} profesija, pogledajte nivo izloženosti, razlaganje radnih zadataka i podatke o tržištu. Bez registracije i bez pogađanja — rezultat odmah.`,
    },
    ui: {
      sectionLabel: "Kalkulator izloženosti posla",
      featuredLabel: "Često traženo",
      searchLabel: "Pretraži profesije",
      searchPlaceholder: "Pretraži profesiju…",
      areaLabel: "Oblast",
      allSectors: "Sve oblasti",
      sortLabel: "Sortiranje",
      sortTitle: "Naziv (A–Š)",
      sortExposureDesc: "Izloženost: od najveće",
      sortExposureAsc: "Izloženost: od najmanje",
      countLabel: (shown: number, total: number) => `${shown} od ${total} profesija`,
      listLabel: "Profesije",
      emptyList: "Nijedna profesija ne odgovara pretrazi. Pokušajte drugu reč ili izaberite opciju „Sve oblasti“.",
      resultSector: "Rezultat",
      emptyTitle: "Pokušajte drugu pretragu",
      emptyText: "Za taj izraz trenutno nemamo profesiju u bazi. Pokušajte opštiji naziv, na primer „učitelj“, „računovođa“ ili „vozač“.",
      scoreSuffix: "/ 100",
      scoreBand: (label: string) => `${label} izloženost`,
      whyTitle: "Zašto ovaj rezultat",
      weightLabel: "težina",
      physicalNote: "smanjuje izloženost",
      formula: "0,38 × tekst i podaci + 0,27 × rutina + 0,20 × digitalni izlaz + 0,15 × (100 − fizički rad)",
      salaryLabel: "Prosečna ponuđena plata",
      salaryNote: "bruto / mesečno, okvirno",
      demandLabel: "Tražnja na Profesia.sk",
      demandNote: "okvirno",
      sectorLabel: "Oblast",
      sectorNote: "celo tržište Slovačke",
      foot: "Izloženost opisuje udeo zadataka koje AI može da ubrza ili preuzme. To ne znači da će posao nestati.",
      footLink: "Kako računamo izloženost",
      copyLink: "Kopiraj link",
      copiedLink: "Link kopiran ✓",
      demandLabels: { "vysoký": "visoka", "stredný": "srednja", "nízky": "niska" },
      components: {
        textData: { label: "Rad sa tekstom i podacima", note: "" },
        routine: { label: "Rutina i ponavljanje", note: "" },
        digital: { label: "Digitalni izlaz", note: "" },
        physical: { label: "Fizičko prisustvo", note: "smanjuje izloženost" },
      },
    },
    bands: {
      "very-high": {
        label: "Veoma visoka",
        blurb: "Većinu zadataka AI može da ubrza ili preuzme. Odlučujuće je kako ćete preurediti svoj rad.",
      },
      high: {
        label: "Visoka",
        blurb: "AI može da preuzme veliki deo rutine i rada sa tekstom. Vrednost se premešta na proveru, kontekst i odnose.",
      },
      medium: {
        label: "Srednja",
        blurb: "AI pomaže u pripremi i analizi, ali suština posla ostaje na ljudima.",
      },
      low: {
        label: "Niska",
        blurb: "Posao se oslanja na fizičko prisustvo, veštinu ruku ili bezbednost. AI uglavnom pomaže oko njega.",
      },
      "very-low": {
        label: "Veoma niska",
        blurb: "Manuelni rad u stvarnom okruženju. AI može da promeni samo sporedne zadatke.",
      },
    },
    method: {
      kicker: "Metodologija i izvori",
      title: "Kako računamo izloženost",
      lead: "Izloženost nije predviđanje da će posao nestati. To je procena koliki deo radnih zadataka savremena veštačka inteligencija može da ubrza, preuzme ili suštinski promeni.",
      items: [
        {
          number: "01",
          title: "Šta znači rezultat",
          text: "Broj od 0 do 100 pokazuje izloženost zadataka neke profesije. Visok broj znači da AI može da utiče na veliki deo svakodnevnog rada — ne da će radno mesto automatski nestati. Nizak broj znači da se posao oslanja na fizičko prisustvo, veštinu ruku ili odgovornost u stvarnom okruženju.",
        },
        {
          number: "02",
          title: "Model zadataka",
          text: "Svaku profesiju ocenjujemo kroz četiri komponente: rad sa tekstom i podacima, rutina i ponavljanje, digitalni izlaz i fizičko prisustvo. Prve tri povećavaju izloženost, fizički rad je smanjuje. Vrednosti se zasnivaju na stručnom razvrstavanju tipičnih zadataka prema javnim klasifikacijama zanimanja.",
        },
        {
          number: "03",
          title: "Tržište rada i plate",
          text: "Tražnja i platni rasponi zasnivaju se na javnim zbirnim podacima portala Profesia.sk i kompanije Alma Career za 2025. godinu (249.136 radnih ponuda, prosečna ponuđena plata 1.594 €, najčešće tražene pozicije i oblasti) i na platnoj statistici sajta Platy.sk. Plate u kalkulatoru su zaokružene okvirne vrednosti, a ne zvanična ponuda portala.",
        },
        {
          number: "04",
          title: "Javna istraživanja",
          text: "Klasifikacija zadataka oslanja se na indeks izloženosti Međunarodne organizacije rada (ILO, 2025) za ISCO-08, studiju „GPTs are GPTs“ (Eloundou i sar., 2023), Frey i Osborne (2013) i merenje izloženosti OECD-a (2026).",
        },
      ],
      formula: "izloženost = 0,38 × tekst i podaci + 0,27 × rutina + 0,20 × digitalni izlaz + 0,15 × (100 − fizički rad)",
      sources: [
        {
          title: "Profesia.sk / Alma Career — 2025. na Profesia.sk:",
          text: "249.136 ponuda, prosečna ponuđena plata 1.594 €, najčešće tražene pozicije i oblasti.",
          links: [
            {
              label: "magazin.almacareer.com",
              href: "https://magazin.almacareer.com/sk/rok-2025-na-profesii-ponukany-plat-narastol-o-stovku-zaujem-bol-obrovsky",
            },
          ],
        },
        {
          title: "Profesia.sk / Platy.sk — platna statistika 2025:",
          text: "prosečna plata 1.580 €, medijana osnovne plate 1.690 €, izabrane pozicije (psihijatar 4.500 €, generalni direktor skoro 4.100 €, IT direktor 4.000 €).",
          links: [
            { label: "profesia.sk", href: "https://www.profesia.sk/kariera-v-kocke/mzdy/priemerna-mzda" },
            { label: "platy.sk", href: "https://platy.sk/" },
          ],
        },
        {
          title: "ILO (2025) — Generative AI and Jobs:",
          text: "gradijenti izloženosti na nivou ISCO-08 (npr. službenici za unos podataka 0,70; daktilografi 0,65; računovodstveni službenici 0,64; prodavci u kontakt centrima 0,61; web programeri 0,60; prevodioci 0,59).",
          links: [
            {
              label: "ilo.org",
              href: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
            },
          ],
        },
        {
          title: "Eloundou i sar. (2023) — GPTs are GPTs:",
          text: "oko 80 % radnika moglo bi da ima najmanje 10 % zadataka pod uticajem GPT-a, a oko 19 % najmanje 50 % zadataka.",
          links: [{ label: "openai.com", href: "https://openai.com/index/gpts-are-gpts" }],
        },
        {
          title: "Frey i Osborne (2013) — The Future of Employment:",
          text: "pionirska studija automatizacije zanimanja; u eri jezičkih modela fokus se premešta na kognitivne i tekstualne zadatke.",
          links: [
            {
              label: "oxfordmartin.ox.ac.uk",
              href: "https://www.oxfordmartin.ox.ac.uk/downloads/academic/The_Future_of_Employment.pdf",
            },
          ],
        },
        {
          title: "OECD (2026) — The OECD AI Exposure Measure:",
          text: "okvir izloženosti sa naglaskom na prosudbu, odgovornost, društvenu interakciju i fizički rad.",
          links: [
            {
              label: "oecd.org",
              href: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/05/the-oecd-ai-exposure-measure_489cfd42/f3da0f0a-en.pdf",
            },
          ],
        },
      ],
      disclaimerStrong: "Važno:",
      disclaimer:
        "Da li je moj posao bezbedan? (kalkulator za Frazik) je obrazovna pomoć i eksperiment Frazika. Rezultat je pojednostavljen model namenjen razmišljanju i razgovoru o budućnosti rada — nije karijerno, investiciono ni pravno savetovanje i ne predviđa gubitak konkretnog radnog mesta. Profesia.sk je trgovačka marka kompanije Alma Career; ovaj kalkulator nije povezan sa njom niti je ona odobrila.",
    },
    cta: {
      title: "Potrebna vam je pomoć sa AI u firmi?",
      text: "Frazik pomaže slovačkim firmama da uvedu AI praktično i bezbedno — od bezbednosnog audita i privatne AI infrastrukture do automatizacije procesa.",
      services: "Usluge Frazika →",
      security: "Kibernetička bezbednost",
      contact: "Pišite nam",
    },
  },
} as const;

export function getCalculatorCopy(locale: Locale) {
  return calculatorCopy[locale];
}
