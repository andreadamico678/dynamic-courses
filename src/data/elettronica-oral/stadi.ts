import type { OralTopicNode } from './types';

export const STADI_NODES: OralTopicNode[] = [
  // 6. AMPLIFICATORI A SINGOLO STADIO
  // =========================================================================
  {
    id: 'stadi-cs',
    part: 'stadi',
    title: 'Amplificatore Common Source',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/14-stadi-elementari/',
    chapterLabel: 'Cap. 14 — Common Source',
    openers: [
      {
        id: 'st-cs-op1',
        prompt: 'Disegna l’amplificatore Common Source (con polarizzazione e condensatori), spiega perché si chiama così e ricava guadagno di tensione $A_v$, resistenza d’ingresso $R_{in}$ e resistenza d’uscita $R_{out}$ a centro banda.',
        angle: 'Domanda Principale',
        hint: 'Ingresso al Gate, uscita al Drain, Source a massa AC; $A_v = -g_m(R_D \\parallel r_o \\parallel R_L)$, $R_{in} = R_1 \\parallel R_2$, $R_{out} = R_D \\parallel r_o$.',
        keyPoints: [
          '==Source a massa AC== (tramite $C_S$) comune tra ==ingresso al Gate== e ==uscita al Drain==.',
          '**Guadagno:** ==$A_v = -g_m (R_D \\parallel r_o \\parallel R_L)$== (==invertente==, elevato).',
          '**Resistenza d’ingresso:** ==$R_{in} = R_1 \\parallel R_2$== (alta).',
          '**Resistenza d’uscita:** ==$R_{out} = R_D \\parallel r_o$== (medio–alta).',
        ],
      },
    ],
    followUps: [
      {
        id: 'st-cs-f1',
        prompt: 'Perché il guadagno del Common Source crolla se colleghiamo direttamente un carico resistivo piccolo $R_L \\ll R_D$, e come si ricava $R_{out}$?',
        angle: 'Meccanismo',
        hint: 'Spegni $v_{sig}$ ($v_{gs} = 0 \\implies g_m v_{gs} = 0$ c.a.): resta $R_{out} = R_D \\parallel r_o$; in parallelo a $R_L$ vince la resistenza più piccola.',
        keyPoints: [
          'Spegnendo $v_{sig}$ si ha ==$v_{gs} = 0 \\implies g_m v_{gs} = 0$ (aperto)==, lasciando ==$R_{out} = R_D \\parallel r_o$==.',
          'In $|A_v| = g_m(R_{out} \\parallel R_L)$ un carico basso ==$R_L \\ll R_D$ domina il parallelo== e abbatte il guadagno (serve un ==buffer Common Drain==).',
        ],
      },
      {
        id: 'st-cs-f2',
        prompt: 'Qual è il punto debole principale del Common Source in alta frequenza?',
        angle: 'Meccanismo',
        hint: 'Effetto Miller su $C_{gd}$ a causa del guadagno invertente elevato.',
        keyPoints: [
          '==$C_{gd}$== collega ingresso (Gate) e uscita (Drain) con guadagno invertente $-|A_v|$.',
          'Per l’==effetto Miller== si riflette all’ingresso ==$C_M = C_{gd}(1 + |A_v|)$==, limitando fortemente ==$f_H$==.',
        ],
      },
    ],
    neighbors: ['mos-piccolo-segnale', 'mos-polarizzazione', 'stadi-risposta-frequenza', 'stadi-cd', 'stadi-cg'],
  },
  {
    id: 'stadi-cd',
    part: 'stadi',
    title: 'Amplificatore Common Drain',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/14-stadi-elementari/',
    chapterLabel: 'Cap. 14 — Common Drain',
    openers: [
      {
        id: 'st-cd-op1',
        prompt: 'Descrivi l’amplificatore Common Drain (inseguitore di Source), ricava $A_v$, $R_{in}$ e $R_{out}$ a centro banda e spiega perché viene usato anche se non amplifica in tensione.',
        angle: 'Domanda Principale',
        hint: 'Ingresso al Gate, uscita al Source, Drain a massa AC; $A_v \\lesssim 1$, $R_{in}$ alta, $R_{out} \\approx (1/g_m) \\parallel R_S$ molto bassa.',
        keyPoints: [
          '==Ingresso al Gate==, ==uscita al Source==, ==Drain a $V_{DD}$ (massa AC)==.',
          '**Guadagno:** ==$A_v = \\frac{g_m (R_S \\parallel R_L)}{1 + g_m (R_S \\parallel R_L)} \\lesssim 1$== (==non invertente==, quasi unitario).',
          '**Impedenze:** ==$R_{in} = R_1 \\parallel R_2$== (alta) e ==$R_{out} = \\frac{1}{g_m} \\parallel R_S \\parallel r_o \\approx \\frac{1}{g_m}$== (==molto bassa==).',
          '**Ruolo:** ==buffer di tensione== (adattatore d’impedenza) per pilotare carichi bassi $R_L$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'st-cd-f1',
        prompt: 'Perché nel Common Drain non si verifica la moltiplicazione di Miller che affligge il Common Source?',
        angle: 'Confronto',
        hint: '$C_{gd}$ è collegata verso massa AC (Drain), e tra Gate e Source ($C_{gs}$) il guadagno è $+1$, quindi $(1 - A_v) \\approx 0$.',
        keyPoints: [
          'Il Drain è a massa AC $\\implies$ ==$C_{gd}$ va verso massa== (nessun ponte ingresso–uscita).',
          'Su ==$C_{gs}$== il guadagno è $A_v \\approx +1$, quindi il fattore di Miller ==$(1 - A_v) \\approx 0$== anziché amplificarla la riduce.',
        ],
      },
    ],
    neighbors: ['stadi-cs', 'stadi-cg', 'mos-piccolo-segnale', 'stadi-risposta-frequenza'],
  },
  {
    id: 'stadi-cg',
    part: 'stadi',
    title: 'Amplificatore Common Gate',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/14-stadi-elementari/',
    chapterLabel: 'Cap. 14 — Common Gate',
    openers: [
      {
        id: 'st-cg-op1',
        prompt: 'Descrivi l’amplificatore Common Gate (trascurando $r_o$ e $g_{mb}$), ricava le impedenze viste ai terminali e il guadagno complessivo $A_{vs}$, e spiega il suo impiego in modalità corrente (equivalente di Norton).',
        angle: 'Domanda Principale',
        hint: 'Gate a massa AC; nel Source si vede $1/g_m$, nel Drain $\\infty$; $R_{in} = R_S \\parallel (1/g_m)$, $R_{out} = R_D$, $A_{vs} \\approx \\frac{g_m(R_D\\parallel R_L)}{1+g_m R_{sig}}$.',
        keyPoints: [
          '==Gate a massa AC==, ==ingresso al Source==, ==uscita al Drain== (con $r_o \\to \\infty$, $g_{mb} \\approx 0$).',
          '**Impedenze:** nel Source si vede ==$1/g_m$==, nel Drain $\\infty \\implies$ ==$R_{in} = R_S \\parallel (1/g_m)$== (bassa) e ==$R_{out} = R_D$==.',
          '**Guadagno:** ==$A_v = +g_m(R_D \\parallel R_L)$== (non invertente); con il partitore d’ingresso ==$A_{vs} \\approx \\frac{g_m(R_D\\parallel R_L)}{1 + g_m R_{sig}}$==.',
          '**Modalità corrente (Norton):** la bassa $R_{in} \\approx 1/g_m$ ==cattura quasi tutta la corrente== trasferendola sul Drain ad alta impedenza (==nessun effetto Miller==).',
        ],
      },
    ],
    followUps: [
      {
        id: 'st-cg-f1',
        prompt: 'Confronta in una tabella mentale le tre topologie CS, CD e CG per: segno e modulo di $A_v$, $R_{in}$, $R_{out}$ ed effetto Miller.',
        angle: 'Confronto',
        hint: 'CS: alto $-A_v$, alta $R_{in}$, Miller forte; CD: $A_v \\approx +1$, alta $R_{in}$, bassa $R_{out}$; CG: alto $+A_v$, bassa $R_{in}$, no Miller.',
        keyPoints: [
          '**CS:** ==$|A_v|$ alto (invertente)==, $R_{in}$ alta, $R_{out} = R_D \\parallel r_o$, ==soffre effetto Miller==.',
          '**CD:** ==$A_v \\approx +1$ (non invertente)==, $R_{in}$ alta, ==$R_{out} \\approx 1/g_m$ bassa==, ==no Miller==.',
          '**CG:** ==$|A_v|$ alto (non invertente)==, ==$R_{in} = R_S \\parallel (1/g_m)$ bassa==, $R_{out} = R_D$, ==no Miller==.',
        ],
      },
    ],
    neighbors: ['stadi-cs', 'stadi-cd', 'mos-piccolo-segnale', 'stadi-risposta-frequenza'],
  },
  {
    id: 'stadi-risposta-frequenza',
    part: 'stadi',
    title: 'Metodo delle costanti di tempo di circuito aperto e di corto circuito',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/13-principi-comuni-banda/',
    chapterLabel: 'Cap. 13 — Principi Comuni e Banda Passante',
    openers: [
      {
        id: 'st-rf-op1',
        prompt: 'Spiega il metodo delle costanti di tempo di corto circuito (SCTC) per stimare $f_L$ e il metodo delle costanti di tempo di circuito aperto (OCTC) per stimare $f_H$, indicando quali condensatori entrano in ciascun metodo.',
        angle: 'Domanda Principale',
        hint: 'Bassa frequenza ($f_L$): condensatori esterni ($\\mu\\text{F}$), somma degli inversi $1/(R_{j,sc}C_j)$; Alta frequenza ($f_H$): parassiti ($\\text{fF}\\text{--}\\text{pF}$), somma diretta $R_{k0}C_k$.',
        keyPoints: [
          '**Separazione di scala:** ==condensatori esterni== (accoppiamento/bypass) fissano ==$f_L$==; ==capacità parassite interne== fissano ==$f_H$==.',
          '**SCTC (per ==$f_L$==):** sorgente spenta, parassite aperte, ==altri condensatori esterni in corto circuito== $\\implies$ ==$f_L \\approx \\frac{1}{2\\pi} \\sum \\frac{1}{R_{j,sc} C_j}$==.',
          '**OCTC (per ==$f_H$==):** sorgente spenta, condensatori esterni in corto, ==altre capacità parassite aperte== $\\implies$ ==$f_H \\approx \\frac{1}{2\\pi \\sum R_{k0} C_k}$==.',
        ],
      },
    ],
    followUps: [
      {
        id: 'st-rf-f1',
        prompt: 'Nel Common Source, quale condensatore esterno domina quasi sempre la frequenza di taglio inferiore $f_L$ nel metodo SCTC e perché?',
        angle: 'Meccanismo',
        hint: 'Confronta $R_{S,sc} \\approx R_S \\parallel (1/g_m)$ con $R_{G,sc}$ e $R_{D,sc}$.',
        keyPoints: [
          'Domina il ==condensatore di bypass $C_S$== perché vede una resistenza bassissima ==$R_{S,sc} \\approx R_S \\parallel (1/g_m)$==.',
          'Quindi ==$1/(R_{S,sc} C_S)$ è il termine più grande== nella somma SCTC (e $C_S$ deve essere molto più grande di $C_G, C_D$).',
        ],
      },
      {
        id: 'st-rf-f2',
        prompt: 'Nel metodo OCTC applicato al Common Source, quanto vale la resistenza vista da $C_{gd}$ e come si collega al Teorema di Miller?',
        angle: 'Relazione / Grafico',
        hint: "$R_{gd0} = R_{sig}'(1 + g_m R_L') + R_L'$.",
        keyPoints: [
          "Resistenza vista da $C_{gd}$: ==$R_{gd0} = R_{sig}'(1 + g_m R_L') + R_L'$== (con $R_{sig}' = R_{sig} \\parallel R_G$ e $R_L' = R_D \\parallel r_o \\parallel R_L$).",
          "Il fattore ==$(1 + g_m R_L') = (1 + |A_v|)$== riproduce esattamente la ==moltiplicazione capacitiva di Miller== all’ingresso.",
        ],
      },
      {
        id: 'st-rf-f3',
        prompt: 'Perché nel metodo SCTC si cortocircuitano gli altri condensatori esterni mentre nel metodo OCTC si aprono le altre capacità parassite?',
        angle: 'Confronto',
        hint: 'In banda bassa ($f_L$) gli altri condensatori grandi dovrebbero già essere in conduzione (corto); in banda alta ($f_H$) le altre parassite dovrebbero ancora essere aperte.',
        keyPoints: [
          'In **SCTC** gli altri condensatori esterni sono ==già in corto== in banda media; la somma ==sovrastima $f_L$== (stima conservativa).',
          'In **OCTC** le altre parassite sono ==ancora aperte== prima del taglio; la somma ==sottostima $f_H$== (banda garantita conservativa).',
        ],
      },
      {
        id: 'st-rf-f4',
        prompt: 'Nel Common Drain e nel Common Gate, perché la frequenza di taglio superiore $f_H$ è tipicamente molto più alta rispetto al Common Source a parità di transistore?',
        angle: 'Confronto',
        hint: 'Assenza di effetto Miller su $C_{gd}$ (nel CD è verso massa, nel CG il Gate scherma Source e Drain).',
        keyPoints: [
          'Nel **CS** ==$C_{gd}$ è moltiplicata per $(1 + |A_v|)$== dall’effetto Miller.',
          'Nel **CD** ==$C_{gd}$ è verso massa AC== (e $C_{gs}$ è attenuata); nel **CG** ==il Gate a massa scherma== ingresso e uscita eliminando il ponte $C_{gd}$.',
        ],
      },
    ],
    neighbors: ['stadi-cs', 'stadi-cd', 'stadi-cg', 'mos-capacita'],
  },
];
