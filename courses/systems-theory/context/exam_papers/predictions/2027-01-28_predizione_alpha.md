# Predizione Prova d'Esame — Teoria dei Sistemi (28/01/2027) — Versione Alpha

**Corso di Laurea in Ingegneria Informatica (L-8) — DIEEI, Università degli Studi di Catania**  
**Insegnamento:** Automatica — Modulo: Teoria dei Sistemi (TdS)  
**Data simulata:** 28 Gennaio 2027  
**Profilo:** *Archetipo Itinere Comprensiva (ispirato agli appelli 20/01/2025, 27/04/2026 e 15/09/2026)*  
**Durata:** 180 minuti · **Punteggio massimo:** 30/30  

---

### Parametri di Personalizzazione (Matricola)
- $a = 1 + (\text{penultima cifra della matricola} \bmod 4) \in \{1, 2, 3, 4\}$
- $b = 1 + (\text{ultima cifra della matricola} \bmod 4) \in \{1, 2, 3, 4\}$

> **Avvertenze:** È vietato consultare libri o appunti. Sono ammesse solo le tabelle delle trasformate di Laplace e dei diagrammi asintotici di Bode.

---

## Esercizio 1 — Riduzione Schema a Blocchi in Forma Minima (Punti 6)

Ridurre in **forma minima** lo schema a blocchi seguente, ricavando la funzione di trasferimento complessiva $W(s) = \dfrac{Y(s)}{U(s)}$.

```text
                       +---------[ G2 ]---------+
                       |                        v (+)
U(s) --->( + )---+--->( + )--->[ G1 ]---+--->( + )--->[ G3 ]---+---> Y(s)
           ^     |      ^               |                      |
       (-) |     |  (-) |               +---[ H1 ]---+         |
           |     |      +----------------------------+         |
           |     +---------------------------------------------+ (tap -> -)
           |                                                   |
           +-----------------------[ H2 ]<---------------------+
```

*Specifiche esatte dei collegamenti (per evitare ambiguità):*
- Sommatore $\Sigma_1$ in ingresso: $+U(s) - H_2(s) Y(s)$ → uscita $e_1(s)$.
- Il ramo $e_1(s)$ si biforca in:
  1. Un ramo superiore di *feedforward* attraverso $G_2(s)$ che entra con segno $+$ in $\Sigma_3$;
  2. Il ramo principale che entra con segno $+$ in $\Sigma_2$.
- Sommatore $\Sigma_2$: $+e_1(s) - H_1(s) x_1(s)$ → entra in $G_1(s)$ → uscita $x_1(s)$.
- Il ramo $x_1(s)$ si biforca verso $H_1(s)$ (retroazione locale negativa su $\Sigma_2$) e con segno $+$ in $\Sigma_3$.
- Sommatore $\Sigma_3$: $+x_1(s) + G_2(s) e_1(s) - Y(s)$ (preso con segno $-$ da una presa di retroazione globale unitaria su $Y(s)$) → entra in $G_3(s)$ → uscita $Y(s)$.

*(Suggerimento d'esame: scrivi sempre anche le equazioni algebriche ai nodi per verificare la riduzione grafica!)*

---

## Esercizio 2 — Stabilità, FdT, Evoluzione Libera e Risposta Impulsiva (Punti 7)

Dato il sistema dinamico LTI tempo-continuo, selezionato in base alla parità di $a$:

- **Se $a$ è dispari:**
  $$A = \begin{bmatrix} 0 & 1 \\ -5 & -4 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 2 & 1 \end{bmatrix}$$
- **Se $a$ è pari:**
  $$A = \begin{bmatrix} 0 & 1 \\ 3 & -2 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 1 \end{bmatrix}$$

Determinare:
1. Gli autovalori di $A$ e la classificazione della stabilità interna secondo Lyapunov.
2. La funzione di trasferimento $G(s) = C(sI - A)^{-1}B$.
3. L'evoluzione libera dello stato $x_l(t) = e^{At}x(0)$ con $x(0) = \begin{bmatrix} 1 & -1 \end{bmatrix}^T$.
4. La risposta all'impulso unitario $w(t) = \mathcal{L}^{-1}\{G(s)\}$.

---

## Esercizio 3 — Diagrammi di Bode a Fase Non Minima (Punti 8)

Tracciare su carta semilogaritmica i **diagrammi di Bode** (modulo asintotico e reale in dB, fase asintotica e reale in gradi) della funzione di trasferimento corrispondente al proprio valore di $a$:

- **Se $a$ è dispari (zero nel semipiano destro):**
  $$G_1(s) = 100\,\frac{s - 2}{s(s + 20)}$$
- **Se $a$ è pari (polo instabile nel semipiano destro):**
  $$G_2(s) = 20\,\frac{s + 1}{s(s - 2)}$$

Indicare esplicitamente: forma canonica di Bode, guadagno $K_B$, pendenza iniziale, pulsazioni di rottura, punti di verifica della fase ($\omega = 0.1, 1, 2, 10, 20, 100\text{ rad/s}$) e comportamento asintotico per $\omega \to 0^+$ e $\omega \to +\infty$.

---

## Esercizio 4 — Controllabilità, Stabilizzabilità, Kalman e Sintesi (Punti 7)

Dato il sistema dinamico LTI tempo-continuo:

- **Se $a$ è dispari:**
  $$A = \begin{bmatrix} 0 & 0 & -2 \\ 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$
- **Se $a$ è pari:**
  $$A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & -3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$$

Rispondere ai seguenti quesiti:
1. Analizzare stabilità interna, raggiungibilità ($\mathcal{P}$ e $\operatorname{rank}\mathcal{P}$) e stabilizzabilità (test PBH).
2. Se il sistema non è completamente raggiungibile, scrivere la forma canonica di Kalman per la controllabilità isolando il sottosistema raggiungibile.
3. Progettare una retroazione di stato $u = -Kx + r$ che porti i poli **dominanti** in $-1 \pm j$ (e, nel caso completamente raggiungibile, il terzo polo in $-5$).
4. Calcolare analiticamente la **risposta al gradino unitario** $y(t)$ del sistema controllato (con $r(t) = \mathbf{1}(t)$).

---

## Esercizio 5 — Domanda di Laboratorio MATLAB/Simulink (Punti 2)

Descrivere sinteticamente la sequenza di comandi MATLAB necessaria per: (i) definire un modello di stato $(A,B,C,D)$ e convertirlo in funzione di trasferimento; (ii) verificarne stabilità, controllabilità e osservabilità; (iii) progettare un guadagno $K$ di allocazione dei poli; (iv) confrontare risposta al gradino e diagramma di Bode prima e dopo la retroazione.

---

---

# Soluzioni Complete e Verificate — Versione Alpha

<details>
<summary><strong>Mostra le soluzioni complete (verificate con NumPy/SciPy)</strong></summary>

### Soluzione Esercizio 1 (Schema a blocchi)
1. **Anello interno su $G_1$:** $G_{1,\text{eq}} = \dfrac{G_1}{1 + G_1 H_1}$.
2. **Parallelo con il feedforward $G_2$:** $G_{\text{fwd}} = G_{1,\text{eq}} + G_2 = \dfrac{G_1 + G_2(1 + G_1 H_1)}{1 + G_1 H_1}$.
3. **Anello interno unitario attorno a $G_3$:** da $Y = G_3(G_{\text{fwd}} e_1 - Y)$ segue $Y = \dfrac{G_3 G_{\text{fwd}}}{1 + G_3}\,e_1$.
4. **Anello globale con $H_2$:** sostituendo $e_1 = U - H_2 Y$:
   $$W(s) = \frac{Y(s)}{U(s)} = \frac{G_3 G_{\text{fwd}}}{1 + G_3 + G_3 H_2 G_{\text{fwd}}} = \frac{G_3\bigl(G_1 + G_2(1 + G_1 H_1)\bigr)}{(1 + G_3)(1 + G_1 H_1) + G_3 H_2\bigl(G_1 + G_2(1 + G_1 H_1)\bigr)}$$

---

### Soluzione Esercizio 2 ($2\times 2$)

**Caso $a$ dispari:**
- $\det(\lambda I - A) = \lambda^2 + 4\lambda + 5 = (\lambda + 2)^2 + 1 = 0 \implies \lambda_{1,2} = -2 \pm j$. **Asintoticamente stabile.**
- $(sI - A)^{-1} = \dfrac{1}{s^2 + 4s + 5}\begin{bmatrix} s+4 & 1 \\ -5 & s \end{bmatrix}$.
- $G(s) = \begin{bmatrix}2 & 1\end{bmatrix}\dfrac{1}{s^2+4s+5}\begin{bmatrix}1 \\ s\end{bmatrix} = \dfrac{s + 2}{(s+2)^2 + 1}$.
- $(sI - A)^{-1}x(0) = \dfrac{1}{(s+2)^2+1}\begin{bmatrix} s+3 \\ -s-5 \end{bmatrix} = \dfrac{1}{(s+2)^2+1}\begin{bmatrix} (s+2)+1 \\ -(s+2)-3 \end{bmatrix}$:
  $$x_l(t) = e^{-2t}\begin{bmatrix} \cos t + \sin t \\ -\cos t - 3\sin t \end{bmatrix}, \quad t \ge 0$$
- $w(t) = \mathcal{L}^{-1}\!\left\{\dfrac{s+2}{(s+2)^2+1}\right\} = e^{-2t}\cos t \cdot \mathbf{1}(t)$.

**Caso $a$ pari:**
- $\det(\lambda I - A) = \lambda^2 + 2\lambda - 3 = (\lambda + 3)(\lambda - 1) = 0 \implies \lambda_1 = -3,\; \lambda_2 = +1$. **Instabile** (polo in $\operatorname{Re} > 0$).
- $(sI - A)^{-1} = \dfrac{1}{(s+3)(s-1)}\begin{bmatrix} s+2 & 1 \\ 3 & s \end{bmatrix}$.
- $G(s) = \dfrac{s+1}{(s+3)(s-1)} = \dfrac{1/2}{s-1} + \dfrac{1/2}{s+3}$.
- $(sI - A)^{-1}x(0) = \dfrac{1}{(s+3)(s-1)}\begin{bmatrix} s+1 \\ 3-s \end{bmatrix} = \begin{bmatrix} \frac{1/2}{s-1} + \frac{1/2}{s+3} \\ \frac{1/2}{s-1} - \frac{3/2}{s+3} \end{bmatrix}$:
  $$x_l(t) = \begin{bmatrix} \tfrac{1}{2}e^{t} + \tfrac{1}{2}e^{-3t} \\ \tfrac{1}{2}e^{t} - \tfrac{3}{2}e^{-3t} \end{bmatrix}, \qquad w(t) = \left(\tfrac{1}{2}e^{t} + \tfrac{1}{2}e^{-3t}\right)\mathbf{1}(t)$$

---

### Soluzione Esercizio 3 (Bode)

**Caso $a$ dispari — $G_1(s) = 100\dfrac{s-2}{s(s+20)}$:**
- Forma di Bode: $G_1(s) = \dfrac{-10\,(1 - s/2)}{s\,(1 + s/20)}$ → $K_B = -10$ ($|K_B|_{\text{dB}} = 20\text{ dB}$, segno negativo $\implies -180^\circ$ di offset).
- **Modulo:** inizia a $\omega = 0.1$ a $40\text{ dB}$ con pendenza $-20\text{ dB/dec}$; a $\omega_z = 2\text{ rad/s}$ sale di $+20$ (piatto a $14\text{ dB}$); a $\omega_p = 20\text{ rad/s}$ scende a $-20\text{ dB/dec}$.
- **Fase:** $\phi(\omega) = -180^\circ$ (segno) $-90^\circ$ ($1/s$) $-\arctan(\omega/2)$ (zero RHP!) $-\arctan(\omega/20)$ (polo LHP). Ridotta in $(-180^\circ, 180^\circ]$: $+90^\circ$ per $\omega \to 0^+$ e $-90^\circ$ per $\omega \to \infty$ (ritardo totale $-180^\circ$!).
- Valori esatti: `0.1`: $40.0\text{ dB}, +86.9^\circ$; `1`: $21.0\text{ dB}, +60.6^\circ$; `2`: $17.0\text{ dB}, +39.3^\circ$; `10`: $13.2\text{ dB}, -15.3^\circ$; `20`: $11.0\text{ dB}, -39.3^\circ$; `100`: $-0.2\text{ dB}, -77.5^\circ$.

**Caso $a$ pari — $G_2(s) = 20\dfrac{s+1}{s(s-2)}$:**
- Forma di Bode: $G_2(s) = \dfrac{-10\,(1 + s)}{s\,(1 - s/2)}$ → $K_B = -10$ ($|K_B|_{\text{dB}} = 20\text{ dB}$).
- **Modulo:** inizia a $\omega = 0.1$ a $40\text{ dB}$ ($-20\text{ dB/dec}$); a $\omega_z = 1\text{ rad/s}$ piatto a $20\text{ dB}$; a $\omega_p = 2\text{ rad/s}$ scende a $-20\text{ dB/dec}$.
- **Fase (trappola polo RHP!):** $\arg\!\left(\frac{1}{j\omega - 2}\right) = -180^\circ + \arctan(\omega/2)$ (**parte da $-180^\circ$ e SALE a $-90^\circ$**). Quindi $\phi(\omega) = -270^\circ + \arctan(\omega) + \arctan(\omega/2)$, che va da $-270^\circ$ ($\equiv +90^\circ$) a $-90^\circ$ (**anticipo netto $+180^\circ$**!).
- Valori esatti (modulo $\pm 180^\circ$): `0.1`: $40.0\text{ dB}, +98.6^\circ$; `1`: $22.0\text{ dB}, +161.6^\circ$; `2`: $18.0\text{ dB}, -161.6^\circ$; `10`: $5.9\text{ dB}, -107.0^\circ$; `20`: $0.0\text{ dB}, -98.6^\circ$; `100`: $-14.0\text{ dB}, -91.7^\circ$.

---

### Soluzione Esercizio 4 ($3\times 3$)

**Caso $a$ dispari:**
- Polinomio caratteristico: $p(\lambda) = \lambda^3 - 2\lambda^2 - \lambda + 2 = (\lambda - 2)(\lambda - 1)(\lambda + 1)$ → autovalori $\{2, 1, -1\}$ (**instabile**).
- $\mathcal{P} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ → $\det\mathcal{P} = 1 \ne 0$, $\operatorname{rank}\mathcal{P} = 3$ (**completamente raggiungibile e stabilizzabile**).
- Polinomio desiderato: $\alpha(s) = (s+5)(s^2+2s+2) = s^3 + 7s^2 + 12s + 10$.
- Formula di Ackermann: $K = e_3^T \mathcal{P}^{-1} \alpha(A) = \begin{bmatrix} 9 & 31 & 79 \end{bmatrix}$. *(Verifica: gli autovalori di $A - BK$ sono esattamente $\{-5, -1+j, -1-j\}$.)*
- $W_{\text{cl}}(s) = C(sI - A_{\text{cl}})^{-1}B = \dfrac{1}{(s+5)(s^2+2s+2)}$.
- Risposta al gradino unitario: $Y(s) = \dfrac{1}{s(s+5)(s^2+2s+2)}$:
  $$y(t) = \left[\frac{1}{10} - \frac{1}{85}e^{-5t} - e^{-t}\left(\frac{3}{34}\cos t + \frac{5}{34}\sin t\right)\right]\mathbf{1}(t)$$

**Caso $a$ pari:**
- $A$ è triangolare superiore → autovalori $\{1, -2, -3\}$ (**instabile**).
- $\mathcal{P} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -2 & 4 \\ 0 & 0 & 0 \end{bmatrix}$ → $\operatorname{rank}\mathcal{P} = 2 < 3$ (**non completamente raggiungibile**).
- **Test PBH:** $\operatorname{rank}[I-A\mid B] = 3$, $\operatorname{rank}[-2I-A\mid B] = 3$, $\operatorname{rank}[-3I-A\mid B] = 2$. L'unico modo non raggiungibile è $\lambda = -3 < 0$ → **stabilizzabile!**
- Il sistema è **già in forma canonica di Kalman** per la controllabilità: $A_c = \begin{bmatrix}1 & 0 \\ 0 & -2\end{bmatrix}, B_c = \begin{bmatrix}1 \\ 1\end{bmatrix}, C_c = \begin{bmatrix}1 & 0\end{bmatrix}, A_{nc} = [-3]$.
- Sulla parte raggiungibile poniamo $\alpha_c(s) = s^2 + 2s + 2$:
  $$K_c = \begin{bmatrix} \frac{5}{3} & -\frac{2}{3} \end{bmatrix} \implies K = \begin{bmatrix} \frac{5}{3} & -\frac{2}{3} & 0 \end{bmatrix}$$
  Autovalori a ciclo chiuso: $\{-1+j, -1-j, -3\}$ (tutti a parte reale negativa).
- Funzione di trasferimento controllata: $W_{\text{cl}}(s) = C_c(sI - A_c + B_c K_c)^{-1}B_c = \dfrac{s+2}{s^2+2s+2}$.
- Risposta al gradino unitario: $Y(s) = \dfrac{s+2}{s(s^2+2s+2)} = \dfrac{1}{s} - \dfrac{s+1}{(s+1)^2+1}$:
  $$y(t) = \bigl(1 - e^{-t}\cos t\bigr)\mathbf{1}(t)$$

---

### Soluzione Esercizio 5 (MATLAB)
```matlab
sys = ss(A, B, C, 0);          % Definizione spazio di stato
G = tf(sys);                   % Funzione di trasferimento
eig(A)                         % Stabilità interna
rank(ctrb(A, B)), rank(obsv(A, C))  % Raggiungibilità e osservabilità
K = acker(A, B, poles_des);    % Oppure place(A, B, poles_des)
sys_cl = ss(A - B*K, B, C, 0); % Sistema a ciclo chiuso
step(sys, sys_cl); bode(sys);  % Confronto tempo e frequenza
```
In Simulink si confronta lo schema a blocchi (`State-Space`, `Gain -K`, `Step`) con la risposta analitica calcolata a mano per verificare sovraelongazione, tempo di assestamento e guadagno statico.

</details>
