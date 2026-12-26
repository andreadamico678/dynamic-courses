# IV Appello Automatica — Teoria dei Sistemi (15/09/2026)

- **Data:** 2026-09-15
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2026-09-15 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/00%20Prove%20di%20riferimento/2026-09-15%20Appello%20-%20parte%20TdS.jpg)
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

Ridurre il seguente schema a blocchi in forma minima, *utilizzando le regole dell'algebra degli schemi a blocchi*.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" width="600" height="280" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-09-15" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input U -->
  <line x1="30" y1="125" x2="72" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <text x="36" y="116" font-family="serif" font-size="16" font-style="italic" fill="#111827">U</text>

  <!-- Sum 1 -->
  <circle cx="88" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="102" y1="125" x2="178" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <circle cx="135" cy="125" r="3" fill="#111827"/>

  <!-- Block G1 -->
  <rect x="180" y="107" width="52" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="206" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">1</tspan></text>
  <line x1="232" y1="125" x2="294" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <text x="281" y="116" font-family="sans-serif" font-size="15" fill="#111827">+</text>

  <!-- Feedforward G2 -->
  <polyline points="135,125 135,55 178,55" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <rect x="180" y="37" width="52" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="206" y="60" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">2</tspan></text>
  <polyline points="232,55 310,55 310,109" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <text x="318" y="103" font-family="sans-serif" font-size="15" fill="#111827">+</text>

  <!-- Sum 2 -->
  <circle cx="310" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="324" y1="125" x2="408" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <circle cx="366" cy="125" r="3" fill="#111827"/>

  <!-- Block G3 -->
  <rect x="410" y="107" width="52" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="436" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">3</tspan></text>
  <line x1="462" y1="125" x2="545" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <circle cx="505" cy="125" r="3" fill="#111827"/>
  <text x="552" y="131" font-family="serif" font-size="17" font-style="italic" fill="#111827">Y</text>

  <!-- Auxiliary summer -->
  <circle cx="135" cy="215" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>

  <!-- H1 branch -->
  <polyline points="366,125 366,188 264,188" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <rect x="210" y="170" width="52" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="236" y="193" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">1</tspan></text>
  <polyline points="210,188 162,188 147,204" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <text x="155" y="196" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- H2 branch -->
  <polyline points="505,125 505,240 264,240" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <rect x="210" y="222" width="52" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="236" y="245" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">2</tspan></text>
  <polyline points="210,240 162,240 147,226" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <text x="156" y="246" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Auxiliary summer to Sum 1 (+ sign!) -->
  <polyline points="121,215 88,215 88,141" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-09-15)"/>
  <text x="96" y="155" font-family="sans-serif" font-size="15" fill="#111827">+</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ dispari** $\to$ $A = \begin{bmatrix} 0 & 0 & 2 \\ 1 & 0 & 1 \\ 0 & 1 & -2 \end{bmatrix}$; $B = \begin{bmatrix} 3 & 2 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$
- **$a$ pari** $\to$ $A = \begin{bmatrix} 0 & 0 & 4 \\ 1 & 0 & 4 \\ 0 & 1 & -1 \end{bmatrix}$; $B = \begin{bmatrix} 2 & 2 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$

Richieste:
- È possibile stabilizzarlo?
- se possibile, determinare la forma canonica di Kalman per la controllabilità e progettare un regolatore lineare in modo che il sistema controllato abbia autovalori dominanti con smorzamento $\zeta = 0.5$ e $\omega_n$ arbitraria;
- calcolare l'evoluzione libera del sistema controllato a partire da condizioni iniziali unitarie;
- calcolare la risposta al gradino nel dominio del tempo del sistema controllato.
