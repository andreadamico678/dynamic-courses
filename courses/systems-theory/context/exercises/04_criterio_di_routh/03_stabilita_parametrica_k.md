# Esercizio: Criterio di Routh per la Stabilità Parametrica al Variare del Guadagno $k$

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
*(Tipica domanda di verifica all'esame per determinare l'intervallo di guadagni che garantisce la stabilità asintotica a ciclo chiuso).*

**Fonti:** `slides/2025_12_16_Criterio_Routh.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 24–26)

---

## Esercizio 4.4: Stabilità Parametrica in Funzione di $k$

### Testo
Dato il polinomio caratteristico dipendente dal parametro reale $k$:
$$p(s) = s^3 + 2s^2 + ks + 1$$

Determinare il campo di variabilità di $k$ per cui il sistema è asintoticamente stabile e studiare il comportamento al valore limite.

---

### Risoluzione

#### 1. Tabella di Routh Parametrica
$$\begin{array}{c|cc}
s^3 & 1 & k \\
s^2 & 2 & 1 \\
s^1 & b_1 & 0 \\
s^0 & b_2 &
\end{array}$$

Calcolo dei coefficienti:
$$b_1 = -\frac{\det \begin{bmatrix} 1 & k \\ 2 & 1 \end{bmatrix}}{2} = -\frac{1 - 2k}{2} = \frac{2k - 1}{2}$$
$$b_2 = -\frac{\det \begin{bmatrix} 2 & 1 \\ \frac{2k-1}{2} & 0 \end{bmatrix}}{\frac{2k-1}{2}} = 1$$

#### 2. Condizioni per la Stabilità Asintotica
Affinché non ci siano variazioni di segno nella prima colonna, tutti gli elementi devono essere strettamente positivi:
$$\begin{cases}
2 > 0 & \text{(sempre verificata)} \\
\dfrac{2k - 1}{2} > 0 \implies 2k - 1 > 0 \implies k > \dfrac{1}{2} \\
1 > 0 & \text{(sempre verificata)}
\end{cases}$$

Quindi:
- **Per $k > \frac{1}{2}$:** tutte le righe sono positive $\implies 0$ variazioni $\implies$ **sistema asintoticamente stabile**.
- **Per $k < \frac{1}{2}$:** il termine $\frac{2k-1}{2} < 0$. La sequenza di segni è $[+1, \quad +2, \quad -, \quad +1]$, che presenta **2 variazioni di segno** $\implies$ **2 radici con $\text{Re}(s) > 0$ (sistema instabile)**.

#### 3. Studio del Caso Limite Critico ($k = \frac{1}{2}$)
Sostituendo $k = \frac{1}{2}$, il termine in riga $s^1$ si annulla: $b_1 = 0$.  
Costruiamo il polinomio ausiliario dalla riga $s^2$:
$$Q(s) = 2s^2 + 1 = 0 \implies s^2 = -\frac{1}{2} \implies s_{1,2} = \pm j \frac{1}{\sqrt{2}}$$

Le radici si trovano esattamente sull'asse immaginario con molteplicità singola.  
**Conclusione:** Per $k = \frac{1}{2}$ il sistema si trova al **limite di stabilità** (semplicemente stabile), presentando oscillazioni armoniche persistenti a pulsazione $\omega = \frac{1}{\sqrt{2}}\text{ rad/s}$.
