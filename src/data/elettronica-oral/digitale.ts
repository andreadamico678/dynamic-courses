import type { OralTopicNode } from './types';

export const DIGITALE_NODES: OralTopicNode[] = [
  // 5. ELETTRONICA DIGITALE
  // =========================================================================
  {
    id: 'dig-metriche',
    part: 'digitale',
    title: 'Livelli logici, margini di rumore, tempi di commutazione e dissipazione di potenza CMOS',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/05-logica-cmos/18-metriche-digitali/',
    chapterLabel: 'Cap. 18 — Metriche dei Circuiti Digitali',
    openers: [
      {
        id: 'dig-met-op1',
        prompt: 'Definisci i livelli logici ($V_{OH}, V_{OL}, V_{IH}, V_{IL}$) e i margini di rumore dalla curva VTC, poi spiega tempi di salita/discesa, ritardo di propagazione e dissipazione di potenza nei circuiti digitali CMOS.',
        angle: 'Domanda Principale',
        hint: 'Punti a pendenza $-1$ sulla VTC; $10\\%\\text{--}90\\%$ per $t_r/t_f$; $50\\%$ per $\\tau_p$; $P_{\\text{dyn}} = C_L V_{DD}^2 f$, $f_{\\max} = 1/(2\\tau_p)$.',
        keyPoints: [
          '**Margini di rumore:** $V_{IL}, V_{IH}$ nei ==punti della VTC a pendenza $-1$==; ==$NM_H = V_{OH} - V_{IH}$== e ==$NM_L = V_{IL} - V_{OL}$==.',
          '**Tempi di salita/discesa ($t_r, t_f$):** intervallo ==$10\\%\\text{--}90\\%$== dell’escursione in uscita.',
          '**Ritardo di propagazione:** $\\tau_{PHL}, \\tau_{PLH}$ tra ==$50\\%$ ingresso e $50\\%$ uscita==; ==$\\tau_P = (\\tau_{PHL} + \\tau_{PLH})/2$== e ==$f_{\\max} \\approx 1/(2\\tau_P)$==.',
          '**Potenza CMOS:** ==$P_{\\text{stat}} \\approx 0$== nei CMOS, potenza di corto circuito in commutazione, e ==$P_{\\text{dyn}} = C_L V_{DD}^2 f$== dominante.',
        ],
      },
    ],
    followUps: [
      {
        id: 'dig-met-f1',
        prompt: 'Quando un Inverter CMOS carica la capacità $C_L$ da $0$ a $V_{DD}$, l’alimentazione fornisce energia $C_L V_{DD}^2$, ma sul condensatore resta solo $\\frac{1}{2}C_L V_{DD}^2$. Che fine fa l’altra metà?',
        angle: 'Trappola',
        hint: 'Viene dissipata per effetto Joule sul transistore PMOS durante la carica (e poi l’altra metà sull’NMOS durante la scarica).',
        keyPoints: [
          'In carica ($0 \\to V_{DD}$): ==$\\frac{1}{2}C_L V_{DD}^2$ dissipata per effetto Joule nel PMOS== (indipendentemente da $R_p$).',
          'In scarica ($V_{DD} \\to 0$): la seconda metà ==dissipata nell’NMOS== $\\implies$ energia totale per ciclo ==$C_L V_{DD}^2$==.',
        ],
      },
      {
        id: 'dig-met-f2',
        prompt: 'Perché ridurre $V_{DD}$ è il modo più efficace per abbattere i consumi, e quale svantaggio comporta?',
        angle: 'What-If',
        hint: '$P_{\\text{dyn}} \\propto V_{DD}^2$, ma $V_{OV} = V_{DD} - V_{th}$ diminuisce aumentando il ritardo $\\tau_P$.',
        keyPoints: [
          'La potenza dinamica scala ==quadraticamente ($P_{\\text{dyn}} \\propto V_{DD}^2$)==.',
          'Svantaggio: cala la corrente dei MOSFET e ==aumenta il ritardo di propagazione $\\tau_P$== (compromesso potenza–velocità).',
        ],
      },
    ],
    neighbors: ['dig-inverter', 'dig-porte-buffer'],
  },
  {
    id: 'dig-inverter',
    part: 'digitale',
    title: 'Inverter CMOS',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/05-logica-cmos/19-invertitore-cmos/',
    chapterLabel: 'Cap. 19 — Inverter CMOS Statico',
    openers: [
      {
        id: 'dig-inv-op1',
        prompt: 'Disegna lo schema dell’Inverter CMOS, descrivi le cinque regioni di funzionamento dei transistori NMOS e PMOS lungo la curva VTC (con i confini grafici di saturazione) e spiega come si dimensiona la simmetria.',
        angle: 'Domanda Principale',
        hint: 'PMOS in Pull-Up, NMOS in Pull-Down; confini $v_{out} = v_{in} + |V_{tp}|$ e $v_{out} = v_{in} - V_{tn}$; $(W/L)_p \\approx 2\\text{--}3\\,(W/L)_n$.',
        keyPoints: [
          'Struttura complementare: ==PMOS verso $V_{DD}$ (PUN)== e ==NMOS verso massa (PDN)==, Gate in comune ($v_{in}$) e Drain in comune ($v_{out}$).',
          'Cinque regioni: (A) NMOS OFF / PMOS triodo; (B) NMOS sat / PMOS triodo (fino a ==$v_{out} = v_{in} + |V_{tp}|$==); (C) ==entrambi in saturazione== attorno a ==$V_M$==; (D) NMOS triodo / PMOS sat (sotto ==$v_{out} = v_{in} - V_{tn}$==); (E) NMOS triodo / PMOS OFF.',
          'Per ==$V_M = V_{DD}/2$== e tempi simmetrici si compensa $\\mu_n > \\mu_p$ dimensionando ==$(W/L)_p \\approx 2\\text{--}3\\,(W/L)_n$==.',
        ],
      },
    ],
    followUps: [
      {
        id: 'dig-inv-f1',
        prompt: 'Cosa succede alla curva VTC e ai margini di rumore se scegli per errore $(W/L)_p = (W/L)_n$?',
        angle: 'What-If',
        hint: '$K_n > K_p \\implies r > 1 \\implies V_M$ si sposta verso massa.',
        keyPoints: [
          'Poiché ==$\\mu_n > \\mu_p$==, l’NMOS è più forte del PMOS: ==$V_M$ si sposta verso sinistra (sotto $V_{DD}/2$)==.',
          'Di conseguenza ==$NM_L$ si riduce== (e la salita basso–alto è più lenta della discesa).',
        ],
      },
    ],
    neighbors: ['dig-metriche', 'dig-porte-buffer', 'fisica-deriva-resistivita'],
  },
  {
    id: 'dig-porte-buffer',
    part: 'digitale',
    title: 'Porte NAND, NOR, porte logiche CMOS complesse e circuiti di buffer',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/05-logica-cmos/20-porte-logiche-cmos/',
    chapterLabel: 'Cap. 20–21 — Porte CMOS e Buffer Scalati',
    openers: [
      {
        id: 'dig-pb-op1',
        prompt: 'Spiega come si costruiscono e si dimensionano una porta NAND CMOS e una porta NOR CMOS (anche a 3 ingressi) tramite reti duali PDN/PUN, e spiega perché nella pratica si preferisce la NAND alla NOR.',
        angle: 'Domanda Principale',
        hint: 'PDN (NMOS): AND = serie, OR = parallelo; PUN (PMOS) è il duale topologico. Confronta quanti PMOS finiscono in serie!',
        keyPoints: [
          '**NAND a $N$ ingressi:** ==$N$ NMOS in serie== (scalati di $N\\times$) e ==$N$ PMOS in parallelo==.',
          '**NOR a $N$ ingressi:** ==$N$ NMOS in parallelo== e ==$N$ PMOS in serie== (ciascuno già $2.5\\text{--}3\\times$ va moltiplicato per $N$).',
          '**NAND migliore della NOR:** nella NOR i ==PMOS lenti sono in serie== $\\implies$ ==area e capacità parassite molto maggiori==.',
          '**Porte complesse:** PDN sintetizza la funzione negata (==AND $\\to$ serie, OR $\\to$ parallelo==); PUN è la ==rete duale==.',
        ],
      },
      {
        id: 'dig-pb-op2',
        prompt: 'A cosa servono i circuiti di buffer a stadi scalati quando si deve pilotare un grande carico capacitivo $C_L$, e come si ricava il numero ottimo di stadi $N_{\\text{opt}}$?',
        angle: 'Domanda Principale',
        hint: 'Catena di $N$ inverter scalati di fattore $f$ tale che $f^N = C_L / C_{in} = F$; minimizza $N \\cdot f$ rispetto a $N$.',
        keyPoints: [
          'Un singolo inverter minimo su un grande $C_L = F C_{in}$ ha un ritardo enorme $\\propto F$.',
          'Con ==$N$ inverter scalati di fattore $f = F^{1/N}$==, il ritardo totale è ==$\\propto N \\cdot f = N \\cdot F^{1/N}$==.',
          'Minimo per ==$f_{\\text{opt}} = e \\approx 2.718$== (in pratica $3\\text{--}4$) e ==$N_{\\text{opt}} = \\ln(C_L / C_{in})$==.',
        ],
      },
    ],
    followUps: [
      {
        id: 'dig-pb-f1',
        prompt: 'In una porta CMOS complessa (es. $Y = \\overline{A(B+C)}$), come dimensioni i transistori nel caso peggiore?',
        angle: 'Meccanismo',
        hint: 'Conta il numero massimo di transistori in serie lungo il percorso più lungo verso massa (PDN) e verso $V_{DD}$ (PUN).',
        keyPoints: [
          'In **PDN** ($A$ serie $(B \\parallel C)$): ==$2$ NMOS in serie== nel percorso peggiore $\\implies$ ==$2\\times$ NMOS base== per $A, B, C$.',
          'In **PUN** duale ($A$ parallelo $(B, C)$): ramo $A$ ha ==$1$ PMOS ($1\\times$)==, ramo $B, C$ ha ==$2$ PMOS in serie ($2\\times$)==.',
        ],
      },
    ],
    neighbors: ['dig-inverter', 'dig-metriche', 'dig-sequenziali'],
  },
  {
    id: 'dig-sequenziali',
    part: 'digitale',
    title: 'Latch SR, Flip-flop (SR, JK, T, D, master-slave, edge-triggered), registri e contatori',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/06-sequenziali-memorie/22-circuiti-sequenziali/',
    chapterLabel: 'Cap. 22 — Circuiti Sequenziali CMOS',
    openers: [
      {
        id: 'dig-seq-op1',
        prompt: 'Spiega il passaggio dal Latch SR ai Flip-flop sincronizzati (SR, JK, T, D), descrivendo il problema dello stato proibito, del race-around e come lo risolvono le architetture master-slave ed edge-triggered.',
        angle: 'Domanda Principale',
        hint: 'Latch asincrono → stato $(1,1)$ proibito → JK risolve con toggle ma ha race-around se $CLK=1$ troppo lungo → Master-Slave / Edge-Triggered.',
        keyPoints: [
          '**Latch SR (NOR):** $(0,0)$ memoria, $(1,0)$ Set, $(0,1)$ Reset, ==$(1,1)$ stato proibito== ($Q = \\overline{Q} = 0$, corsa incerta al rilascio).',
          '**Flip-flop JK:** trasforma $(1,1)$ in ==toggle ($Q^+ = \\overline{Q}$)==, ma se $CLK = 1$ dura più del ritardo interno oscilla (==race-around==).',
          '**Flip-flop T e D:** ==$T$ ($J = K = T$)== commuta a ogni fronte utile (divisore); ==$D$ ($K = \\overline{J}$)== copia l’ingresso senza stati proibiti.',
          '**Master-Slave / Edge-Triggered:** il ==Master-Slave== usa due stadi in ==controfase ($CLK, \\overline{CLK}$)==; l’==Edge-Triggered== genera un ==impulso strettissimo $\\Delta\\tau$== solo sul fronte attivo (PET/NET).',
        ],
      },
      {
        id: 'dig-seq-op2',
        prompt: 'Come si realizzano registri (a scorrimento) e contatori binari a partire dai flip-flop? Quale tipo di flip-flop conviene per un contatore e perché?',
        angle: 'Domanda Principale',
        hint: 'Registri = cascata di FF D con clock comune; Contatori = cascata di FF T (o JK con $J=K=1$) come divisori per $2$.',
        keyPoints: [
          '**Registri / Shift register:** cascata di ==Flip-flop D== con clock comune (collegando $Q_i \\to D_{i+1}$ per SI-SO, SI-PO, PI-SO, PI-PO).',
          '**Contatori binari (ripple):** cascata di ==Flip-flop T (o JK con $J=K=1$) Negative-Edge-Triggered==, perché ogni stadio ==divide la frequenza per $2$==.',
          'Nel contatore ==asincrono (ripple)== $Q_i$ fa da clock allo stadio $i+1$ (i ritardi si sommano); nel ==sincrono== tutti condividono lo ==stesso clock==.',
        ],
      },
    ],
    followUps: [
      {
        id: 'dig-seq-f1',
        prompt: 'In cosa differiscono il Flip-Flop Master-Slave e il Flip-Flop Edge-Triggered a ritardo $\\Delta\\tau$ nel risolvere il race-around del JK?',
        angle: 'Confronto',
        hint: 'Master-Slave: due stadi in controfase ($CK$ e $\\overline{CK}$); Edge-Triggered: generatore di impulso breve $\\Delta\\tau$ tramite ritardo d’invertitore.',
        keyPoints: [
          '**Master-Slave:** ==due stadi in cascata su fasi opposte ($CK$ e $\\overline{CK}$)==, così ingresso e uscita non sono mai collegati contemporaneamente.',
          '**Edge-Triggered:** un invertitore e una porta AND/NAND generano un ==impulso stretto $\\Delta\\tau$ inferiore al ritardo interno== solo sul fronte attivo.',
        ],
      },
      {
        id: 'dig-seq-f2',
        prompt: 'In un contatore binario asincrono a 4 bit costruito con Flip-flop T in cascata, qual è il limite principale in alta frequenza rispetto a un contatore sincrono?',
        angle: 'Meccanismo',
        hint: 'I ritardi di propagazione $\\tau_P$ dei singoli stadi si sommano in cascata (ripple).',
        keyPoints: [
          'Nell’**asincrono** i ritardi si accumulano in cascata: il MSB commuta dopo ==$4 \\cdot \\tau_P$== (==ritardo ripple==).',
          'Nel **sincrono** tutti i FF ricevono ==lo stesso clock in parallelo==, limitando il ritardo a un singolo stadio.',
        ],
      },
    ],
    neighbors: ['dig-memorie', 'dig-inverter'],
  },
  {
    id: 'dig-memorie',
    part: 'digitale',
    title: 'Memorie RAM (SRAM 6-T, DRAM 1-T), ROM, EEPROM e Flash',
    isMacro: true,
    chapterLink: '/dynamic-courses/elettronica/06-sequenziali-memorie/23-architetture-memoria/',
    chapterLabel: 'Cap. 23 — Architetture di Memoria',
    openers: [
      {
        id: 'dig-mem-op1',
        prompt: 'Confronta la cella SRAM a sei transistori (6-T) e la cella DRAM a un transistore (1-T) spiegando struttura, lettura, scrittura e perché solo la DRAM richiede write-back e refresh.',
        angle: 'Domanda Principale',
        hint: 'SRAM = 2 inverter incrociati + 2 NMOS accesso; DRAM = 1 NMOS + condensatore $C_S$ (charge sharing + leakage).',
        keyPoints: [
          '**Matrice $2^N \\times 2^M$:** decodificatori di riga (==$WL$==) e colonna (==$BL$==) riducono le linee di selezione.',
          '**SRAM 6-T:** ==$2$ inverter CMOS incrociati + $2$ NMOS di accesso==; lettura ==non distruttiva==, ==nessun refresh==, veloce ma grande area.',
          '**DRAM 1-T:** ==$1$ NMOS + condensatore $C_S$==; il ==charge sharing== rende la lettura ==distruttiva (serve write-back)== e il ==leakage richiede refresh periodico==.',
        ],
      },
      {
        id: 'dig-mem-op2',
        prompt: 'Confronta le memorie a sola lettura (ROM), le memorie non volatili EEPROM e le memorie Flash spiegando come ciascuna memorizza e cancella i bit.',
        angle: 'Domanda Principale',
        hint: 'Mask ROM = presenza/assenza NMOS; EEPROM e Flash = MOSFET a Floating Gate (cancellazione a byte vs a blocchi).',
        keyPoints: [
          '**Mask ROM:** la ==presenza o assenza dell’NMOS== all’incrocio $(WL, BL)$ codifica permanentemente `0` o `1`.',
          '**EEPROM e Flash:** MOSFET a ==Floating Gate== programmato tramite ==tunneling di Fowler–Nordheim / elettroni caldi==, che ==alza $V_{th}$== oltre la tensione di lettura $V_{GS}^*$.',
          '**Differenza:** ==EEPROM cancella a singolo byte==; ==Flash cancella a blocchi== (anche MLC multi-bit con *write-verify* ed ECC).',
        ],
      },
    ],
    followUps: [
      {
        id: 'dig-mem-f1',
        prompt: 'Nella DRAM 1-T, non confondere write-back e refresh: qual è la causa fisica di ciascuno?',
        angle: 'Trappola',
        hint: 'Write-back = conseguenza di ogni lettura (charge sharing); Refresh = conseguenza del tempo a riposo (leakage).',
        keyPoints: [
          '**Write-back:** dopo ogni lettura perché il ==charge sharing== tra $C_S$ e $C_{BL}$ distrugge la carica.',
          '**Refresh:** periodico anche a riposo perché le ==correnti di leakage== scaricano lentamente $C_S$.',
        ],
      },
      {
        id: 'dig-mem-f2',
        prompt: 'Nella cella SRAM 6-T, perché durante l’operazione di lettura i transistori NMOS di pull-down devono essere più forti degli NMOS di accesso?',
        angle: 'Meccanismo',
        hint: 'Altrimenti la Bit-Line precaricata a $V_{DD}$ farebbe salire il nodo a `0` oltre $V_M$, ribaltando il bit!',
        keyPoints: [
          'La Bit-Line precaricata a $V_{DD}$ forma un ==partitore tra NMOS di accesso e NMOS di pull-down== del nodo a `0`.',
          'Il pull-down deve tenere il nodo ==sotto la soglia $V_M$== dell’inverter opposto per evitare la ==distruzione del bit in lettura==.',
        ],
      },
    ],
    neighbors: ['dig-sequenziali', 'dig-inverter'],
  },

  // =========================================================================
];
