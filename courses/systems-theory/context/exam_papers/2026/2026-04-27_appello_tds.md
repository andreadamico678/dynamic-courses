# Appello Automatica — Teoria dei Sistemi (27/04/2026)

- **Data:** 2026-04-27
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2026-04-27 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2026-04-27%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

---

## Esercizio 1-TS

Dato lo schema a blocchi riportato in figura, determinare la corrispondente forma minima.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 260" width="650" height="260" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-04-27" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input R -->
  <line x1="25" y1="115" x2="72" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <text x="32" y="104" font-family="serif" font-size="16" font-style="italic" fill="#111827">R</text>
  <text x="64" y="96" font-family="sans-serif" font-size="15" fill="#111827">+</text>

  <!-- Sum 1 -->
  <circle cx="88" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="102" y1="115" x2="174" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <circle cx="132" cy="115" r="3" fill="#111827"/>

  <!-- Sum 2 -->
  <circle cx="190" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="204" y1="115" x2="246" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>

  <!-- Block G1 -->
  <rect x="248" y="93" width="52" height="44" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="274" y="120" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">1</tspan></text>
  <line x1="300" y1="115" x2="354" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <circle cx="328" cy="115" r="3" fill="#111827"/>
  <text x="342" y="132" font-family="sans-serif" font-size="15" fill="#111827">+</text>

  <!-- Minor feedback H1 around G1 -->
  <polyline points="328,115 328,174 300,174" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <rect x="248" y="156" width="50" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="273" y="179" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">1</tspan></text>
  <polyline points="248,174 190,174 190,131" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <text x="174" y="152" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Feedforward from after Sum 1 to Sum 3 -->
  <polyline points="132,115 132,42 370,42 370,99" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <text x="352" y="95" font-family="sans-serif" font-size="15" fill="#111827">+</text>

  <!-- Sum 3 -->
  <circle cx="370" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="384" y1="115" x2="444" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <circle cx="408" cy="115" r="3" fill="#111827"/>

  <!-- Block G2 -->
  <rect x="446" y="93" width="54" height="44" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="473" y="120" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">2</tspan></text>
  <line x1="500" y1="115" x2="534" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>

  <!-- Sum 4 -->
  <circle cx="550" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="564" y1="115" x2="612" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <circle cx="584" cy="115" r="3" fill="#111827"/>
  <text x="618" y="121" font-family="serif" font-size="17" font-style="italic" fill="#111827">Y</text>

  <!-- Unit feedforward around G2 to Sum 4 -->
  <polyline points="408,115 408,174 550,174 550,131" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <text x="558" y="148" font-family="sans-serif" font-size="15" fill="#111827">+</text>

  <!-- Outer feedback from Y to Sum 3 and Sum 1 -->
  <polyline points="584,115 584,225 370,225 370,131" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <circle cx="370" cy="225" r="3" fill="#111827"/>
  <text x="353" y="150" font-family="sans-serif" font-size="16" fill="#111827">−</text>
  <polyline points="370,225 88,225 88,131" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-04-27)"/>
  <text x="72" y="152" font-family="sans-serif" font-size="16" fill="#111827">−</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -5b \end{bmatrix}; \qquad B = \begin{bmatrix} a & 1 & 0 \end{bmatrix}^T; \qquad C = \begin{bmatrix} a & 1 & b \end{bmatrix}$$

- Analizzare stabilità, stabilizzabilità, raggiungibilità e osservabilità;
- Calcolare la risposta all'impulso nel dominio del tempo.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Se possibile, progettare un regolatore stabilizzante.
