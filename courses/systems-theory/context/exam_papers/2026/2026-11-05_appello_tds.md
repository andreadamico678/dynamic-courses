# Appello Automatica — Teoria dei Sistemi (05/11/2026)

- **Data:** 2026-11-05
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2026-11-05 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2026-11-05%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Avvertenze:** È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alla traduzione delle specifiche di controllo. I telefoni cellulari vanno tenuti rigorosamente spenti.

---

## Esercizio 1-TS

Ridurre il seguente schema a blocchi in forma minima, *utilizzando le regole dell'algebra degli schemi a blocchi*.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 260" width="680" height="260" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-11-05" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Forward path -->
  <line x1="25" y1="125" x2="72" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <text x="32" y="116" font-family="serif" font-size="15" font-style="italic" fill="#111827">R(s)</text>

  <!-- Sum 1 -->
  <circle cx="88" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="102" y1="125" x2="145" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>

  <!-- Block G1 -->
  <rect x="147" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="170" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">1</tspan></text>
  <line x1="193" y1="125" x2="232" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>

  <!-- Sum 2 -->
  <circle cx="248" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="262" y1="125" x2="305" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>

  <!-- Block G2 -->
  <rect x="307" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="330" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">2</tspan></text>
  <line x1="353" y1="125" x2="392" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>

  <!-- Sum 3 -->
  <circle cx="408" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="422" y1="125" x2="465" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>

  <!-- Block G3 -->
  <rect x="467" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="490" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">3</tspan></text>
  <line x1="513" y1="125" x2="555" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>

  <!-- Block G4 -->
  <rect x="557" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="580" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">4</tspan></text>
  <line x1="603" y1="125" x2="660" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <text x="642" y="116" font-family="serif" font-size="15" font-style="italic" fill="#111827">C(s)</text>

  <!-- Take-off dots -->
  <circle cx="534" cy="125" r="3" fill="#111827"/>
  <circle cx="626" cy="125" r="3" fill="#111827"/>

  <!-- Feedback H3 (top, from C(s) to Sum 3) -->
  <polyline points="626,125 626,48 534,48" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <rect x="486" y="30" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="509" y="53" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">3</tspan></text>
  <polyline points="486,48 408,48 408,109" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <text x="416" y="103" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Feedback H2 (middle bottom, from between G3 and G4 to Sum 2) -->
  <polyline points="534,125 534,182 406,182" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <rect x="358" y="164" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="381" y="187" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">2</tspan></text>
  <polyline points="358,182 248,182 248,141" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <text x="256" y="154" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Feedback H1 (outer bottom, from C(s) to Sum 1) -->
  <polyline points="626,125 626,230 406,230" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <rect x="358" y="212" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="381" y="235" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">1</tspan></text>
  <polyline points="358,230 88,230 88,141" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-11-05)"/>
  <text x="96" y="154" font-family="sans-serif" font-size="16" fill="#111827">−</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ dispari** $\to$ $A = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & -2 \end{bmatrix}$; $B = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 2 & 1 & 0 \end{bmatrix}$
- **$a$ pari** $\to$ $A = \begin{bmatrix} 0 & 1 & 1 \\ 4 & 0 & 1 \\ 0 & 0 & -1 \end{bmatrix}$; $B = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 2 & 1 & 0 \end{bmatrix}$

Richieste:
- È possibile stabilizzarlo?
- se possibile, determinare la forma canonica di Kalman per la controllabilità e progettare un regolatore lineare in modo che il sistema controllato abbia autovalori dominanti con smorzamento $\zeta = 0.5$ e $\omega_n$ arbitraria;
- calcolare l'evoluzione libera dello stato del sistema controllato nel dominio del tempo a partire da condizioni iniziali unitarie;
- calcolare la risposta all'impulso nel dominio del tempo del sistema controllato.
