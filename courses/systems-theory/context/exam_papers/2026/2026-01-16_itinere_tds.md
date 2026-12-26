# I Prova in Itinere Automatica — Teoria dei Sistemi (16/01/2026)

- **Data:** 2026-01-16
- **Tipo:** `Prova in itinere`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2026-01-16 Itinere TdS.pdf](../../archive/raw_sources/02_banca_prove/00%20Prove%20di%20riferimento/2026-01-16%20Itinere%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su entrambe le pagine ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Avvertenze:**
1. È vietato consultare libri o appunti.
2. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alle correzioni in frequenza.
3. I telefoni cellulari vanno tenuti rigorosamente spenti.
4. Il testo va consegnato con il compito.

---

## Esercizio 1 (Punti 6)

Si risolva uno dei seguenti schemi a blocchi, per $a$ pari o dispari:

### Figura 1: $a$ pari

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 260" width="680" height="260" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-01-16-1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Forward path -->
  <line x1="25" y1="125" x2="72" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <text x="32" y="116" font-family="serif" font-size="15" font-style="italic" fill="#111827">R(s)</text>

  <circle cx="88" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="102" y1="125" x2="145" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>

  <rect x="147" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="170" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">1</tspan></text>
  <line x1="193" y1="125" x2="232" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>

  <circle cx="248" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="262" y1="125" x2="305" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>

  <rect x="307" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="330" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">2</tspan></text>
  <line x1="353" y1="125" x2="392" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>

  <circle cx="408" cy="125" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="422" y1="125" x2="465" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>

  <rect x="467" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="490" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">3</tspan></text>
  <line x1="513" y1="125" x2="555" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>

  <rect x="557" y="107" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="580" y="130" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">4</tspan></text>
  <line x1="603" y1="125" x2="660" y2="125" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <text x="642" y="116" font-family="serif" font-size="15" font-style="italic" fill="#111827">C(s)</text>

  <!-- Take-off dots -->
  <circle cx="534" cy="125" r="3" fill="#111827"/>
  <circle cx="626" cy="125" r="3" fill="#111827"/>

  <!-- Feedback H3 (top, from C(s) to Sum 3) -->
  <polyline points="626,125 626,48 534,48" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <rect x="486" y="30" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="509" y="53" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">3</tspan></text>
  <polyline points="486,48 408,48 408,109" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <text x="416" y="103" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Feedback H2 (middle bottom, from between G3 and G4 to Sum 2) -->
  <polyline points="534,125 534,182 406,182" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <rect x="358" y="164" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="381" y="187" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">2</tspan></text>
  <polyline points="358,182 248,182 248,141" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <text x="256" y="154" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Feedback H1 (outer bottom, from C(s) to Sum 1) -->
  <polyline points="626,125 626,230 406,230" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <rect x="358" y="212" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="381" y="235" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">1</tspan></text>
  <polyline points="358,230 88,230 88,141" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-1)"/>
  <text x="96" y="154" font-family="sans-serif" font-size="16" fill="#111827">−</text>
</svg>

### Figura 2: $a$ dispari

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 300" width="680" height="300" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-01-16-2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Forward path -->
  <line x1="25" y1="65" x2="72" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <text x="32" y="56" font-family="serif" font-size="15" font-style="italic" fill="#111827">R(s)</text>

  <circle cx="88" cy="65" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="102" y1="65" x2="154" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>

  <rect x="156" y="47" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="179" y="70" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">1</tspan></text>
  <line x1="202" y1="65" x2="250" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>

  <circle cx="266" cy="65" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="280" y1="65" x2="328" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>

  <rect x="330" y="47" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="353" y="70" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">2</tspan></text>
  <line x1="376" y1="65" x2="416" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>

  <rect x="418" y="47" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="441" y="70" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">3</tspan></text>
  <line x1="464" y1="65" x2="540" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>

  <rect x="542" y="47" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="565" y="70" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">G<tspan dy="3" font-size="11">4</tspan></text>
  <line x1="588" y1="65" x2="660" y2="65" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <text x="642" y="56" font-family="serif" font-size="15" font-style="italic" fill="#111827">C(s)</text>

  <!-- Take-off dots -->
  <circle cx="502" cy="65" r="3" fill="#111827"/>
  <circle cx="502" cy="135" r="3" fill="#111827"/>
  <circle cx="622" cy="65" r="3" fill="#111827"/>

  <!-- Feedback H3 (from between G3 and G4 to Sum 2) -->
  <polyline points="502,65 502,135 400,135" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <rect x="352" y="117" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="375" y="140" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">3</tspan></text>
  <polyline points="352,135 266,135 266,81" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <text x="274" y="94" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Auxiliary summer Sum 3 -->
  <circle cx="240" cy="195" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>

  <!-- Feedback H2 (from between G3 and G4 to Sum 3 right) -->
  <polyline points="502,135 502,195 400,195" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <rect x="352" y="177" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="375" y="200" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">2</tspan></text>
  <line x1="352" y1="195" x2="256" y2="195" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>

  <!-- Feedback H1 (from C(s) to Sum 3 bottom) -->
  <polyline points="622,65 622,255 400,255" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <rect x="352" y="237" width="46" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="375" y="260" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">H<tspan dy="3" font-size="11">1</tspan></text>
  <polyline points="352,255 240,255 240,211" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <text x="248" y="226" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Sum 3 output to Sum 1 -->
  <polyline points="226,195 88,195 88,81" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2026-01-16-2)"/>
  <text x="96" y="94" font-family="sans-serif" font-size="16" fill="#111827">−</text>
</svg>

---

## Esercizio 2 (Punti 9)

Si traccino i diagrammi di Bode per il sistema dinamico assegnato, in base al parametro $b$:

- **$b = 1$:** $F(s) = \dfrac{10^3(s + 2)}{s(s^2 + 100)}$
- **$b = 2$:** $F(s) = \dfrac{2(s^2 + 100)}{s(s + 2)}$
- **$b = 3$:** $F(s) = \dfrac{4(s^2 + 25)}{s(s + 2)^2}$
- **$b = 4$:** $F(s) = \dfrac{2{,}5 \cdot 10^3(s + 1)}{s(s^2 + 25)}$

---

## Esercizio 3 (Punti 10)

Per uno dei seguenti sistemi dinamici lineari elencati di seguito:

- **$b = 1$:** $A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -2 & 0 \\ 2 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$
- **$b = 2$:** $A = \begin{bmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 3 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$
- **$b = 3$:** $A = \begin{bmatrix} -3 & 0 & 0 \\ 0 & -2 & 0 \\ 4 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$
- **$b = 4$:** $A = \begin{bmatrix} -4 & 0 & 0 \\ 0 & -2 & 0 \\ 5 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$

Richieste:
- Analizzare stabilità, raggiungibilità, stabilizzabilità;
- Calcolare la funzione di trasferimento;
- Progettare, se possibile, un regolatore lineare sullo stato tale da allocare tutti gli autovalori in $\lambda = -b$;
- Determinare l'evoluzione libera dello stato, nel dominio del tempo, del sistema controllato a partire da condizioni iniziali $x_0 = [1\ 1\ 1]^T$.

---

## Esercizio 4 (Punti 5)

Data la funzione di trasferimento $F(s)$ sotto riportata, determinare la stabilità, al variare del parametro $K$, della corrispondente funzione a ciclo chiuso in retroazione negativa:

- **$b = 1$:** $F(s) = \dfrac{K}{s^4 + 8s^3 + 19s^2 + 12s}$
- **$b = 2$:** $F(s) = \dfrac{K(s + 1)}{s^3 + 3s^2 + 3s + 1}$
- **$b = 3$:** $F(s) = \dfrac{10(s + 1)}{s^4 + 4s^3 + 6s^2 + 4s + K}$
- **$b = 4$:** $F(s) = \dfrac{10(s + 2)}{s^3 + s^2 - Ks + 1}$
