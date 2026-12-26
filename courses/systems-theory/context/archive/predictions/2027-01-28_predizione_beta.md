# Predizione Prova d'Esame — Teoria dei Sistemi (28/01/2027) — Versione Beta

**Corso di Laurea in Ingegneria Informatica (L-8) — DIEEI, Università degli Studi di Catania**  
**Insegnamento:** Automatica — Modulo: Teoria dei Sistemi (TdS)  
**Data simulata:** 28 Gennaio 2027  
**Profilo:** *Ibrido Modellistica Fisica + Osservatore di Luenberger + Risonanza di Bode + Routh*  
**Durata:** 180 minuti · **Punteggio massimo:** 30/30  

---

### Parametri di Personalizzazione (Matricola)
- $a = 1 + (\text{penultima cifra della matricola} \bmod 4) \in \{1, 2, 3, 4\}$
- $b = 1 + (\text{ultima cifra della matricola} \bmod 4) \in \{1, 2, 3, 4\}$

> **Avvertenze:** È vietato consultare libri o appunti. Sono ammesse solo le tabelle delle trasformate di Laplace e dei diagrammi di Bode.

---

## Esercizio 1 — Modello in Forma di Stato di una Rete RLC (Punti 6)

Un generatore ideale di tensione $u(t)$ (positivo in alto, negativo a massa) alimenta in serie un resistore $R_1$. Dal nodo successivo (tensione $v_N$) partono **tre** rami in parallelo verso massa:
1. Un induttore ideale $L$ verso massa;
2. Un resistore $R_2$ verso massa;
3. Un condensatore ideale $C$ verso massa.

Scrivere il modello in forma di stato $(\dot{x} = Ax + Bu,\; y = Cx + Du)$ scegliendo come stato $x = \begin{bmatrix} i_L & v_C \end{bmatrix}^T$ (corrente nell'induttore verso il basso e tensione sul condensatore verso massa) e come uscita $y(t) = i_{R_2}(t)$ (corrente nel resistore $R_2$ verso massa).

---

## Esercizio 2 — Riduzione Schema a Blocchi con Due Anelli Innestati (Punti 6)

Ridurre in forma minima lo schema a blocchi seguente calcolando $W(s) = \dfrac{Y(s)}{R(s)}$:

```text
                                 +---------[ G3 ]---------+
                                 |                        v (+)
R(s) --->( + )--->( + )--->[ G1 ]---+--->[ G2 ]---+--->( + )---+---> Y(s)
           ^        ^                             |            |
       (-) |    (-) |                             +--[ H1 ]--+ |
           |        +----------------------------------------+ |
           |                                                   |
           +-----------------------[ H2 ]<---------------------+
```

*Collegamenti esatti:*
- $\Sigma_1$: $+R(s) - H_2(s) Y(s)$ → entra con $+$ in $\Sigma_2$.
- $\Sigma_2$: $+\Sigma_1 - H_1(s) x_2(s)$ → entra in $G_1(s)$ → uscita $x_1(s)$.
- $x_1(s)$ si dirama verso $G_3(s)$ (somma $+$ in $\Sigma_3$) e verso $G_2(s)$ → uscita $x_2(s)$.
- $x_2(s)$ va sia in $H_1(s)$ (retroazione locale negativa su $\Sigma_2$) sia con $+$ in $\Sigma_3$.
- $\Sigma_3$: $+x_2(s) + G_3(s) x_1(s) = Y(s)$.

---

## Esercizio 3 — Regolatore di Stato, Osservatore di Luenberger e Principio di Separazione (Punti 8)

Dato il sistema dinamico LTI tempo-continuo:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 1 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

1. Analizzare stabilità interna, raggiungibilità e osservabilità.
2. Calcolare la funzione di trasferimento $G(s)$.
3. Progettare una legge di retroazione dello stato $u = -Kx + r$ che posizioni i poli a ciclo chiuso in $\{-1, -2, -2\}$.
4. Progettare un osservatore asintotico di Luenberger $\dot{\hat{x}} = A\hat{x} + Bu + L(y - C\hat{x})$ che posizioni gli autovalori della dinamica dell'errore $e = x - \hat{x}$ in $\{-4, -4, -5\}$.
5. Enunciare il **Principio di Separazione** e scrivere gli autovalori complessivi del sistema interconnesso di ordine $6$.

---

## Esercizio 4 — Diagrammi di Bode con Risonanza e Polo Doppio nell'Origine (Punti 8)

Tracciare su carta semilogaritmica i **diagrammi di Bode** (modulo asintotico e reale in dB, fase asintotica e reale in gradi) della funzione di trasferimento assegnata in base ad $a$:

- **Se $a$ è dispari (poli complessi coniugati sottosmorzati):**
  $$G_1(s) = \frac{100}{s\,(s^2 + 2s + 25)}$$
- **Se $a$ è pari (Sistema di Tipo 2 con zero doppio):**
  $$G_2(s) = \frac{10\,(s + 1)^2}{s^2\,(s + 10)}$$

Nel caso dispari calcolare esplicitamente $\omega_n$, $\zeta$, la pulsazione di risonanza $\omega_r$ e il picco di risonanza $M_r$ (lineare e in dB).

---

## Esercizio 5 — Criterio di Routh-Hurwitz Parametrico (Punti 2)

Dato il polinomio caratteristico a ciclo chiuso:

$$p(s) = s^4 + 2s^3 + 5s^2 + 4s + K$$

Determinare mediante la tabella di Routh l'intervallo di valori del parametro reale $K$ per cui tutte le radici hanno parte reale strettamente negativa. Al valore critico $K = K_{\max}$, ricavare le radici puramente immaginarie tramite il polinomio ausiliario.

---

---

# Soluzioni Complete e Verificate — Versione Beta

<details>
<summary><strong>Mostra le soluzioni complete (verificate con NumPy/SciPy)</strong></summary>

### Soluzione Esercizio 1 (Rete RLC)
- Poiché $R_2$, $C$ e $L$ sono tutti in parallelo allo stesso nodo verso massa, vale $v_N = v_C$.
- **LKC al nodo $v_C$:** $\dfrac{u - v_C}{R_1} = i_L + \dfrac{v_C}{R_2} + C\dot{v}_C \implies \dot{v}_C = -\dfrac{1}{C}i_L - \dfrac{1}{C}\!\left(\dfrac{1}{R_1}+\dfrac{1}{R_2}\right)v_C + \dfrac{1}{R_1 C}u$.
- **Equazione dell'induttore:** $L\dot{i}_L = v_C \implies \dot{i}_L = \dfrac{1}{L}v_C$.
- **Uscita:** $y = i_{R_2} = \dfrac{v_C}{R_2}$.
- **Matrici:**
  $$A = \begin{bmatrix} 0 & \frac{1}{L} \\ -\frac{1}{C} & -\frac{R_1 + R_2}{R_1 R_2 C} \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ \frac{1}{R_1 C} \end{bmatrix}, \quad C = \begin{bmatrix} 0 & \frac{1}{R_2} \end{bmatrix}, \quad D = [0]$$

---

### Soluzione Esercizio 2 (Schema a blocchi)
1. **Anello interno con $H_1$:** $G_{\text{in}} = \dfrac{G_1 G_2}{1 + G_1 G_2 H_1}$.
2. **Osserva che $x_1 = G_1\!\left(e_1 - H_1 G_2 x_1\right) \implies x_1 = \dfrac{G_1}{1 + G_1 G_2 H_1}\,e_1$**, dunque il percorso da $e_1$ a $Y = (G_2 + G_3)x_1$ è:
   $$G_{\text{eq}} = \frac{G_1(G_2 + G_3)}{1 + G_1 G_2 H_1}$$
3. **Anello globale negativo con $H_2$:**
   $$W(s) = \frac{G_{\text{eq}}}{1 + G_{\text{eq}} H_2} = \frac{G_1(G_2 + G_3)}{1 + G_1 G_2 H_1 + G_1 H_2 (G_2 + G_3)}$$

---

### Soluzione Esercizio 3 (Regolatore + Osservatore + Separazione)
1. **Stabilità:** $A$ è in forma compagna di controllo: $p(\lambda) = \lambda^3 - 2\lambda^2 - \lambda + 2 = (\lambda - 2)(\lambda - 1)(\lambda + 1)$ → autovalori $\{2, 1, -1\}$ (**instabile**).
   - $\mathcal{P} = [B, AB, A^2B]$ ha $\det\mathcal{P} = -1 \ne 0$ → **completamente raggiungibile**.
   - $\mathcal{Q} = \begin{bmatrix} C \\ CA \\ CA^2 \end{bmatrix} = I_3$ → $\det\mathcal{Q} = 1 \ne 0$ → **completamente osservabile**.
2. **FdT:** $G(s) = \dfrac{1}{s^3 - 2s^2 - s + 2}$.
3. **Regolatore di stato ($K$):** $\alpha_c(s) = (s+1)(s+2)^2 = s^3 + 5s^2 + 8s + 4$.
   Confrontando direttamente con la terza riga di $A$ (`[-2, 1, 2]` $\to$ `[-a_3, -a_2, -a_1]`):
   $$K = \begin{bmatrix} 4 - 2 & 8 - (-1) & 5 - (-2) \end{bmatrix} = \begin{bmatrix} 2 & 9 & 7 \end{bmatrix}$$
   *(Verifica: terza riga di $A - BK$ è $[-4, -8, -5]$, ovvero $s^3 + 5s^2 + 8s + 4$!)*
4. **Osservatore di Luenberger ($L$):** $\alpha_o(s) = (s+4)^2(s+5) = s^3 + 13s^2 + 56s + 80$.
   Tramite formula di Ackermann duale $L = \alpha_o(A)\mathcal{Q}^{-1}e_3$:
   $$L = \begin{bmatrix} 15 \\ 87 \\ 267 \end{bmatrix}$$
   *(Verifica: gli autovalori di $A - LC$ sono esattamente $\{-4, -4, -5\}$!)*
5. **Principio di Separazione:** nel sistema interconnesso $(x, e)$ la matrice dinamica è triangolare a blocchi:
   $$\begin{bmatrix} \dot{x} \\ \dot{e} \end{bmatrix} = \begin{bmatrix} A - BK & BK \\ 0 & A - LC \end{bmatrix}\begin{bmatrix} x \\ e \end{bmatrix} + \begin{bmatrix} B \\ 0 \end{bmatrix}r$$
   Pertanto lo spettro complessivo è l'unione degli spettri: $\{-1, -2, -2, -4, -4, -5\}$.

---

### Soluzione Esercizio 4 (Bode)

**Caso $a$ dispari — $G_1(s) = \dfrac{100}{s(s^2 + 2s + 25)}$:**
- Forma di Bode: $G_1(s) = \dfrac{4}{s\,(1 + \frac{2}{25}s + \frac{s^2}{25})}$ → $K_B = 4$ ($12.04\text{ dB}$).
- Parametri del trinomio: $\omega_n = 5\text{ rad/s}$, $2\zeta\omega_n = 2 \implies \zeta = 0.2 < \frac{1}{\sqrt{2}}$.
- Pulsazione di risonanza: $\omega_r = \omega_n\sqrt{1 - 2\zeta^2} = 5\sqrt{0.92} \approx 4.80\text{ rad/s}$.
- Picco di risonanza del solo termine del 2° ordine: $M_r = \dfrac{1}{2\zeta\sqrt{1 - \zeta^2}} = \dfrac{1}{0.4\sqrt{0.96}} \approx 2.55$ (**$+8.14\text{ dB}$** sopra il valore asintotico in $\omega_n$!).
- Valori esatti: `0.1`: $32.0\text{ dB}, -90.5^\circ$; `1`: $12.4\text{ dB}, -94.8^\circ$; `2`: $7.4\text{ dB}, -100.8^\circ$; `4.8`: $6.6\text{ dB}, -168.5^\circ$; `5`: $6.0\text{ dB}, -180.0^\circ$; `10`: $-17.8\text{ dB}, -255.1^\circ$; `50`: $-61.9\text{ dB}, -267.7^\circ$.

**Caso $a$ pari — $G_2(s) = \dfrac{10(s+1)^2}{s^2(s+10)}$:**
- Forma di Bode: $G_2(s) = \dfrac{1\cdot(1 + s)^2}{s^2(1 + s/10)}$ → $K_B = 1$ ($0\text{ dB}$).
- **Modulo:** parte a $\omega = 0.1$ a $40\text{ dB}$ con pendenza $-40\text{ dB/dec}$; a $\omega_z = 1\text{ rad/s}$ sale di $+40$ (piatto a $0\text{ dB}$, reale $+6\text{ dB}$!); a $\omega_p = 10\text{ rad/s}$ scende a $-20\text{ dB/dec}$.
- **Fase:** $-180^\circ + 2\arctan(\omega) - \arctan(\omega/10)$ (inizia a $-180^\circ$, picco di fase attorno a $-49^\circ$ verso $4\text{--}5\text{ rad/s}$, scende a $-90^\circ$).
- Valori esatti: `0.1`: $40.1\text{ dB}, -169.2^\circ$; `1`: $6.0\text{ dB}, -95.7^\circ$; `2`: $1.8\text{ dB}, -64.4^\circ$; `5`: $-0.6\text{ dB}, -49.2^\circ$; `10`: $-2.9\text{ dB}, -56.4^\circ$; `50`: $-14.2\text{ dB}, -81.0^\circ$.

---

### Soluzione Esercizio 5 (Routh)
| Riga | Col. 1 | Col. 2 | Col. 3 |
| :---: | :---: | :---: | :---: |
| $s^4$ | $1$ | $5$ | $K$ |
| $s^3$ | $2$ | $4$ | $0$ |
| $s^2$ | $3$ | $K$ | $0$ |
| $s^1$ | $\dfrac{12 - 2K}{3}$ | $0$ | $0$ |
| $s^0$ | $K$ | $0$ | $0$ |

- Tutte le entrate della prima colonna positive $\iff 0 < K < 6$.
- Per $K = K_{\max} = 6$, la riga $s^1$ si annulla. Polinomio ausiliario dalla riga $s^2$: $Q(s) = 3s^2 + 6 = 0 \implies s = \pm j\sqrt{2}$ ($\omega_{\text{osc}} = \sqrt{2}\text{ rad/s}$).

</details>
