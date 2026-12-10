import type { OralTopicNode } from './types';

export const OPAMP_NODES: OralTopicNode[] = [
  // 4. AMPLIFICATORI OPERAZIONALI
  // =========================================================================
  {
    id: 'opamp-ideale-base',
    part: 'opamp',
    title: 'Amplificatore operazionale ideale, corto circuito virtuale, invertente e non invertente',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/03-amplificatori-operazionali/10-opamp-ideale/',
    chapterLabel: 'Cap. 10 — Amplificatore Operazionale Ideale',
    openers: [
      {
        id: 'op-id-op1',
        prompt: 'Elenca le ipotesi dell’amplificatore operazionale ideale, spiega il principio del corto circuito virtuale e ricava il guadagno e la resistenza d’ingresso delle configurazioni invertente e non invertente.',
        angle: 'Domanda Principale',
        hint: '$A \\to \\infty, R_{in} \\to \\infty, R_{out} = 0$; retroazione negativa $\\implies v^+ = v^-$; KCL al nodo invertente.',
        keyPoints: [
          '**Op-Amp ideale:** $A_{vd} \\to \\infty$, $R_{in} \\to \\infty$ ($i^+ = i^- = 0$), $R_{out} = 0$, banda infinita.',
          '**Corto circuito virtuale:** in presenza di **retroazione negativa** e uscita non satura, $v_d = v^+ - v^- = v_o / A \\to 0 \\implies v^- = v^+$ pur senza corrente tra i due morsetti.',
          '**Invertente:** $v^+ = 0 \\implies v^- = 0$ (massa virtuale); $A_v = -R_2/R_1$, $R_{in} = R_1$.',
          '**Non invertente:** $v^- = v^+ = v_{in}$; partitore sull’uscita $\\implies A_v = 1 + R_2/R_1$, $R_{in} \\to \\infty$ (caso particolare $R_2 = 0$: buffer / inseguitore di tensione con $A_v = 1$).',
        ],
      },
    ],
    followUps: [
      {
        id: 'op-id-f1',
        prompt: 'Perché il corto circuito virtuale è valido solo con retroazione negativa? Cosa succede se scambi i morsetti $+$ e $-$?',
        angle: 'Trappola',
        hint: 'Retroazione positiva $\\implies$ instabilità e saturazione a $\\pm V_{sat}$.',
        keyPoints: [
          'Con retroazione positiva qualsiasi minima perturbazione su $v_d$ viene amplificata nello stesso verso, spingendo immediatamente l’uscita in saturazione ($+V_{sat}$ o $-V_{sat}$).',
          'In saturazione il legame lineare $v_o = A v_d$ non vale più, quindi $v^- \\ne v^+$ e il corto circuito virtuale decade.',
        ],
      },
      {
        id: 'op-id-f2',
        prompt: 'Qual è la differenza principale tra la resistenza d’ingresso della configurazione invertente e quella non invertente?',
        angle: 'Confronto',
        hint: 'Invertente: $v^-$ è a massa virtuale, quindi la sorgente vede $R_1$; Non invertente: la sorgente entra direttamente sul morsetto $+$.',
        keyPoints: [
          'Nell’invertente la sorgente vede $R_{in} = R_1$ (limitata se si vuole alto guadagno senza $R_2$ enorme).',
          'Nella non invertente il segnale entra direttamente nel morsetto $+$ che non assorbe corrente ($R_{in} \\to \\infty$), evitando effetti di carico sulla sorgente.',
        ],
      },
    ],
    neighbors: ['opamp-sommatore-sottrattore-dac', 'opamp-integratore', 'opamp-non-idealita'],
  },
  {
    id: 'opamp-sommatore-sottrattore-dac',
    part: 'opamp',
    title: 'Circuito sommatore, sottrattore e convertitori DAC (sommatore pesato e rete R-2R)',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/03-amplificatori-operazionali/11-circuiti-computazionali/',
    chapterLabel: 'Cap. 11 — Circuiti Computazionali ad Op-Amp',
    openers: [
      {
        id: 'op-ssd-op1',
        prompt: 'Spiega il circuito sommatore con amplificatore operazionale e come lo si usa per realizzare un convertitore DAC con sommatore pesato, confrontandolo con il convertitore DAC con rete $R\\text{-}2R$.',
        angle: 'Domanda Principale',
        hint: 'Massa virtuale elimina la diafonia tra ingressi; pesi $R, 2R, \\dots, 2^{N-1}R$ vs soli due valori $R$ e $2R$.',
        keyPoints: [
          '**Sommatore invertente:** grazie alla massa virtuale su $v^-$, ogni ramo $k$ inietta $i_k = v_k / R_k$ indipendentemente dagli altri (nessuna diafonia), dando $v_o = -R_f \\sum (v_k / R_k)$.',
          '**DAC con sommatore pesato:** sceglie $R_k = 2^{k-1} R$ per pesare i bit binari $b_k$, ma per $N$ elevato ($10\\text{--}12$ bit) richiede un rapporto resistivo enorme ($2^{N-1}$) impossibile da integrare con precisione.',
          '**DAC con rete $R\\text{-}2R$:** usa solo due valori resistivi ($R$ e $2R$); per invarianza d’impedenza a ogni nodo della scala la corrente si dimezza esattamente, garantendo alta precisione e compattezza sul silicio.',
        ],
      },
      {
        id: 'op-ssd-op2',
        prompt: 'Come funziona il circuito sottrattore con amplificatore operazionale e quale condizione sui resistori garantisce la reiezione del segnale di modo comune?',
        angle: 'Domanda Principale',
        hint: 'Applica la sovrapposizione degli effetti sui due ingressi $v_1$ e $v_2$.',
        keyPoints: [
          'Con $R_1, R_2$ sul ramo invertente e partitore $R_3, R_4$ sul morsetto $+$, per sovrapposizione degli effetti: $v_o = -\\frac{R_2}{R_1}v_1 + \\left(1 + \\frac{R_2}{R_1}\\right)\\frac{R_4}{R_3 + R_4}v_2$.',
          'Imponendo il bilanciamento $\\frac{R_2}{R_1} = \\frac{R_4}{R_3}$, l’uscita dipende solo dalla differenza: $v_o = \\frac{R_2}{R_1}(v_2 - v_1)$ e il guadagno di modo comune si annulla.',
        ],
      },
    ],
    followUps: [
      {
        id: 'op-ssd-f1',
        prompt: 'Nel circuito sottrattore a 4 resistori, cosa succede se uno dei resistori ha una piccola tolleranza e rompe la condizione $R_2/R_1 = R_4/R_3$?',
        angle: 'What-If',
        hint: 'Compare un guadagno di modo comune $A_{cm} \\ne 0$, riducendo il CMRR.',
        keyPoints: [
          'Se i rapporti non sono identici, i due termini per $v_1 = v_2 = v_{cm}$ non si elidono più.',
          'All’uscita compare una componente indesiderata proporzionale al modo comune ($A_{cm} \\ne 0$), degradando il rapporto di reiezione di modo comune $\\text{CMRR} = |A_{dd}/A_{cm}|$.',
        ],
      },
    ],
    neighbors: ['opamp-ideale-base', 'opamp-integratore', 'opamp-non-idealita'],
  },
  {
    id: 'opamp-integratore',
    part: 'opamp',
    title: 'Integratore di Miller e integratore smorzato',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/03-amplificatori-operazionali/11-circuiti-computazionali/',
    chapterLabel: 'Cap. 11 — Circuiti Computazionali ad Op-Amp',
    openers: [
      {
        id: 'op-int-op1',
        prompt: 'Spiega l’integratore di Miller nel dominio del tempo e della frequenza, indica perché in pratica tende a saturare e come l’integratore smorzato risolve il problema.',
        angle: 'Domanda Principale',
        hint: '$C$ in retroazione, $R$ in ingresso; in DC $C$ è aperto ($|H(0)| \\to \\infty$); si aggiunge $R_f$ in parallelo a $C$.',
        keyPoints: [
          '**Integratore di Miller:** $R$ in ingresso e $C$ in retroazione; la corrente $i = v_i/R$ carica $C$, quindi $v_o(t) = -\\frac{1}{RC}\\int v_i(t)\\,dt$ e $H(s) = -\\frac{1}{sRC}$ (polo nell’origine, pendenza $-20\\,\\text{dB/dec}$).',
          '**Problema in DC:** a frequenza zero $C$ è un circuito aperto (anello aperto in DC); qualsiasi piccola componente DC o tensione di offset dell’Op-Amp viene integrata fino a saturare l’uscita.',
          '**Integratore smorzato:** si pone un grande resistore $R_f$ in parallelo a $C$, limitando il guadagno DC a $-R_f/R$ e spostando il polo da $0$ a $f_p = \\frac{1}{2\\pi R_f C}$; il circuito integra correttamente per $f \\gg f_p$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'op-int-f1',
        prompt: 'Qual è il compromesso nella scelta di $R_f$ nell’integratore smorzato?',
        angle: 'What-If',
        hint: '$R_f$ grande estende la banda di integrazione verso il basso, ma aumenta il guadagno DC $-R_f/R$ sugli offset.',
        keyPoints: [
          'Aumentare $R_f$ abbassa $f_p = 1/(2\\pi R_f C)$ migliorando l’integrazione alle basse frequenze, ma aumenta il guadagno in continua $|A_{DC}| = R_f/R$ amplificando maggiormente offset e bias.',
          'Ridurre $R_f$ stabilizza meglio la continua ma restringe la banda in cui il circuito si comporta da integratore.',
        ],
      },
      {
        id: 'op-int-f2',
        prompt: 'Sul diagramma di Bode del modulo, che differenza c’è tra la risposta dell’integratore di Miller ideale e quella dell’integratore smorzato alle basse frequenze?',
        angle: 'Relazione / Grafico',
        hint: 'Retta a $-20\\,\\text{dB/dec}$ che sale all’infinito per $f \\to 0$ vs plateau orizzontale a $20\\log_{10}(R_f/R)$ sotto $f_p$.',
        keyPoints: [
          'L’integratore di Miller ideale ha una pendenza costante di $-20\\,\\text{dB/dec}$ fino a $f \\to 0$ (guadagno infinito in DC).',
          'L’integratore smorzato introduce un polo a $f_p = 1/(2\\pi R_f C)$: per $f < f_p$ il guadagno si appiattisce sul valore finito $R_f/R$, mentre per $f \\gg f_p$ torna a scendere a $-20\\,\\text{dB/dec}$.',
        ],
      },
    ],
    neighbors: ['opamp-ideale-base', 'opamp-non-idealita'],
  },
  {
    id: 'opamp-non-idealita',
    part: 'opamp',
    title: 'Amplificatore operazionale con guadagno finito e banda passante',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/03-amplificatori-operazionali/12-non-idealita-opamp/',
    chapterLabel: 'Cap. 12 — Non-Idealità dell’Op-Amp Reale',
    openers: [
      {
        id: 'op-ni-op1',
        prompt: 'Come si modifica il guadagno di una configurazione ad Op-Amp quando il guadagno ad anello aperto $A_0$ è finito, e cosa succede alla banda passante ad anello chiuso (prodotto guadagno–banda)?',
        angle: 'Domanda Principale',
        hint: 'Guadagno d’anello $T = A\\beta$; $A_{cl} = \\frac{A_{\\text{id}}}{1 + 1/(A\\beta)}$; polo dominante $\\implies \\text{GBW} = A_0 f_b = |A_{cl}| f_{cl}$.',
        keyPoints: [
          '**Guadagno finito:** nella configurazione non invertente (con $\\beta = \\frac{R_1}{R_1+R_2}$), $A_{cl} = \\frac{A_0}{1 + A_0\\beta} = \\frac{1/\\beta}{1 + 1/(A_0\\beta)}$; l’errore relativo è piccolo solo se il guadagno d’anello $A_0\\beta \\gg 1$.',
          '**Modello a polo dominante:** $A(f) = \\frac{A_0}{1 + j(f/f_b)}$, con frequenza a guadagno unitario $f_T = \\text{GBW} = A_0 f_b$.',
          '**Trade-off guadagno–banda:** chiudendo l’anello, il guadagno si riduce di $(1 + A_0\\beta)$ ma la banda a $-3\\,\\text{dB}$ si estende dello stesso fattore: $f_{cl} \\approx \\beta \\cdot \\text{GBW}$ (prodotto guadagno–banda costante).',
        ],
      },
    ],
    followUps: [
      {
        id: 'op-ni-f1',
        prompt: 'Se hai un Op-Amp con $\\text{GBW} = 1\\,\\text{MHz}$ e vuoi un guadagno di $100$, qual è la banda passante di un singolo stadio? Come cambia se usi due stadi in cascata ciascuno con guadagno $10$?',
        angle: 'What-If',
        hint: 'Un solo stadio: $1\\,\\text{MHz}/100 = 10\\,\\text{kHz}$; due stadi da $10$: ciascuno ha banda $100\\,\\text{kHz}$ (molto più ampia).',
        keyPoints: [
          'Con un solo stadio a guadagno $100$: $f_{cl} \\approx 1\\,\\text{MHz}/100 = 10\\,\\text{kHz}$.',
          'Dividendo il guadagno in due stadi da $10$ in cascata, ciascuno ha banda $\\approx 100\\,\\text{kHz}$ (banda complessiva $\\approx 64\\,\\text{kHz}$), molto superiore ai $10\\,\\text{kHz}$ del singolo stadio.',
        ],
      },
      {
        id: 'op-ni-f2',
        prompt: 'Nella configurazione invertente con guadagno ad anello aperto finito $A_0$, quanto vale il guadagno esatto ad anello chiuso e da dove proviene la corrente erogata dall’uscita dell’Op-Amp?',
        angle: 'Trappola',
        hint: '$v^- = -v_o/A_0$; la corrente di uscita proviene dalle alimentazioni dell’Op-Amp (non dai morsetti $+$ e $-$!).',
        keyPoints: [
          'Con $v^- = -v_o/A_0$, il guadagno esatto risulta $A_{cl} = \\frac{-R_2/R_1}{1 + (1 + R_2/R_1)/A_0}$ (l’errore cresce con $|A_{\\text{id}}|$).',
          'La corrente $i_o$ erogata dal morsetto di uscita verso il carico e la retroazione proviene dai pin di **alimentazione** ($V_{CC}/V_{EE}$) dell’Op-Amp: i morsetti d’ingresso hanno impedenza infinita e non forniscono corrente.',
        ],
      },
      {
        id: 'op-ni-f3',
        prompt: 'Come influenza il fattore di guadagno d’anello $(1 + T)$ le resistenze d’ingresso e d’uscita con retroazione, e come agisce la tensione di offset $V_{OS}$?',
        angle: 'Meccanismo',
        hint: 'In configurazione non invertente $R_{in,f} = R_i(1+T)$ e $R_{out,f} = R_o/(1+T)$; $V_{OS}$ si comporta come sorgente serie all’ingresso ($1/\\beta$).',
        keyPoints: [
          'La retroazione negativa moltiplica la resistenza d’ingresso del non invertente per $(1 + T)$ (nell’invertente resta $R_1$) e abbatte la resistenza d’uscita a $R_{out,f} = \\frac{R_o}{1 + T}$.',
          'La tensione di offset $V_{OS}$ si modella come un generatore serie su un morsetto d’ingresso e compare in uscita amplificata dal guadagno di rumore $1/\\beta = 1 + R_2/R_1$ sia nell’invertente sia nel non invertente.',
        ],
      },
      {
        id: 'op-ni-f4',
        prompt: 'Che differenza c’è tra la banda di piccolo segnale ($f_{cl}$ da $\\text{GBW}$) e la banda a piena potenza ($f_M$) dovuta allo Slew-Rate ($SR$)?',
        angle: 'Confronto',
        hint: 'Piccolo segnale lineare vs limite di grande segnale sulla massima derivata $dv_o/dt = SR$; $f_M = SR/(2\\pi V_p)$.',
        keyPoints: [
          'La banda a $-3\\,\\text{dB}$ ($f_{cl} = \\beta \\cdot \\text{GBW}$) è un limite **lineare di piccolo segnale** indipendente dall’ampiezza.',
          'Lo **Slew-Rate** $SR = \\max |dv_o/dt|$ è un limite **non lineare di grande segnale**: per una sinusoide di ampiezza $V_p$, oltre $f_M = \\frac{SR}{2\\pi V_p}$ l’onda si distorce in una rampa triangolare.',
        ],
      },
    ],
    neighbors: ['opamp-ideale-base', 'opamp-integratore', 'opamp-sommatore-sottrattore-dac'],
  },

  // =========================================================================
];
