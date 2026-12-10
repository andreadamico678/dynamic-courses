# Checkpoints: Elettronica (L-8 — UniCT)

### Milestone 1 — Fondamenti Fisici e Diodi (Parti I)
- **Capitoli:**
  - Parte I: Cap 1 (Teoria Circuitale), Cap 2 (Stato Solido), Cap 3 (Giunzione p-n), Cap 4 (Modelli Diodo)
- **Esercizi e Prove Orali:**
  - Dimostrazioni: $V_0$, legge di azione di massa, equazione di Shockley, Zener vs Valanga.
  - Numerici: Punto $Q$ con retta di carico, $r_d$, ripple raddrizzatori con filtro $C$, dimensionamento regolatore Zener.
- **Target:** Risolvere dimensionamento Zener/raddrizzatore ed esporre una dimostrazione in $\le 15$ min.

---

### Milestone 2 — Transistori MOS e Amplificatori Analogici (Parti II–IV)
- **Capitoli:**
  - Parte II: Cap 5 (Struttura MOS), Cap 6 (Caratteristiche Corrente), Cap 7 (Piccolo Segnale), Cap 8 (Capacità Parassite), Cap 9 (Polarizzazione DC)
  - Parte III: Cap 10 (Op-Amp Ideale), Cap 11 (Computazionali), Cap 12 (Non-Idealità Op-Amp)
  - Parte IV: Cap 13 (Common Source), Cap 14 (Common Drain), Cap 15 (Common Gate e Multistadio), Cap 16 (Vuoto), Cap 17 (Risposta in Frequenza)
- **Esercizi e Prove Orali:**
  - Dimostrazioni: Saturazione MOS, polarizzazione a 4 resistori, corto virtuale Op-Amp, guadagno finito invertente, $R_{\text{out}}$/$R_{\text{in}}$ ad anello chiuso, Teorema di Miller, SCTC/OCTC per CS, CD e CG.
  - Numerici: Punto $Q$ ($V_{GS}, I_D, V_{DS}$), guadagno/impedenze CS/CD/CG, banda $f_L$ (SCTC) e $f_H$ (OCTC), limite da Slew-Rate ($f_M = SR / 2\pi V_p$).
- **Target:** Analisi completa piccolo segnale + risposta in frequenza CS ed errore statico Op-Amp in $\le 25$ min.

---

### Milestone 3 — Elettronica Digitale CMOS, Memorie e CAD (Parti V–VI)
- **Capitoli:**
  - Parte V: Cap 18 (Metriche Digitali), Cap 19 (Invertitore CMOS), Cap 20 (Porte Logiche), Cap 21 (Buffer Scalati)
  - Parte VI: Cap 22 (Sequenziali CMOS), Cap 23 (Architetture di Memoria), Cap 24 (Laboratorio LTspice)
- **Esercizi e Prove Orali:**
  - Dimostrazioni: VTC inverter ($V_M$), potenza dinamica ($P_{\text{dyn}}$), buffer ottimo ($f_{opt}=e$), stabilità SRAM 6T, *charge sharing* DRAM 1T-1C.
  - Numerici: Sizing PDN/PUN per NAND/NOR/AOI, calcolo ritardi $t_p$ e numero ottimo stadi buffer $N_{opt}$.
  - Orale simulato: Colloquio integrale da 40 min sulle tre macro-aree della mappa ufficiale.
- **Target:** Esposizione completa da 40 min e completamento di tutti i `<StepCheck>` del libro.
