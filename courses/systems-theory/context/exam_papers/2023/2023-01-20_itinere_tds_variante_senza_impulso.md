# Prova Intermedia Teoria dei Sistemi — Variante senza impulso (20/01/2023)

- **Data:** 2023-01-20
- **Tipo:** `Prova in itinere`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2023-01-20 Itinere TdS - variante senza impulso.pdf](../../archive/raw_sources/02_banca_prove/01%20Altre%20prove%20in%20itinere/2023-01-20%20Itinere%20TdS%20-%20variante%20senza%20impulso.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Modulo Automatica — Ingegneria Informatica - A-L e M-Z**

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \_\_\_\_$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \_\_\_\_$

---

## Esercizio 1 (punti 5)

Si calcoli la funzione di trasferimento da $I$ a $U$ per il sistema descritto dal seguente schema a blocchi a scelta del docente:

### Schema a)

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 245" width="650" height="245" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-230120v-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <g stroke="#111827" stroke-width="1.6" fill="none">
    <!-- Input I to G1 -->
    <line x1="25" y1="88" x2="114" y2="88" marker-end="url(#arr-230120v-a)"/>
    <!-- Takeoff to G5 -->
    <polyline points="60,88 60,30 114,30" marker-end="url(#arr-230120v-a)"/>
    <rect x="116" y="14" width="44" height="32" fill="#ffffff"/>
    <!-- G5 to S2 top -->
    <polyline points="160,30 276,30 276,73" marker-end="url(#arr-230120v-a)"/>
    <!-- G1 to S1 -->
    <rect x="116" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="160" y1="88" x2="197" y2="88" marker-end="url(#arr-230120v-a)"/>
    <circle cx="212" cy="88" r="13" fill="#ffffff"/>
    <!-- S1 to S2 -->
    <line x1="225" y1="88" x2="261" y2="88" marker-end="url(#arr-230120v-a)"/>
    <circle cx="276" cy="88" r="13" fill="#ffffff"/>
    <!-- Branch between S1 and S2 down to S_bot top -->
    <polyline points="244,88 244,126 268,126 268,147" marker-end="url(#arr-230120v-a)"/>
    <circle cx="268" cy="162" r="13" fill="#ffffff"/>
    <!-- S_bot output left & up to S1 bottom -->
    <polyline points="255,162 212,162 212,103" marker-end="url(#arr-230120v-a)"/>
    <!-- S2 to G2 to G3 to S3 to G4 to U -->
    <line x1="289" y1="88" x2="314" y2="88" marker-end="url(#arr-230120v-a)"/>
    <rect x="316" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="360" y1="88" x2="382" y2="88" marker-end="url(#arr-230120v-a)"/>
    <rect x="384" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="428" y1="88" x2="451" y2="88" marker-end="url(#arr-230120v-a)"/>
    <circle cx="466" cy="88" r="13" fill="#ffffff"/>
    <line x1="479" y1="88" x2="502" y2="88" marker-end="url(#arr-230120v-a)"/>
    <rect x="504" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="548" y1="88" x2="626" y2="88" marker-end="url(#arr-230120v-a)"/>
    <!-- Feedback H2 from output to S3 bottom -->
    <polyline points="576,88 576,148 550,148" marker-end="url(#arr-230120v-a)"/>
    <rect x="504" y="132" width="44" height="32" fill="#ffffff"/>
    <polyline points="504,148 466,148 466,103" marker-end="url(#arr-230120v-a)"/>
    <!-- Feedback H1 from output to S_bot bottom -->
    <polyline points="606,88 606,208 370,208" marker-end="url(#arr-230120v-a)"/>
    <rect x="324" y="192" width="44" height="32" fill="#ffffff"/>
    <polyline points="324,208 268,208 268,177" marker-end="url(#arr-230120v-a)"/>
  </g>
  <g fill="#111827">
    <circle cx="60" cy="88" r="2.8"/>
    <circle cx="244" cy="88" r="2.8"/>
    <circle cx="576" cy="88" r="2.8"/>
    <circle cx="606" cy="88" r="2.8"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="14" text-anchor="middle">
    <text x="138" y="35">G5</text>
    <text x="138" y="93">G1</text>
    <text x="338" y="93">G2</text>
    <text x="406" y="93">G3</text>
    <text x="526" y="93">G4</text>
    <text x="526" y="153">H2</text>
    <text x="346" y="213">H1</text>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="13">
    <text x="32" y="104">I</text>
    <text x="588" y="104">U</text>
    <text x="190" y="102">+</text>
    <text x="218" y="112">+</text>
    <text x="252" y="74">+</text>
    <text x="282" y="70">+</text>
    <text x="274" y="144">+</text>
    <text x="275" y="186">−</text>
    <text x="446" y="76">+</text>
    <text x="474" y="112">−</text>
  </g>
</svg>

### Schema b)

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 670 265" width="670" height="265" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-230120v-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <g stroke="#111827" stroke-width="1.6" fill="none">
    <!-- Input I to G1 -->
    <line x1="25" y1="88" x2="114" y2="88" marker-end="url(#arr-230120v-b)"/>
    <!-- Takeoff to G5 -->
    <polyline points="60,88 60,30 114,30" marker-end="url(#arr-230120v-b)"/>
    <rect x="116" y="14" width="44" height="32" fill="#ffffff"/>
    <!-- G5 to S2 top -->
    <polyline points="160,30 362,30 362,73" marker-end="url(#arr-230120v-b)"/>
    <!-- G1 to S1 to G2 to S2 -->
    <rect x="116" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="160" y1="88" x2="197" y2="88" marker-end="url(#arr-230120v-b)"/>
    <circle cx="212" cy="88" r="13" fill="#ffffff"/>
    <line x1="225" y1="88" x2="254" y2="88" marker-end="url(#arr-230120v-b)"/>
    <rect x="256" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="300" y1="88" x2="347" y2="88" marker-end="url(#arr-230120v-b)"/>
    <circle cx="362" cy="88" r="13" fill="#ffffff"/>
    <!-- Branch between G2 and S2 down to H3 to S_bot top -->
    <polyline points="326,88 326,144 302,144" marker-end="url(#arr-230120v-b)"/>
    <rect x="256" y="128" width="44" height="32" fill="#ffffff"/>
    <polyline points="256,144 242,144 242,173" marker-end="url(#arr-230120v-b)"/>
    <circle cx="242" cy="188" r="13" fill="#ffffff"/>
    <!-- S_bot output left & up to S1 bottom -->
    <polyline points="229,188 212,188 212,103" marker-end="url(#arr-230120v-b)"/>
    <!-- S2 to G3 to S3 to G4 to U -->
    <line x1="375" y1="88" x2="398" y2="88" marker-end="url(#arr-230120v-b)"/>
    <rect x="400" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="444" y1="88" x2="467" y2="88" marker-end="url(#arr-230120v-b)"/>
    <circle cx="482" cy="88" r="13" fill="#ffffff"/>
    <line x1="495" y1="88" x2="518" y2="88" marker-end="url(#arr-230120v-b)"/>
    <rect x="520" y="72" width="44" height="32" fill="#ffffff"/>
    <line x1="564" y1="88" x2="642" y2="88" marker-end="url(#arr-230120v-b)"/>
    <!-- Feedback H2 -->
    <polyline points="592,88 592,144 566,144" marker-end="url(#arr-230120v-b)"/>
    <rect x="520" y="128" width="44" height="32" fill="#ffffff"/>
    <polyline points="520,144 482,144 482,103" marker-end="url(#arr-230120v-b)"/>
    <!-- Feedback H1 -->
    <polyline points="622,88 622,232 386,232" marker-end="url(#arr-230120v-b)"/>
    <rect x="340" y="216" width="44" height="32" fill="#ffffff"/>
    <polyline points="340,232 242,232 242,203" marker-end="url(#arr-230120v-b)"/>
  </g>
  <g fill="#111827">
    <circle cx="60" cy="88" r="2.8"/>
    <circle cx="326" cy="88" r="2.8"/>
    <circle cx="592" cy="88" r="2.8"/>
    <circle cx="622" cy="88" r="2.8"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="14" text-anchor="middle">
    <text x="138" y="35">G5</text>
    <text x="138" y="93">G1</text>
    <text x="278" y="93">G2</text>
    <text x="278" y="149">H3</text>
    <text x="422" y="93">G3</text>
    <text x="542" y="93">G4</text>
    <text x="542" y="149">H2</text>
    <text x="362" y="237">H1</text>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="13">
    <text x="32" y="104">I</text>
    <text x="604" y="104">U</text>
    <text x="190" y="102">+</text>
    <text x="218" y="112">+</text>
    <text x="340" y="102">+</text>
    <text x="368" y="70">+</text>
    <text x="248" y="170">+</text>
    <text x="249" y="212">−</text>
    <text x="462" y="76">+</text>
    <text x="490" y="112">−</text>
  </g>
</svg>

---

## Esercizio 2 (punti 10)

Data la seguente funzione di trasferimento tracciare i diagrammi di Bode di modulo e fase

$$F(s) = \frac{(s + a)}{s^2(s + 3a)}$$

---

## Esercizio 3 (punti 7)

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ a & -b & 0 \\ a + 1 & a & -b \end{bmatrix} \qquad B = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \qquad C = \begin{bmatrix} 0 & b & 0 \end{bmatrix}$$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.

---

## Esercizio 4 (punti 8)

Dato il sistema di cui all'esercizio 3

- Progettare, se esistono le condizioni, un regolatore lineare sullo stato in modo da allocare gli autovalori arbitrariamente, nella posizione che il candidato ritiene più opportuna
