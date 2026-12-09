# Esercizio: Analisi Strutturale, Stabilizzabilità e Controllo di Sistemi in Forma di Kalman

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta una variante molto frequente all'esame in cui il sistema è già parzialmente disaccoppiato in forma di Kalman, richiedendo la verifica della stabilizzabilità e la sintesi del controllore sui soli stati controllabili).*

**Fonti:** `esercizi_svolti_Linearizz_regolatore.pdf` (pp. 5–6 - R. Caponetto, M. Frasca)

---

## Esercizio 6.6: Stabilizzabilità e Progetto del Regolatore in Forma di Kalman

### Testo
Dato il sistema LTI a tempo continuo descritto dalle matrici:
$$A = \begin{bmatrix} 0 & 1 & 2 \\ 0 & -2 & 3 \\ 0 & 0 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

1. Studiare le proprietà strutturali di controllabilità e osservabilità del sistema.
2. Dimostrare che il sistema è già naturalmente strutturato nella **Forma Canonica di Kalman per la controllabilità**, determinandone il sottosistema controllabile e verificando la **stabilizzabilità**.
3. Progettare un regolatore a retroazione di stato lineare $u(t) = -Kx(t)$ che collochi i poli a ciclo chiuso della parte controllabile con specifiche di smorzamento subcritico $\zeta = 0.5$ e pulsazione naturale $\omega_n = 1\,\text{rad/s}$.

---

### Risoluzione

#### 1. Analisi di Osservabilità
Calcoliamo le righe della matrice di osservabilità $\mathcal{M}_o$:
$$C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$
$$CA = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 & 2 \\ 0 & -2 & 3 \\ 0 & 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 2 \end{bmatrix}$$
$$CA^2 = (CA)A = \begin{bmatrix} 0 & 1 & 2 \end{bmatrix} \begin{bmatrix} 0 & 1 & 2 \\ 0 & -2 & 3 \\ 0 & 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & -2 & 1 \end{bmatrix}$$

La matrice di osservabilità risulta:
$$\mathcal{M}_o = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & -2 & 1 \end{bmatrix}$$
Calcoliamo il determinante sviluppando lungo la prima colonna:
$$\det(\mathcal{M}_o) = 1 \cdot (1\cdot 1 - 2(-2)) = 1 + 4 = 5 \neq 0 \implies \rho(\mathcal{M}_o) = 3 = n$$
Il sistema è **completamente osservabile**.

---

#### 2. Struttura di Kalman e Stabilizzabilità
Ispezioniamo la partizione a blocchi di $A$ e $B$:
$$A = \left[\begin{array}{cc|c}
0 & 1 & 2 \\
0 & -2 & 3 \\
\hline
0 & 0 & -1
\end{array}\right] = \begin{bmatrix} A_{11} & A_{12} \\ 0 & A_{22} \end{bmatrix}, \qquad B = \left[\begin{array}{c}
0 \\
1 \\
\hline
0
\end{array}\right] = \begin{bmatrix} B_1 \\ 0 \end{bmatrix}$$

La riga $A_{21} = \begin{bmatrix} 0 & 0 \end{bmatrix}$ e il blocco $B_2 = [0]$ sono identicamente nulli. Di conseguenza, il sistema è **già in forma canonica di Kalman per la controllabilità**:
- **Sottosistema controllabile di ordine 2:**
  $$A_{11} = \begin{bmatrix} 0 & 1 \\ 0 & -2 \end{bmatrix}, \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$
  La sua matrice di controllabilità è $\mathcal{M}_{c1} = \begin{bmatrix} B_1 & A_{11}B_1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & -2 \end{bmatrix}$, con $\det(\mathcal{M}_{c1}) = -1 \neq 0$ (completamente controllabile).
- **Sottosistema non controllabile di ordine 1:**
  $$A_{22} = [-1]$$
  L'autovalore non controllabile è:
  $$\lambda_3 = -1$$
  Poiché $\text{Re}(\lambda_3) = -1 < 0$, il modo naturale associato $e^{-t}$ decade asintoticamente a zero in modo spontaneo.  
  **Conclusione:** Sebbene non sia completamente controllabile, il sistema è **stabilizzabile**.

---

#### 3. Progetto del Regolatore Lineare
Vogliamo posizionare i poli del sottosistema controllabile con specifiche $\zeta = 0.5$ e $\omega_n = 1$:
$$P_d(\lambda) = \lambda^2 + 2\zeta\omega_n\lambda + \omega_n^2 = \lambda^2 + \lambda + 1$$

Applichiamo la legge di controllo parziale $u(t) = -K_1 x_{1:2}(t) = -k_1 x_1 - k_2 x_2$:
$$A_{11} - B_1 K_1 = \begin{bmatrix} 0 & 1 \\ 0 & -2 \end{bmatrix} - \begin{bmatrix} 0 \\ 1 \end{bmatrix} \begin{bmatrix} k_1 & k_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -k_1 & -2 - k_2 \end{bmatrix}$$

Il polinomio caratteristico vale:
$$\det(\lambda I - (A_{11} - B_1 K_1)) = \lambda^2 + (2 + k_2)\lambda + k_1$$

Uguagliando i coefficienti con $P_d(\lambda) = \lambda^2 + \lambda + 1$:
$$\begin{cases}
2 + k_2 = 1 \implies k_2 = -1 \\
k_1 = 1
\end{cases} \implies K_1 = \begin{bmatrix} 1 & -1 \end{bmatrix}$$

La matrice complessiva dei guadagni di stato del sistema $3 \times 3$ è:
$$K = \begin{bmatrix} K_1 & k_3 \end{bmatrix} = \begin{bmatrix} 1 & -1 & k_3 \end{bmatrix}$$
Poiché il modo $\lambda_3 = -1$ non è controllabile, la scelta del parametro $k_3$ non altera in alcun modo la posizione dell'autovalore $\lambda_3$:
$$(A - BK) = \left[\begin{array}{cc|c}
0 & 1 & 2 \\
-1 & -1 & 3 - k_3 \\
\hline
0 & 0 & -1
\end{array}\right] \implies \det(\lambda I - (A - BK)) = (\lambda^2 + \lambda + 1)(\lambda + 1)$$
La scelta di $k_3$ è dunque **arbitraria**. Ponendo tipicamente $k_3 = 0$:
$$K = \begin{bmatrix} 1 & -1 & 0 \end{bmatrix}$$
garantisce che tutti e tre gli autovalori a ciclo chiuso abbiano parte reale strettamente negativa, stabilizzando asintoticamente il sistema.
