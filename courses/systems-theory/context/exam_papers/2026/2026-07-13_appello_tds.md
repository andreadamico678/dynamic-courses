# II Appello Automatica — Teoria dei Sistemi (13/07/2026)

- **Data:** 2026-07-13
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2026-07-13 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2026-07-13%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Opzione di consegna:**
- Esecuzione solo parte TdS: consegna entro 1.5 ore
- Esecuzione solo parte CA: consegna entro 1.5 ore
- Esecuzione compito intero: consegna entro 3 ore

**Avvertenze:** È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alla traduzione delle specifiche di controllo. I telefoni cellulari vanno tenuti rigorosamente spenti.

---

## Esercizio 1-TS

Ridurre il seguente schema a blocchi in forma minima.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="640" height="270" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-07-13" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input U -->
  <line x1="28" y1="130" x2="72" y2="130" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <text x="34" y="120" font-family="serif" font-size="16" font-style="italic" fill="#111827">U</text>

  <!-- Sum 1 (with + cross inside) -->
  <circle cx="88" cy="130" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="88" y1="122" x2="88" y2="138" stroke="#111827" stroke-width="1.2"/>
  <line x1="80" y1="130" x2="96" y2="130" stroke="#111827" stroke-width="1.2"/>

  <!-- Direct path -->
  <line x1="102" y1="130" x2="178" y2="130" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <circle cx="132" cy="130" r="3" fill="#111827"/>

  <!-- Integrator 1: 1/s -->
  <rect x="180" y="112" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="207" y="135" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">1/s</text>
  <line x1="234" y1="130" x2="313" y2="130" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <circle cx="274" cy="130" r="3" fill="#111827"/>

  <!-- Integrator 2: 1/s -->
  <rect x="315" y="112" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="342" y="135" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">1/s</text>
  <line x1="369" y1="130" x2="438" y2="130" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <circle cx="404" cy="130" r="3" fill="#111827"/>

  <!-- Block K5 -->
  <rect x="440" y="112" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="467" y="135" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">K<tspan dy="3" font-size="11">5</tspan></text>
  <line x1="494" y1="130" x2="538" y2="130" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>

  <!-- Sum 2 (with + cross inside) -->
  <circle cx="554" cy="130" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="554" y1="122" x2="554" y2="138" stroke="#111827" stroke-width="1.2"/>
  <line x1="546" y1="130" x2="562" y2="130" stroke="#111827" stroke-width="1.2"/>

  <!-- Output Y downward -->
  <line x1="554" y1="144" x2="554" y2="185" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <text x="564" y="180" font-family="serif" font-size="17" font-style="italic" fill="#111827">Y</text>

  <!-- Feedforward K4 -->
  <polyline points="274,130 274,78 313,78" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <rect x="315" y="60" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="342" y="83" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">K<tspan dy="3" font-size="11">4</tspan></text>
  <polyline points="369,78 554,78 554,114" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>

  <!-- Feedforward K3 -->
  <polyline points="132,130 132,38 178,38" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <rect x="180" y="20" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="207" y="43" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">K<tspan dy="3" font-size="11">3</tspan></text>
  <polyline points="234,38 595,38 595,130 570,130" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>

  <!-- Feedback -K1 -->
  <polyline points="274,130 274,185 236,185" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <rect x="180" y="167" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="207" y="190" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">−K<tspan dy="3" font-size="11">1</tspan></text>
  <polyline points="180,185 95,185 95,143" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>

  <!-- Feedback -K2 -->
  <polyline points="404,130 404,235 371,235" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
  <rect x="315" y="217" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="342" y="240" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">−K<tspan dy="3" font-size="11">2</tspan></text>
  <polyline points="315,235 81,235 81,143" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-07-13)"/>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ pari** $\to$ $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 2 & 1 \\ 0 & 1 & -1 \end{bmatrix}$; $B = \begin{bmatrix} 1 & 1 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 1 & 1 & 0 \end{bmatrix}$
- **$a$ dispari** $\to$ $A = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -2 \end{bmatrix}$; $B = \begin{bmatrix} 1 & 1 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 1 & 1 & 0 \end{bmatrix}$

Richieste:
- calcolare l'evoluzione libera a partire da condizioni iniziali unitarie;
- calcolare la risposta al gradino nel dominio del tempo;
- determinare stabilità, raggiungibilità, osservabilità, stabilizzabilità;
- se possibile, progettare un regolatore lineare stabilizzante.
