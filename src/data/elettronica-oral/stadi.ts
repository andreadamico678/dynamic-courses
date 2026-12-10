import type { OralTopicNode } from './types';

export const STADI_NODES: OralTopicNode[] = [
  // 6. AMPLIFICATORI A SINGOLO STADIO
  // =========================================================================
  {
    id: 'stadi-cs',
    part: 'stadi',
    title: 'Amplificatore Common Source',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/13-common-source/',
    chapterLabel: 'Cap. 13 — Amplificatore Common Source',
    openers: [
      {
        id: 'st-cs-op1',
        prompt: 'Disegna l’amplificatore Common Source (con polarizzazione e condensatori), spiega perché si chiama così e ricava guadagno di tensione $A_v$, resistenza d’ingresso $R_{in}$ e resistenza d’uscita $R_{out}$ a centro banda.',
        angle: 'Domanda Principale',
        hint: 'Ingresso al Gate, uscita al Drain, Source a massa AC; $A_v = -g_m(R_D \\parallel r_o \\parallel R_L)$, $R_{in} = R_1 \\parallel R_2$, $R_{out} = R_D \\parallel r_o$.',
        keyPoints: [
          'Si chiama **Common Source** perché il Source è il terminale comune di riferimento (a massa AC tramite $C_S$) tra ingresso (Gate) e uscita (Drain).',
          '**Guadagno a centro banda:** $A_v = -g_m (R_D \\parallel r_o \\parallel R_L)$ (invertente, elevato guadagno di tensione).',
          '**Resistenza d’ingresso:** $R_{in} = R_1 \\parallel R_2$ (elevata, determinata solo dal partitore di polarizzazione).',
          '**Resistenza d’uscita:** $R_{out} = R_D \\parallel r_o$ (medio–alta).',
        ],
      },
    ],
    followUps: [
      {
        id: 'st-cs-f1',
        prompt: 'Quali sono i limiti di escursione dinamica (swing) dell’amplificatore Common Source verso l’alto e verso il basso, e cosa impone il vincolo di distorsione quadratica su $v_{gs}$?',
        angle: 'Meccanismo',
        hint: 'Verso l’alto: interdizione ($V_{DD}$); verso il basso: uscita dalla saturazione ($v_D < v_G - V_{th}$); linearità: $|v_{gs}| \\ll 2 V_{OV}$.',
        keyPoints: [
          'Verso l’alto l’uscita è limitata dall’interdizione del MOSFET ($V_{o,\\max} = V_{DD}$ quando $i_D \\to 0$); verso il basso è limitata dall’ingresso in triodo ($V_{o,\\min} = v_G - V_{th}$).',
          'La transcaratteristica quadratica genera un termine di distorsione di seconda armonica proporzionale a $v_{gs}^2$: per rimanere in regime lineare di piccolo segnale occorre $|v_{gs}| \\ll 2 V_{OV}$.',
        ],
      },
      {
        id: 'st-cs-f2',
        prompt: 'Qual è il punto debole principale del Common Source in alta frequenza?',
        angle: 'Meccanismo',
        hint: 'Effetto Miller su $C_{gd}$ a causa del guadagno invertente elevato.',
        keyPoints: [
          'La capacità parassita $C_{gd}$ collega ingresso (Gate) e uscita (Drain) con guadagno invertente $-|A_v|$.',
          'Per il Teorema di Miller si riflette all’ingresso una capacità moltiplicata $C_M = C_{gd}(1 + |A_v|)$, che limita fortemente la banda superiore $f_H$.',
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
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/14-common-drain/',
    chapterLabel: 'Cap. 14 — Amplificatore Common Drain',
    openers: [
      {
        id: 'st-cd-op1',
        prompt: 'Descrivi l’amplificatore Common Drain (inseguitore di Source), ricava $A_v$, $R_{in}$ e $R_{out}$ a centro banda e spiega perché viene usato anche se non amplifica in tensione.',
        angle: 'Domanda Principale',
        hint: 'Ingresso al Gate, uscita al Source, Drain a massa AC; $A_v \\lesssim 1$, $R_{in}$ alta, $R_{out} \\approx (1/g_m) \\parallel R_S$ molto bassa.',
        keyPoints: [
          'Ingresso al Gate, uscita al Source, Drain collegato a $V_{DD}$ (massa AC).',
          '**Guadagno di tensione:** $A_v = \\frac{g_m (R_S \\parallel R_L)}{1 + g_m (R_S \\parallel R_L)} \\lesssim 1$ (non invertente, quasi unitario).',
          '**Impedenze:** $R_{in} = R_1 \\parallel R_2$ (molto alta) e $R_{out} = \\frac{1}{g_m} \\parallel R_S \\parallel r_o \\approx \\frac{1}{g_m}$ (molto bassa).',
          '**Ruolo:** **buffer di tensione** (adattatore d’impedenza) per pilotare carichi bassi $R_L$ senza attenuare il segnale dello stadio precedente.',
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
          'Il Drain è a massa AC, quindi $C_{gd}$ è semplicemente una capacità verso massa (nessun ponte ingresso–uscita).',
          'La capacità $C_{gs}$ collega ingresso e uscita, ma poiché $A_v \\approx +1$, il fattore di Miller $(1 - A_v) \\approx 0$ riduce anziché amplificare $C_{gs}$.',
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
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/15-common-gate-multistadio/',
    chapterLabel: 'Cap. 15 — Common Gate e Multistadio',
    openers: [
      {
        id: 'st-cg-op1',
        prompt: 'Descrivi l’amplificatore Common Gate (trascurando $r_o$ e $g_{mb}$), ricava le impedenze viste ai terminali e il guadagno complessivo $A_{vs}$, e spiega il suo impiego in modalità corrente (equivalente di Norton).',
        angle: 'Domanda Principale',
        hint: 'Gate a massa AC; nel Source si vede $1/g_m$, nel Drain $\\infty$; $R_{in} = R_S \\parallel (1/g_m)$, $R_{out} = R_D$, $A_{vs} \\approx \\frac{g_m(R_D\\parallel R_L)}{1+g_m R_{sig}}$.',
        keyPoints: [
          'Gate a massa AC, ingresso applicato al Source, uscita prelevata al Drain (con $r_o \\to \\infty$, $g_{mb} \\approx 0$).',
          '**Regola delle impedenze ai terminali:** guardando dentro al Source si vede $1/g_m$ (bassa impedenza); guardando dentro al Drain si vede $\\infty \\implies R_{in} = R_S \\parallel (1/g_m)$ e $R_{out} = R_D$.',
          '**Guadagno di tensione:** $A_v = +g_m(R_D \\parallel R_L)$ non invertente, ma tenendo conto del partitore in ingresso con $R_{sig}$ il guadagno sorgente–carico è $A_{vs} \\approx \\frac{g_m(R_D\\parallel R_L)}{1 + g_m R_{sig}}$.',
          '**Modalità corrente:** con una sorgente rappresentata in Norton ($i_{sig}$ in parallelo a $R_{sig}$), la bassa impedenza d’ingresso $1/g_m$ cattura quasi tutta la corrente trasferendola sul Drain ad alta impedenza (nessun effetto Miller).',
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
          '**CS:** $|A_v|$ alto (invertente), $R_{in}$ alta, $R_{out} = R_D \\parallel r_o$, soffre effetto Miller.',
          '**CD:** $A_v \\approx +1$ (non invertente), $R_{in}$ alta, $R_{out} \\approx (1/g_m)\\parallel R_S \\parallel r_o$ bassa, no Miller.',
          '**CG:** $|A_v|$ alto (non invertente), $R_{in} = R_S \\parallel (1/g_m)$ bassa, $R_{out} = R_D$ (con $r_o \\to \\infty$), no Miller.',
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
    chapterLink: '/dynamic-courses/elettronica/04-amplificatori-frequenza/17-risposta-frequenza/',
    chapterLabel: 'Cap. 17 — Risposta in Frequenza',
    openers: [
      {
        id: 'st-rf-op1',
        prompt: 'Spiega il metodo delle costanti di tempo di corto circuito (SCTC) per stimare $f_L$ e il metodo delle costanti di tempo di circuito aperto (OCTC) per stimare $f_H$, indicando quali condensatori entrano in ciascun metodo.',
        angle: 'Domanda Principale',
        hint: 'Bassa frequenza ($f_L$): condensatori esterni ($\\mu\\text{F}$), somma degli inversi $1/(R_{j,sc}C_j)$; Alta frequenza ($f_H$): parassiti ($\\text{fF}\\text{--}\\text{pF}$), somma diretta $R_{k0}C_k$.',
        keyPoints: [
          '**Separazione di scala:** i condensatori esterni di accoppiamento/bypass ($\\mu\\text{F}$) fissano $f_L$; le capacità parassite interne ($\\text{fF}\\text{--}\\text{pF}$) fissano $f_H$.',
          '**Metodo di corto circuito (SCTC per $f_L$):** si spegne la sorgente, si tengono aperte le parassite, si cortocircuitano tutti gli *altri* condensatori esterni e si trova $R_{j,sc}$ vista da $C_j$: $f_L \\approx \\frac{1}{2\\pi} \\sum \\frac{1}{R_{j,sc} C_j}$.',
          '**Metodo di circuito aperto (OCTC per $f_H$):** si spegne la sorgente, si cortocircuitano i condensatori esterni, si aprono tutte le *altre* capacità parassite e si trova $R_{k0}$ vista da $C_k$: $f_H \\approx \\frac{1}{2\\pi \\sum R_{k0} C_k}$.',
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
          'Il condensatore di bypass $C_S$ vede una resistenza equivalente bassissima ($R_{S,sc} \\approx R_S \\parallel (1/g_m)$, decine o centinaia di ohm) rispetto ai $\\text{k}\\Omega$ visti da $C_G$ e $C_D$.',
          'Di conseguenza il termine $1/(R_{S,sc} C_S)$ è il più grande della somma SCTC e domina $f_L$ (richiedendo $C_S$ molto più grande di $C_G$ e $C_D$).',
        ],
      },
      {
        id: 'st-rf-f2',
        prompt: 'Nel metodo OCTC applicato al Common Source, quanto vale la resistenza vista da $C_{gd}$ e come si collega al Teorema di Miller?',
        angle: 'Relazione / Grafico',
        hint: "$R_{gd0} = R_{sig}'(1 + g_m R_L') + R_L'$.",
        keyPoints: [
          "Calcolando la resistenza vista tra Gate e Drain si trova $R_{gd0} = R_{sig}'(1 + g_m R_L') + R_L'$, dove $R_{sig}' = R_{sig} \\parallel R_G$ e $R_L' = R_D \\parallel r_o \\parallel R_L$.",
          "Il fattore $(1 + g_m R_L') = (1 + |A_v|)$ riproduce esattamente la moltiplicazione capacitiva di Miller $C_M = C_{gd}(1 + |A_v|)$ all’ingresso.",
        ],
      },
      {
        id: 'st-rf-f3',
        prompt: 'Perché nel metodo SCTC si cortocircuitano gli altri condensatori esterni mentre nel metodo OCTC si aprono le altre capacità parassite?',
        angle: 'Confronto',
        hint: 'In banda bassa ($f_L$) gli altri condensatori grandi dovrebbero già essere in conduzione (corto); in banda alta ($f_H$) le altre parassite dovrebbero ancora essere aperte.',
        keyPoints: [
          'In **SCTC** (stima di $f_L$): si valuta il polo di un condensatore esterno assumendo che gli altri condensatori esterni siano già in corto circuito; la somma $f_L$ sovrastima il taglio inferiore fornendo una stima conservativa (*in garanzia*).',
          'In **OCTC** (stima di $f_H$): si valuta la costante di tempo di una capacità parassita aprendo le altre; la somma $\\sum R_{k0} C_k$ sovrastima la costante di tempo e quindi sottostima $f_H$, offrendo una banda garantita conservativa (*in garanzia*).',
        ],
      },
      {
        id: 'st-rf-f4',
        prompt: 'Nel Common Drain e nel Common Gate, perché la frequenza di taglio superiore $f_H$ è tipicamente molto più alta rispetto al Common Source a parità di transistore?',
        angle: 'Confronto',
        hint: 'Assenza di effetto Miller su $C_{gd}$ (nel CD è verso massa, nel CG il Gate scherma Source e Drain).',
        keyPoints: [
          'Nel **Common Source** $C_{gd}$ è moltiplicata all’ingresso di $(1 + |A_v|)$ per l’effetto Miller, dominando $\\tau_H$.',
          'Nel **Common Drain** $C_{gd}$ è a massa AC (e $C_{gs}$ è attenuata da $1 - A_v \\approx 0$); nel **Common Gate** il Gate a massa scherma ingresso e uscita eliminando completamente il ponte $C_{gd}$.',
        ],
      },
    ],
    neighbors: ['stadi-cs', 'stadi-cd', 'stadi-cg', 'mos-capacita'],
  },
];
