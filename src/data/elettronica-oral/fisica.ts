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
          'Nel silicio intrinseco l’agitazione termica rompe legami covalenti creando coppie elettrone–lacuna: $n = p = n_i \\approx 10^{10}\\,\\text{cm}^{-3}$ a $300\\,\\text{K}$.',
          'Legge dell’azione di massa all’equilibrio termico: $n \\cdot p = n_i^2$, valida sia nel silicio intrinseco sia in quello drogato.',
          'Drogaggio di tipo $N$ (donori pentavalenti $N_D \\gg n_i$): $n \\approx N_D$ (maggioritari) e $p \\approx n_i^2 / N_D$ (minoritari).',
          'Drogaggio di tipo $P$ (accettori trivalenti $N_A \\gg n_i$): $p \\approx N_A$ (maggioritari) e $n \\approx n_i^2 / N_A$ (minoritari).',
        ],
      },
      {
        id: 'fis-pd-op2',
        prompt: 'Perché il silicio drogato di tipo $N$ rimane elettricamente neutro nel suo complesso nonostante abbia molti più elettroni liberi che lacune?',
        angle: 'Domanda Principale',
        hint: 'Considera gli ioni donori fissi nel reticolo cristallino.',
        keyPoints: [
          'Ogni atomo donore cede un elettrone in banda di conduzione diventando uno ione positivo fisso $N_D^+$ nel reticolo.',
          'Condizione di neutralità di carica: $p + N_D = n + N_A$ (per solo tipo $N$: $n = p + N_D \\approx N_D$).',
          'Le cariche mobili negative bilanciano esattamente gli ioni fissi positivi: il cristallo resta macroscopicamente neutro.',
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
          '$n_i$ cresce esponenzialmente con $T$ (circa raddoppia ogni $10\\,^\\circ\\text{C}$ nel silicio).',
          'I portatori **maggioritari** restano quasi costanti ($\\approx N_D$ o $N_A$) finché $n_i$ non raggiunge il drogaggio.',
          'I portatori **minoritari** ($n_i^2 / N_D$) crescono come $n_i^2$, quindi sono estremamente sensibili alla temperatura (causando l’aumento di $I_S$ nei diodi).',
        ],
      },
      {
        id: 'fis-pd-f2',
        prompt: 'In termini di ordini di grandezza, quanto vale $n_i$ nel silicio a temperatura ambiente rispetto alla densità atomica del silicio e a un tipico drogaggio $N_D$?',
        angle: 'Relazione / Grafico',
        hint: 'Silicio $\\sim 5 \\times 10^{22}\\,\\text{cm}^{-3}$, $n_i \\sim 10^{10}\\,\\text{cm}^{-3}$, drogaggi $10^{15}\\text{--}10^{19}\\,\\text{cm}^{-3}$.',
        keyPoints: [
          'Densità atomica del Si: $\\approx 5 \\times 10^{22}\\,\\text{cm}^{-3}$.',
          'Concentrazione intrinseca a $300\\,\\text{K}$: $n_i \\approx 10^{10}\\,\\text{cm}^{-3}$.',
          'Drogaggi tipici: $10^{15}\\text{--}10^{19}\\,\\text{cm}^{-3}$, quindi $N_D \\gg n_i$ ma comunque una piccola frazione degli atomi del reticolo.',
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
          'Un campo elettrico $E$ accelera i portatori tra urti successivi con il reticolo, producendo una velocità media di deriva $v_n = -\\mu_n E$ e $v_p = +\\mu_p E$.',
          'Densità di corrente di deriva totale: $J_{\\text{drift}} = q(n\\mu_n + p\\mu_p)E = \\sigma E$.',
          'Conducibilità $\\sigma = q(n\\mu_n + p\\mu_p)$ e resistività $\\rho = 1/\\sigma$.',
          'Nel silicio $\\mu_n \\approx 1350\\,\\text{cm}^2/(\\text{V}\\cdot\\text{s})$ è circa $2.5\\text{--}3$ volte maggiore di $\\mu_p \\approx 480\\,\\text{cm}^2/(\\text{V}\\cdot\\text{s})$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'fis-dr-f1',
        prompt: 'Cosa succede alla velocità di deriva quando il campo elettrico $E$ diventa molto elevato? E come cambia la mobilità $\\mu$ al crescere del drogaggio?',
        angle: 'What-If',
        hint: 'Saturazione della velocità ($v_{\\text{sat}}$) e scattering da impurità ionizzate.',
        keyPoints: [
          'Ad alti campi elettrici la velocità di deriva non cresce più linearmente ma satura ($v_{\\text{sat}} \\approx 10^7\\,\\text{cm/s}$ nel Si).',
          'Al crescere del drogaggio aumentano gli urti con gli ioni droganti, quindi la mobilità $\\mu$ diminuisce (anche se la conducibilità $\\sigma$ cresce perché aumenta $n$ o $p$).',
        ],
      },
      {
        id: 'fis-dr-f2',
        prompt: 'Che impatto pratico ha il fatto che $\\mu_n > \\mu_p$ quando si progetta un Inverter CMOS simmetrico?',
        angle: 'Confronto',
        hint: 'Collega $\\mu_n / \\mu_p \\approx 2.5\\text{--}3$ al dimensionamento $(W/L)_p$ rispetto a $(W/L)_n$.',
        keyPoints: [
          'A parità di dimensioni $W/L$, il PMOS ha una corrente di conduzione $2.5\\text{--}3$ volte minore dell’NMOS.',
          'Per bilanciare tempi di salita/discesa e centrare $V_M = V_{DD}/2$, si dimensiona $(W/L)_p \\approx (\\mu_n/\\mu_p)(W/L)_n \\approx 2.5\\text{--}3\\,(W/L)_n$.',
        ],
      },
    ],
    neighbors: ['fisica-portatori-drogaggio', 'fisica-bande', 'dig-inverter'],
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
        prompt: 'Spiega il modello a bande di energia di un semiconduttore (banda di valenza, banda di conduzione, gap $E_G$), come i drogaggi donore e accettore introducono livelli nel gap e cosa accade nei semiconduttori compensati.',
        angle: 'Domanda Principale',
        hint: 'Confronta isolante, semiconduttore ($E_G \\approx 1.12\\,\\text{eV}$ nel Si) e conduttore, poi posiziona i livelli $E_D$ (sotto $E_C$) ed $E_A$ (sopra $E_V$) e applica la neutralità $n + N_A = p + N_D$.',
        keyPoints: [
          'Banda di valenza ($E_V$, elettroni legati nei legami covalenti) e banda di conduzione ($E_C$, elettroni liberi) separate dal bandgap $E_G = E_C - E_V$ ($\\approx 1.12\\,\\text{eV}$ nel Si).',
          'Drogaggio tipo $N$: i donori introducono stati permessi $E_D$ appena sotto $E_C$ (bassa energia di ionizzazione $\\approx 0.045\\,\\text{eV}$ $\\implies$ elettroni facilmente promossi in conduzione).',
          'Drogaggio tipo $P$: gli accettori introducono stati $E_A$ appena sopra $E_V$ (catturano facilmente elettroni dalla valenza lasciando lacune mobili).',
          'Semiconduttore compensato (sia $N_D$ sia $N_A$): vale $p + N_D = n + N_A$ insieme a $n\\cdot p = n_i^2$; il comportamento dipende dal drogaggio netto $|N_D - N_A|$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'fis-bn-f1',
        prompt: 'Cosa distingue nel modello a bande un conduttore, un semiconduttore e un isolante?',
        angle: 'Confronto',
        hint: 'Guarda l’ampiezza del gap $E_G$ rispetto all’energia termica $kT$.',
        keyPoints: [
          'Conduttore: banda di valenza e conduzione sovrapposte (o banda parzialmente piena), $E_G = 0$.',
          'Semiconduttore: gap moderato ($\\sim 1\\,\\text{eV}$, nel Si $1.12\\,\\text{eV}$), a $T > 0$ una frazione di elettroni salta in conduzione.',
          'Isolante: gap molto ampio ($> 4\\text{--}5\\,\\text{eV}$, es. $\\text{SiO}_2 \\approx 9\\,\\text{eV}$), conduzione trascurabile a temperatura ambiente.',
        ],
      },
      {
        id: 'fis-bn-f2',
        prompt: 'Perché i livelli energetici introdotti dai donori ($E_D$) e dagli accettori ($E_A$) sono detti "superficiali" (vicini a $E_C$ ed $E_V$) e cosa comporta a temperatura ambiente?',
        angle: 'Meccanismo',
        hint: 'Energia di ionizzazione $\\sim 0.04\\text{--}0.05\\,\\text{eV}$ rispetto a $kT \\approx 0.026\\,\\text{eV}$ (ionizzazione completa).',
        keyPoints: [
          'Nel silicio $E_C - E_D \\approx 0.045\\,\\text{eV}$ ed $E_A - E_V \\approx 0.045\\,\\text{eV}$, molto più piccoli di $E_G = 1.12\\,\\text{eV}$.',
          'A temperatura ambiente ($300\\,\\text{K}$) l’energia termica è sufficiente a ionizzare praticamente tutti gli atomi droganti ($n \\approx N_D$ o $p \\approx N_A$).',
        ],
      },
      {
        id: 'fis-bn-f3',
        prompt: 'Cosa accade alla resistività $\\rho$ del silicio intrinseco se lo droghi anche solo con una piccola concentrazione di donori $N_D = 10^{15}\\,\\text{cm}^{-3}$?',
        angle: 'What-If',
        hint: 'Confronta $n \\approx 10^{15}$ con $n_i \\approx 10^{10}\\,\\text{cm}^{-3}$ nella formula $\\sigma = q(n\\mu_n + p\\mu_p)$.',
        keyPoints: [
          'La concentrazione di elettroni liberi passa da $10^{10}$ a $10^{15}\\,\\text{cm}^{-3}$ (cinque ordini di grandezza in più).',
          'La conducibilità $\\sigma \\approx q N_D \\mu_n$ cresce di circa cinque ordini di grandezza e la resistività $\\rho = 1/\\sigma$ crolla dello stesso fattore.',
        ],
      },
    ],
    neighbors: ['fisica-portatori-drogaggio', 'diodi-giunzione-iv', 'mos-condensatore'],
  },

  // =========================================================================
];
