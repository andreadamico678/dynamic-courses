# Esercizio: Calcolo dell'Evoluzione Libera dello Stato e della Matrice di Transizione $e^{At}$

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Costituisce il nucleo del Problema 1 in tutti i compiti scritti d'esame 2023, 2024 e 2025).*

**Fonti:** `slides/2025_12_19_Esercizi_proposti.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 5–8)

---

## Esercizio 2.1: Calcolo dell'Evoluzione Libera dello Stato ($e^{At}$)

### Testo
Dato il sistema lineare e tempo-invariante:
$$\begin{cases}
\dot{x}_1(t) = 2x_1(t) + u(t) \\
\dot{x}_2(t) = -3x_1(t) - x_2(t) \\
y(t) = x_1(t)
\end{cases}$$

con condizione iniziale assegnata:
$$x(0) = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$$

Determinare l'evoluzione libera dello stato $x_{\ell}(t) = e^{At}x(0)$ per $t \ge 0$ utilizzando **due metodi distinti**:
1. Calcolo di $e^{At}$ mediante l'antitrasformata di Laplace della matrice risolvente $\mathcal{L}^{-1}\{(sI - A)^{-1}\}$.
2. Calcolo di $e^{At}$ mediante diagonalizzazione spettrale e matrice modale degli autovettori $T$.

---

### Risoluzione

#### Forma di stato del sistema
Identifichiamo le matrici del modello nello spazio di stato:
$$\dot{x}(t) = Ax(t) + Bu(t), \quad y(t) = Cx(t) + Du(t)$$
con:
$$A = \begin{bmatrix} 2 & 0 \\ -3 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 \end{bmatrix}, \quad D = 0$$

L'evoluzione libera dello stato è data da:
$$x_{\ell}(t) = e^{At} x(0)$$

---

#### Metodo 1: Calcolo tramite la matrice risolvente $(sI - A)^{-1}$
Costruiamo la matrice complessa $(sI - A)$:
$$sI - A = s\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} - \begin{bmatrix} 2 & 0 \\ -3 & -1 \end{bmatrix} = \begin{bmatrix} s - 2 & 0 \\ 3 & s + 1 \end{bmatrix}$$

Calcoliamo il determinante (polinomio caratteristico):
$$\det(sI - A) = (s - 2)(s + 1)$$

Invertiamo la matrice $2 \times 2$ con la formula rapida:
$$(sI - A)^{-1} = \frac{1}{(s - 2)(s + 1)} \begin{bmatrix} s + 1 & 0 \\ -3 & s - 2 \end{bmatrix} = \begin{bmatrix} \dfrac{1}{s - 2} & 0 \\ \dfrac{-3}{(s - 2)(s + 1)} & \dfrac{1}{s + 1} \end{bmatrix}$$

Scomponiamo in fratti semplici l'elemento $(2,1)$:
$$\frac{-3}{(s - 2)(s + 1)} = \frac{a_1}{s + 1} + \frac{a_2}{s - 2}$$
I residui valgono:
$$a_1 = \lim_{s \to -1} (s + 1) \frac{-3}{(s - 2)(s + 1)} = \frac{-3}{-3} = 1$$
$$a_2 = \lim_{s \to 2} (s - 2) \frac{-3}{(s - 2)(s + 1)} = \frac{-3}{3} = -1$$

Quindi:
$$\mathcal{L}^{-1}\left\{\frac{-3}{(s - 2)(s + 1)}\right\} = \mathcal{L}^{-1}\left\{\frac{1}{s + 1} - \frac{1}{s - 2}\right\} = e^{-t} - e^{2t}$$

Antitrasformando termine a termine la matrice risolvente otteniamo la matrice di transizione dello stato:
$$e^{At} = \mathcal{L}^{-1}\{(sI - A)^{-1}\} = \begin{bmatrix} e^{2t} & 0 \\ e^{-t} - e^{2t} & e^{-t} \end{bmatrix}$$

Moltiplicando per la condizione iniziale $x(0) = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$:
$$x_{\ell}(t) = \begin{bmatrix} e^{2t} & 0 \\ e^{-t} - e^{2t} & e^{-t} \end{bmatrix} \begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} e^{2t} \\ (e^{-t} - e^{2t}) \cdot 1 + e^{-t} \cdot (-2) \end{bmatrix} = \begin{bmatrix} e^{2t} \\ -e^{-t} - e^{2t} \end{bmatrix}$$

---

#### Metodo 2: Calcolo mediante diagonalizzazione ($T \Lambda T^{-1}$)
Poiché gli autovalori sono reali e distinti:
$$\varphi(\lambda) = \det(\lambda I - A) = (\lambda - 2)(\lambda + 1) = 0 \implies \lambda_1 = 2, \quad \lambda_2 = -1$$
la matrice $A$ è diagonalizzabile. Esiste dunque una matrice di trasformazione modale $T = [v_1 \quad v_2]$ tale che:
$$e^{At} = T \begin{bmatrix} e^{\lambda_1 t} & 0 \\ 0 & e^{\lambda_2 t} \end{bmatrix} T^{-1}$$

1. **Autovettore $v_1$ associato a $\lambda_1 = 2$:**
   $$(\lambda_1 I - A)v_1 = 0 \iff \begin{bmatrix} 0 & 0 \\ 3 & 3 \end{bmatrix} \begin{bmatrix} v_{1x} \\ v_{1y} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies 3v_{1x} + 3v_{1y} = 0 \implies v_{1y} = -v_{1x}$$
   Scegliendo $v_{1x} = -1 \implies v_{1y} = 1$:
   $$v_1 = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$$

2. **Autovettore $v_2$ associato a $\lambda_2 = -1$:**
   $$(\lambda_2 I - A)v_2 = 0 \iff \begin{bmatrix} -3 & 0 \\ 3 & 0 \end{bmatrix} \begin{bmatrix} v_{2x} \\ v_{2y} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies -3v_{2x} = 0 \implies v_{2x} = 0, \quad \forall v_{2y}$$
   Scegliendo $v_{2y} = 1$:
   $$v_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

3. **Matrice di passaggio $T$ e sua inversa $T^{-1}$:**
   $$T = \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix}, \quad \det(T) = -1 \implies T^{-1} = \frac{1}{-1}\begin{bmatrix} 1 & 0 \\ -1 & -1 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix}$$
   *(Si noti che in questo caso particolare $T = T^{-1}$, cioè $T^2 = I$)*.

4. **Calcolo della matrice esponenziale:**
   $$e^{At} = \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} e^{2t} & 0 \\ 0 & e^{-t} \end{bmatrix} \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} -e^{2t} & 0 \\ e^{2t} & e^{-t} \end{bmatrix} \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} e^{2t} & 0 \\ -e^{2t} + e^{-t} & e^{-t} \end{bmatrix}$$
   Il risultato coincide perfettamente con il Metodo 1.
