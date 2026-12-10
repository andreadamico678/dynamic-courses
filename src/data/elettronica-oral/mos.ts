import type { OralTopicNode } from './types';

export const MOS_NODES: OralTopicNode[] = [
  // 3. TRANSISTORI MOS
  // =========================================================================
  {
    id: 'mos-condensatore',
    part: 'mos',
    title: 'Regioni di funzionamento del condensatore MOS',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/02-transistori-mos/05-struttura-fisica-mos/',
    chapterLabel: 'Cap. 5 — Struttura Fisica del MOSFET',
    openers: [
      {
        id: 'mos-cap-op1',
        prompt: 'Descrivi la struttura del condensatore MOS (substrato di tipo $P$) e le sue tre regioni di funzionamento al variare della tensione di Gate $V_G$: accumulazione, svuotamento e inversione.',
        angle: 'Domanda Principale',
        hint: 'Segui il comportamento delle lacune e degli elettroni sotto l’ossido al crescere di $V_G$ da negativo a superiore a $V_{th}$.',
        keyPoints: [
          'Struttura: elettrodo di Gate (metallo/polisilicio), isolante $\\text{SiO}_2$ di spessore $t_{ox}$ ($C_{ox} = \\varepsilon_{ox}/t_{ox}$), substrato semiconduttore (Body di tipo $P$).',
          '**Accumulazione ($V_G < 0$):** il Gate negativo richiama lacune (maggioritari) all’interfaccia ossido–silicio.',
          '**Svuotamento ($0 < V_G < V_{th}$):** il Gate positivo respinge le lacune lasciando una regione svuotata di ioni accettori negativi fissi.',
          '**Inversione ($V_G \\ge V_{th}$):** il campo richiama elettroni all’interfaccia fino a superare la concentrazione di substrato, formando lo strato di inversione (canale conduttivo di tipo $N$).',
        ],
      },
    ],
    followUps: [
      {
        id: 'mos-cap-f1',
        prompt: 'Cosa accade alla tensione di soglia $V_{th}$ se il terminale di Source è a potenziale più alto del Body ($V_{SB} > 0$)? Come si chiama questo fenomeno?',
        angle: 'What-If',
        hint: 'Effetto Body: la regione di svuotamento si allarga, serve più carica sul Gate per invertire il canale.',
        keyPoints: [
          'È l’**effetto Body**: con $V_{SB} > 0$ la giunzione Source–Body è più polarizzata inversamente, la zona svuotata si allarga e contiene più carica fissa.',
          'Serve quindi una tensione di Gate maggiore per formare il canale: nei parametri empirici del modello tecnologico/SPICE, $V_{th} = V_{th0} + \\gamma\\left(\\sqrt{2\\phi_F + V_{SB}} - \\sqrt{2\\phi_F}\\right)$ aumenta al crescere di $V_{SB}$.',
        ],
      },
    ],
    neighbors: ['mos-triodo-saturazione', 'mos-capacita', 'fisica-bande'],
  },
  {
    id: 'mos-triodo-saturazione',
    part: 'mos',
    title: 'Corrente in regione di triodo, saturazione e modulazione di lunghezza di canale',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/02-transistori-mos/06-caratteristiche-corrente/',
    chapterLabel: 'Cap. 6 — Caratteristiche Statiche di Corrente',
    openers: [
      {
        id: 'mos-ts-op1',
        prompt: 'Spiega il funzionamento dell’NMOS in regione di triodo e in regione di saturazione: quali sono le condizioni sulle tensioni, le equazioni di $I_D$ e cosa succede fisicamente al canale al pinch-off?',
        angle: 'Domanda Principale',
        hint: 'Definisci $V_{OV} = V_{GS} - V_{th}$, confronta $V_{DS}$ con $V_{OV}$ e spiega perché la corrente non si azzera al pinch-off.',
        keyPoints: [
          '**Interdizione:** $V_{GS} < V_{th} \\implies I_D = 0$.',
          '**Triodo ($V_{GS} \\ge V_{th}$, $V_{DS} < V_{GS} - V_{th}$):** il canale è continuo da Source a Drain con profilo a cuneo; $I_D = k_n\' \\frac{W}{L} \\left[(V_{GS} - V_{th})V_{DS} - \\frac{1}{2}V_{DS}^2\\right]$. Per $V_{DS}$ piccolo si comporta come resistore $R_{on} = [k_n\'(W/L)V_{OV}]^{-1}$.',
          '**Saturazione ($V_{GS} \\ge V_{th}$, $V_{DS} \\ge V_{GS} - V_{th}$):** al Drain la tensione canale–Gate scende a $V_{th}$ (**pinch-off**); gli elettroni che arrivano al punto di strozzamento vengono trascinati al Drain dal campo elettrico della zona svuotata, quindi $I_D$ **non** si azzera ma resta quasi costante: $I_D = \\frac{1}{2} k_n\' \\frac{W}{L} (V_{GS} - V_{th})^2$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'mos-ts-f1',
        prompt: 'Cos’è la modulazione di lunghezza di canale, come modifica l’equazione della corrente in saturazione e quale parametro introduce nel modello di piccolo segnale?',
        angle: 'Meccanismo',
        hint: 'Al crescere di $V_{DS} > V_{OV}$, il punto di pinch-off arretra verso il Source riducendo $L_{\\text{eff}}$.',
        keyPoints: [
          'Aumentando $V_{DS}$ oltre $V_{OV}$, la zona svuotata al Drain si allarga e il punto di pinch-off arretra verso il Source: la lunghezza effettiva del canale $L_{\\text{eff}} = L - \\Delta L$ diminuisce.',
          'Poiché $I_D \\propto 1/L_{\\text{eff}}$, la corrente in saturazione cresce leggermente con $V_{DS}$: $I_D = \\frac{1}{2}k_n\'\\frac{W}{L}(V_{GS}-V_{th})^2(1 + \\lambda V_{DS})$.',
          'Nel piccolo segnale introduce una resistenza finita tra Drain e Source: $r_o = \\left(\\frac{\\partial I_D}{\\partial V_{DS}}\\right)^{-1} \\approx \\frac{1}{\\lambda I_D}$.',
        ],
      },
      {
        id: 'mos-ts-f2',
        prompt: 'Nel PMOS, come cambiano le condizioni di triodo e saturazione rispetto all’NMOS?',
        angle: 'Confronto',
        hint: 'Tensioni invertite ($V_{SG} \\ge |V_{tp}|$ e $V_{SD}$ rispetto a $V_{SG} - |V_{tp}|$).',
        keyPoints: [
          'Il PMOS conduce con lacune quando il Gate è più negativo del Source: $V_{SG} \\ge |V_{tp}|$.',
          'Triodo: $V_{SD} < V_{SG} - |V_{tp}|$; Saturazione: $V_{SD} \\ge V_{SG} - |V_{tp}|$, con corrente uscente dal Drain.',
        ],
      },
    ],
    neighbors: ['mos-piccolo-segnale', 'mos-capacita', 'mos-polarizzazione', 'mos-condensatore'],
  },
  {
    id: 'mos-capacita',
    part: 'mos',
    title: 'Capacità nella regione di triodo e saturazione e frequenza di transizione',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/02-transistori-mos/08-capacita-parassite/',
    chapterLabel: 'Cap. 8 — Capacità Parassite del MOSFET',
    openers: [
      {
        id: 'mos-cap-op2',
        prompt: 'Come si ripartiscono le capacità parassite di un MOSFET tra interdizione, triodo e saturazione, e come si esprime la frequenza di transizione $f_T$?',
        angle: 'Domanda Principale',
        hint: 'Interdizione: $C_{gb} = C_{GBO}L$; Triodo: $1/2$ e $1/2$ (+ overlap); Saturazione: $2/3\\,C_{GC}$ al Source e solo overlap al Drain; $f_T = g_m / (2\\pi C_{GC})$.',
        keyPoints: [
          '**Interdizione:** non esiste canale conduttivo, quindi $C_{gs} = C_{GSO}W$, $C_{gd} = C_{GDO}W$ e la capacità verso il substrato vale $C_{gb} = C_{GBO}L$ (solo bordo/overlap).',
          '**Triodo:** il canale è simmetrico tra Source e Drain, quindi $C_{GC} = C_{ox}\'\' W L$ si divide a metà: $C_{gs} = \\frac{1}{2}C_{GC} + C_{ov}$, $C_{gd} = \\frac{1}{2}C_{GC} + C_{ov}$.',
          '**Saturazione:** il canale è strozzato al Drain, quindi $C_{gs} = \\frac{2}{3}C_{GC} + C_{ov}$ mentre $C_{gd} = C_{ov}$ (solo sovrapposizione).',
          '**Frequenza di transizione $f_T$:** frequenza in cui il guadagno di corrente in corto circuito $|i_d / i_g|$ vale $1$: nelle stime di corso si usa $C_{gs}+C_{gd} \\approx C_{GC} = C_{ox}\'\' W L$, ottenendo $f_T = \\frac{g_m}{2\\pi C_{GC}} = \\frac{\\mu_n (V_{GS}-V_{th})}{2\\pi L^2}$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'mos-cap-f2',
        prompt: 'Come scala la frequenza di transizione $f_T$ rispetto alla lunghezza di canale $L$ e alla tensione di overdrive $V_{OV}$?',
        angle: 'Relazione / Grafico',
        hint: 'Sostituisci $g_m = k_n\'(W/L)V_{OV}$ e $C_{GC} = C_{ox}\'\' W L$: $W$ si semplifica!',
        keyPoints: [
          'Poiché $g_m = \\mu_n C_{ox}\'\' (W/L)V_{OV}$ e $C_{GC} = C_{ox}\'\' W L$, sia $W$ sia $C_{ox}\'\'$ si elidono dando esattamente $f_T = \\frac{\\mu_n V_{OV}}{2\\pi L^2}$.',
          'Dimezzare la lunghezza di canale $L$ quadruplica $f_T$: ecco perché lo scaling tecnologico di $L$ aumenta drasticamente la velocità.',
        ],
      },
    ],
    neighbors: ['mos-piccolo-segnale', 'mos-triodo-saturazione', 'stadi-risposta-frequenza'],
  },
  {
    id: 'mos-polarizzazione',
    part: 'mos',
    title: 'Rete di polarizzazione a 3 resistori e a 4 resistori',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/02-transistori-mos/09-polarizzazione-dc/',
    chapterLabel: 'Cap. 9 — Polarizzazione DC del MOSFET',
    openers: [
      {
        id: 'mos-pol-op1',
        prompt: 'Confronta la rete di polarizzazione a 3 resistori con quella a 4 resistori per un MOSFET: perché la prima è sensibile alle tolleranze di fabbricazione e come la resistenza di Source $R_S$ stabilizza il punto di lavoro $Q$?',
        angle: 'Domanda Principale',
        hint: '3 resistori = $V_{GS} = V_G$ fissa; 4 resistori = $V_{GS} = V_G - I_D R_S$ (retroazione negativa DC).',
        keyPoints: [
          '**Rete a 3 resistori ($R_1, R_2, R_D$):** il partitore al Gate fissa direttamente $V_{GS} = V_G = V_{DD}\\frac{R_2}{R_1+R_2}$ (poiché $I_G = 0$). Poiché $I_D \\propto k_n(V_G - V_{th})^2$, piccole variazioni di $V_{th}$ o $k_n$ causano enormi variazioni di $I_D$.',
          '**Rete a 4 resistori ($R_1, R_2, R_D, R_S$):** inserendo $R_S$ al Source, $V_{GS} = V_G - I_D R_S$.',
          '**Meccanismo stabilizzante:** se $I_D$ tende a crescere (es. per un MOS con $V_{th}$ più bassa), cresce $V_S = I_D R_S$, quindi $V_{GS} = V_G - V_S$ diminuisce e contrasta l’aumento di $I_D$ (retroazione negativa DC).',
          'A fine calcolo occorre sempre verificare che il MOS sia effettivamente in saturazione ($V_{DS} \\ge V_{GS} - V_{th}$).',
        ],
      },
    ],
    followUps: [
      {
        id: 'mos-pol-f1',
        prompt: 'Se il resistore $R_S$ stabilizza il punto DC, perché negli amplificatori Common Source spesso si mette un condensatore di bypass $C_S$ in parallelo a $R_S$?',
        angle: 'What-If',
        hint: 'Separazione DC/AC: vuoi la retroazione in DC ma non vuoi ridurre il guadagno AC.',
        keyPoints: [
          'In DC il condensatore $C_S$ è un circuito aperto, quindi $R_S$ continua a stabilizzare il punto di lavoro $Q$.',
          'In AC a centro banda $C_S$ è un corto circuito verso massa, escludendo $R_S$ dal percorso di segnale per non abbattere il guadagno di tensione ($|A_v|$ passa da $\\frac{g_m R_D}{1 + g_m R_S}$ a $g_m R_D$).',
        ],
      },
      {
        id: 'mos-pol-f2',
        prompt: 'Come si imposta la polarizzazione a 4 resistori se al posto di un NMOS usi un transistore PMOS?',
        angle: 'Confronto',
        hint: 'Source verso $V_{DD}$ tramite $R_S$, Drain verso massa (o $-V_{SS}$) tramite $R_D$.',
        keyPoints: [
          'Nel PMOS il Source è collegato a $V_{DD}$ attraverso $R_S$, il Drain va a massa attraverso $R_D$ e il partitore $R_1, R_2$ fissa $V_G < V_S$.',
          'Il meccanismo stabilizzante è identico: se $I_D$ cresce, $V_S = V_{DD} - I_D R_S$ scende, riducendo $V_{SG} = V_S - V_G$ e frenando $I_D$.',
        ],
      },
    ],
    neighbors: ['mos-triodo-saturazione', 'mos-piccolo-segnale', 'stadi-cs', 'stadi-cd'],
  },
  {
    id: 'mos-piccolo-segnale',
    part: 'mos',
    title: 'Modello di piccolo segnale del transistore MOS',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/02-transistori-mos/07-modello-piccolo-segnale/',
    chapterLabel: 'Cap. 7 — Modello di Piccolo Segnale',
    openers: [
      {
        id: 'mos-ps-op1',
        prompt: 'Disegna e spiega il modello di piccolo segnale del MOSFET in saturazione (modello a $\\pi$ ibrido), indicando il significato e le formule della transconduttanza $g_m$ e della resistenza di uscita $r_o$.',
        angle: 'Domanda Principale',
        hint: 'Gate aperto, generatore pilotato $g_m v_{gs}$ tra Drain e Source, $r_o$ in parallelo; le tre espressioni di $g_m$.',
        keyPoints: [
          'Tra Gate e Source circuito aperto ($i_g = 0$ a centro banda); tra Drain e Source generatore di corrente controllato in tensione $g_m v_{gs}$ in parallelo a $r_o$.',
          'Tre espressioni equivalenti di $g_m = \\frac{\\partial I_D}{\\partial V_{GS}}\\big|_Q$: $g_m = k_n\'\\frac{W}{L}V_{OV} = \\sqrt{2 k_n\' \\frac{W}{L} I_D} = \\frac{2 I_D}{V_{OV}}$.',
          'Resistenza di uscita da modulazione di lunghezza di canale: $r_o = \\frac{1}{\\lambda I_D}$.',
          'Guadagno intrinseco massimo del singolo transistore: $|A_{v0}| = g_m r_o$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'mos-ps-f1',
        prompt: 'Come dipende $g_m$ dalla corrente $I_D$ se mantieni fissa la geometria $(W/L)$ rispetto al caso in cui mantieni fissa la tensione di overdrive $V_{OV}$?',
        angle: 'Trappola',
        hint: 'Confronta $g_m = \\sqrt{2 k_n\' (W/L) I_D}$ con $g_m = 2 I_D / V_{OV}$.',
        keyPoints: [
          'A geometria $(W/L)$ fissa: $g_m \\propto \\sqrt{I_D}$ (quadruplicare $I_D$ raddoppia $g_m$).',
          'A tensione di overdrive $V_{OV}$ fissa (scalando $W/L$ insieme a $I_D$): $g_m = 2I_D/V_{OV} \\propto I_D$ (crescita lineare).',
        ],
      },
      {
        id: 'mos-ps-f2',
        prompt: 'Come cambia il modello a $\\pi$ ibrido di piccolo segnale passando da un NMOS a un PMOS?',
        angle: 'Confronto',
        hint: 'Topologia identica! Le variazioni di piccolo segnale hanno lo stesso segno rispetto al punto di lavoro.',
        keyPoints: [
          'La topologia del modello a $\\pi$ ibrido è **identica** tra NMOS e PMOS (Gate aperto, $g_m v_{gs}$ tra Drain e Source, $r_o$ in parallelo), pur scambiando intuitivamente in DC $V_{GS} \\to V_{SG}$.',
          'Si mantengono le stesse equazioni di $g_m$ e $r_o = 1/(\\lambda |I_D|)$ calcolate al punto di lavoro $Q$.',
        ],
      },
      {
        id: 'mos-ps-f3',
        prompt: 'Nel modello di piccolo segnale del MOSFET, che effetto ha la resistenza $r_o$ quando lo stadio è chiuso su un carico resistivo $R_D$?',
        angle: 'Meccanismo',
        hint: '$r_o$ è in parallelo a $R_D$ (riduce leggermente il guadagno a $g_m(R_D \\parallel r_o)$).',
        keyPoints: [
          'Con il Source a massa AC, $r_o$ collega il Drain a massa in parallelo al resistore di carico $R_D$.',
          'La resistenza equivalente di uscita diventa $R_D \\parallel r_o$, riducendo il guadagno rispetto al caso ideale $r_o \\to \\infty$.',
        ],
      },
    ],
    neighbors: ['mos-triodo-saturazione', 'mos-capacita', 'stadi-cs', 'stadi-cd', 'stadi-cg'],
  },

  // =========================================================================
];
