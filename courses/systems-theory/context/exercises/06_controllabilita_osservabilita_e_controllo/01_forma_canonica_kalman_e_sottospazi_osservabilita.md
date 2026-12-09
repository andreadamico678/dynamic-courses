# Esercizio: Forma Canonica di Kalman per la Controllabilità (FcK) e Sottospazi di Osservabilità

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta l'esatta formulazione del Problema 3 delle prove in itinere ed appelli d'esame 2023, 2024 e 2025).*

**Fonti:** `slides/2025_12_12_esercizio1_FcK.pdf`, `2026_01_09_ESERCIZI_Svolti.pdf` (pp. 5–8)

---

## Esercizio 6.1: Forma Canonica di Kalman per la Controllabilità (FcK) e Analisi di Osservabilità

### Testo
Dato il sistema LTI a tempo continuo $\dot{x} = Ax + Bu, \; y = Cx$ descritto dalle matrici:
$$A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

1. Determinare la **stabilità interna** del sistema calcolandone gli autovalori.
2. Analizzare la **controllabilità** determinando la matrice di controllabilità $\mathcal{M}_c$, il sottospazio di controllabilità $\mathcal{X}_c$ e il sottospazio non controllabile $\mathcal{X}_{nc}$.
3. Analizzare l'**osservabilità** determinando la matrice di osservabilità $\mathcal{M}_o$, il sottospazio osservabile $\mathcal{X}_o$ e il sottospazio non osservabile $\mathcal{X}_{no} = \ker(\mathcal{M}_o)$.
4. Costruire la matrice di cambio di coordinate $T$ e trasformare il sistema nella **Forma Canonica di Kalman per la controllabilità (FcK)**, esplicitando quali autovalori sono controllabili e quali non lo sono.

---

### Risoluzione

#### 1. Calcolo degli Autovalori e Stabilità Interna
Calcoliamo il polinomio caratteristico:
$$P(\lambda) = \det(\lambda I - A) = \det \begin{bmatrix} \lambda & 0 & 0 \\ -1 & \lambda + 1 & 0 \\ -1 & 0 & \lambda \end{bmatrix} = \lambda^2 (\lambda + 1)$$

Gli autovalori della matrice di stato sono:
$$\lambda_1 = -1 \quad (\text{molteplicità algebrica } \mu = 1)$$
$$\lambda_2 = 0 \quad (\text{molteplicità algebrica } \mu = 2)$$

Poiché l'autovalore $\lambda_2 = 0$ ha molteplicità algebrica 2, verifichiamo la molteplicità geometrica per $(0 \cdot I - A)$:
$$\text{rango}(0 \cdot I - A) = \text{rango}\begin{bmatrix} 0 & 0 & 0 \\ -1 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix} = 2 \implies m_g(0) = 3 - 2 = 1 < \mu(0) = 2$$
L'autovalore $\lambda = 0$ è associato a un minitop / blocco di Jordan di ordine 2. Il modo naturale associato contiene un termine a crescita secolare del tipo $t \cdot u(t)$.
**Conclusione:** **Il sistema è instabile**.

---

#### 2. Matrice e Sottospazio di Controllabilità
Calcoliamo le potenze di $A$ moltiplicate per $B$:
$$B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}$$
$$AB = \begin{bmatrix} 0 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 - 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$$
$$A^2 B = A(AB) = \begin{bmatrix} 0 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

La matrice di controllabilità $\mathcal{M}_c$ vale:
$$\mathcal{M}_c = \begin{bmatrix} B & AB & A^2 B \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

Il rango è chiaramente:
$$\rho(\mathcal{M}_c) = 2 < n = 3$$
**Il sistema non è completamente controllabile**.

- **Sottospazio controllabile $\mathcal{X}_c = \text{Im}(\mathcal{M}_c)$:**
  È generato dalle due colonne linearmente indipendenti:
  $$\mathcal{X}_c = \text{span}\left\{ \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \; \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}$$

- **Sottospazio non controllabile $\mathcal{X}_{nc} = (\mathcal{X}_c)^\perp$:**
  Cerchiamo i vettori $v = [a \quad b \quad c]^T$ ortogonali ai generatori di $\mathcal{X}_c$:
  $$\begin{cases}
  \begin{bmatrix} a & b & c \end{bmatrix} \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = 0 \implies a + b = 0 \implies b = -a \\
  \begin{bmatrix} a & b & c \end{bmatrix} \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} = 0 \implies c = 0
  \end{cases}$$
  Dunque ogni vettore ortogonale ha la forma $[a \quad -a \quad 0]^T$. Scegliendo $a = 1$:
  $$\mathcal{X}_{nc} = \text{span}\left\{ \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} \right\}$$

---

#### 3. Matrice e Sottospazi di Osservabilità
Calcoliamo le righe della matrice di osservabilità $\mathcal{M}_o$:
$$C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$
$$CA = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \end{bmatrix}$$
$$CA^2 = (CA)A = \begin{bmatrix} 0 & 0 & 0 \end{bmatrix}$$

La matrice di osservabilità vale:
$$\mathcal{M}_o = \begin{bmatrix} C \\ CA \\ CA^2 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

Il rango è:
$$\rho(\mathcal{M}_o) = 1 < n = 3$$
**Il sistema non è completamente osservabile**.

- **Sottospazio osservabile $\mathcal{X}_o$:**
  $$\mathcal{X}_o = \text{span}\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} \right\}$$

- **Sottospazio non osservabile $\mathcal{X}_{no} = \ker(\mathcal{M}_o)$:**
  Rappresenta l'insieme dei vettori di stato che non producono alcuna variazione sull'uscita libera:
  $$\mathcal{M}_o \begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix} \implies a = 0, \quad \forall b, c \in \mathbb{R}$$
  I vettori non osservabili hanno la forma generica $[0 \quad b \quad c]^T$:
  $$\mathcal{X}_{no} = \text{span}\left\{ \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \; \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}$$
  > **Interpretazione Geometrica:** Il sottospazio non osservabile ha dimensione $2$ e coincide esattamente con l'intero **piano coordinato $x_1 = 0$** dello spazio di stato (generato dagli assi $x_2$ ed $x_3$).

---

#### 4. Cambio di Base e Forma Canonica di Kalman (FcK)
Costruiamo la matrice di trasformazione $T$ ponendo nelle prime 2 colonne una base di $\mathcal{X}_c$ e nella terza colonna una base di $\mathcal{X}_{nc}$:
$$T = \begin{bmatrix} 1 & 0 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}$$

Calcoliamo il determinante e l'inversa di $T$:
$$\det(T) = 2 \neq 0, \quad T^{-1} = \frac{1}{2} \begin{bmatrix} 1 & 1 & 0 \\ 0 & 0 & 2 \\ 1 & -1 & 0 \end{bmatrix}$$

Calcoliamo la matrice $A_K = T^{-1} A T$:
$$A T = \begin{bmatrix} 0 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 1 & 0 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 2 \\ 1 & 0 & 1 \end{bmatrix}$$

$$A_K = T^{-1} (AT) = \frac{1}{2} \begin{bmatrix} 1 & 1 & 0 \\ 0 & 0 & 2 \\ 1 & -1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 2 \\ 1 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & -1 \end{bmatrix}$$

La matrice $A_K$ è in forma triangolare superiore a blocchi:
$$A_K = \left[\begin{array}{cc|c}
0 & 0 & 1 \\
1 & 0 & 1 \\
\hline
0 & 0 & -1
\end{array}\right] = \begin{bmatrix} A_{11} & A_{12} \\ 0 & A_{22} \end{bmatrix}$$

dove:
- $A_{11} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$ (blocco controllabile di ordine 2).
- $A_{22} = [-1]$ (blocco non controllabile di ordine 1).

Matrice degli ingressi trasformata:
$$B_K = T^{-1} B = \frac{1}{2} \begin{bmatrix} 1 & 1 & 0 \\ 0 & 0 & 2 \\ 1 & -1 & 0 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} B_1 \\ 0 \end{bmatrix}$$

Matrice delle uscite trasformata:
$$C_K = C T = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 1 & 0 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$$

#### Identificazione degli Autovalori:
- **Autovalore non controllabile:**
  $$\det(\lambda I - A_{22}) = \lambda + 1 = 0 \implies \lambda = -1$$
  *(Poiché $\text{Re}(-1) < 0$, la parte non controllabile è asintoticamente stabile $\implies$ il sistema è **stabilizzabile**!)*
- **Autovalori controllabili:**
  $$\det(\lambda I - A_{11}) = \det \begin{bmatrix} \lambda & 0 \\ -1 & \lambda \end{bmatrix} = \lambda^2 = 0 \implies \lambda_{1,2} = 0$$
  Gli autovalori instabili nell'origine ($\lambda = 0, \mu = 2$) cadono interamente nel sottospazio controllabile e possono essere arbitrariamente riallocati con una retroazione lineare dello stato!
