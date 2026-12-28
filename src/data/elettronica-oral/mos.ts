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
          'Struttura: ==Gate==, isolante ==$\\text{SiO}_2$== ($C_{ox} = \\varepsilon_{ox}/t_{ox}$), substrato ==Body di tipo $P$==.',
          '**Accumulazione (==$V_G < 0$==):** il Gate negativo ==richiama lacune== all’interfaccia ossido–silicio.',
          '**Svuotamento (==$0 < V_G < V_{th}$==):** il Gate positivo ==respinge le lacune== scoprendo ==ioni accettori negativi fissi==.',
          '**Inversione (==$V_G \\ge V_{th}$==):** si accumulano ==elettroni all’interfaccia== formando lo ==strato di inversione (canale conduttivo $N$)==.',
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
          'È l’==effetto Body==: con ==$V_{SB} > 0$== la giunzione Source–Body è più polarizzata inversamente e ==la zona svuotata si allarga==.',
          'Serve più carica sul Gate per formare il canale $\\implies$ ==$V_{th}$ aumenta al crescere di $V_{SB}$== ($V_{th} = V_{th0} + \\gamma(\\sqrt{2\\phi_F + V_{SB}} - \\sqrt{2\\phi_F})$).',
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
          '**Interdizione:** ==$V_{GS} < V_{th} \\implies I_D = 0$==.',
          '**Triodo (==$V_{DS} < V_{GS} - V_{th}$==):** canale continuo; ==$I_D = k_n\' \\frac{W}{L} \\left[(V_{GS} - V_{th})V_{DS} - \\frac{1}{2}V_{DS}^2\\right]$== (per $V_{DS}$ piccolo: ==resistore $R_{on}$==).',
          '**Saturazione (==$V_{DS} \\ge V_{GS} - V_{th}$==):** ==pinch-off== al Drain; gli elettroni vengono ==trascinati dal campo della zona svuotata==, quindi $I_D$ ==non si azzera== ma resta costante: ==$I_D = \\frac{1}{2} k_n\' \\frac{W}{L} (V_{GS} - V_{th})^2$==.',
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
          'Oltre $V_{OV}$, il ==punto di pinch-off arretra verso il Source== riducendo ==$L_{\\text{eff}} = L - \\Delta L$==.',
          'La corrente in saturazione cresce leggermente con $V_{DS}$: ==$I_D = \\frac{1}{2}k_n\'\\frac{W}{L}(V_{GS}-V_{th})^2(1 + \\lambda V_{DS})$==.',
          'Nel piccolo segnale introduce una ==resistenza di uscita finita==: ==$r_o \\approx \\frac{1}{\\lambda I_D}$==.',
        ],
      },
      {
        id: 'mos-ts-f2',
        prompt: 'Nel PMOS, come cambiano le condizioni di triodo e saturazione rispetto all’NMOS?',
        angle: 'Confronto',
        hint: 'Tensioni invertite ($V_{SG} \\ge |V_{tp}|$ e $V_{SD}$ rispetto a $V_{SG} - |V_{tp}|$).',
        keyPoints: [
          'Conduce con lacune quando il Gate è più negativo del Source: ==$V_{SG} \\ge |V_{tp}|$==.',
          '**Triodo:** ==$V_{SD} < V_{SG} - |V_{tp}|$==; **Saturazione:** ==$V_{SD} \\ge V_{SG} - |V_{tp}|$==, con corrente uscente dal Drain.',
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
          '**Interdizione:** nessun canale $\\implies$ solo overlap su $C_{gs}, C_{gd}$ e capacità verso substrato ==$C_{gb} = C_{GBO}L$==.',
          '**Triodo:** canale simmetrico $\\implies$ ==$C_{gs} = \\frac{1}{2}C_{GC} + C_{ov}$==, ==$C_{gd} = \\frac{1}{2}C_{GC} + C_{ov}$== (con $C_{GC} = C_{ox}\'\' W L$).',
          '**Saturazione:** canale strozzato al Drain $\\implies$ ==$C_{gs} = \\frac{2}{3}C_{GC} + C_{ov}$==, ==$C_{gd} = C_{ov}$== (solo sovrapposizione).',
          '**Frequenza di transizione ==$f_T$==:** frequenza a ==guadagno di corrente unitario $|i_d / i_g| = 1$==; ==$f_T = \\frac{g_m}{2\\pi C_{GC}} = \\frac{\\mu_n (V_{GS}-V_{th})}{2\\pi L^2}$==.',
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
          'Sia $W$ sia $C_{ox}\'\'$ si semplificano, dando ==$f_T = \\frac{\\mu_n V_{OV}}{2\\pi L^2}$== (==indipendente da $W$==).',
          '==$f_T \\propto 1/L^2$== (dimezzare $L$ quadruplica $f_T$) e ==$f_T \\propto V_{OV}$==.',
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
          '**3 resistori ($R_1, R_2, R_D$):** il partitore fissa ==$V_{GS} = V_G$== ($I_G = 0$); piccole variazioni di ==$V_{th}$ o $k_n$== causano ==grandi variazioni di $I_D$==.',
          '**4 resistori ($R_1, R_2, R_D, R_S$):** inserendo $R_S$ al Source vale ==$V_{GS} = V_G - I_D R_S$==.',
          '**Stabilizzazione (==retroazione negativa DC==):** se $I_D$ cresce $\\implies$ ==$V_S = I_D R_S$ cresce== $\\implies$ ==$V_{GS}$ diminuisce==, frenando $I_D$.',
          'Verifica finale obbligatoria: controllare la ==saturazione ($V_{DS} \\ge V_{GS} - V_{th}$)==.',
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
          'In ==DC $C_S$ è un circuito aperto== $\\implies$ $R_S$ mantiene la ==stabilizzazione del punto $Q$==.',
          'In ==AC a centro banda $C_S$ è un corto circuito== $\\implies$ esclude $R_S$ evitando di ==abbattere il guadagno AC== (da $\\frac{g_m R_D}{1 + g_m R_S}$ torna a $g_m R_D$).',
        ],
      },
      {
        id: 'mos-pol-f2',
        prompt: 'Come si imposta la polarizzazione a 4 resistori se al posto di un NMOS usi un transistore PMOS?',
        angle: 'Confronto',
        hint: 'Source verso $V_{DD}$ tramite $R_S$, Drain verso massa (o $-V_{SS}$) tramite $R_D$.',
        keyPoints: [
          '==Source verso $V_{DD}$ tramite $R_S$==, ==Drain verso massa tramite $R_D$==, partitore $R_1, R_2$ fissa $V_G < V_S$.',
          'Se $I_D$ cresce, ==$V_S = V_{DD} - I_D R_S$ scende== $\\implies$ ==$V_{SG} = V_S - V_G$ diminuisce==, stabilizzando $I_D$.',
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
          '==Gate aperto ($i_g = 0$)==; tra Drain e Source ==generatore pilotato $g_m v_{gs}$== in parallelo a ==$r_o$==.',
          'Tre espressioni di $g_m = \\frac{\\partial I_D}{\\partial V_{GS}}\\big|_Q$: ==$g_m = k_n\'\\frac{W}{L}V_{OV} = \\sqrt{2 k_n\' \\frac{W}{L} I_D} = \\frac{2 I_D}{V_{OV}}$==.',
          'Resistenza di uscita: ==$r_o = \\frac{1}{\\lambda I_D}$== (da modulazione di lunghezza di canale).',
          'Guadagno intrinseco massimo: ==$|A_{v0}| = g_m r_o$==.',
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
          'A ==$(W/L)$ fissa==: ==$g_m \\propto \\sqrt{I_D}$== (quadruplicare $I_D$ raddoppia $g_m$).',
          'A ==$V_{OV}$ fissa== (scalando $W/L$ con $I_D$): ==$g_m = 2I_D/V_{OV} \\propto I_D$== (lineare).',
        ],
      },
      {
        id: 'mos-ps-f2',
        prompt: 'Come cambia il modello a $\\pi$ ibrido di piccolo segnale passando da un NMOS a un PMOS?',
        angle: 'Confronto',
        hint: 'Topologia identica! Le variazioni di piccolo segnale hanno lo stesso segno rispetto al punto di lavoro.',
        keyPoints: [
          'La topologia del modello a $\\pi$ ibrido è ==identica tra NMOS e PMOS== (Gate aperto, $g_m v_{gs}$ tra Drain e Source, $r_o$ in parallelo).',
          'Valgono le ==stesse formule per $g_m$ e $r_o = 1/(\\lambda |I_D|)$== calcolate in $Q$.',
        ],
      },
      {
        id: 'mos-ps-f3',
        prompt: 'Nel modello di piccolo segnale del MOSFET, che effetto ha la resistenza $r_o$ quando lo stadio è chiuso su un carico resistivo $R_D$?',
        angle: 'Meccanismo',
        hint: '$r_o$ è in parallelo a $R_D$ (riduce leggermente il guadagno a $g_m(R_D \\parallel r_o)$).',
        keyPoints: [
          'Con il Source a massa AC, ==$r_o$ finisce in parallelo a $R_D$==.',
          'La resistenza equivalente di uscita diventa ==$R_D \\parallel r_o$==, ==riducendo il guadagno== rispetto al caso $r_o \\to \\infty$.',
        ],
      },
    ],
    neighbors: ['mos-triodo-saturazione', 'mos-capacita', 'stadi-cs', 'stadi-cd', 'stadi-cg'],
  },

  // =========================================================================
];
