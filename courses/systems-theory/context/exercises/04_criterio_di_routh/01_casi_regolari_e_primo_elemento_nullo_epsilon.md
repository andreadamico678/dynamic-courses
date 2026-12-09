# Esercizi: Criterio di Routh - Caso Regolare e Caso Singolare del Primo Termine Nullo (Metodo $\varepsilon$)

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
*(Utilizzato per accertare la stabilità di polinomi caratteristici di grado $\ge 3$ e verificare il numero di radici a parte reale positiva).*

**Fonti:** `slides/2025_12_16_Criterio_Routh.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 15–20)

---

## Fondamenti Operativi

Dato il polinomio caratteristico a coefficienti reali:
$$p(s) = a_n s^n + a_{n-1} s^{n-1} + \dots + a_1 s + a_0, \quad a_n > 0$$

Si compila la **tabella di Routh**:
$$\begin{array}{c|cccc}
s^n & a_n & a_{n-2} & a_{n-4} & \dots \\
s^{n-1} & a_{n-1} & a_{n-3} & a_{n-5} & \dots \\
s^{n-2} & b_1 & b_2 & b_3 & \dots \\
s^{n-3} & c_1 & c_2 & \dots & \\
\vdots & \vdots & & & \\
s^0 & d_1 & & &
\end{array}$$

con la formula ricorsiva determinante:
$$b_1 = -\frac{\det \begin{bmatrix} a_n & a_{n-2} \\ a_{n-1} & a_{n-3} \end{bmatrix}}{a_{n-1}} = \frac{a_{n-1} a_{n-2} - a_n a_{n-3}}{a_{n-1}}$$

**Teorema di Routh:** Il numero di radici con $\text{Re}(s) > 0$ è esattamente uguale al numero di variazioni di segno presenti nella prima colonna della tabella.

---

## Esercizio 4.1: Caso Regolare ($4^\circ$ Grado)

### Testo
Applicando il criterio di Routh, stabilire se il sistema avente il seguente polinomio caratteristico è asintoticamente stabile:
$$p(s) = 4s^4 + 3s^3 + 5s^2 + 2s + 1$$

### Risoluzione

#### 1. Costruzione della Tabella di Routh
$$\begin{array}{c|ccc}
s^4 & 4 & 5 & 1 \\
s^3 & 3 & 2 & 0 \\
s^2 & b_1 & b_2 & 0 \\
s^1 & c_1 & 0 & \\
s^0 & d_1 & &
\end{array}$$

Calcolo dei coefficienti:
- **Riga $s^2$:**
  $$b_1 = -\frac{4 \cdot 2 - 3 \cdot 5}{3} = -\frac{8 - 15}{3} = +\frac{7}{3}$$
  $$b_2 = -\frac{4 \cdot 0 - 3 \cdot 1}{3} = 1$$

- **Riga $s^1$:**
  $$c_1 = -\frac{3 \cdot 1 - \frac{7}{3} \cdot 2}{\frac{7}{3}} = -\frac{3 - \frac{14}{3}}{\frac{7}{3}} = +\frac{5}{7}$$

- **Riga $s^0$:**
  $$d_1 = -\frac{\frac{7}{3} \cdot 0 - \frac{5}{7} \cdot 1}{\frac{5}{7}} = 1$$

#### 2. Analisi della Prima Colonna
La prima colonna è:
$$\left[ 4, \quad 3, \quad +\frac{7}{3}, \quad +\frac{5}{7}, \quad 1 \right]$$

Tutti i termini sono strettamente positivi ($N_v = 0$ variazioni di segno).  
**Conclusione:** Tutte le 4 radici hanno $\text{Re}(s) < 0$. **Il sistema è asintoticamente stabile**.

---

## Esercizio 4.2: Caso Singolare 1 - Primo Termine Nullo (Metodo $\varepsilon$)

### Testo
Applicare il criterio di Routh per determinare la stabilità del sistema con:
$$p(s) = s^3 + 3s - 2$$

### Risoluzione

#### 1. Condizione Necessaria dei Segni
Il coefficiente di $s^2$ è nullo ($a_2 = 0$) e il termine noto è negativo ($-2$). Il polinomio viola la condizione necessaria di Cartesio (non può essere stabile).

#### 2. Costruzione della Tabella con $\varepsilon \to 0^+$
$$\begin{array}{c|cc}
s^3 & 1 & 3 \\
s^2 & \varepsilon & -2 \\
s^1 & b_1 & 0 \\
s^0 & c_1 &
\end{array}$$

- **Riga $s^1$:**
  $$b_1 = -\frac{1 \cdot (-2) - \varepsilon \cdot 3}{\varepsilon} = \frac{3\varepsilon + 2}{\varepsilon} = 3 + \frac{2}{\varepsilon}$$
  Per $\varepsilon \to 0^+$, si ha $b_1 \to +\infty > 0$.

- **Riga $s^0$:**
  $$c_1 = -\frac{\varepsilon \cdot 0 - b_1(-2)}{b_1} = -2$$

#### 3. Analisi dei Segni
Prima colonna per $\varepsilon \to 0^+$:
1. $s^3$: $+1$ ($+$)
2. $s^2$: $+\varepsilon$ ($+$) $\implies$ permanenza
3. $s^1$: $+\infty$ ($+$) $\implies$ permanenza
4. $s^0$: $-2$ ($-$) $\implies$ **1 variazione** (da $+\infty$ a $-2$)

**Conclusione:** Vi è **1 variazione di segno** $\implies$ **1 radice con $\text{Re}(s) > 0$**. **Il sistema è instabile**.
