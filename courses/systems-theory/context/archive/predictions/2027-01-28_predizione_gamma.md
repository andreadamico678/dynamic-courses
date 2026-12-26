# Predizione Prova d'Esame — Teoria dei Sistemi (28/01/2027) — Versione Gamma

**Corso di Laurea in Ingegneria Informatica (L-8) — DIEEI, Università degli Studi di Catania**  
**Insegnamento:** Automatica — Modulo: Teoria dei Sistemi (TdS)  
**Data simulata:** 28 Gennaio 2027  
**Profilo:** *Trappole d'Esame (Matrice Non Stabilizzabile / Blocco di Jordan, Risposte Post-Controllo, Tempo Discreto)*  
**Durata:** 180 minuti · **Punteggio massimo:** 30/30  

---

### Parametri di Personalizzazione (Matricola)
- $a = 1 + (\text{penultima cifra della matricola} \bmod 4) \in \{1, 2, 3, 4\}$
- $b = 1 + (\text{ultima cifra della matricola} \bmod 4) \in \{1, 2, 3, 4\}$

> **Avvertenze:** È vietato consultare libri o appunti. Sono ammesse solo le tabelle delle trasformate di Laplace, Z e dei diagrammi di Bode.

---

## Esercizio 1 — Schema a Blocchi con Anello Positivo (Punti 6)

Ridurre in forma minima il seguente schema a blocchi, ricavando $W(s) = \dfrac{Y(s)}{U(s)}$:

```text
                       +---------[ G2 ]---------+
                       |                        v (+)
U(s) --->( + )--->( + )--->[ G1 ]---+--->[ G3 ]--->( + )---+---> Y(s)
           ^        ^               |                      |
       (-) |    (+) |               +---[ H1 ]---+         |
           |        +----------------------------+         |
           |                                               |
           +-----------------------[ H2 ]<-----------------+
```

*Collegamenti esatti:*
- $\Sigma_1$: $+U(s) - H_2(s) Y(s)$ → uscita $e_1(s)$.
- $\Sigma_2$: $+e_1(s) + H_1(s) x_1(s)$ (**retroazione positiva!**) → entra in $G_1(s)$ → uscita $x_1(s)$.
- $x_1(s)$ alimenta $H_1(s)$ e $G_3(s)$.
- $e_1(s)$ alimenta anche $G_2(s)$ in parallelo superiore.
- $\Sigma_3$: $+G_3(s) x_1(s) + G_2(s) e_1(s) = Y(s)$.

---

## Esercizio 2 — Matrice Triangolare, Stabilizzabilità e Blocco di Jordan (Punti 8)

Dato il sistema dinamico LTI tempo-continuo selezionato in base alla parità di $a$:

- **Se $a$ è dispari (trappola autovalore ripetuto instabile):**
  $$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & -4 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 \\ -2 \\ 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 1 & 1 \end{bmatrix}$$
- **Se $a$ è pari (blocco di Jordan difettivo in $\lambda = 0$):**
  $$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$$

1. Calcolare autovalori, molteplicità algebrica $m_a$ e geometrica $m_g$ degli autovalori multipli, classificando la **stabilità interna secondo Lyapunov**.
2. Calcolare $\mathcal{P}$ e $\operatorname{rank}\mathcal{P}$.
3. **Caso dispari:** stabilire tramite il criterio PBH se il sistema è **stabilizzabile** e spiegare perché (senza progettare un controllore se impossibile!).
4. **Caso pari:** calcolare esplicitamente la matrice di transizione $e^{At}$ tramite Cayley-Hamilton (o risolvente).

---

## Esercizio 3 — Sintesi Completa e Risposte Temporali Post-Controllo (Punti 7)

Dato il sistema dinamico LTI tempo-continuo:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & -1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

1. Verificare stabilità a ciclo aperto e raggiungibilità.
2. Progettare una legge $u = -Kx + r$ che posizioni i poli a ciclo chiuso in $\{-1+j, -1-j, -3\}$.
3. Calcolare analiticamente l'**uscita libera** $y_l(t)$ del sistema controllato a partire da $x(0) = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}^T$ (con $r(t) = 0$).
4. Calcolare analiticamente la **risposta al gradino unitario** $y(t)$ del sistema controllato ($x(0) = 0$, $r(t) = \mathbf{1}(t)$).

---

## Esercizio 4 — Bode con Polo Doppio nell'Origine e Zero RHP (Punti 6)

Tracciare su carta semilogaritmica i **diagrammi di Bode** (modulo in dB e fase in gradi) di:

$$G(s) = \frac{10\,(s - 1)}{s^2\,(s + 10)}$$

Indicare forma di Bode, $K_B$, pulsazioni di rottura, punti di verifica ($\omega = 0.1, 0.5, 1, 2, \sqrt{10}, 10, 100\text{ rad/s}$) e spiegare se un semplice regolatore proporzionale $C(s) = K > 0$ può stabilizzare il ciclo chiuso.

---

## Esercizio 5 — Sistemi a Tempo Discreto: Tustin e Deadbeat (Punti 3)

1. **(1.5 pt)** Discretizzare il sistema del 1° ordine $G(s) = \dfrac{1}{s + 2}$ con passo di campionamento $T_c = 0.5\text{ s}$ mediante la **trasformazione bilineare di Tustin** $s = \dfrac{2}{T_c}\dfrac{z - 1}{z + 1}$ e verificarne la stabilità asintotica nel piano $z$.
2. **(1.5 pt)** Dato il sistema discreto $x(k+1) = \begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}x(k) + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u(k)$, progettare il guadagno $K_d$ di controllo **deadbeat** ($u(k) = -K_d x(k)$) che annulla qualsiasi stato iniziale in esattamente $2$ passi, verificando che $A_{\text{cl}}^2 = 0$.

---

---

# Soluzioni Complete e Verificate — Versione Gamma

<details>
<summary><strong>Mostra le soluzioni complete (verificate con NumPy/SciPy)</strong></summary>

### Soluzione Esercizio 1 (Anello positivo)
1. **Anello interno positivo:** $G_{1,\text{pos}} = \dfrac{G_1}{1 - G_1 H_1}$.
2. **Cascata con $G_3$ e parallelo con $G_2$:**
   $$G_{\text{fwd}} = G_2 + \frac{G_1 G_3}{1 - G_1 H_1} = \frac{G_2(1 - G_1 H_1) + G_1 G_3}{1 - G_1 H_1}$$
3. **Anello esterno negativo con $H_2$:**
   $$W(s) = \frac{G_2(1 - G_1 H_1) + G_1 G_3}{(1 - G_1 H_1) + H_2\bigl(G_2(1 - G_1 H_1) + G_1 G_3\bigr)}$$

---

### Soluzione Esercizio 2 (Trappole spettrali)

**Caso $a$ dispari:**
- $A$ triangolare superiore → autovalori $\lambda = 1$ ($m_a = 2$) e $\lambda = -4$ ($m_a = 1$).
- Per $\lambda = 1$: $A - I = \begin{bmatrix}0 & 0 & 2 \\ 0 & 0 & -1 \\ 0 & 0 & -5\end{bmatrix}$ ha rango $1 \implies m_g = 3 - 1 = 2$. Sistema **instabile** ($\lambda = 1 > 0$).
- $\mathcal{P} = \begin{bmatrix} 1 & 1 & 1 \\ -2 & -2 & -2 \\ 0 & 0 & 0 \end{bmatrix}$ → $\operatorname{rank}\mathcal{P} = 1$!
- **PBH:** $\operatorname{rank}[I - A \mid B] = 2 < 3$ e $\operatorname{rank}[-4I - A \mid B] = 2 < 3$. Anche l'autovalore **instabile** $\lambda = 1$ ha un modo non raggiungibile → **sistema NON stabilizzabile**! Non esiste alcun $K$ stabilizzante.

**Caso $a$ pari:**
- $A$ triangolare superiore → autovalori $\lambda = 0$ ($m_a = 2$) e $\lambda = -2$ ($m_a = 1$).
- Per $\lambda = 0$: $\operatorname{rank}(0\cdot I - A) = \operatorname{rank}(A) = 2 \implies m_g = 3 - 2 = 1 < m_a = 2$ (blocco di Jordan difettivo!). Pertanto il sistema è **instabile** (compare un modo secolare $t$).
- $\mathcal{P} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & -2 & 4 \end{bmatrix}$ → $\det\mathcal{P} = -4 \ne 0$, $\operatorname{rank}\mathcal{P} = 3$ (raggiungibile e stabilizzabile).
- Matrice di transizione $e^{At}$:
  $$e^{At} = \begin{bmatrix} 1 & t & 0 \\ 0 & 1 & 0 \\ 0 & 0 & e^{-2t} \end{bmatrix}$$

---

### Soluzione Esercizio 3 (Sintesi + risposte post-controllo)
1. $p(\lambda) = \lambda^3 - \lambda^2 + \lambda = \lambda(\lambda^2 - \lambda + 1)$ → autovalori $\{0,\; 0.5 \pm j\frac{\sqrt{3}}{2}\}$ (**instabile**). $\det\mathcal{P} = -1 \ne 0$ → **completamente raggiungibile**.
2. Polinomio desiderato: $\alpha(s) = (s+3)(s^2+2s+2) = s^3 + 5s^2 + 8s + 6$.
   Dalla forma compagna (ultima riga $[0, -1, 1]$):
   $$K = \begin{bmatrix} 6 - 0 & 8 - 1 & 5 - (-1) \end{bmatrix} = \begin{bmatrix} 6 & 7 & 6 \end{bmatrix}$$
   *(Verifica: ultima riga di $A_{\text{cl}} = A - BK$ è $[-6, -8, -5]$.)*
3. **Uscita libera** con $x(0) = [1, 0, 1]^T$:
   Dalla struttura compagna, $Y_l(s) = \dfrac{s^2 + 5s + 9}{(s+3)(s^2+2s+2)}$ (verificato numericamente via `ss2tf`). Residui:
   - $r_{-3} = \frac{9 - 15 + 9}{5} = \frac{3}{5}$;
   - $r_{-1+j} = 0.2 - 1.1j \implies 2\operatorname{Re}\!\left((0.2-1.1j)e^{jt}\right) = \frac{2}{5}\cos t + \frac{11}{5}\sin t$.
   $$y_l(t) = \frac{3}{5}e^{-3t} + e^{-t}\!\left(\frac{2}{5}\cos t + \frac{11}{5}\sin t\right), \quad t \ge 0$$
4. **Risposta al gradino unitario:** $W_{\text{cl}}(s) = \dfrac{1}{(s+3)(s^2+2s+2)}$, quindi $Y(s) = \dfrac{1}{s(s+3)(s^2+2s+2)}$:
   $$y(t) = \left[\frac{1}{6} - \frac{1}{15}e^{-3t} - \frac{1}{10}e^{-t}(\cos t + 3\sin t)\right]\mathbf{1}(t)$$
   *(Verifica: $y(0)=0$, $y(\infty) = 1/6$.)*

---

### Soluzione Esercizio 4 (Bode)
- Forma di Bode: $G(s) = \dfrac{-1\,(1 - s)}{s^2\,(1 + s/10)}$ → $K_B = -1$ ($0\text{ dB}$).
- **Modulo:** a $\omega = 0.1$ vale $+40\text{ dB}$ (pendenza $-40\text{ dB/dec}$); a $\omega_z = 1\text{ rad/s}$ sale di $+20$ (pendenza $-20\text{ dB/dec}$); a $\omega_p = 10\text{ rad/s}$ torna a $-40\text{ dB/dec}$.
- **Fase:** $-180^\circ$ (segno negativo) $-180^\circ$ ($1/s^2$) $-\arctan(\omega)$ (zero RHP) $-\arctan(\omega/10)$ (polo LHP) $\equiv 0^\circ - \arctan(\omega) - \arctan(\omega/10)$: parte da $0^\circ$ e scende fino a $-180^\circ$!
- Valori esatti: `0.1`: $40.0\text{ dB}, -6.3^\circ$; `0.5`: $13.0\text{ dB}, -29.4^\circ$; `1`: $3.0\text{ dB}, -50.7^\circ$; `2`: $-5.2\text{ dB}, -74.7^\circ$; `3.162`: $-10.0\text{ dB}, -90.0^\circ$; `10`: $-23.0\text{ dB}, -129.3^\circ$; `100`: $-60.0\text{ dB}, -173.7^\circ$.
- **Nota stabilità:** con $C(s) = K > 0$ il denominatore a ciclo chiuso è $s^3 + 10s^2 + 10Ks - 10K$, che ha coefficiente noto $-10K < 0$ (e quindi almeno una radice nel semipiano destro!) → **instabile per ogni $K > 0$**.

---

### Soluzione Esercizio 5 (Tempo discreto)
1. **Tustin ($T_c = 0.5\text{ s}$):** $s = 4\dfrac{z-1}{z+1}$. Sostituendo in $G(s) = \dfrac{1}{s+2}$:
   $$G(z) = \frac{z + 1}{4(z - 1) + 2(z + 1)} = \frac{z + 1}{6z - 2}$$
   Polo in $z = \dfrac{1}{3}$: $|z| = \dfrac{1}{3} < 1$ → **asintoticamente stabile**.
2. **Deadbeat:** polinomio desiderato $\alpha_d(z) = z^2$. Poiché il polinomio di $A$ è $z^2 - z - 1$ (forma compagna di controllo):
   $$K_d = \begin{bmatrix} 0 - (-1) & 0 - (-1) \end{bmatrix} = \begin{bmatrix} 1 & 1 \end{bmatrix} \implies A_{\text{cl}} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$
   Verifica: $A_{\text{cl}}^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ → qualsiasi stato iniziale si annulla esattamente al passo $k = 2$.

</details>
