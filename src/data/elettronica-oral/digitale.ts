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
          '**Margini di rumore:** $V_{IL}$ e $V_{IH}$ si individuano nei punti della VTC con pendenza $dv_{out}/dv_{in} = -1$; $NM_H = V_{OH} - V_{IH}$ e $NM_L = V_{IL} - V_{OL}$.',
          '**Tempi di salita/discesa ($t_r, t_f$):** intervallo tra il $10\\%$ e il $90\\%$ dell’escursione in uscita.',
          '**Ritardo di propagazione:** $\\tau_{PHL}, \\tau_{PLH}$ misurati tra il $50\\%$ dell’ingresso e il $50\\%$ dell’uscita; $\\tau_P = (\\tau_{PHL} + \\tau_{PLH})/2$ e frequenza massima $f_{\\max} \\approx 1/(2\\tau_P)$.',
          '**Dissipazione di potenza CMOS:** potenza statica $P_{\\text{stat}} = V_{DD}(I_{OL}+I_{OH})/2$ quasi nulla nei CMOS, potenza di corto circuito in commutazione, e **potenza dinamica** dominante $P_{\\text{dyn}} = C_L V_{DD}^2 f$ (iperbole $P\\cdot\\tau_P = \\text{cost}$).',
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
          'Durante la carica ($0 \\to V_{DD}$), $\\frac{1}{2}C_L V_{DD}^2$ viene dissipata in calore per **effetto Joule** nella resistenza di canale del PMOS, indipendentemente dal valore di $R_p$.',
          'Durante la scarica ($V_{DD} \\to 0$), l’energia $\\frac{1}{2}C_L V_{DD}^2$ immagazzinata in $C_L$ viene dissipata per effetto Joule nell’NMOS: energia totale per ciclo $= C_L V_{DD}^2$.',
        ],
      },
      {
        id: 'dig-met-f2',
        prompt: 'Perché ridurre $V_{DD}$ è il modo più efficace per abbattere i consumi, e quale svantaggio comporta?',
        angle: 'What-If',
        hint: '$P_{\\text{dyn}} \\propto V_{DD}^2$, ma $V_{OV} = V_{DD} - V_{th}$ diminuisce aumentando il ritardo $\\tau_P$.',
        keyPoints: [
          'La potenza dinamica dipende **quadraticamente** da $V_{DD}$ ($P_{\\text{dyn}} \\propto V_{DD}^2$).',
          'Tuttavia ridurre $V_{DD}$ diminuisce la corrente di conduzione dei MOSFET e aumenta la resistenza equivalente, **aumentando il ritardo di propagazione** $\\tau_P$ (compromesso potenza–velocità).',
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
          'Struttura complementare: PMOS verso $V_{DD}$ (PUN) e NMOS verso massa (PDN), Gate in comune ($v_{in}$) e Drain in comune ($v_{out}$).',
          'Cinque regioni al crescere di $v_{in}$: (A) NMOS OFF / PMOS triodo ($v_o = V_{DD}$); (B) NMOS sat / PMOS triodo (fino a $v_{out} = v_{in} + |V_{tp}|$); (C) entrambi in **saturazione** attorno alla soglia $V_M$ (massima pendenza); (D) NMOS triodo / PMOS sat (sotto $v_{out} = v_{in} - V_{tn}$); (E) NMOS triodo / PMOS OFF ($v_o = 0$).',
          'Per centrare graficamente la soglia a $V_{DD}/2$ e bilanciare la corrente di salita/discesa si compensa la minore mobilità delle lacune dimensionando $(W/L)_p \\approx 2\\text{--}3\\,(W/L)_n$ (compromesso area vs simmetria).',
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
          'Poiché $\\mu_n > \\mu_p$, la rete PDN conduce più della PUN: la curva VTC e la soglia logica si spostano verso sinistra (sotto $V_{DD}/2$).',
          'Di conseguenza $NM_L$ si riduce (e la transizione basso–alto diventa più lenta di quella alto–basso).',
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
          '**NAND a $N$ ingressi:** $N$ NMOS in **serie** nella PDN, $N$ PMOS in **parallelo** nella PUN. Per avere la stessa resistenza dell’inverter di riferimento, ogni NMOS va scalato di un fattore $N$.',
          '**NOR a $N$ ingressi:** $N$ NMOS in **parallelo** nella PDN, $N$ PMOS in **serie** nella PUN. Ogni PMOS (già $2.5\\text{--}3\\times$ più largo dell’NMOS) va moltiplicato per $N$.',
          '**Perché NAND è migliore della NOR:** nella NOR i PMOS (lenti) sono in serie, richiedendo un’area molto maggiore e introducendo capacità parassite molto più elevate.',
          '**Porte complesse:** si sintetizza prima la funzione negata nella PDN (AND $\\to$ serie, OR $\\to$ parallelo) e poi si costruisce la PUN come rete duale (serie $\\leftrightarrow$ parallelo).',
        ],
      },
      {
        id: 'dig-pb-op2',
        prompt: 'A cosa servono i circuiti di buffer a stadi scalati quando si deve pilotare un grande carico capacitivo $C_L$, e come si ricava il numero ottimo di stadi $N_{\\text{opt}}$?',
        angle: 'Domanda Principale',
        hint: 'Catena di $N$ inverter scalati di fattore $f$ tale che $f^N = C_L / C_{in} = F$; minimizza $N \\cdot f$ rispetto a $N$.',
        keyPoints: [
          'Un singolo inverter minimo collegato direttamente a un grande $C_L = F C_{in}$ ha un ritardo enorme proporzionale a $F$.',
          'Inserendo una catena di $N$ inverter crescenti di fattore costante $f = F^{1/N}$, il ritardo totale è proporzionale a $N \\cdot f = N \\cdot F^{1/N}$.',
          'Derivando rispetto a $N$ si trova il fattore di scala ottimo $f_{\\text{opt}} = e \\approx 2.718$ (in pratica $3\\text{--}4$) e il numero ottimo di stadi $N_{\\text{opt}} = \\ln(C_L / C_{in})$.',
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
          'In PDN: $A$ è in serie al parallelo $(B \\parallel C)$ $\\implies$ percorso peggiore = $2$ NMOS in serie $\\implies$ si raddoppia $W/L$ di $A, B, C$ rispetto all’NMOS base.',
          'In PUN (duale): $A$ in parallelo alla serie $(B, C)$ $\\implies$ ramo $A$ ha $1$ PMOS (taglia $1\\times$ PMOS base), ramo $B, C$ ha $2$ PMOS in serie ($2\\times$ PMOS base).',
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
          '**Latch SR (NOR):** retroazione positiva tra due NOR; $(0,0)$ memoria, $(1,0)$ Set, $(0,1)$ Reset, $(1,1)$ stato proibito ($Q = \\overline{Q} = 0$, corsa incerta al rilascio).',
          '**Flip-flop JK:** aggiunge retroazione da $Q, \\overline{Q}$ agli ingressi trasformando $(1,1)$ in **toggle** ($Q^+ = \\overline{Q}$). Se il clock resta alto più del ritardo interno, l’uscita oscilla ripetutamente (**race-around**).',
          '**Flip-flop T e D:** $T$ ($J = K = T$) commuta a ogni fronte utile (divisore di frequenza); $D$ ($K = \\overline{J}$) copia l’ingresso eliminando stati proibiti.',
          '**Master-Slave ed Edge-Triggered ($\\Delta\\tau$):** il Master-Slave usa due stadi in controfase ($CLK$ e $\\overline{CLK}$) così ingresso e uscita non sono mai collegati insieme; l’Edge-Triggered sfrutta il ritardo di una porta per generare un impulso strettissimo $\\Delta\\tau$ solo sul fronte attivo (PET o NET).',
        ],
      },
      {
        id: 'dig-seq-op2',
        prompt: 'Come si realizzano registri (a scorrimento) e contatori binari a partire dai flip-flop? Quale tipo di flip-flop conviene per un contatore e perché?',
        angle: 'Domanda Principale',
        hint: 'Registri = cascata di FF D con clock comune; Contatori = cascata di FF T (o JK con $J=K=1$) come divisori per $2$.',
        keyPoints: [
          '**Registri:** $N$ Flip-flop D sincronizzati dallo stesso clock memorizzano una parola di $N$ bit; collegando $Q_i \\to D_{i+1}$ (con MUX 2:1 per il caricamento parallelo in PI-SO) si realizzano gli **shift register** (SI-SO, SI-PO, PI-SO, PI-PO).',
          '**Contatori binari (ripple):** usano Flip-flop **T** **Negative-Edge-Triggered (NET)** (o JK con $J = K = 1$) in cascata perché ogni stadio commuta sul fronte di discesa di $Q$ del precedente e divide per $2$ la frequenza.',
          'Nel contatore asincrono (ripple) l’uscita $Q$ di uno stadio funge da clock per il successivo (semplice ma i ritardi si accumulano); nel sincrono tutti i FF condividono lo stesso clock.',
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
          'Nel **Master-Slave**, due Flip-Flop in cascata lavorano su fasi opposte del clock ($CK$ e $\\overline{CK}$): mentre il Master campiona l’ingresso lo Slave è isolato, e viceversa sul fronte opposto.',
          'Nell’**Edge-Triggered**, un invertitore (o catena dispari) e una porta AND/NAND generano un impulso stretto di durata $\\Delta\\tau$ (inferiore al ritardo interno del FF) esclusivamente sul fronte di salita (PET) o di discesa (NET).',
        ],
      },
      {
        id: 'dig-seq-f2',
        prompt: 'In un contatore binario asincrono a 4 bit costruito con Flip-flop T in cascata, qual è il limite principale in alta frequenza rispetto a un contatore sincrono?',
        angle: 'Meccanismo',
        hint: 'I ritardi di propagazione $\\tau_P$ dei singoli stadi si sommano in cascata (ripple).',
        keyPoints: [
          'Nel contatore asincrono ogni stadio riceve il clock dall’uscita del precedente, quindi il bit più significativo commuta solo dopo $4 \\cdot \\tau_P$ (accumulo del ritardo *ripple*).',
          'Nel contatore sincrono tutti i Flip-flop ricevono lo stesso segnale di clock in parallelo, limitando il ritardo al singolo stadio più la logica combinatoria di comando.',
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
          '**Architettura RAM a matrice $2^N \\times 2^M$:** decodificatori di riga ($WL$) e colonna ($BL$) riducono drasticamente il numero di linee di selezione.',
          '**SRAM 6-T:** anello bistabile a $2$ inverter CMOS ($4$ transistori) + $2$ NMOS di accesso su $BL$ e $\\overline{BL}$. Lettura differenziale **non distruttiva**, nessun refresh, velocissima ma grande area.',
          '**DRAM 1-T:** $1$ NMOS di accesso + condensatore $C_S$. In lettura $C_S$ condivide la carica con $C_{BL} \\gg C_S$ (**charge sharing**): la lettura è **distruttiva** (serve **write-back** immediato) e il leakage scarica $C_S$ (serve **refresh** periodico).',
        ],
      },
      {
        id: 'dig-mem-op2',
        prompt: 'Confronta le memorie a sola lettura (ROM), le memorie non volatili EEPROM e le memorie Flash spiegando come ciascuna memorizza e cancella i bit.',
        angle: 'Domanda Principale',
        hint: 'Mask ROM = presenza/assenza NMOS; EEPROM e Flash = MOSFET a Floating Gate (cancellazione a byte vs a blocchi).',
        keyPoints: [
          '**ROM (Mask ROM):** matrice di NMOS a coppie speculari con GND condiviso e pull-up PMOS; la presenza o assenza del transistore all’incrocio $(WL, BL)$ codifica `0` o `1` in modo permanente.',
          '**EEPROM e Flash:** usano un MOSFET a **Floating Gate** programmato tramite iniezione di elettroni caldi / **tunneling di Fowler–Nordheim** (pompa di carica integrata da $10\\text{--}20\\,\\text{V}$), che alza la soglia sopra la tensione di lettura intermedia $V_{GS}^*$. EEPROM cancella a singolo byte; Flash cancella a blocchi (anche **MLC** multi-bit con controllo *write-verify* ed **ECC**).',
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
          '**Write-back:** avviene subito dopo ogni singola lettura perché il *charge sharing* tra $C_S$ e $C_{BL}$ distrugge la carica immagazzinata.',
          '**Refresh:** avviene periodicamente su tutte le righe anche se la memoria non viene letta, perché le correnti di *leakage* scaricano lentamente $C_S$.',
        ],
      },
      {
        id: 'dig-mem-f2',
        prompt: 'Nella cella SRAM 6-T, perché durante l’operazione di lettura i transistori NMOS di pull-down devono essere più forti degli NMOS di accesso?',
        angle: 'Meccanismo',
        hint: 'Altrimenti la Bit-Line precaricata a $V_{DD}$ farebbe salire il nodo a `0` oltre $V_M$, ribaltando il bit!',
        keyPoints: [
          'All’inizio della lettura la Bit-Line è precaricata a $V_{DD}$ e l’NMOS di accesso forma un partitore con l’NMOS di pull-down del nodo a `0`.',
          'Se il pull-down non è abbastanza forte da tenere quel nodo al di sotto della soglia $V_M$ dell’inverter opposto, la cella commuta per errore (**distruzione del bit in lettura**).',
        ],
      },
    ],
    neighbors: ['dig-sequenziali', 'dig-inverter'],
  },

  // =========================================================================
];
