# Esercizio: Progetto del Regolatore di Stato $3\times 3$ con Allocazione Diretta, Formula di Ackermann e Poli Dominanti

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta l'esatta traccia d'esame assegnata nell'Esercizio 3 del compito del 31 Gennaio 2024 e nelle esercitazioni ufficiali 2025/2026).*

**Fonti:** `2026_01_09_ESERCIZI_Svolti.pdf` (pp. 1–4), `PA_Prova Itinere - 31_01_2024.pdf`

---

## Esercizio 6.4: Sintesi del Regolatore di Stato $3\times 3$

### Testo
Si consideri il sistema lineare e tempo-invariante del terzo ordine:
$$\dot{x}(t) = Ax(t) + Bu(t), \quad y(t) = Cx(t)$$
caratterizzato dalle matrici:
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 3 & -4 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

Progettare un regolatore a retroazione statica dello stato $u(t) = -Kx(t)$ tale che il sistema a ciclo chiuso soddisfi, in due scenari alternativi, i seguenti requisiti:
1. **Scenario 1:** Tutti e tre gli autovalori a ciclo chiuso siano reali e coincidenti in $\lambda_1 = \lambda_2 = \lambda_3 = -1$. Risolvere il problema tramite:
   - Metodo 1: Teorema di Allocazione degli Autovalori (imposizione diretta su $A - BK$).
   - Metodo 2: Formula di Ackermann.
2. **Scenario 2:** Il sistema ad anello chiuso presenti una coppia di **poli complessi e coniugati dominanti** con coefficiente di smorzamento $\zeta = 0.5$ e pulsazione naturale $\omega_n = 1\,\text{rad/s}$, mentre il terzo polo non dominante sia posizionato in $\lambda_3 = -10$ per garantire la separazione delle dinamiche.

---

### Risoluzione

#### 1. Verifica della Controllabilità del Sistema
Calcoliamo le colonne della matrice di controllabilità $\mathcal{M}_c$:
$$B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \quad AB = \begin{bmatrix} 0 \\ 1 \\ -4 \end{bmatrix}, \quad A^2 B = A(AB) = \begin{bmatrix} 1 \\ -4 \\ 19 \end{bmatrix}$$

La matrice di controllabilità risulta:
$$\mathcal{M}_c = \begin{bmatrix} B & AB & A^2 B \end{bmatrix} = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & -4 \\ 1 & -4 & 19 \end{bmatrix}$$

Calcoliamo il determinante di $\mathcal{M}_c$ sviluppando lungo la prima colonna:
$$\det(\mathcal{M}_c) = 1 \cdot \begin{vmatrix} 0 & 1 \\ 1 & -4 \end{vmatrix} = -1 \neq 0 \implies \rho(\mathcal{M}_c) = 3 = n$$
Il sistema è **completamente controllabile**; tutti gli autovalori ad anello chiuso possono essere posizionati ad arbitrio nel piano complesso.

---

#### 2. Risoluzione Scenario 1: Polo Triplo in $\lambda = -1$

Il polinomio caratteristico desiderato per il sistema a ciclo chiuso è:
$$P_d(\lambda) = (\lambda + 1)^3 = \lambda^3 + 3\lambda^2 + 3\lambda + 1$$

##### Metodo 1: Allocazione Diretta degli Autovalori ($A - BK$)
Sia $K = \begin{bmatrix} k_1 & k_2 & k_3 \end{bmatrix}$ il vettore dei guadagni di retroazione.  
La matrice dinamica del sistema a ciclo chiuso vale:
$$A - BK = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 3 & -4 \end{bmatrix} - \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \begin{bmatrix} k_1 & k_2 & k_3 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 - k_1 & 3 - k_2 & -4 - k_3 \end{bmatrix}$$

Poiché la matrice è in forma compagna inferiore, il polinomio caratteristico ad anello chiuso si scrive direttamente:
$$P_{A-BK}(\lambda) = \det(\lambda I - (A - BK)) = \lambda^3 + (4 + k_3)\lambda^2 + (-3 + k_2)\lambda + (2 + k_1)$$

Uguagliando i coefficienti di $P_{A-BK}(\lambda)$ con quelli di $P_d(\lambda) = \lambda^3 + 3\lambda^2 + 3\lambda + 1$:
$$\begin{cases}
4 + k_3 = 3 \implies k_3 = -1 \\
-3 + k_2 = 3 \implies k_2 = 6 \\
2 + k_1 = 1 \implies k_1 = -1
\end{cases} \implies K = \begin{bmatrix} -1 & 6 & -1 \end{bmatrix}$$

##### Metodo 2: Formula di Ackermann
La formula di Ackermann per un sistema di ordine $n = 3$ è:
$$K = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} \mathcal{M}_c^{-1} P_d(A)$$

1. **Calcolo di $\mathcal{M}_c^{-1}$:**
   Invertendo la matrice di controllabilità $\mathcal{M}_c$:
   $$\mathcal{M}_c^{-1} = \begin{bmatrix} -3 & 4 & 1 \\ 4 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$$
   Si osserva che:
   $$\begin{bmatrix} 0 & 0 & 1 \end{bmatrix} \mathcal{M}_c^{-1} = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

2. **Valutazione del polinomio matriciale $P_d(A)$:**
   $$P_d(A) = A^3 + 3A^2 + 3A + I$$
   Dal teorema di Cayley-Hamilton: $A^3 = -4A^2 + 3A - 2I$.  
   Sostituendo in $P_d(A)$:
   $$P_d(A) = (-4A^2 + 3A - 2I) + 3A^2 + 3A + I = -A^2 + 6A - I$$

   Calcoliamo $A^2$:
   $$A^2 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 3 & -4 \end{bmatrix} \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 3 & -4 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 1 \\ -2 & 3 & -4 \\ 8 & -14 & 19 \end{bmatrix}$$
   Dunque:
   $$\begin{aligned}
   P_d(A) &= -\begin{bmatrix} 0 & 0 & 1 \\ -2 & 3 & -4 \\ 8 & -14 & 19 \end{bmatrix} + \begin{bmatrix} 0 & 6 & 0 \\ 0 & 0 & 6 \\ -12 & 18 & -24 \end{bmatrix} - \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \\
   &= \begin{bmatrix} -1 & 6 & -1 \\ 2 & -4 & 10 \\ -20 & 32 & -44 \end{bmatrix}
   \end{aligned}$$

3. **Calcolo del guadagno $K$:**
   $$K = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} -1 & 6 & -1 \\ 2 & -4 & 10 \\ -20 & 32 & -44 \end{bmatrix} = \begin{bmatrix} -1 & 6 & -1 \end{bmatrix}$$
   I due metodi conducono in modo identico a $K = \begin{bmatrix} -1 & 6 & -1 \end{bmatrix}$.

---

#### 3. Risoluzione Scenario 2: Poli Dominanti del Secondo Ordine

Vogliamo imporre che il comportamento transitorio a ciclo chiuso sia governato dalla coppia di poli dominanti:
$$p_{1,2} = -\zeta\omega_n \pm j\omega_n\sqrt{1 - \zeta^2}$$
Con $\zeta = 0.5$ e $\omega_n = 1\,\text{rad/s}$:
$$p_{1,2} = -0.5 \pm j\frac{\sqrt{3}}{2}$$
Il fattore quadratico associato è:
$$\lambda^2 + 2\zeta\omega_n\lambda + \omega_n^2 = \lambda^2 + \lambda + 1$$

Il terzo polo non dominante è posizionato a parte reale molto più negativa ($\lambda_3 = -10$, a distanza pari a 20 volte la parte reale dei dominanti), così da rendere trascurabile il suo contributo nell'evoluzione temporale.

Il polinomio caratteristico desiderato complessivo risulta:
$$P_d(\lambda) = (\lambda + 10)(\lambda^2 + \lambda + 1) = \lambda^3 + \lambda^2 + \lambda + 10\lambda^2 + 10\lambda + 10 = \lambda^3 + 11\lambda^2 + 11\lambda + 10$$

Uguagliando i coefficienti del polinomio caratteristico con controllore $P_{A-BK}(\lambda) = \lambda^3 + (4 + k_3)\lambda^2 + (-3 + k_2)\lambda + (2 + k_1)$:
$$\begin{cases}
4 + k_3 = 11 \implies k_3 = 7 \\
-3 + k_2 = 11 \implies k_2 = 14 \\
2 + k_1 = 10 \implies k_1 = 8
\end{cases} \implies K = \begin{bmatrix} 8 & 14 & 7 \end{bmatrix}$$
