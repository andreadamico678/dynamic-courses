# Compito di Automatica — Teoria dei Sistemi (18/07/2023)

- **Data:** 2023-07-18
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2023-07-18 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2023-07-18%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ingegneria Informatica - A-L e M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \_\_\_\_$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \_\_\_\_$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo. Gli studenti del corso di Ingegneria dell'Automazione (9 CFU) sono esentati dallo svolgimento degli esercizi: 3-TS e 3-CA.

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da molle le cui costanti elastiche sono indicate. Le masse sono inoltre soggette all'azione di una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa $m_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 195" width="490" height="195" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-20230718" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Wall and floor -->
  <rect x="28" y="48" width="16" height="124" fill="#6b7280" stroke="#111827" stroke-width="1.5"/>
  <rect x="28" y="158" width="322" height="14" fill="#6b7280" stroke="#111827" stroke-width="1.5"/>
  <!-- Spring k1 -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="44" y1="108" x2="54" y2="108"/>
    <polyline points="54,108 58,95 66,121 74,95 82,121 90,95 98,121 102,108"/>
    <line x1="102" y1="108" x2="116" y2="108"/>
  </g>
  <text x="78" y="138" text-anchor="middle" fill="#111827" font-family="serif" font-size="14" font-style="italic">k₁</text>
  <!-- Mass m1 + wheels -->
  <rect x="116" y="68" width="76" height="72" fill="#e5e7eb" stroke="#111827" stroke-width="2"/>
  <circle cx="132" cy="148" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="176" cy="148" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="154" y="108" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">m₁</text>
  <!-- Spring k2 -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="192" y1="108" x2="202" y2="108"/>
    <polyline points="202,108 206,95 214,121 222,95 230,121 238,95 246,121 250,108"/>
    <line x1="250" y1="108" x2="262" y2="108"/>
  </g>
  <text x="226" y="138" text-anchor="middle" fill="#111827" font-family="serif" font-size="14" font-style="italic">k₂</text>
  <!-- Mass m2 + wheels -->
  <rect x="262" y="68" width="76" height="72" fill="#e5e7eb" stroke="#111827" stroke-width="2"/>
  <circle cx="278" cy="148" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="322" cy="148" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="300" y="108" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">m₂</text>
  <!-- Force F(t) on right of m2 -->
  <line x1="338" y1="112" x2="432" y2="112" stroke="#111827" stroke-width="2.2" marker-end="url(#arr-20230718)"/>
  <text x="386" y="98" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="18" font-weight="bold">F(t)</text>
  <!-- Coordinates x1 and x2 -->
  <line x1="154" y1="42" x2="154" y2="68" stroke="#111827" stroke-width="1.5"/>
  <line x1="154" y1="42" x2="196" y2="42" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-20230718)"/>
  <text x="176" y="32" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="15">x1</text>
  <line x1="300" y1="42" x2="300" y2="68" stroke="#111827" stroke-width="1.5"/>
  <line x1="300" y1="42" x2="356" y2="42" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-20230718)"/>
  <text x="328" y="32" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="15">x2</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -a & 0 & 0 \\ 0 & 0 & 1 \\ 0 & -b & -a \end{bmatrix} \quad B = \begin{bmatrix} b \\ 0 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 0 & a & b \end{bmatrix}$$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:

- mediante retroazione dello stato, progettare un controllore in modo da posizionare i poli del sistema a cilco chiuso in $-a$.
- determinare la risposta al gradino del sistema controllato.
