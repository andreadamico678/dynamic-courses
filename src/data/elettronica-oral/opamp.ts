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
          '**Op-Amp ideale:** ==$A_{vd} \\to \\infty$==, ==$R_{in} \\to \\infty$ ($i^+ = i^- = 0$)==, ==$R_{out} = 0$==, banda infinita.',
          '**Corto circuito virtuale:** con ==retroazione negativa== e uscita non satura, $v_d = v_o/A \\to 0 \\implies$ ==$v^- = v^+$ senza corrente tra i morsetti==.',
          '**Invertente:** ==$v^- = 0$ (massa virtuale)==; ==$A_v = -R_2/R_1$==, ==$R_{in} = R_1$==.',
          '**Non invertente:** $v^- = v^+ = v_{in}$; ==$A_v = 1 + R_2/R_1$==, ==$R_{in} \\to \\infty$== ($R_2 = 0$: ==buffer con $A_v = 1$==).',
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
          'Con ==retroazione positiva== ogni perturbazione si auto-amplifica, spingendo subito l’uscita in ==saturazione ($\\pm V_{sat}$)==.',
          'In saturazione il legame lineare $v_o = A v_d$ non vale più $\\implies$ ==$v^- \\ne v^+$== e il corto circuito virtuale decade.',
        ],
      },
      {
        id: 'op-id-f2',
        prompt: 'Qual è la differenza principale tra la resistenza d’ingresso della configurazione invertente e quella non invertente?',
        angle: 'Confronto',
        hint: 'Invertente: $v^-$ è a massa virtuale, quindi la sorgente vede $R_1$; Non invertente: la sorgente entra direttamente sul morsetto $+$.',
        keyPoints: [
          'Nell’**invertente** la massa virtuale fa vedere alla sorgente ==$R_{in} = R_1$== (limitata).',
          'Nella **non invertente** il segnale entra sul morsetto $+$ che non assorbe corrente $\\implies$ ==$R_{in} \\to \\infty$== (nessun effetto di carico).',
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
          '**Sommatore invertente:** la ==massa virtuale== isola i rami (==nessuna diafonia==), dando ==$v_o = -R_f \\sum (v_k / R_k)$==.',
          '**DAC a sommatore pesato:** usa ==$R_k = 2^{k-1} R$==, ma per molti bit richiede un ==rapporto resistivo $2^{N-1}$ enorme== difficile da integrare con precisione.',
          '**DAC a rete $R\\text{-}2R$:** usa ==solo due valori resistivi ($R$ e $2R$)==; la corrente si ==dimezza a ogni nodo==, garantendo precisione e area ridotta.',
        ],
      },
      {
        id: 'op-ssd-op2',
        prompt: 'Come funziona il circuito sottrattore con amplificatore operazionale e quale condizione sui resistori garantisce la reiezione del segnale di modo comune?',
        angle: 'Domanda Principale',
        hint: 'Applica la sovrapposizione degli effetti sui due ingressi $v_1$ e $v_2$.',
        keyPoints: [
          'Per ==sovrapposizione degli effetti==: $v_o = -\\frac{R_2}{R_1}v_1 + \\left(1 + \\frac{R_2}{R_1}\\right)\\frac{R_4}{R_3 + R_4}v_2$.',
          'Imponendo il bilanciamento ==$\\frac{R_2}{R_1} = \\frac{R_4}{R_3}$== si ottiene ==$v_o = \\frac{R_2}{R_1}(v_2 - v_1)$== con ==guadagno di modo comune nullo==.',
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
          'I due contributi per $v_1 = v_2 = v_{cm}$ ==non si elidono più==.',
          'Compare un ==guadagno di modo comune $A_{cm} \\ne 0$==, ==degradando il $\\text{CMRR} = |A_{dd}/A_{cm}|$==.',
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
          '**Integratore di Miller:** $R$ in ingresso e ==$C$ in retroazione==; ==$v_o(t) = -\\frac{1}{RC}\\int v_i(t)\\,dt$== e ==$H(s) = -\\frac{1}{sRC}$== (polo nell’origine, ==$-20\\,\\text{dB/dec}$==).',
          '**Problema in DC:** a $f = 0$ ==$C$ è circuito aperto== (anello aperto) $\\implies$ qualsiasi ==offset o componente DC satura l’uscita==.',
          '**Integratore smorzato:** si aggiunge ==$R_f$ in parallelo a $C$== $\\implies$ guadagno DC limitato a ==$-R_f/R$== e polo spostato a ==$f_p = \\frac{1}{2\\pi R_f C}$== (integra per ==$f \\gg f_p$==).',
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
          '==$R_f$ grande== abbassa $f_p$ (==estende la banda di integrazione==), ma ==aumenta $|A_{DC}| = R_f/R$== amplificando gli offset.',
          '==$R_f$ piccolo== stabilizza meglio la DC, ma ==restringe la banda== di integrazione.',
        ],
      },
      {
        id: 'op-int-f2',
        prompt: 'Sul diagramma di Bode del modulo, che differenza c’è tra la risposta dell’integratore di Miller ideale e quella dell’integratore smorzato alle basse frequenze?',
        angle: 'Relazione / Grafico',
        hint: 'Retta a $-20\\,\\text{dB/dec}$ che sale all’infinito per $f \\to 0$ vs plateau orizzontale a $20\\log_{10}(R_f/R)$ sotto $f_p$.',
        keyPoints: [
          '**Ideale:** retta continua a ==$-20\\,\\text{dB/dec}$== che ==diverge per $f \\to 0$==.',
          '**Smorzato:** sotto ==$f_p = 1/(2\\pi R_f C)$== si appiattisce sul ==plateau finito $R_f/R$==, e per $f \\gg f_p$ scende a $-20\\,\\text{dB/dec}$.',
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
          '**Guadagno finito:** nel non invertente ($\\beta = \\frac{R_1}{R_1+R_2}$), ==$A_{cl} = \\frac{A_0}{1 + A_0\\beta} = \\frac{1/\\beta}{1 + 1/(A_0\\beta)}$==; errore piccolo se ==$A_0\\beta \\gg 1$==.',
          '**Polo dominante:** ==$A(f) = \\frac{A_0}{1 + j(f/f_b)}$== con ==$\\text{GBW} = A_0 f_b$==.',
          '**Trade-off guadagno–banda:** il guadagno si riduce di $(1 + A_0\\beta)$ ma la banda cresce dello stesso fattore: ==$f_{cl} \\approx \\beta \\cdot \\text{GBW}$== (==prodotto guadagno–banda costante==).',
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
          'Un solo stadio a guadagno $100$: ==$f_{cl} \\approx 1\\,\\text{MHz}/100 = 10\\,\\text{kHz}$==.',
          'Due stadi da $10$ in cascata: ciascuno ha banda ==$100\\,\\text{kHz}$== (banda complessiva $\\approx 64\\,\\text{kHz}$, ==molto più ampia== di $10\\,\\text{kHz}$).',
        ],
      },
      {
        id: 'op-ni-f2',
        prompt: 'Nella configurazione invertente con guadagno ad anello aperto finito $A_0$, quanto vale il guadagno esatto ad anello chiuso e da dove proviene la corrente erogata dall’uscita dell’Op-Amp?',
        angle: 'Trappola',
        hint: '$v^- = -v_o/A_0$; la corrente di uscita proviene dalle alimentazioni dell’Op-Amp (non dai morsetti $+$ e $-$!).',
        keyPoints: [
          'Con $v^- = -v_o/A_0$, il guadagno esatto è ==$A_{cl} = \\frac{-R_2/R_1}{1 + (1 + R_2/R_1)/A_0}$==.',
          'La corrente d’uscita proviene dai pin di ==alimentazione ($V_{CC}/V_{EE}$)== dell’Op-Amp, non dai morsetti d’ingresso.',
        ],
      },
      {
        id: 'op-ni-f3',
        prompt: 'Come influenza il fattore di guadagno d’anello $(1 + T)$ le resistenze d’ingresso e d’uscita con retroazione, e come agisce la tensione di offset $V_{OS}$?',
        angle: 'Meccanismo',
        hint: 'In configurazione non invertente $R_{in,f} = R_i(1+T)$ e $R_{out,f} = R_o/(1+T)$; $V_{OS}$ si comporta come sorgente serie all’ingresso ($1/\\beta$).',
        keyPoints: [
          'La retroazione negativa porta ==$R_{in,f} = R_i(1 + T)$== (nel non invertente; $R_1$ nell’invertente) e abbatte ==$R_{out,f} = \\frac{R_o}{1 + T}$==.',
          'La tensione di offset ==$V_{OS}$== viene amplificata dal ==guadagno di rumore $1/\\beta = 1 + R_2/R_1$== sia nell’invertente sia nel non invertente.',
        ],
      },
      {
        id: 'op-ni-f4',
        prompt: 'Che differenza c’è tra la banda di piccolo segnale ($f_{cl}$ da $\\text{GBW}$) e la banda a piena potenza ($f_M$) dovuta allo Slew-Rate ($SR$)?',
        angle: 'Confronto',
        hint: 'Piccolo segnale lineare vs limite di grande segnale sulla massima derivata $dv_o/dt = SR$; $f_M = SR/(2\\pi V_p)$.',
        keyPoints: [
          '==$f_{cl} = \\beta \\cdot \\text{GBW}$== è un limite ==lineare di piccolo segnale== (indipendente dall’ampiezza).',
          '==Slew-Rate $SR = \\max |dv_o/dt|$== è un limite ==non lineare di grande segnale==: oltre ==$f_M = \\frac{SR}{2\\pi V_p}$== la sinusoide si distorce in rampa triangolare.',
        ],
      },
    ],
    neighbors: ['opamp-ideale-base', 'opamp-integratore', 'opamp-sommatore-sottrattore-dac'],
  },

  // =========================================================================
];
