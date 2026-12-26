# Appello Automatica — Teoria dei Sistemi (18/12/2024)

- **Data:** 2024-12-18
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-12-18 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2024-12-18%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ing. Inf. A-L – M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il sistema dinamico costituito da una resistenza $R$, una capacità $C$, e due induttanze $L_1$ ed $L_2$, collegate come mostrato in figura. Il sistema è soggetto all'azione di un generatore di tensione $v(t)$.

- Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la tensione sulla resistenza $R$
- Assumendo $R = C = a$ e $L_1 = L_2 = b$, determinare la risposta all'impulso del sistema.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 210" width="540" height="210" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Top wire from voltage source to C -->
    <line x1="100" y1="90" x2="100" y2="55"/>
    <line x1="100" y1="55" x2="165" y2="55"/>
    <!-- Voltage source v(t) -->
    <circle cx="100" cy="115" r="25" fill="#ffffff"/>
    <line x1="100" y1="90" x2="100" y2="140"/>
    <!-- Bottom return wire -->
    <line x1="100" y1="140" x2="100" y2="170"/>
    <line x1="100" y1="170" x2="460" y2="170"/>
    <line x1="460" y1="170" x2="460" y2="145"/>
    <!-- Capacitor C -->
    <line x1="165" y1="38" x2="165" y2="72"/>
    <line x1="177" y1="38" x2="177" y2="72"/>
    <line x1="177" y1="55" x2="230" y2="55"/>
    <!-- Inductor L1 -->
    <path d="M 230 55 C 232 41, 244 41, 246 55 C 248 41, 260 41, 262 55 C 264 41, 276 41, 278 55 C 280 41, 292 41, 294 55"/>
    <line x1="294" y1="55" x2="335" y2="55"/>
    <!-- Inductor L2 -->
    <path d="M 335 55 C 337 41, 349 41, 351 55 C 353 41, 365 41, 367 55 C 369 41, 381 41, 383 55 C 385 41, 397 41, 399 55"/>
    <line x1="399" y1="55" x2="460" y2="55"/>
    <line x1="460" y1="55" x2="460" y2="85"/>
    <!-- Resistor R (vertical zigzag) -->
    <polyline points="460,85 470,90 450,100 470,110 450,120 470,130 450,140 460,145"/>
  </g>
  <g fill="#111827" font-family="serif" font-size="16" font-style="italic">
    <text x="42" y="120">v(t)</text>
    <text x="165" y="28">C</text>
    <text x="255" y="34">L₁</text>
    <text x="360" y="34">L₂</text>
    <text x="480" y="120">R</text>
  </g>
  <text x="270" y="198" text-anchor="middle" fill="#111827" font-family="serif" font-size="14">Figura 1: Rete elettrica per l'Esercizio 1-TS</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & K \\ -a & -b & -2b \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

- Analizzare stabilità per $K \in [-1, 1]$.
- Posto $K = 1$, analizzare la raggiungibilità e osservabilità.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- progettare un controllore sullo stato che ponga i poli dominanti in $-a \pm ib$;
