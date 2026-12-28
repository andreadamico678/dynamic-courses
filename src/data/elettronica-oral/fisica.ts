import type { OralTopicNode } from './types';

export const FISICA_NODES: OralTopicNode[] = [
  // 1. FISICA DEI DISPOSITIVI
  // =========================================================================
  {
    id: 'fisica-portatori-drogaggio',
    part: 'fisica',
    title: 'Concentrazione di portatori, legge dell’azione di massa e semiconduttori drogati',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/02-fisica-stato-solido/',
    chapterLabel: 'Cap. 2 — Fisica dello Stato Solido',
    openers: [
      {
        id: 'fis-pd-op1',
        prompt: 'Spiega come si generano i portatori nel silicio intrinseco, cosa afferma la legge dell’azione di massa e come cambia la concentrazione drogando il silicio di tipo $N$ o di tipo $P$.',
        angle: 'Domanda Principale',
        hint: 'Parti dai legami covalenti e da $n_i$, poi applica $n \\cdot p = n_i^2$ con neutralità di carica.',
        keyPoints: [
          'Nel silicio intrinseco l’==agitazione termica== rompe ==legami covalenti== creando ==coppie elettrone–lacuna==: ==$n = p = n_i \\approx 10^{10}\\,\\text{cm}^{-3}$== a $300\\,\\text{K}$.',
          '==Legge dell’azione di massa== all’equilibrio termico: ==$n \\cdot p = n_i^2$==, valida sia nel silicio intrinseco sia in quello drogato.',
          'Tipo $N$ (==donori pentavalenti== $N_D \\gg n_i$): ==$n \\approx N_D$== (maggioritari) e ==$p \\approx n_i^2 / N_D$== (minoritari).',
          'Tipo $P$ (==accettori trivalenti== $N_A \\gg n_i$): ==$p \\approx N_A$== (maggioritari) e ==$n \\approx n_i^2 / N_A$== (minoritari).',
        ],
      },
      {
        id: 'fis-pd-op2',
        prompt: 'Perché il silicio drogato di tipo $N$ rimane elettricamente neutro nel suo complesso nonostante abbia molti più elettroni liberi che lacune?',
        angle: 'Domanda Principale',
        hint: 'Considera gli ioni donori fissi nel reticolo cristallino.',
        keyPoints: [
          'Ogni atomo donore cede un elettrone in conduzione diventando uno ==ione positivo fisso $N_D^+$== nel reticolo.',
          '==Neutralità di carica==: ==$p + N_D = n + N_A$== (per solo tipo $N$: $n = p + N_D \\approx N_D$).',
          'Gli elettroni mobili negativi ==bilanciano esattamente== gli ioni fissi positivi: il cristallo resta macroscopicamente neutro.',
        ],
      },
    ],
    followUps: [
      {
        id: 'fis-pd-f1',
        prompt: 'Cosa succede alla concentrazione intrinseca $n_i$ se aumenta la temperatura $T$? E quale concentrazione (maggioritari o minoritari) ne risente di più in un semiconduttore drogato?',
        angle: 'What-If',
        hint: '$n_i^2 \\propto T^3 e^{-E_G/(kT)}$, mentre $n \\approx N_D$ finché $N_D \\gg n_i$.',
        keyPoints: [
          '==$n_i$ cresce esponenzialmente con $T$== (più legami covalenti si rompono termicamente).',
          'I ==maggioritari restano quasi costanti== ($\\approx N_D$ o $N_A$) finché $n_i \\ll N_D$.',
          'I ==minoritari ($n_i^2 / N_D$) crescono come $n_i^2$==, quindi sono estremamente sensibili a $T$ (causa dell’aumento di $I_S$ nei diodi).',
        ],
      },
      {
        id: 'fis-pd-f2',
        prompt: 'In termini di ordini di grandezza, come si confrontano $n_i$ nel silicio a temperatura ambiente, la densità atomica del silicio e un tipico drogaggio $N_D$?',
        angle: 'Relazione / Grafico',
        hint: 'Confronta $n_i \\sim 10^{10}\\,\\text{cm}^{-3}$ con $N_D$ e con gli atomi del reticolo.',
        keyPoints: [
          'Concentrazione intrinseca a $300\\,\\text{K}$: ==$n_i \\approx 10^{10}\\,\\text{cm}^{-3}$==.',
          'Drogaggi tipici ==$10^{15}\\text{--}10^{19}\\,\\text{cm}^{-3}$==: ==$N_D \\gg n_i$==, ma comunque una frazione minima rispetto agli atomi del reticolo ($\\sim 5 \\times 10^{22}\\,\\text{cm}^{-3}$).',
        ],
      },
    ],
    neighbors: ['fisica-deriva-resistivita', 'fisica-bande', 'diodi-giunzione-iv'],
  },
  {
    id: 'fisica-deriva-resistivita',
    part: 'fisica',
    title: 'Corrente di deriva e resistività del Silicio',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/02-fisica-stato-solido/',
    chapterLabel: 'Cap. 2 — Fisica dello Stato Solido',
    openers: [
      {
        id: 'fis-dr-op1',
        prompt: 'Descrivi il meccanismo della corrente di deriva in un semiconduttore sottoposto a campo elettrico $E$ e ricava l’espressione della conducibilità $\\sigma$ e della resistività $\\rho$ del silicio.',
        angle: 'Domanda Principale',
        hint: 'Parti da $v_d = \\mu E$, poi somma i contributi di elettroni e lacune in $J_{\\text{drift}}$.',
        keyPoints: [
          'Il campo elettrico $E$ accelera i portatori tra urti col reticolo, producendo una ==velocità media di deriva== ==$v_n = -\\mu_n E$== e ==$v_p = +\\mu_p E$==.',
          'Densità di corrente di deriva: ==$J_{\\text{drift}} = q(n\\mu_n + p\\mu_p)E = \\sigma E$==.',
          'Conducibilità ==$\\sigma = q(n\\mu_n + p\\mu_p)$== e resistività ==$\\rho = 1/\\sigma$==.',
          'Nel silicio ==$\\mu_n > \\mu_p$== (elettroni circa ==$2.5\\text{--}3\\times$ più mobili== delle lacune).',
        ],
      },
    ],
    followUps: [
      {
        id: 'fis-dr-f1',
        prompt: 'Come varia la mobilità $\\mu$ al crescere del drogaggio o della temperatura, e cosa succede comunque alla conducibilità $\\sigma$ quando aumenti il drogaggio?',
        angle: 'What-If',
        hint: 'Più urti con ioni/reticolo riducono $\\mu$, ma in $\\sigma = q N_D \\mu_n$ il fattore $N_D$ cresce di ordini di grandezza.',
        keyPoints: [
          'Al crescere di drogaggio o temperatura aumentano gli urti (==scattering==), quindi ==la mobilità $\\mu$ diminuisce==.',
          'Tuttavia, aumentando il drogaggio ==la conducibilità $\\sigma$ cresce== (e ==$\\rho$ diminuisce==) perché la crescita di $n$ o $p$ di molti ordini di grandezza domina sul calo di $\\mu$.',
        ],
      },
    ],
    neighbors: ['fisica-portatori-drogaggio', 'fisica-bande', 'diodi-giunzione-iv'],
  },
  {
    id: 'fisica-bande',
    part: 'fisica',
    title: 'Modello a bande di energia',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/02-fisica-stato-solido/',
    chapterLabel: 'Cap. 2 — Fisica dello Stato Solido',
    openers: [
      {
        id: 'fis-bn-op1',
        prompt: 'Spiega il modello a bande di energia di un semiconduttore (banda di valenza, banda di conduzione, gap $E_G$) e come i drogaggi di tipo $N$ e di tipo $P$ introducono livelli energetici nel gap.',
        angle: 'Domanda Principale',
        hint: 'Definisci $E_V$, $E_C$ e $E_G = E_C - E_V$, poi posiziona $E_D$ appena sotto $E_C$ ed $E_A$ appena sopra $E_V$.',
        keyPoints: [
          '==Banda di valenza ($E_V$)== (elettroni nei legami covalenti) e ==banda di conduzione ($E_C$)== (elettroni liberi) separate dal ==bandgap $E_G = E_C - E_V$== ($\\approx 1.12\\,\\text{eV}$ nel Si).',
          'Drogaggio tipo $N$: i donori creano livelli ==$E_D$ appena sotto $E_C$== $\\implies$ basta pochissima energia termica per promuovere elettroni in banda di conduzione.',
          'Drogaggio tipo $P$: gli accettori creano livelli ==$E_A$ appena sopra $E_V$== $\\implies$ catturano facilmente elettroni dalla valenza lasciando ==lacune mobili==.',
        ],
      },
    ],
    followUps: [
      {
        id: 'fis-bn-f1',
        prompt: 'Cosa distingue nel modello a bande un conduttore, un semiconduttore e un isolante?',
        angle: 'Confronto',
        hint: 'Guarda l’ampiezza del gap $E_G$ rispetto all’energia termica disponibile a temperatura ambiente.',
        keyPoints: [
          '**Conduttore:** banda di valenza e conduzione ==sovrapposte== (o parzialmente riempite), ==$E_G = 0$==.',
          '**Semiconduttore:** ==gap moderato== ($\\sim 1\\,\\text{eV}$, nel Si $1.12\\,\\text{eV}$): a $T > 0$ l’agitazione termica promuove elettroni in conduzione.',
          '**Isolante:** ==gap molto ampio== ($> 4\\text{--}5\\,\\text{eV}$): conduzione trascurabile a temperatura ambiente.',
        ],
      },
      {
        id: 'fis-bn-f2',
        prompt: 'Perché i livelli energetici dei donori ($E_D$) e degli accettori ($E_A$) si trovano molto vicini ai bordi $E_C$ ed $E_V$ e che conseguenza pratica ha a temperatura ambiente?',
        angle: 'Meccanismo',
        hint: 'Energia di ionizzazione molto minore di $E_G$ $\\implies$ ionizzazione completa a $300\\,\\text{K}$.',
        keyPoints: [
          'La distanza $E_C - E_D$ (o $E_A - E_V$) è ==molto minore di $E_G$== (bassa energia di ionizzazione).',
          'Di conseguenza a temperatura ambiente si ha ==ionizzazione completa== dei droganti: ==$n \\approx N_D$== (o ==$p \\approx N_A$==).',
        ],
      },
      {
        id: 'fis-bn-f3',
        prompt: 'Cosa accade alla resistività $\\rho$ del silicio intrinseco se lo droghi anche solo con una piccola concentrazione di donori $N_D = 10^{15}\\,\\text{cm}^{-3}$?',
        angle: 'What-If',
        hint: 'Confronta $n \\approx 10^{15}$ con $n_i \\approx 10^{10}\\,\\text{cm}^{-3}$ in $\\sigma = q(n\\mu_n + p\\mu_p)$.',
        keyPoints: [
          'Gli elettroni liberi passano da $10^{10}$ a $10^{15}\\,\\text{cm}^{-3}$ (==cinque ordini di grandezza in più==).',
          'La conducibilità ==$\\sigma \\approx q N_D \\mu_n$== cresce dello stesso fattore e la resistività ==$\\rho = 1/\\sigma$ crolla== di circa $5$ ordini di grandezza.',
        ],
      },
    ],
    neighbors: ['fisica-portatori-drogaggio', 'diodi-giunzione-iv', 'mos-condensatore'],
  },

  // =========================================================================
];
