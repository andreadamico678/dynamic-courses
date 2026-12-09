# Esercizi: Algebra degli Schemi a Blocchi - Regole Fondamentali e Anelli Base

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(La riduzione di schemi a blocchi costituisce il Problema 4 o Problema 1 delle prove in itinere ed appelli d'esame).*

**Fonti:** `slides/2025_10_24_Algebra_degli_schemi_a_blocchi.pdf`, `slides/2025_11_03_Algebra_degli_schemi_a_blocchi_con_soluzione.pdf` (pp. 20–30)

---

## Esercizio 3.1: Retroazione Positiva Unitaria su Blocchi in Serie

### Testo
Calcolare la funzione di trasferimento equivalente $W(s) = \frac{Y(s)}{U(s)}$ del sistema mostrato in figura:

```
 u      +----+       +---+       +---+     y
--->( + )--->| A |----->| B |---+---->|--->
      ^                         |
      |                         |
      +-------------------------+
```

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.2, auto]
  \node (u) at (0,0) {$u$};
  \node[circle, draw, inner sep=2pt] (sum) at (1,0) {$+$};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (A) at (2.2,0) {$A$};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (B) at (3.5,0) {$B$};
  \node (y) at (5.2,0) {$y$};
  
  \draw[->] (u) -- node[above, very near end] {$+$} (sum);
  \draw[->] (sum) -- (A);
  \draw[->] (A) -- (B);
  \draw[->] (B) -- (y);
  \filldraw (4.3,0) circle (1.5pt);
  \draw[->] (4.3,0) -- (4.3,-0.8) -- (1,-0.8) -- node[left, very near end] {$+$} (sum);
\end{tikzpicture}
```

### Risoluzione
1. I blocchi $A$ e $B$ sono collegati in serie (cascata):
   $$G_{dir}(s) = A \cdot B$$
2. Il ramo di retroazione è unitario ($H = 1$) ed entra con segno positivo nel nodo sommatore (retroazione positiva):
   $$W(s) = \frac{G_{dir}(s)}{1 - G_{dir}(s) H(s)} = \frac{AB}{1 - AB}$$

---

## Esercizio 3.2: Parallelo Sottrattivo

### Testo
Calcolare la funzione di trasferimento tra ingresso $u$ e uscita $y$:

```
        +---+
    +-->| A |--->( + )---> y
    |   +---+      ^
 u -+              | -
    |   +---+      |
    +-->| B |------+
        +---+
```

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.2, auto]
  \node (u) at (0,0) {$u$};
  \node (branch) at (1,0) {};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (A) at (2.2,0.8) {$A$};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (B) at (2.2,-0.8) {$B$};
  \node[circle, draw, inner sep=2pt] (sum) at (3.5,0) {};
  \node (y) at (4.5,0) {$y$};

  \filldraw (1,0) circle (1.5pt);
  \draw (u) -- (branch);
  \draw[->] (1,0) |- (A);
  \draw[->] (1,0) |- (B);
  \draw[->] (A) -| node[above, very near end] {$+$} (sum);
  \draw[->] (B) -| node[below, very near end] {$-$} (sum);
  \draw[->] (sum) -- (y);
\end{tikzpicture}
```

### Risoluzione
I due rami sono in parallelo. Il contributo superiore è $+A \cdot u$, il contributo inferiore entra sottrattivo $-B \cdot u$:
$$y = h_1 - h_2 = Au - Bu = (A - B)u \implies \frac{y}{u} = A - B$$

---

## Esercizio 3.3: Parallelo Interno con Anello di Retroazione Negativo

### Testo
Determinare la funzione di trasferimento del diagramma a blocchi:

```
 x     +---+      +---+     +---+     +---+     y
--->( + )--->( + )--->| A |---->| B |--->( + )---+---->
      ^        ^                           ^     |
      | -      | +                         | +   |
      |        +-------------| C |---------+     |
      |                                          |
      +----------------------| D |---------------+
```

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.1, auto]
  \node (x) at (0,0) {$x$};
  \node[circle, draw, inner sep=2pt] (sum1) at (1,0) {};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (A) at (2.2,0) {$A$};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (B) at (3.4,0) {$B$};
  \node[circle, draw, inner sep=2pt] (sum2) at (4.6,0) {};
  \node (y) at (6,0) {$y$};
  
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (C) at (2.8,-1) {$C$};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (D) at (2.8,-2) {$D$};

  \draw[->] (x) -- node[above, very near end] {$+$} (sum1);
  \draw[->] (sum1) -- (A);
  \draw[->] (A) -- (B);
  \draw[->] (B) -- node[above, very near end] {$+$} (sum2);
  \draw[->] (sum2) -- (y);

  % Parallel branch C
  \filldraw (1.5,0) circle (1.5pt);
  \draw[->] (1.5,0) |- (C);
  \draw[->] (C) -| node[below, very near end] {$+$} (sum2);

  % Feedback D
  \filldraw (5.3,0) circle (1.5pt);
  \draw[->] (5.3,0) |- (D);
  \draw[->] (D) -| node[below, very near end] {$-$} (sum1);
\end{tikzpicture}
```

### Risoluzione
1. **Ramo diretto in parallelo:**
   Tra l'uscita del sommatore 1 e l'ingresso del sommatore 2 agiscono in parallelo la cascata $AB$ e il ramo $C$:
   $$G_{eq}(s) = A B + C$$
2. **Chiusura d'anello con retroazione $D$:**
   L'anello complessivo è a retroazione negativa con funzione di ritorno $D$:
   $$\frac{y}{x} = \frac{G_{eq}}{1 + G_{eq} D} = \frac{AB + C}{1 + (AB + C)D}$$
