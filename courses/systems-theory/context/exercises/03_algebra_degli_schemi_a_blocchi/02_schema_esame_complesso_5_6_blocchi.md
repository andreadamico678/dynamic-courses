# Esercizio: Riduzione di Schema a Blocchi Complesso Interconnesso (Compito d'Esame a 5/6 Blocchi)

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta l'esatta tipologia del Problema 4 presente nei compiti scritti delle prove in itinere ed appelli d'esame 2023–2024, con punteggio tipico di 5 punti).*

**Fonti:** `slides/2025_10_24_Algebra_degli_schemi_a_blocchi.pdf`, `slides/2025_11_03_Algebra_degli_schemi_a_blocchi_con_soluzione.pdf` (pp. 31–36)

---

## Esercizio 3.4: Schema d'Esame a Più Anelli Innestati e Nodi Incrociati

### Testo
Calcolare la funzione di trasferimento complessiva $W(s) = \frac{Y(s)}{X(s)}$ del seguente schema con anelli innestati e nodi incrociati:

```
 x       +---+       +---+       +---+       +---+       +---+     y
--->( + )--->| A |--->( + )------>| B |--->( + )--->| C |--->( + )--->| D |--->( + )---+--->
      ^                 ^                    ^                 ^                 ^     |
      |                 |                    |                 |                 |     |
      |           +-----+---| E |------------+                 |                 |     |
      |           |                                            |                 |     |
      |           +--------------------------------------------+                 |     |
      |                                                                          |     |
      +--------------------------------------| F |-------------------------------+-----+
```

#### Rappresentazione Vettoriale LaTeX (TikZ) dello Schema Generale
```latex
\begin{tikzpicture}[>=latex, scale=1.1, auto]
  \node (x) at (-0.5,0) {$x$};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (A) at (0.8,0) {$A$};
  \node[circle, draw, inner sep=2pt] (s1) at (2,0) {};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (B) at (3.2,0) {$B$};
  \node[circle, draw, inner sep=2pt] (s2) at (4.4,0) {};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (C) at (5.6,0) {$C$};
  \node[circle, draw, inner sep=2pt] (s3) at (6.8,0) {};
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (D) at (8,0) {$D$};
  \node (y) at (9.8,0) {$y$};

  % Feedforward E
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (E) at (4.4,1.3) {$E$};
  % Feedback F
  \node[draw, rectangle, minimum width=0.8cm, minimum height=0.6cm] (F) at (6.8,-1.3) {$F$};

  \draw[->] (x) -- (A);
  \draw[->] (A) -- node[above, very near end] {$+$} (s1);
  \draw[->] (s1) -- (B);
  \draw[->] (B) -- node[above, very near end] {$+$} (s2);
  \draw[->] (s2) -- (C);
  \draw[->] (C) -- node[above, very near end] {$+$} (s3);
  \draw[->] (s3) -- (D);
  \draw[->] (D) -- (y);

  % Forward E connection
  \filldraw (2.6,0) circle (1.5pt);
  \draw[->] (2.6,0) |- (E);
  \draw[->] (E) -| node[above, very near end] {$+$} (s3);

  % Feedback connections
  \filldraw (8.8,0) circle (1.5pt);
  \draw[->] (8.8,0) |- (F);
  \draw[->] (F) -| node[below, very near end] {$-$} (s2);
  \draw[->] (8.8,0) |- (6.8,-2.2) -| node[below, very near end] {$-$} (s1);
\end{tikzpicture}
```

---

### Risoluzione Dettagliata per Fasi

1. **Fase 1: Spostamento del punto di somma e scambio giunzioni (Slide 32)**  
   Spostiamo la seconda giunzione sommante a monte del blocco $B$ e scambiamo le due giunzioni sommanti tra loro adiacenti per disaccoppiare l'anello interno.

2. **Fase 2: Eliminazione dell'anello interno (Slide 33)**  
   Si semplifica l'anello locale di retroazione formato dai blocchi $B$ e $C$, ottenendo il blocco equivalente ad anello chiuso:
   $$G_1 = \frac{BC}{1 + BC}$$

3. **Fase 3: Spostamento a valle e riduzione paralleli (Slide 34–35)**  
   Spostando la giunzione sommante a valle del blocco interno semplificato, il ramo feedforward con $E$ si riduce in parallelo:
   $$G_{num} = BC + E(1 + BC)$$

4. **Fase 4: Chiusura dell'anello esterno e cascata finale (Slide 36)**  
   Combinando i blocchi in cascata $A$ e $D$ e risolvendo l'anello di retroazione globale con il blocco $F$:
   $$W(s) = \frac{Y(s)}{X(s)} = AD \cdot \frac{BC + E(1 + BC)}{1 + BC + CDF}$$
