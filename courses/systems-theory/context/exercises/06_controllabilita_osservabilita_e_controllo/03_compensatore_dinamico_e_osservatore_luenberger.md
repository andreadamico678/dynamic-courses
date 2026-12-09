# Esercizio: Architettura Regolatore-Osservatore (Compensatore Dinamico) e Teorema di Separazione

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(La progettazione dell'osservatore lineare di Luenberger e la proprietà di separazione dello spettro del compensatore dinamico sono esplicitamente richieste nell'Esercizio 3 del compito d'esame 2024 e nei requisiti minimi di superamento).*

**Fonti:** `slides/2026_01_13_Compensatore.pdf`, `slides/2025_12_05_2_Regolatore_osservabilit.pdf`

---

## Esercizio 6.3: Architettura Regolatore-Osservatore

### Schema a Blocchi e Principio di Separazione
Il compensatore dinamico stima lo stato non direttamente accessibile $\hat{x}(t)$ tramite un osservatore asintotico di Luenberger:
$$\dot{\hat{x}} = A\hat{x} + Bu + L(y - \hat{y}) = (A - LC)\hat{x} + Bu + Ly$$
e applica la retroazione basata sulla stima:
$$u(t) = -K\hat{x}(t) + v(t)$$

#### Rappresentazione Vettoriale LaTeX (TikZ) del Compensatore
```latex
\begin{tikzpicture}[>=latex, scale=1.1, auto]
  % Plant
  \node (v) at (-0.5,2.5) {$v$};
  \node[circle, draw, inner sep=2pt] (sum_u) at (0.5,2.5) {$+$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (B) at (1.8,2.5) {$B$};
  \node[circle, draw, inner sep=2pt] (sum_x) at (2.8,2.5) {$+$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (int) at (3.8,2.5) {$\int$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (C) at (5,2.5) {$C$};
  \node (y) at (6.5,2.5) {$y$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (A) at (3.8,1.6) {$A$};

  % Connections Plant
  \draw[->] (v) -- (sum_u);
  \draw[->] (sum_u) -- node[above] {$u$} (B);
  \draw[->] (B) -- (sum_x);
  \draw[->] (sum_x) -- node[above] {$\dot{x}$} (int);
  \draw[->] (int) -- node[above] {$x$} (C);
  \draw[->] (C) -- (y);
  \filldraw (4.5,2.5) circle (1.5pt);
  \draw[->] (4.5,2.5) |- (A);
  \draw[->] (A) -| (sum_x);

  % Observer Box
  \draw[dashed, red!80!black] (0.8,-1.2) rectangle (5.8,1.2);
  \node[red!80!black, below right] at (0.8,1.2) {$\Sigma_{\text{Osservatore}}$};

  % Observer internals
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (B_hat) at (1.8,0.2) {$B$};
  \node[circle, draw, inner sep=2pt] (sum_x_hat) at (2.8,0.2) {$+$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (int_hat) at (3.8,0.2) {$\int$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (C_hat) at (5,0.2) {$C$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (A_hat) at (3.8,-0.7) {$A$};
  
  \node[circle, draw, inner sep=2pt] (sum_err) at (5.8,1.8) {$-$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (L) at (4.5,1.1) {$L$};
  \node[draw, rectangle, minimum width=0.7cm, minimum height=0.5cm] (K) at (2.2,-1.8) {$-K$};

  \filldraw (1.1,2.5) circle (1.5pt);
  \draw[->] (1.1,2.5) |- (B_hat);
  \draw[->] (B_hat) -- (sum_x_hat);
  \draw[->] (sum_x_hat) -- node[above] {$\dot{\hat{x}}$} (int_hat);
  \draw[->] (int_hat) -- node[above] {$\hat{x}$} (C_hat);
  \filldraw (4.5,0.2) circle (1.5pt);
  \draw[->] (4.5,0.2) |- (A_hat);
  \draw[->] (A_hat) -| (sum_x_hat);

  % Innovation loop L
  \filldraw (5.8,2.5) circle (1.5pt);
  \draw[->] (5.8,2.5) -- node[right, near start] {$+$} (sum_err);
  \draw[->] (C_hat) -| node[right, near end] {$-$} (sum_err);
  \draw[->] (sum_err) |- (L);
  \draw[->] (L) -| node[left, near end] {$+$} (sum_x_hat);

  % State feedback loop K
  \filldraw (4.3,0.2) circle (1.5pt);
  \draw[->] (4.3,0.2) |- (K);
  \draw[->] (K) -| node[left, near end] {$+$} (sum_u);
\end{tikzpicture}
```

---

### Proprietà Invarianti Fondamentali

1. **Dinamica dell'Errore di Stima:**
   Definito l'errore di stima $e(t) = x(t) - \hat{x}(t)$:
   $$\dot{e} = \dot{x} - \dot{\hat{x}} = (Ax + Bu) - \big((A - LC)\hat{x} + Bu + L C x\big) = (A - LC)e(t)$$
   La dinamica dell'errore è totalmente disaccoppiata dall'ingresso $u(t)$ e dall'ingresso di riferimento $v(t)$.

2. **Teorema della Separazione:**
   Applicando la trasformazione di stato estesa $T = \begin{bmatrix} I & 0 \\ I & -I \end{bmatrix}$ al vettore di stato esteso $\begin{bmatrix} x \\ \hat{x} \end{bmatrix} \to \begin{bmatrix} x \\ e \end{bmatrix}$, la matrice dinamica del sistema complessivo risulta triangolare a blocchi:
   $$A_{\text{comp}} = \begin{bmatrix} A - BK & BK \\ 0 & A - LC \end{bmatrix}$$
   Il polinomio caratteristico del sistema interconnesso di dimensione $2n$ si fattorizza esattamente nel prodotto:
   $$P_{\text{tot}}(s) = P_{A-BK}(s) \cdot P_{A-LC}(s)$$
   Questo garantisce che **il regolatore e l'osservatore possono essere progettati in modo totalmente indipendente**.

3. **Regola Euristica di Velocità:**
   La dinamica dell'osservatore deve convergere a zero prima che il regolatore agisca, per evitare transitori errati. Gli autovalori dell'osservatore vengono scelti con parte reale $5 \div 10$ volte più a sinistra rispetto a quelli del regolatore:
   $$\text{Re}(\lambda_{\text{osservatore}}) \approx (5 \div 10) \cdot \text{Re}(\lambda_{\text{regolatore}})$$

4. **Formula di Ackermann per l'Osservatore:**
   Per dualità, la matrice di guadagno $L$ si calcola come:
   $$L = P_o(A) \mathcal{M}_o^{-1} \begin{bmatrix} 0 \\ \vdots \\ 1 \end{bmatrix}$$
   dove $\mathcal{M}_o = \begin{bmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{bmatrix}$ è la matrice di osservabilità e $P_o(s)$ è il polinomio caratteristico desiderato per l'osservatore.
