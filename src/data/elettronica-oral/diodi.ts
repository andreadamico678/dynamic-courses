import type { OralTopicNode } from './types';

export const DIODI_NODES: OralTopicNode[] = [
  // 2. DIODI
  // =========================================================================
  {
    id: 'diodi-giunzione-iv',
    part: 'diodi',
    title: 'Barriera di potenziale nella giunzione pn e caratteristica I/V del diodo',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/03-giunzione-pn/',
    chapterLabel: 'Cap. 3 — Giunzione p-n e Diodo',
    openers: [
      {
        id: 'dio-iv-op1',
        prompt: 'Spiega come si forma la regione di svuotamento e la barriera di potenziale $\\phi_j$ in una giunzione $pn$ all’equilibrio, e come la polarizzazione diretta e inversa portano alla caratteristica $I/V$ del diodo.',
        angle: 'Domanda Principale',
        hint: 'Diffusione iniziale → ioni scoperti → campo elettrico di deriva che bilancia la diffusione → equazione di Shockley.',
        keyPoints: [
          'Al contatto tra zona $P$ e zona $N$, il gradiente di concentrazione provoca diffusione di lacune verso $N$ ed elettroni verso $P$, lasciando scoperti ioni fissi ($N_A^-$ in $P$, $N_D^+$ in $N$).',
          'La carica spaziale genera un campo elettrico che si oppone alla diffusione fino all’equilibrio ($J_{\\text{diff}} + J_{\\text{drift}} = 0$), fissando la barriera $\\phi_j = V_T \\ln(N_A N_D / n_i^2) \\approx 0.7\\text{--}0.8\\,\\text{V}$.',
          'In polarizzazione diretta ($v_D > 0$) la barriera si abbassa a $\\phi_j - v_D$ e prevale la diffusione; in inversa ($v_D < 0$) la barriera sale a $\\phi_j + |v_D|$ e scorre solo $-I_S$.',
          'Equazione della corrente nel diodo: $i_D = I_S\\left(e^{v_D / (\\eta V_T)} - 1\\right)$, con $V_T = kT/q \\approx 25\\text{--}26\\,\\text{mV}$ a $300\\,\\text{K}$.',
        ],
      },
      {
        id: 'dio-iv-op2',
        prompt: 'Disegna mentalmente (o su tablet) la caratteristica $I/V$ completa di un diodo al silicio indicando tutte le regioni operative, e spiega il ruolo di $I_S$, $V_T$ e della temperatura.',
        angle: 'Domanda Principale',
        hint: 'Tre zone: diretta esponenziale ($\\sim 0.7\\,\\text{V}$), inversa ($-I_S$), breakdown ($-V_Z$).',
        keyPoints: [
          'Regione diretta ($v_D > 0$): crescita esponenziale, conduzione apprezzabile attorno a $0.6\\text{--}0.7\\,\\text{V}$ ($\\Delta v_D \\approx 60\\,\\text{mV}$ per decade di corrente con $\\eta = 1$).',
          'Regione inversa ($-V_Z < v_D < 0$): corrente quasi nulla e costante pari a $-I_S$ (dovuta ai portatori minoritari).',
          'Regione di breakdown ($v_D \\le -V_Z$): brusco aumento della corrente inversa a tensione quasi costante.',
          'Effetto della temperatura: a corrente costante $v_D$ diminuisce di circa $-2\\,\\text{mV}/^\\circ\\text{C}$ (perché $I_S \\propto n_i^2$ cresce fortemente con $T$).',
        ],
      },
    ],
    followUps: [
      {
        id: 'dio-iv-f1',
        prompt: 'Che differenza fisica c’è tra il breakdown per effetto Zener e il breakdown per effetto Valanga? A quali tensioni prevale ciascuno?',
        angle: 'Confronto',
        hint: 'Effetto tunnel quantistico (giunzioni molto drogate, $< 5\\text{--}6\\,\\text{V}$) vs moltiplicazione per urto ($> 5\\text{--}6\\,\\text{V}$).',
        keyPoints: [
          '**Effetto Zener ($V_Z < 5.6\\,\\text{V}$):** in giunzioni fortemente drogate la zona svuotata è strettissima e l’intenso campo elettrico estrae elettroni per effetto tunnel diretto dai legami covalenti (coefficiente di temperatura negativo).',
          '**Effetto Valanga ($V_Z > 5.6\\,\\text{V}$):** in giunzioni meno drogate i portatori accelerati dal campo acquistano energia sufficiente a generare nuove coppie per urto a cascata (coefficiente di temperatura positivo).',
        ],
      },
      {
        id: 'dio-iv-f2',
        prompt: 'Quali sono i due effetti capacitivi del diodo e in quale regione di polarizzazione domina ciascuno?',
        angle: 'Meccanismo',
        hint: 'Capacità di giunzione $C_j$ (inversa) vs capacità di diffusione $C_D$ (diretta).',
        keyPoints: [
          '**Capacità di giunzione (o transizione) $C_j$:** domina in **polarizzazione inversa**; modellizza la variazione della carica spaziale nella zona svuotata al variare di $v_R$, e diminuisce al crescere di $v_R$ perché la zona svuotata si allarga.',
          '**Capacità di diffusione $C_D$:** domina in **polarizzazione diretta**; è legata alla carica di portatori minoritari iniettati e accumulati nelle zone neutre ed è proporzionale alla corrente diretta $I_D$ ($C_D = \\tau_T I_D / V_T$).',
        ],
      },
      {
        id: 'dio-iv-f3',
        prompt: 'Come è fatto il diodo Schottky e perché è molto più veloce in commutazione rispetto a un normale diodo a giunzione $pn$?',
        angle: 'Confronto',
        hint: 'Giunzione metallo–semiconduttore, dispositivo a soli portatori maggioritari.',
        keyPoints: [
          'Il diodo Schottky è una giunzione **metallo–semiconduttore** (es. metallo su Si di tipo $N$).',
          'Conduce tramite **soli portatori maggioritari**: non c’è iniezione/accumulo di portatori minoritari in polarizzazione diretta.',
          'Di conseguenza la capacità di diffusione e il tempo di recupero inverso sono praticamente nulli (commutazione rapidissima) e la tensione di soglia diretta è più bassa ($\\approx 0.2\\text{--}0.4\\,\\text{V}$).',
        ],
      },
    ],
    neighbors: ['diodi-modelli-piccolo-segnale', 'diodi-raddrizzatori', 'diodi-zener', 'fisica-portatori-drogaggio'],
  },
  {
    id: 'diodi-modelli-piccolo-segnale',
    part: 'diodi',
    title: 'Analisi di circuiti a diodi e modello di piccolo segnale del diodo',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/04-modelli-diodo/',
    chapterLabel: 'Cap. 4 — Modelli Circuitali del Diodo',
    openers: [
      {
        id: 'dio-ms-op1',
        prompt: 'Spiega come si analizza un circuito con diodi usando la retta di carico e il modello del diodo ideale (o a caduta costante), e poi ricava il modello di piccolo segnale attorno al punto di lavoro $Q$.',
        angle: 'Domanda Principale',
        hint: 'Intersezione retta di carico/curva $I/V$; metodo delle ipotesi ON/OFF; derivata della Shockley in $Q$ per $r_d$.',
        keyPoints: [
          '**Retta di carico:** si riduce la rete lineare vista dal diodo all’equivalente di Thévenin ($V_{TH}, R_{TH}$) e si interseca $i_D = (V_{TH} - v_D)/R_{TH}$ con la caratteristica del diodo per trovare $Q(V_{DQ}, I_{DQ})$.',
          '**Modello del diodo ideale / CVD:** si ipotizza lo stato ON (corto circuito o batteria $V_{on} \\approx 0.7\\,\\text{V}$) o OFF (circuito aperto), si risolve il circuito e si verifica sempre $i_D > 0$ per i diodi ON e $v_D < V_{on}$ per i diodi OFF.',
          '**Modello di piccolo segnale:** per piccole variazioni $|v_d| \\ll \\eta V_T$ attorno a $Q$, si linearizza la curva tangente ottenendo la resistenza differenziale $r_d = \\left(\\frac{di_D}{dv_D}\\right)^{-1}_Q = \\frac{\\eta V_T}{I_{DQ}}$ (conduttanza $g_d = 1/r_d$).',
        ],
      },
    ],
    followUps: [
      {
        id: 'dio-ms-f1',
        prompt: 'Cosa succede alla resistenza differenziale $r_d$ se raddoppi la corrente DC di polarizzazione $I_{DQ}$? E quando smette di essere valida l’approssimazione di piccolo segnale?',
        angle: 'What-If',
        hint: '$r_d = \\eta V_T / I_{DQ}$ e condizione $|v_d| \\ll 2\\eta V_T$.',
        keyPoints: [
          'Raddoppiando $I_{DQ}$, la resistenza $r_d = \\eta V_T / I_{DQ}$ si **dimezza** (la pendenza della curva esponenziale aumenta).',
          'L’approssimazione lineare vale solo se l’ampiezza del segnale ai capi del diodo soddisfa $|v_d| \\ll 2\\eta V_T$ (tipicamente $< 5\\text{--}10\\,\\text{mV}$); altrimenti subentra distorsione non lineare.',
        ],
      },
      {
        id: 'dio-ms-f2',
        prompt: 'Cosa succede ai capi di un diodo a giunzione $p$-$n$ quando commuta bruscamente dalla conduzione diretta all’interdizione (tempo di immagazzinamento $\\tau_s$)?',
        angle: 'Meccanismo',
        hint: 'Prima che il diodo si blocchi occorre estrarre la carica minoritaria accumulata ($i_R = -V_R/R$).',
        keyPoints: [
          'Durante la conduzione diretta si accumula carica minoritaria ai bordi della giunzione.',
          'Invertendo bruscamente la tensione applicata, finché tale carica non viene estratta scorre una corrente inversa quasi costante $I_R$ e la tensione sul diodo resta bloccata attorno a $+0.7\\,\\text{V}$ per la durata $\\tau_s$ (*storage time*).',
        ],
      },
    ],
    neighbors: ['diodi-giunzione-iv', 'diodi-raddrizzatori', 'diodi-zener'],
  },
  {
    id: 'diodi-raddrizzatori',
    part: 'diodi',
    title: 'Raddrizzatori a singola semionda e a doppia semionda',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/04-modelli-diodo/',
    chapterLabel: 'Cap. 4 — Modelli Circuitali del Diodo',
    openers: [
      {
        id: 'dio-rad-op1',
        prompt: 'Confronta il raddrizzatore a singola semionda con il raddrizzatore a doppia semionda (presa centrale e ponte di Graetz), spiegando l’effetto del condensatore di filtro $C$ su ripple $V_r$ e tensione inversa di picco (PIV).',
        angle: 'Domanda Principale',
        hint: 'Confronta caduta diretta ($V_{on}$ vs $2V_{on}$), frequenza di ricarica ($f$ vs $2f$), $V_r$ e PIV.',
        keyPoints: [
          '**Singola semionda + $C$:** $V_{dc} = V_p - V_{on}$; il condensatore si scarica per quasi tutto il periodo $T = 1/f$, dando $V_r \\approx \\frac{I_{dc}}{f C}$; nella semionda negativa il catodo resta a $+V_{dc}$ mentre l’anodo va a $-V_p$, quindi $\\text{PIV} \\approx 2V_p$.',
          '**Doppia semionda a presa centrale + $C$:** $2$ diodi + trasformatore a doppio secondario; $V_{dc} = V_p - V_{on}$; ricarica a $2f$ quindi $V_r \\approx \\frac{I_{dc}}{2fC}$, ma $\\text{PIV} \\approx 2V_p$.',
          '**Doppia semionda a ponte di Graetz + $C$:** $4$ diodi, trasformatore standard; conducono $2$ diodi per volta ($V_{dc} = V_p - 2V_{on}$), ripple dimezzato $V_r \\approx \\frac{I_{dc}}{2fC}$ e $\\text{PIV} \\approx V_p$ (dimezzata).',
        ],
      },
    ],
    followUps: [
      {
        id: 'dio-rad-f1',
        prompt: 'In un raddrizzatore con grande condensatore di filtro $C$, perché la corrente di picco nei diodi è molto più grande della corrente media $I_{dc}$ sul carico?',
        angle: 'Meccanismo',
        hint: 'Pensa all’angolo di conduzione $\\theta_c$ vicino al picco della sinusoide.',
        keyPoints: [
          'Il diodo conduce solo nel brevissimo intervallo $\\Delta T$ (angolo $\\theta_c$) in cui la sinusoide supera la tensione del condensatore.',
          'Poiché la carica reintegrata in $\\Delta T$ deve eguagliare tutta la carica ceduta al carico nell’intero periodo $T$ (o $T/2$), la corrente di picco risulta $I_P \\gg I_{dc}$.',
        ],
      },
      {
        id: 'dio-rad-f2',
        prompt: 'Come cambia la PIV di un raddrizzatore a singola semionda se togli il condensatore di filtro $C$ lasciando solo il carico resistivo $R_L$?',
        angle: 'Trappola',
        hint: 'Senza $C$, il catodo scende a $0\\,\\text{V}$ durante la semionda negativa.',
        keyPoints: [
          'Con solo carico resistivo $R_L$, nella semionda negativa $v_o = 0$, quindi ai capi del diodo cade solo $\\text{PIV} = V_p$.',
          'Aggiungendo il condensatore $C$, il catodo rimane carico a $+V_{dc} \\approx V_p$, raddoppiando lo stress inverso a $\\text{PIV} \\approx 2V_p$.',
        ],
      },
    ],
    neighbors: ['diodi-zener', 'diodi-giunzione-iv', 'diodi-modelli-piccolo-segnale'],
  },
  {
    id: 'diodi-zener',
    part: 'diodi',
    title: 'Regolatore di tensione a diodo Zener',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/01-fondamenti-dispositivi/04-modelli-diodo/',
    chapterLabel: 'Cap. 4 — Modelli Circuitali del Diodo',
    openers: [
      {
        id: 'dio-zen-op1',
        prompt: 'Disegna e spiega il funzionamento del regolatore shunt a diodo Zener, indicando il modello lineare a tratti dello Zener ($V_Z = V_{Z0} + r_z I_Z$), il ruolo di $R_{\\text{serie}}$ e la condizione minima di carico $R_{L,\\min}$.',
        angle: 'Domanda Principale',
        hint: 'Zener in parallelo al carico ($V_Z = V_{Z0} + r_z I_Z$); partitore di corrente su $R_{\\text{serie}}$ e spegnimento sotto $R_{L,\\min}$.',
        keyPoints: [
          'Lo Zener è collegato in polarizzazione inversa in parallelo al carico $R_L$, alimentato da $V_S$ tramite $R_{\\text{serie}}$; in breakdown si modella con $V_{Z0}$ in serie a una bassa resistenza incrementale $r_z$.',
          'KCL al nodo di uscita: $I_{\\text{serie}} = (V_S - V_Z)/R_{\\text{serie}} = I_Z + I_L$: lo Zener assorbe le variazioni di corrente mantenendo quasi costante $V_o \\approx V_Z$.',
          'Limite di carico minimo $R_{L,\\min}$: se $R_L$ scende troppo, il carico assorbe tutta la corrente di $R_{\\text{serie}}$, facendo scendere $I_Z \\to 0$ e portando lo Zener fuori dalla regolazione.',
          'Regolazione di linea $\\frac{\\Delta V_o}{\\Delta V_S} \\approx \\frac{r_z}{R_{\\text{serie}} + r_z}$ e regolazione di carico $\\frac{\\Delta V_o}{\\Delta I_L} \\approx -r_z$.',
        ],
      },
    ],
    followUps: [
      {
        id: 'dio-zen-f1',
        prompt: 'Come si calcolano la regolazione di linea $\\Delta V_o / \\Delta V_S$ e la regolazione di carico $\\Delta V_o / \\Delta I_L$ nel modello di piccolo segnale dello Zener?',
        angle: 'Relazione / Grafico',
        hint: 'In piccolo segnale $V_{Z0}$ diventa un corto circuito verso massa e resta solo $r_z$.',
        keyPoints: [
          'Regolazione di linea: partitore tra $R_{\\text{serie}}$ e $r_z \\implies \\frac{\\Delta V_o}{\\Delta V_S} = \\frac{r_z}{R_{\\text{serie}} + r_z} \\approx \\frac{r_z}{R_{\\text{serie}}}$.',
          'Regolazione di carico: resistenza vista dal carico pari a $r_z \\parallel R_{\\text{serie}} \\implies \\frac{\\Delta V_o}{\\Delta I_L} = -(r_z \\parallel R_{\\text{serie}}) \\approx -r_z$.',
        ],
      },
      {
        id: 'dio-zen-f2',
        prompt: 'Sulla curva caratteristica $I/V$ del regolatore a diodo Zener, come varia la tensione ai capi del carico se la resistenza $R_L$ scende sotto il valore minimo $R_{L,\\min}$?',
        angle: 'What-If',
        hint: 'Lo Zener esce dal breakdown ($I_Z = 0$) e il circuito diventa un semplice partitore resistivo.',
        keyPoints: [
          'Se $R_L < R_{L,\\min}$, il carico assorbe troppa corrente e la tensione di uscita scende sotto $V_Z$, spegnendo lo Zener ($I_Z = 0$).',
          'Senza Zener in conduzione, la regolazione si perde e $V_o = V_S \\frac{R_L}{R_{\\text{serie}} + R_L}$ varia linearmente con $V_S$ e con $R_L$.',
        ],
      },
      {
        id: 'dio-zen-f3',
        prompt: 'Perché nei diodi Zener con tensione nominale attorno a $5\\text{--}6\\,\\text{V}$ la deriva termica della tensione di breakdown è quasi nulla?',
        angle: 'Trappola',
        hint: 'Compensazione tra coefficiente negativo (Zener) e positivo (Valanga).',
        keyPoints: [
          'L’effetto Zener ($< 5.6\\,\\text{V}$) ha coefficiente di temperatura negativo (al crescere di $T$ il gap si riduce e il tunneling è più facile).',
          'L’effetto Valanga ($> 5.6\\,\\text{V}$) ha coefficiente positivo (al crescere di $T$ aumentano gli urti con il reticolo e serve un campo maggiore). Intorno a $5.6\\,\\text{V}$ i due effetti si compensano.',
        ],
      },
    ],
    neighbors: ['diodi-raddrizzatori', 'diodi-giunzione-iv', 'diodi-modelli-piccolo-segnale'],
  },

  // =========================================================================
];
