import rawList from '../../courses/elettronica/context/guides/lista_argomenti_pesata.md?raw';

export interface WeightedTopic {
  id: string;
  name: string;
  weight: number;
  chapterId: string;
}

export interface ChapterMeta {
  id: string;
  label: string;
  partLabel: string;
  href: string;
}

export interface ChapterGroup extends ChapterMeta {
  topics: WeightedTopic[];
}

export const CHAPTER_ORDER: ChapterMeta[] = [
  { id: 'cap-02', partLabel: 'Parte I — Fondamenti dei Dispositivi', label: 'Cap. 2 — Fisica dello Stato Solido', href: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/02-fisica-stato-solido/' },
  { id: 'cap-03', partLabel: 'Parte I — Fondamenti dei Dispositivi', label: 'Cap. 3 — Giunzione p-n e Diodo', href: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/03-giunzione-pn/' },
  { id: 'cap-04', partLabel: 'Parte I — Fondamenti dei Dispositivi', label: 'Cap. 4 — Modelli Circuitali del Diodo', href: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/04-modelli-diodo/' },
  { id: 'cap-05', partLabel: 'Parte II — Transistori MOS', label: 'Cap. 5 — Struttura Fisica del MOSFET', href: '/dynamic-courses/elettronica/02-transistori-mos/05-struttura-fisica-mos/' },
  { id: 'cap-06', partLabel: 'Parte II — Transistori MOS', label: 'Cap. 6 — Caratteristiche Statiche di Corrente', href: '/dynamic-courses/elettronica/02-transistori-mos/06-caratteristiche-corrente/' },
  { id: 'cap-07', partLabel: 'Parte II — Transistori MOS', label: 'Cap. 7 — Modello di Piccolo Segnale', href: '/dynamic-courses/elettronica/02-transistori-mos/07-modello-piccolo-segnale/' },
  { id: 'cap-08', partLabel: 'Parte II — Transistori MOS', label: 'Cap. 8 — Capacità Parassite del MOSFET', href: '/dynamic-courses/elettronica/02-transistori-mos/08-capacita-parassite/' },
  { id: 'cap-09', partLabel: 'Parte II — Transistori MOS', label: 'Cap. 9 — Polarizzazione DC del MOSFET', href: '/dynamic-courses/elettronica/02-transistori-mos/09-polarizzazione-dc/' },
  { id: 'cap-10', partLabel: 'Parte III — Amplificatori Operazionali', label: 'Cap. 10 — Amplificatore Operazionale Ideale', href: '/dynamic-courses/elettronica/03-amplificatori-operazionali/10-opamp-ideale/' },
  { id: 'cap-11', partLabel: 'Parte III — Amplificatori Operazionali', label: 'Cap. 11 — Circuiti Computazionali ad Op-Amp', href: '/dynamic-courses/elettronica/03-amplificatori-operazionali/11-circuiti-computazionali/' },
  { id: 'cap-12', partLabel: 'Parte III — Amplificatori Operazionali', label: 'Cap. 12 — Non-Idealità dell’Op-Amp Reale', href: '/dynamic-courses/elettronica/03-amplificatori-operazionali/12-non-idealita-opamp/' },
  { id: 'cap-13', partLabel: 'Parte IV — Amplificatori a Singolo Stadio', label: 'Cap. 13 — Principi Comuni e Banda Passante', href: '/dynamic-courses/elettronica/04-amplificatori-frequenza/13-principi-comuni-banda/' },
  { id: 'cap-14', partLabel: 'Parte IV — Amplificatori a Singolo Stadio', label: 'Cap. 14 — Stadi Elementari', href: '/dynamic-courses/elettronica/04-amplificatori-frequenza/14-stadi-elementari/' },
  { id: 'cap-18', partLabel: 'Parte V — Logica Combinatoria CMOS', label: 'Cap. 18 — Metriche dei Circuiti Digitali', href: '/dynamic-courses/elettronica/05-logica-cmos/18-metriche-digitali/' },
  { id: 'cap-19', partLabel: 'Parte V — Logica Combinatoria CMOS', label: 'Cap. 19 — Inverter CMOS Statico', href: '/dynamic-courses/elettronica/05-logica-cmos/19-invertitore-cmos/' },
  { id: 'cap-20', partLabel: 'Parte V — Logica Combinatoria CMOS', label: 'Cap. 20 — Porte Logiche Combinatorie', href: '/dynamic-courses/elettronica/05-logica-cmos/20-porte-logiche-cmos/' },
  { id: 'cap-21', partLabel: 'Parte V — Logica Combinatoria CMOS', label: 'Cap. 21 — Buffer Scalati in Cascata', href: '/dynamic-courses/elettronica/05-logica-cmos/21-buffer-scalati/' },
  { id: 'cap-22', partLabel: 'Parte VI — Sequenziali, Memorie e CAD', label: 'Cap. 22 — Circuiti Sequenziali CMOS', href: '/dynamic-courses/elettronica/06-sequenziali-memorie/22-circuiti-sequenziali/' },
  { id: 'cap-23', partLabel: 'Parte VI — Sequenziali, Memorie e CAD', label: 'Cap. 23 — Architetture di Memoria', href: '/dynamic-courses/elettronica/06-sequenziali-memorie/23-architetture-memoria/' },
];

// Maps exact topic names from lista_argomenti_pesata.md (Single Source of Truth) to site chapters.
const TOPIC_TO_CHAPTER: Record<string, string> = {
  // Cap. 2
  'Concentrazione di portatori': 'cap-02',
  'Legge dell’azione di massa': 'cap-02',
  'Corrente di deriva (mobilità, campo elettrico)': 'cap-02',
  'Resistività del Silicio': 'cap-02',
  'Semiconduttori drogati': 'cap-02',
  'Modello a bande di energia': 'cap-02',
  // Cap. 3
  'Barriera di potenziale nella giunzione pn': 'cap-03',
  'Equazione della corrente nel diodo': 'cap-03',
  'Caratteristica I/V del diodo': 'cap-03',
  'Regione di breakdown (Valanga e Zener)': 'cap-03',
  'Effetti capacitivi (giunzione e diffusione)': 'cap-03',
  'Diodo Schottky': 'cap-03',
  // Cap. 4
  'Modello di piccolo segnale del diodo': 'cap-04',
  'Analisi di circuiti a diodi (retta di carico, modello del diodo ideale)': 'cap-04',
  'Raddrizzatori a singola semionda': 'cap-04',
  'Raddrizzatore a doppia semionda': 'cap-04',
  'Regolatore di tensione a diodo Zener': 'cap-04',
  // Cap. 5
  'Regioni di funzionamento del condensatore MOS': 'cap-05',
  // Cap. 6
  'Corrente in regione di triodo': 'cap-06',
  'Corrente in regione di saturazione': 'cap-06',
  'Modulazione di lunghezza di canale': 'cap-06',
  // Cap. 7
  'Modello di piccolo segnale del transistore MOS': 'cap-07',
  // Cap. 8
  'Capacità nella regione di triodo': 'cap-08',
  'Capacità nella regione di saturazione': 'cap-08',
  'Frequenza di transizione del transistore MOS': 'cap-08',
  // Cap. 9
  'Rete di polarizzazione a 3 resistori': 'cap-09',
  'Rete di polarizzazione a 4 resistori': 'cap-09',
  // Cap. 10
  'Amplificatore operazionale ideale': 'cap-10',
  'Corto circuito virtuale': 'cap-10',
  'Amplificatore operazionale in configurazione invertente': 'cap-10',
  'Amplificatore operazionale in configurazione non invertente': 'cap-10',
  // Cap. 11
  'Circuito sommatore con amplificatore operazionale': 'cap-11',
  'Circuito sottrattore con amplificatore operazionale': 'cap-11',
  'Convertitore DAC con sommatore pesato': 'cap-11',
  'Convertitore DAC con rete R-2R': 'cap-11',
  'Integratore di Miller': 'cap-11',
  'Integratore smorzato': 'cap-11',
  // Cap. 12
  'Amplificatore operazionale con guadagno finito': 'cap-12',
  'Banda passante di un amplificatore operazionale': 'cap-12',
  // Cap. 13
  'Metodo delle costanti di tempo di circuito aperto': 'cap-13',
  'Metodo delle costanti di tempo di corto circuito': 'cap-13',
  // Cap. 14
  'Amplificatore Common Source': 'cap-14',
  'Amplificatore Common Drain': 'cap-14',
  'Amplificatore Common Gate': 'cap-14',
  // Cap. 18
  'Definizione dei livelli logici e dei margini di rumore': 'cap-18',
  'Tempi di salita e di discesa': 'cap-18',
  'Ritardo di propagazione': 'cap-18',
  'Dissipazione di potenza nei circuiti digitali CMOS': 'cap-18',
  // Cap. 19
  'Inverter CMOS': 'cap-19',
  // Cap. 20
  'Porte NOR CMOS': 'cap-20',
  'Porta NAND CMOS': 'cap-20',
  'Porte logiche CMOS complesse': 'cap-20',
  // Cap. 21
  'Circuiti di buffer. Numero ottimo di stadi': 'cap-21',
  // Cap. 22
  'Latch SR': 'cap-22',
  'Flip-flop SR': 'cap-22',
  'Flip-flop JK': 'cap-22',
  'Flip-flop T': 'cap-22',
  'Flip Flop D': 'cap-22',
  'Flip-flop master-slave': 'cap-22',
  'Flip-Flop edge-triggered': 'cap-22',
  'Registri': 'cap-22',
  'Contatori': 'cap-22',
  // Cap. 23
  'Memorie ad accesso casuale (RAM)': 'cap-23',
  'La cella di memoria a sei transistori (6-T)': 'cap-23',
  'Memorie dinamiche (DRAM)': 'cap-23',
  'La cella di memoria a un transistore': 'cap-23',
  'Memorie a sola lettura (ROM)': 'cap-23',
  'Memorie non volatili (EEPROM)': 'cap-23',
  'Memorie flash': 'cap-23',
};

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const TOPIC_LINE_RE = /^-\s+`\[[ xX]?\]`\s+\*\*([^*]+)\*\*\s+[—-]\s+\*\*Peso:\s*(\d)\/5\*\*/;

export function getWeightedTopicGroups(): ChapterGroup[] {
  const byId = new Map<string, WeightedTopic>();
  const otherTopics: WeightedTopic[] = [];

  for (const rawLine of rawList.split(/\r?\n/)) {
    const match = rawLine.trim().match(TOPIC_LINE_RE);
    if (!match) continue;
    const name = match[1].trim();
    const weight = Number(match[2]);
    const id = slugify(name);
    const existing = byId.get(id);
    if (existing) {
      existing.weight = Math.max(existing.weight, weight);
      continue;
    }
    const chapterId = TOPIC_TO_CHAPTER[name] ?? 'altro';
    const topic: WeightedTopic = { id, name, weight, chapterId };
    byId.set(id, topic);
    if (chapterId === 'altro') otherTopics.push(topic);
  }

  const allTopics = Array.from(byId.values());
  const groups: ChapterGroup[] = CHAPTER_ORDER.map((meta) => ({
    ...meta,
    topics: allTopics.filter((t) => t.chapterId === meta.id),
  })).filter((g) => g.topics.length > 0);

  if (otherTopics.length > 0) {
    groups.push({
      id: 'altro',
      partLabel: 'Altri Argomenti',
      label: 'Non assegnati',
      href: '/dynamic-courses/elettronica/',
      topics: otherTopics,
    });
  }

  return groups;
}
