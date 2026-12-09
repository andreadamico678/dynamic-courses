# Esercizio: Progetto del Regolatore Lineare sullo Stato (Formula di Ackermann e FCC)

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta una classica domanda di sintesi di controllo a retroazione di stato $u = -Kx$ presente nel Problema 3 o 4 d'esame).*

**Fonti:** `slides/2025_12_05_2_Regolatore_osservabilit.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf`

---

## Esercizio 6.2: Sintesi del Regolatore Lineare $2 \times 2$

### Testo
Dato il sistema di secondo ordine:
$$A = \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

Progettare la matrice dei guadagni di retroazione di stato $K = [k_1 \quad k_2]$ per la legge di controllo $u = -Kx + v$ in modo tale che il sistema ad anello chiuso abbia entrambi gli autovalori posizionati in:
$$\lambda_{1,2} = -4$$

Risolvere il problema con **due metodi**:
1. Metodo diretto per confronto dei coefficienti (Forma Canonica di Controllo FCC).
2. Metodo basato sulla **formula di Ackermann**.

---

### Risoluzione

#### 1. Verifica della Controllabilità
$$\mathcal{M}_c = \begin{bmatrix} B & AB \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$
$$\det(\mathcal{M}_c) = -1 \neq 0 \implies \rho(\mathcal{M}_c) = 2 \quad (\text{completamente controllabile})$$

Polinomio desiderato ad anello chiuso:
$$P_D(s) = (s - (-4))^2 = (s + 4)^2 = s^2 + 8s + 16$$

---

#### Metodo 1: Forma Canonica di Controllo (FCC)
La matrice $A$ è già strutturata in forma canonica di controllo:
$$A = \begin{bmatrix} 0 & 1 \\ -a_2 & -a_1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix} \implies a_1 = 0, \quad a_2 = 4$$

Calcoliamo la matrice ad anello chiuso $A - BK$:
$$A - BK = \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix} - \begin{bmatrix} 0 \\ 1 \end{bmatrix} \begin{bmatrix} k_1 & k_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -4 - k_1 & -k_2 \end{bmatrix}$$

Il polinomio caratteristico ad anello chiuso è:
$$\det(sI - (A - BK)) = s(s + k_2) + (4 + k_1) = s^2 + k_2 s + (k_1 + 4)$$

Uguagliando termine a termine con $P_D(s) = s^2 + 8s + 16$:
$$\begin{cases}
k_2 = 8 \\
k_1 + 4 = 16 \implies k_1 = 12
\end{cases} \implies K = \begin{bmatrix} 12 & 8 \end{bmatrix}$$

---

#### Metodo 2: Formula di Ackermann
La formula di Ackermann per un sistema SISO di ordine $n = 2$ recita:
$$K = \begin{bmatrix} 0 & 1 \end{bmatrix} \mathcal{M}_c^{-1} P_D(A)$$

1. **Inversa della matrice di controllabilità:**
   $$\mathcal{M}_c = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \implies \mathcal{M}_c^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$
   $$\begin{bmatrix} 0 & 1 \end{bmatrix} \mathcal{M}_c^{-1} = \begin{bmatrix} 0 & 1 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \end{bmatrix}$$

2. **Valutazione di $P_D(A)$:**
   $$P_D(A) = A^2 + 8A + 16I$$
   $$A^2 = \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix} = \begin{bmatrix} -4 & 0 \\ 0 & -4 \end{bmatrix} = -4I$$
   $$8A = \begin{bmatrix} 0 & 8 \\ -32 & 0 \end{bmatrix}$$
   $$P_D(A) = \begin{bmatrix} -4 & 0 \\ 0 & -4 \end{bmatrix} + \begin{bmatrix} 0 & 8 \\ -32 & 0 \end{bmatrix} + \begin{bmatrix} 16 & 0 \\ 0 & 16 \end{bmatrix} = \begin{bmatrix} 12 & 8 \\ -32 & 12 \end{bmatrix}$$

3. **Prodotto finale:**
   $$K = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 12 & 8 \\ -32 & 12 \end{bmatrix} = \begin{bmatrix} 12 & 8 \end{bmatrix}$$
   I due metodi conducono esattamente allo stesso guadagno $K = [12 \quad 8]$.
