# Prova in itinere di Automatica — Teoria dei Sistemi (Variante PA) (31/01/2024)

- **Data:** 2024-01-31
- **Tipo:** `Prova in itinere`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-01-31 Itinere TdS - variante PA.pdf](../../archive/raw_sources/02_banca_prove/01%20Altre%20prove%20in%20itinere/2024-01-31%20Itinere%20TdS%20-%20variante%20PA.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Corso di Laurea in Ingegneria Informatica — A.A. 2023–2024**  
**Canali:** A_L / M_Z

Il valore delle costanti "$a$" e "$b$", per lo svolgimenti degli esercizi successivi è dato da:
- $a$: $1 + \text{resto intero della divisione tra il penultimo numero di matricola e } 4$: $a = \_\_\_$
- $b$: $1 + \text{resto intero della divisione tra l'ultimo numero di matricola e } 4$: $b = \_\_\_$
- *Esempio:* $1 + \text{resto intero di } (6/4) = 1 + 2 = 3$

**Tempo:** 180 minuti. È vietato uscire dall'aula prima di aver consegnato.

---

## Esercizio 1 (Punti 9)

Si consideri il seguente sistema dinamico descritto dalle seguenti equazioni:

$$
\begin{cases}
\dot{x}_1(t) = x_2(t) \\
\dot{x}_2(t) = -(a + b)x_1(t) - (a \cdot b)x_2(t) + u(t) \\
y(t) = x_2(t) + x_1(t)
\end{cases}
$$

- Determinare l'**Evoluzione Libera dello Stato** a partire dalle condizioni iniziali $X(0) = [a\;\; a]^T$
- Calcolare la **Funzione di Trasferimento**.

---

## Esercizio 2 (Punti 7)

Tracciare il Diagramma di Bode relativo alla Funzione di Trasferimento corrispondente al valore del parametro "$a$" già calcolato:

| $a = 1$ | $a = 2$ |
| :--- | :--- |
| $G_1(s) = 1000\,\dfrac{s - 1}{s(s^2 + 100)}$ | $G_2(s) = \dfrac{s^2 + 100}{s(s + 1)}$ |
| **$a = 3$** | **$a = 4$** |
| $G_3(s) = 2000\,\dfrac{s - 2}{s(s^2 + 400)}$ | $G_4(s) = \dfrac{s^2 + 400}{s(s + 2)}$ |

---

## Esercizio 3 (Punti 9)

Dato il seguente sistema dinamico:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -6 & -8 & -5 \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = \begin{bmatrix} 2 & 1 & 0 \end{bmatrix}$$

- Analizzare la **Stabilità del Sistema**.
- Progettare un **Regolatore Lineare sullo Stato** in modo che i poli dominanti abbiano:
  - Smorzamento: $\xi = 0.5$;
  - Pulsazione Naturale: $\omega_n = a$;
- Progettare un **Osservatore Lineare sullo Stato**.

---

## Esercizio 4 (Punti 5)

Ridurre in **Forma Minima** lo Schema a Blocchi corrispondente al valore del parametro "$a$" già calcolato:

### Caso $a = 1$, $a = 3$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="640" height="280" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-240131pa-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <rect x="20" y="16" width="96" height="28" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
  <text x="68" y="35" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="14">a = 1 , a = 3</text>
  <g stroke="#111827" stroke-width="1.8" fill="none">
    <!-- Input u(t) to Sum1 -->
    <line x1="20" y1="120" x2="72" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <circle cx="88" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum1 to Sum2 -->
    <line x1="102" y1="120" x2="132" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <circle cx="148" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum2 to A -->
    <line x1="162" y1="120" x2="196" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <rect x="198" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- A to takeoff1 to B -->
    <line x1="242" y1="120" x2="294" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <rect x="296" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- B to takeoff2 to D -->
    <line x1="340" y1="120" x2="394" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <rect x="396" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- D to Sum3 -->
    <line x1="440" y1="120" x2="478" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <circle cx="494" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum3 to takeoff3 to y(t) -->
    <line x1="508" y1="120" x2="588" y2="120" marker-end="url(#arr-240131pa-1)"/>
    <!-- Feedforward C from takeoff1 (x=268) to Sum3 top -->
    <polyline points="268,120 268,42 396,42" marker-end="url(#arr-240131pa-1)"/>
    <rect x="398" y="20" width="44" height="44" fill="#ffffff"/>
    <polyline points="442,42 494,42 494,104" marker-end="url(#arr-240131pa-1)"/>
    <!-- Inner feedback E from takeoff2 (x=366) to Sum2 bottom -->
    <polyline points="366,120 366,184 342,184" marker-end="url(#arr-240131pa-1)"/>
    <rect x="296" y="162" width="44" height="44" fill="#ffffff"/>
    <polyline points="296,184 148,184 148,136" marker-end="url(#arr-240131pa-1)"/>
    <!-- Outer feedback F from takeoff3 (x=538) to Sum1 bottom -->
    <polyline points="538,120 538,244 342,244" marker-end="url(#arr-240131pa-1)"/>
    <rect x="296" y="222" width="44" height="44" fill="#ffffff"/>
    <polyline points="296,244 88,244 88,136" marker-end="url(#arr-240131pa-1)"/>
  </g>
  <g fill="#111827">
    <circle cx="268" cy="120" r="3.5"/>
    <circle cx="366" cy="120" r="3.5"/>
    <circle cx="538" cy="120" r="3.5"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="18" text-anchor="middle">
    <text x="220" y="126">A</text>
    <text x="318" y="126">B</text>
    <text x="420" y="48">C</text>
    <text x="418" y="126">D</text>
    <text x="318" y="190">E</text>
    <text x="318" y="250">F</text>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="14">
    <text x="34" y="112">u(t)</text>
    <text x="556" y="112">y(t)</text>
    <text x="66" y="108">+</text>
    <text x="74" y="148">−</text>
    <text x="126" y="108">+</text>
    <text x="134" y="148">−</text>
    <text x="470" y="136">+</text>
    <text x="502" y="100">+</text>
  </g>
</svg>

### Caso $a = 2$, $a = 4$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 285" width="680" height="285" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-240131pa-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <rect x="20" y="14" width="96" height="28" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
  <text x="68" y="33" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="14" font-weight="bold">a = 2 , a = 4</text>
  <g stroke="#111827" stroke-width="1.8" fill="none">
    <!-- u(t) to Sum1 -->
    <line x1="18" y1="120" x2="62" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <circle cx="78" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum1 to takeoff1 to A -->
    <line x1="92" y1="120" x2="124" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <rect x="126" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- A to Sum2 -->
    <line x1="170" y1="120" x2="196" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <circle cx="212" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum2 to Sum3 -->
    <line x1="226" y1="120" x2="250" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <circle cx="266" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum3 to B -->
    <line x1="280" y1="120" x2="310" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <rect x="312" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- B to takeoff2 to C -->
    <line x1="356" y1="120" x2="404" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <rect x="406" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- C to D -->
    <line x1="450" y1="120" x2="480" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <rect x="482" y="98" width="44" height="44" fill="#ffffff"/>
    <!-- D to takeoff3 to Sum4 -->
    <line x1="526" y1="120" x2="564" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <circle cx="580" cy="120" r="14" fill="#ffffff"/>
    <!-- Sum4 to takeoff4 to y(t) -->
    <line x1="594" y1="120" x2="658" y2="120" marker-end="url(#arr-240131pa-2)"/>
    <!-- Feedforward 1: takeoff1 (x=108) over A & Sum2 into Sum3 top -->
    <polyline points="108,120 108,64 266,64 266,104" marker-end="url(#arr-240131pa-2)"/>
    <!-- Feedforward 2: takeoff2 (x=380) over C & D into Sum4 top -->
    <polyline points="380,120 380,64 580,64 580,104" marker-end="url(#arr-240131pa-2)"/>
    <!-- Inner feedback E from takeoff3 (x=548) to Sum2 bottom -->
    <polyline points="548,120 548,188 452,188" marker-end="url(#arr-240131pa-2)"/>
    <rect x="406" y="166" width="44" height="44" fill="#ffffff"/>
    <polyline points="406,188 212,188 212,136" marker-end="url(#arr-240131pa-2)"/>
    <!-- Outer feedback F from takeoff4 (x=622) to Sum1 bottom -->
    <polyline points="622,120 622,248 228,248" marker-end="url(#arr-240131pa-2)"/>
    <rect x="182" y="226" width="44" height="44" fill="#ffffff"/>
    <polyline points="182,248 78,248 78,136" marker-end="url(#arr-240131pa-2)"/>
  </g>
  <g fill="#111827">
    <circle cx="108" cy="120" r="3.5"/>
    <circle cx="380" cy="120" r="3.5"/>
    <circle cx="548" cy="120" r="3.5"/>
    <circle cx="622" cy="120" r="3.5"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="18" text-anchor="middle">
    <text x="148" y="126">A</text>
    <text x="334" y="126">B</text>
    <text x="428" y="126">C</text>
    <text x="504" y="126">D</text>
    <text x="428" y="194">E</text>
    <text x="204" y="254">F</text>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="14">
    <text x="30" y="112">u(t)</text>
    <text x="634" y="112">y(t)</text>
    <text x="56" y="108">+</text>
    <text x="64" y="148">−</text>
    <text x="192" y="108">+</text>
    <text x="198" y="148">−</text>
    <text x="242" y="136">+</text>
    <text x="250" y="100">+</text>
    <text x="556" y="136">+</text>
    <text x="564" y="100">+</text>
  </g>
</svg>

---

**NOTE IMPORTANTI**

Assieme al presente, vanno consegnati, numerati ad uno ad uno nella giusta sequenza, ordinati e tutti firmati, solo i fogli di **BELLA COPIA**, indicando qual è l'**ULTIMA PAGINA**.  
Non verranno presi in considerazione per la correzione, svolgimenti eccessivamente disordinati e di difficile lettura.  
Autorizzo il docente all'eventuale pubblicazione dei risultati valutativi della correzione della prova su "Studium", o sul sito del D.I.E.E.I., riportando il mio numero di matricola come identificativo della prova scritta.
