# Esercizio: Fondamenti di Inversione Matriciale per la Risolvente $(sI - A)^{-1}$

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(L'inversione di matrici $2\times 2$ e $3\times 3$ è il passaggio operativo obbligatorio nel Problema 1 di ogni compito d'esame per calcolare $W(s) = C(sI-A)^{-1}B+D$ ed $e^{At} = \mathcal{L}^{-1}\{(sI-A)^{-1}\}$).*

**Fonti:** `07.md` (pp. 5–6), `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 3–4)

---

## Esercizio 2.0: Calcolo di matrici inverse ($3\times 3$ con cofattori e formula rapida $2\times 2$)

### Testo
Nei modelli nello spazio di stato, il calcolo della matrice di transizione dello stato nel dominio della variabile complessa $s$ richiede l'inversione della matrice risolvente $(sI - A)$.
1. Calcolare l'inversa della seguente matrice $3 \times 3$ utilizzando il metodo generale dei complementi algebrici (matrice aggiunta):
   $$A = \begin{bmatrix} 1 & 0 & 1 \\ 2 & -1 & 3 \\ 1 & 4 & 2 \end{bmatrix}$$
2. Illustrare la formula chiusa per l'inversione rapida di una generica matrice $2 \times 2$ non singolare ed applicarla alla matrice:
   $$M = \begin{bmatrix} 1 & 5 \\ 2 & 4 \end{bmatrix}$$

---

### Risoluzione

#### 1. Inversione della matrice $3 \times 3$ tramite matrice aggiunta
Una generica matrice quadrata $A \in \mathbb{R}^{n \times n}$ ammette inversa $A^{-1}$ se e solo se $\det(A) \neq 0$. In tal caso:
$$A^{-1} = \frac{1}{\det(A)} \text{adj}(A) = \frac{1}{\det(A)} \left[\text{Cof}(A)\right]^T$$

##### a) Verifica della non singolarità
Calcoliamo il determinante sviluppando lungo la prima riga:
$$\det(A) = 1 \cdot \begin{vmatrix} -1 & 3 \\ 4 & 2 \end{vmatrix} - 0 \cdot \begin{vmatrix} 2 & 3 \\ 1 & 2 \end{vmatrix} + 1 \cdot \begin{vmatrix} 2 & -1 \\ 1 & 4 \end{vmatrix} = 1(-2 - 12) + 1(8 - (-1)) = -14 + 9 = -5 \neq 0$$
Poiché $\det(A) = -5 \neq 0$, la matrice è invertibile.

##### b) Calcolo dei cofattori (complementi algebrici)
Il cofattore dell'elemento $a_{ij}$ è definito come $\text{Cof}(a_{ij}) = (-1)^{i+j} M_{ij}$, dove $M_{ij}$ è il determinante del minore complementare ottenuto cancellando l'$i$-esima riga e la $j$-esima colonna:
- $\text{Cof}(a_{11}) = (-1)^{1+1} \det\begin{bmatrix} -1 & 3 \\ 4 & 2 \end{bmatrix} = 1(-2 - 12) = -14$
- $\text{Cof}(a_{12}) = (-1)^{1+2} \det\begin{bmatrix} 2 & 3 \\ 1 & 2 \end{bmatrix} = -(4 - 3) = -1$
- $\text{Cof}(a_{13}) = (-1)^{1+3} \det\begin{bmatrix} 2 & -1 \\ 1 & 4 \end{bmatrix} = 1(8 + 1) = 9$
- $\text{Cof}(a_{21}) = (-1)^{2+1} \det\begin{bmatrix} 0 & 1 \\ 4 & 2 \end{bmatrix} = -(0 - 4) = 4$
- $\text{Cof}(a_{22}) = (-1)^{2+2} \det\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix} = 1(2 - 1) = 1$
- $\text{Cof}(a_{23}) = (-1)^{2+3} \det\begin{bmatrix} 1 & 0 \\ 1 & 4 \end{bmatrix} = -(4 - 0) = -4$
- $\text{Cof}(a_{31}) = (-1)^{3+1} \det\begin{bmatrix} 0 & 1 \\ -1 & 3 \end{bmatrix} = 1(0 - (-1)) = 1$
- $\text{Cof}(a_{32}) = (-1)^{3+2} \det\begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix} = -(3 - 2) = -1$
- $\text{Cof}(a_{33}) = (-1)^{3+3} \det\begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix} = 1(-1 - 0) = -1$

##### c) Matrice dei cofattori e matrice aggiunta (trasposta)
Matrice dei complementi algebrici:
$$\text{Cof}(A) = \begin{bmatrix} -14 & -1 & 9 \\ 4 & 1 & -4 \\ 1 & -1 & -1 \end{bmatrix}$$

Trasponendo per ricavare la matrice aggiunta:
$$\text{adj}(A) = \left[\text{Cof}(A)\right]^T = \begin{bmatrix} -14 & 4 & 1 \\ -1 & 1 & -1 \\ 9 & -4 & -1 \end{bmatrix}$$

##### d) Matrice inversa finale
Moltiplicando per $\frac{1}{\det(A)} = -\frac{1}{5}$:
$$A^{-1} = -\frac{1}{5} \begin{bmatrix} -14 & 4 & 1 \\ -1 & 1 & -1 \\ 9 & -4 & -1 \end{bmatrix} = \begin{bmatrix} \dfrac{14}{5} & -\dfrac{4}{5} & -\dfrac{1}{5} \\ \dfrac{1}{5} & -\dfrac{1}{5} & \dfrac{1}{5} \\ -\dfrac{9}{5} & \dfrac{4}{5} & \dfrac{1}{5} \end{bmatrix}$$

---

#### 2. Formula rapida per matrici $2 \times 2$
Per una generica matrice $2 \times 2$:
$$M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}, \quad \text{con } \det(M) = ad - bc \neq 0$$
la matrice aggiunta si ottiene semplicemente scambiando gli elementi sulla diagonale principale e cambiando di segno gli elementi fuori diagonale:
$$M^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

##### Esempio numerico:
$$M = \begin{bmatrix} 1 & 5 \\ 2 & 4 \end{bmatrix} \implies \det(M) = 1 \cdot 4 - 5 \cdot 2 = 4 - 10 = -6 \neq 0$$
Applicando la formula:
$$M^{-1} = \frac{1}{-6} \begin{bmatrix} 4 & -5 \\ -2 & 1 \end{bmatrix} = \begin{bmatrix} -\dfrac{2}{3} & \dfrac{5}{6} \\ \dfrac{1}{3} & -\dfrac{1}{6} \end{bmatrix}$$
