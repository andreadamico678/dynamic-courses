# Esercizio: Diagramma di Bode con Polo Doppio nell'Origine e Polo Instabile (Fase Non Minima)

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta l'esatta tipologia del Problema 2 assegnato in ogni compito scritto da tracciare su carta semilogaritmica).*

**Fonti:** `slides/Risoluzione_esercizi_diagrammi_di_Bode.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 9–11)

---

## Esercizio 5.1: Sistema con Polo Doppio nell'Origine e Polo a Parte Reale Positiva

### Testo
Si consideri la seguente funzione di trasferimento:
$$G(s) = 10 \frac{s + 10}{s^2 (s - 1)}$$

Tracciare i diagrammi asintotici e reali di ampiezza (dB) e fase (gradi/radianti) di Bode.

---

### Risoluzione

#### 1. Messa in Forma di Bode (Costanti di Tempo)
Raccogliamo le costanti per portare i binomi nella forma standard $(1 \pm \tau s)$:
$$s + 10 = 10\left(1 + \frac{s}{10}\right)$$
$$s - 1 = -(1 - s)$$

Sostituendo:
$$G(s) = 10 \frac{10\left(1 + \frac{s}{10}\right)}{-s^2 (1 - s)} = -100 \frac{1 + \frac{s}{10}}{s^2 (1 - s)}$$

#### 2. Scomposizione nei Fattori Canonici

1. **Guadagno di Bode $K_B = -100$:**
   - **Modulo:** $|K|_{dB} = 20 \log_{10}|-100| = 20 \cdot 2 = 40\text{ dB}$ (costante su tutte le frequenze).
   - **Fase:** Essendo $K < 0$, la fase iniziale è $\arg(K) = -180^\circ$ ($-\pi$).

2. **Polo doppio nell'origine $G_{p0}(s) = \frac{1}{s^2}$ (molteplicità $\nu = 2$):**
   - **Modulo:** Retta con pendenza fissa $-20 \cdot \nu = -40\text{ dB/decade}$, passante per $0\text{ dB}$ a $\omega = 1\text{ rad/s}$ (sommato al guadagno passa per $40\text{ dB}$ a $\omega = 1$).
   - **Fase:** Fissa a $-\nu \cdot 90^\circ = -180^\circ$ ($-\pi$).

3. **Zero a parte reale negativa $G_{z1}(s) = 1 + \frac{s}{10}$ (pulsazione di rottura $\omega_{z} = 10\text{ rad/s}$):**
   - **Modulo:**
     - $\omega \ll 10$: $0\text{ dB}$
     - $\omega = 10$: $+3\text{ dB}$ (reale)
     - $\omega \gg 10$: pendenza $+20\text{ dB/decade}$
   - **Fase:**
     - $\omega \ll 10$: $0^\circ$
     - $\omega = 10$: $+45^\circ$ ($+\pi/4$)
     - $\omega \gg 10$: $+90^\circ$ ($+\pi/2$)

4. **Polo a parte reale positiva $G_{p1}(s) = \frac{1}{1 - s}$ (fase non minima, $\omega_{p} = 1\text{ rad/s}$):**
   - **Modulo:**
     - $\omega \ll 1$: $0\text{ dB}$
     - $\omega = 1$: $-3\text{ dB}$ (reale)
     - $\omega \gg 1$: pendenza $-20\text{ dB/decade}$
   - **Fase:** Il termine a denominatore ha argomento $-\arctan(-\omega) = +\arctan(\omega)$; portato a numeratore introduce uno sfasamento negativo:
     - $\omega \ll 1$: $0^\circ$
     - $\omega = 1$: $-45^\circ$ ($-\pi/4$)
     - $\omega \gg 1$: $-90^\circ$ ($-\pi/2$)

#### 3. Sintesi Asintotica Globale
- **Pendenze del Modulo:**
  - $\omega < 1$: $-40\text{ dB/dec}$ (polo doppio nell'origine).
  - $1 < \omega < 10$: $-40 - 20 = -60\text{ dB/dec}$ (interviene il polo in $\omega = 1$).
  - $\omega > 10$: $-60 + 20 = -40\text{ dB/dec}$ (interviene lo zero in $\omega = 10$).
- **Fase Asintotica:**
  - A bassa frequenza ($\omega \to 0$): $\arg(K) + \arg(1/s^2) = -180^\circ - 180^\circ = -360^\circ$ (o $0^\circ$).
  - Per $\omega \to \infty$: fase complessiva tende a $-360^\circ - 90^\circ + 90^\circ = -360^\circ$.

#### Rappresentazione Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, scale=1.1]
  % Axes for Magnitude
  \draw[->, thick] (0,0) -- (6,0) node[right] {$\omega\text{ [rad/s]}$};
  \draw[->, thick] (0,-3) -- (0,3) node[above] {$|G|_{dB}$};
  \node[left] at (0,2) {$+40$};
  \node[left] at (0,0) {$0$};
  \node[below] at (2,0) {$10^0=1$};
  \node[below] at (4,0) {$10^1=10$};

  % Asymptotic Magnitude
  \draw[thick, blue] (0,2.5) -- (2,0.5) node[midway, above right] {$-40\text{ dB/dec}$};
  \draw[thick, blue] (2,0.5) -- (4,-2.5) node[midway, left] {$-60\text{ dB/dec}$};
  \draw[thick, blue] (4,-2.5) -- (5.5,-3.5) node[right] {$-40\text{ dB/dec}$};

  % Ticks
  \draw[dotted] (2,0) -- (2,0.5);
  \draw[dotted] (4,0) -- (4,-2.5);
\end{tikzpicture}
```
