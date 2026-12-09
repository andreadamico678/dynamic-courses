# [NOT NEEDED] Esercizi: Segnali a Tratti, Onde Triangolari e Rampe Finite

> **[NOT NEEDED FOR WRITTEN EXAM]**  
> **Classificazione:** `[TIER 3 - NON RICHIESTO NELLO SCRITTO]`  
> **Motivazione:** Nei compiti scritti d'esame (Problemi 1, 2, 3, 4) i segnali di ingresso sono esclusivamente l'impulso $\delta(t)$, il gradino $u(t)$, esponenziali $e^{-at}$ o sinusoidi $\sin(\omega t)$. La scomposizione geometrica di forme d'onda triangolari o trapezi tramite ritardi non compare mai come problema d'esame. È utile unicamente come approfondimento didattico sulle proprietà di traslazione temporale $\mathcal{L}\{f(t-t_0)u(t-t_0)\}$.

**Fonti:** `slides/2025_12_19_Esercizi_proposti.pdf` (pp. 1–2), `07.md` (pp. 3–4).

---

## Esercizio 1.3: Segnale ad onda triangolare di durata finita

### Testo
Calcolare la trasformata di Laplace del segnale $y(t)$ mostrato nel grafico sottostante:

```
 y(t)
  ^
k |          /\
  |         /  \
  |        /    \
  |       /      \
  +------+--------+----> t
  0      tau     2*tau
```

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.2]
  % Axes
  \draw[->, thick] (-0.3,0) -- (4,0) node[right] {$t$};
  \draw[->, thick] (0,-0.3) -- (0,2.5) node[above] {$y(t)$};
  
  % Grid / ticks
  \draw[dotted] (1.5,0) -- (1.5,1.8) -- (0,1.8);
  \node[below] at (0,0) {$0$};
  \node[below] at (1.5,0) {$\tau$};
  \node[below] at (3,0) {$2\tau$};
  \node[left] at (0,1.8) {$k$};
  
  % Shading
  \fill[blue!10] (0,0) -- (1.5,1.8) -- (3,0) -- cycle;
  
  % Plot
  \draw[thick, blue!80!black] (-0.3,0) -- (0,0) -- (1.5,1.8) -- (3,0) -- (3.8,0);
\end{tikzpicture}
```

### Risoluzione
Il segnale triangolare può essere scomposto analiticamente come somma di rampe opportunamente ritardate e pesate tramite il gradino unitario $u(t)$:
1. Per $t \in [0, \tau]$: rampa con pendenza $+\frac{k}{\tau}$:
   $$r_1(t) = \frac{k}{\tau} t \cdot u(t)$$
2. In $t = \tau$: la pendenza deve passare da $+\frac{k}{\tau}$ a $-\frac{k}{\tau}$ (variazione di pendenza pari a $-\frac{2k}{\tau}$):
   $$r_2(t) = -\frac{2k}{\tau} (t - \tau) \cdot u(t - \tau)$$
3. In $t = 2\tau$: la pendenza deve ritornare a $0$ (variazione di pendenza $+\frac{k}{\tau}$):
   $$r_3(t) = +\frac{k}{\tau} (t - 2\tau) \cdot u(t - 2\tau)$$

L'espressione nel dominio del tempo è dunque:
$$y(t) = \frac{k}{\tau} t\, u(t) - \frac{2k}{\tau} (t - \tau)\, u(t - \tau) + \frac{k}{\tau} (t - 2\tau)\, u(t - 2\tau)$$

Applicando il **teorema della traslazione temporale** $\mathcal{L}\{g(t-t_0)u(t-t_0)\} = e^{-t_0 s} G(s)$ e la trasformata della rampa $\mathcal{L}\{t\} = \frac{1}{s^2}$:
$$Y(s) = \frac{k}{\tau} \frac{1}{s^2} - \frac{2k}{\tau} \frac{1}{s^2} e^{-\tau s} + \frac{k}{\tau} \frac{1}{s^2} e^{-2\tau s} = \frac{k}{\tau s^2} \left(1 - 2e^{-\tau s} + e^{-2\tau s}\right) = \frac{k}{\tau s^2} \left(1 - e^{-\tau s}\right)^2$$

---

## Esercizio 1.4: Segnale a rampa decrescente troncata

### Testo
Calcolare la trasformata di Laplace del segnale $y(t)$ mostrato nel grafico:

```
 y(t)
  ^
1 | \
  |  \
  |   \
  |    \
  +-----+-----> t
  0    tau
```

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.2]
  % Axes
  \draw[->, thick] (-0.3,0) -- (3,0) node[right] {$t$};
  \draw[->, thick] (0,-0.3) -- (0,2) node[above] {$y(t)$};
  
  % Grid / ticks
  \node[below] at (0,0) {$0$};
  \node[below] at (1.5,0) {$\tau$};
  \node[left] at (0,1.5) {$1$};
  
  % Shading
  \fill[orange!10] (0,0) -- (0,1.5) -- (1.5,0) -- cycle;
  
  % Plot
  \draw[thick, orange!80!black] (-0.3,0) -- (0,0) -- (0,1.5) -- (1.5,0) -- (2.8,0);
\end{tikzpicture}
```

### Risoluzione
Il segnale vale $1 - \frac{t}{\tau}$ nell'intervallo $[0, \tau]$ ed è nullo altrove. Possiamo scriverlo come combinazione di gradini e rampe:
1. All'istante $t = 0$: si attiva il gradino unitario $u(t)$ e parte una rampa con pendenza $-\frac{1}{\tau}$, ovvero $-\frac{t}{\tau} u(t)$.
2. All'istante $t = \tau$: la discesa si arresta, il che equivale ad aggiungere una rampa con pendenza $+\frac{1}{\tau}$ traslata in $\tau$, cioè $+\frac{t-\tau}{\tau} u(t - \tau)$.

Espressione analitica temporale:
$$y(t) = u(t) - \frac{t}{\tau} u(t) + \frac{t - \tau}{\tau} u(t - \tau)$$

Trasformando termine a termine secondo Laplace:
$$Y(s) = \frac{1}{s} - \frac{1}{\tau s^2} + \frac{1}{\tau s^2} e^{-\tau s} = \frac{1}{s} - \frac{1}{\tau s^2}\left(1 - e^{-\tau s}\right)$$

---

## Esercizio 1.6: Struttura e trasformata di un segnale lineare a tratti da diagramma

### Testo
Dato il segnale continuo a tratti $s(t)$ mostrato nel grafico sottostante:
1. Determinarne la forma analitica temporale esplicita in termini di gradini e rampe ritardate.
2. Calcolarne la trasformata di Laplace $S(s)$.

```
  s(t)
   ^
 1 |+-----+
   |      \
   |       \
   |        \
 --+------+--+---> t
   0      1  2
```

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.3]
  % Axes
  \draw[->, thick] (-0.5,0) -- (3,0) node[right] {$t$};
  \draw[->, thick] (0,-0.3) -- (0,1.8) node[above] {$s(t)$};

  % Ticks
  \draw[dotted] (1,0) -- (1,1);
  \draw[dotted] (0,1) -- (1,1);
  \node[below] at (0,0) {$0$};
  \node[below] at (1,0) {$1$};
  \node[below] at (2,0) {$2$};
  \node[left] at (0,1) {$1$};

  % Shading
  \fill[cyan!15] (0,0) -- (0,1) -- (1,1) -- (2,0) -- cycle;

  % Signal trace
  \draw[ultra thick, cyan!70!black] (-0.5,0) -- (0,0) -- (0,1) -- (1,1) -- (2,0) -- (2.8,0);
\end{tikzpicture}
```

### Risoluzione

#### 1. Determinazione analitica della struttura
La legge oraria del segnale è:
$$s(t) = \begin{cases} 
0 & t < 0 \\ 
1 & 0 \le t < 1 \\ 
-t + 2 & 1 \le t < 2 \\ 
0 & t \ge 2 
\end{cases}$$

Scomponiamo la traiettoria tramite le variazioni istantanee di ampiezza e di pendenza:
- In $t = 0$: salto di ampiezza $+1 \implies u(t)$.
- In $t = 1$: da ampiezza costante (pendenza 0) a discesa con pendenza $-1$: $\Delta m = -1 \implies -(t-1)u(t-1)$.
- In $t = 2$: la retta $-t+2$ tocca 0 e la pendenza ritorna a 0: $\Delta m = +1 \implies +(t-2)u(t-2)$.

Espressione temporale sintetica:
$$s(t) = u(t) - (t-1)u(t-1) + (t-2)u(t-2)$$

#### 2. Calcolo della Trasformata di Laplace
Applicando la linearità e il teorema di traslazione nel tempo:
$$S(s) = \mathcal{L}\{u(t)\} - \mathcal{L}\{(t-1)u(t-1)\} + \mathcal{L}\{(t-2)u(t-2)\}$$
$$S(s) = \frac{1}{s} - \frac{1}{s^2} e^{-s} + \frac{1}{s^2} e^{-2s} = \frac{s - e^{-s} + e^{-2s}}{s^2}$$
