# Appello I (prol.) TdS — Modulo TdS da Prova Mista (29/06/2017)

- **Data:** 2017-06-29
- **Tipo:** `Frammento (Modulo TdS da prova mista)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2017-06-29 Appello misto con quesiti TdS.pdf](../../archive/raw_sources/02_banca_prove/05%20Altre%20provenienze%20e%20frammenti/2017-06-29%20Appello%20misto%20con%20quesiti%20TdS.pdf)
- **Modulo gemello (CA):** [2017_06_29_appello_ca.md](../../archive/controlli_automatici/2017_06_29_appello_ca.md)
- **Verifica visiva:** Verificato visivamente su 1 pagina ad alta risoluzione dell'originale (Quesiti 1 e 2 — modulo TdS; Quesiti 3, 4 e 5 di Controlli Automatici omessi e archiviati nel modulo gemello).

---

## Pagina 1 — Modulo Teoria dei Sistemi (Quesiti 1–2)

**Prova scritta di Automatica I Appello (prol.) - 29/06/2017 – DURATA cumulativa 3 ORE**

- **Nome e cognome dello studente:** `____________________`
- **Matricola:** `____________________`

- Chi deve recuperare la parte scritta di Teoria dei Sistemi, svolga solo gli esercizi 1) e 2).
- Chi deve recuperare la parte scritta di Controlli Automatici, svolga solo gli esercizi 3), 4), 5).

*(Di seguito sono riportati esclusivamente i quesiti 1 e 2 relativi al modulo di Teoria dei Sistemi.)*

### 1) Per il sistema lineare tempo-continuo con matrici di stato:

$$
A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & -5 & -2 \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = \begin{bmatrix} 5 & 0 & 0 \end{bmatrix}; \quad D = 0
$$

Determinare stabilità, controllabilità, osservabilità. Calcolare la risposta all'impulso (nel dominio del tempo).

Se il sistema è controllabile, progettare un regolatore lineare sullo stato in modo da avere ciclo chiuso oscillazioni permanenti

### 2) Risolvere lo schema a blocchi in figura utilizzando la apposita algebra,

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 220" width="600" height="220" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-0629" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <!-- R -> Sum1 -> G1 -> Sum2 -> G2 -> Y -->
  <text x="26" y="116" font-family="serif" font-style="italic" font-size="16" fill="#111827">R</text>
  <line x1="46" y1="110" x2="108" y2="110" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <circle cx="120" cy="110" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="130" y1="110" x2="168" y2="110" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>

  <rect x="170" y="92" width="62" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="201" y="115" text-anchor="middle" font-family="serif" font-style="italic" font-size="15" fill="#111827">G<tspan dy="3" font-size="10">1</tspan></text>
  <line x1="232" y1="110" x2="278" y2="110" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <circle cx="290" cy="110" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="300" y1="110" x2="368" y2="110" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>

  <rect x="370" y="92" width="62" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="401" y="115" text-anchor="middle" font-family="serif" font-style="italic" font-size="15" fill="#111827">G<tspan dy="3" font-size="10">2</tspan></text>
  <line x1="432" y1="110" x2="532" y2="110" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <text x="540" y="115" font-family="serif" font-style="italic" font-size="16" fill="#111827">Y</text>

  <!-- Takeoff between Sum2 and G2 -> H1 -> Sum1 (-) -->
  <circle cx="334" cy="110" r="3" fill="#111827"/>
  <polyline points="334,110 334,68 302,68" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <rect x="238" y="52" width="62" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="269" y="73" text-anchor="middle" font-family="serif" font-style="italic" font-size="15" fill="#111827">H<tspan dy="3" font-size="10">1</tspan></text>
  <polyline points="238,68 124,90 122,99" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <text x="134" y="87" font-family="serif" font-size="15" fill="#111827">-</text>

  <!-- Takeoff after G2 -> H3 -> Sum1 (-) -->
  <circle cx="480" cy="110" r="3" fill="#111827"/>
  <polyline points="480,110 480,28 302,28" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <rect x="238" y="12" width="62" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="269" y="33" text-anchor="middle" font-family="serif" font-style="italic" font-size="15" fill="#111827">H<tspan dy="3" font-size="10">3</tspan></text>
  <polyline points="238,28 112,28 116,99" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <text x="100" y="92" font-family="serif" font-size="15" fill="#111827">-</text>

  <!-- Takeoff after G2 -> H2 -> Sum2 (-) -->
  <polyline points="480,110 480,180 412,180" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <rect x="348" y="164" width="62" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="379" y="185" text-anchor="middle" font-family="serif" font-style="italic" font-size="15" fill="#111827">H<tspan dy="3" font-size="10">2</tspan></text>
  <polyline points="348,180 290,180 290,122" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0629)"/>
  <text x="275" y="142" font-family="serif" font-size="15" fill="#111827">-</text>
</svg>

con $G_2(s) = \frac{1}{s + 1}$, $\quad G_1(s) = 10$, $\quad H_2(s) = 3$, $\quad H_1(s) = \frac{1}{s + 2}$, $\quad$ e $\quad H_3(s) = 2$
