# Appello Automatica — Teoria dei Sistemi (05/11/2024)

- **Data:** 2024-11-05
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-11-05 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2024-11-05%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ing. Inf. A-L – M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il sistema dinamico costituito da una resistenza $R$, due capacità $C_1$ e $C_2$ e due induttanze $L_1$ ed $L_2$, collegate come mostrato in figura. Il sistema è soggetto all'azione di un generatore di tensione $v(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la tensione sulla resistenza $R$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 230" width="540" height="230" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Left source branch with upward double-line arrow -->
    <line x1="90" y1="68" x2="90" y2="92"/>
    <polygon points="90,94 82,112 87,112 87,178 93,178 93,112 98,112" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
    <line x1="90" y1="178" x2="90" y2="195"/>
    <!-- Wire from left source to parallel C1||C2 node -->
    <line x1="90" y1="68" x2="170" y2="68"/>
    <!-- Parallel branches for C1 (top) and C2 (bottom) -->
    <line x1="170" y1="38" x2="170" y2="98"/>
    <line x1="170" y1="38" x2="205" y2="38"/>
    <line x1="205" y1="24" x2="205" y2="52"/>
    <line x1="215" y1="24" x2="215" y2="52"/>
    <line x1="215" y1="38" x2="250" y2="38"/>
    <line x1="170" y1="98" x2="205" y2="98"/>
    <line x1="205" y1="84" x2="205" y2="112"/>
    <line x1="215" y1="84" x2="215" y2="112"/>
    <line x1="215" y1="98" x2="250" y2="98"/>
    <line x1="250" y1="38" x2="250" y2="98"/>
    <!-- Series L1 and L2 -->
    <line x1="250" y1="68" x2="275" y2="68"/>
    <path d="M 275 68 C 277 54, 289 54, 291 68 C 293 54, 305 54, 307 68 C 309 54, 321 54, 323 68 C 325 54, 337 54, 339 68"/>
    <line x1="339" y1="68" x2="365" y2="68"/>
    <path d="M 365 68 C 367 54, 379 54, 381 68 C 383 54, 395 54, 397 68 C 399 54, 411 54, 413 68 C 415 54, 427 54, 429 68"/>
    <line x1="429" y1="68" x2="465" y2="68"/>
    <!-- Right vertical resistor R -->
    <line x1="465" y1="68" x2="465" y2="105"/>
    <polyline points="465,105 474,110 456,119 474,128 456,137 474,146 456,155 465,160"/>
    <line x1="465" y1="160" x2="465" y2="195"/>
    <!-- Bottom return wire -->
    <line x1="90" y1="195" x2="465" y2="195"/>
  </g>
  <!-- Junction dots -->
  <g fill="#111827">
    <circle cx="90" cy="68" r="3.5"/>
    <circle cx="170" cy="68" r="3.5"/>
    <circle cx="250" cy="68" r="3.5"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="15">
    <text x="108" y="140">v(t)</text>
    <text x="202" y="18">C1</text>
    <text x="202" y="80">C2</text>
    <text x="298" y="48">L1</text>
    <text x="388" y="48">L2</text>
    <text x="480" y="138">R</text>
  </g>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -(a+b) \\ 0 & 1 & -(4+a-b) \end{bmatrix}; \quad B = \begin{bmatrix} 2a & 2b & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$

- Analizzare stabilita', raggiungibilita' e osservabilita',
- determinare la risposta all'impulso.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- progettare un controllore sullo stato che ponga i poli dominanti in $-a \pm ib$;
