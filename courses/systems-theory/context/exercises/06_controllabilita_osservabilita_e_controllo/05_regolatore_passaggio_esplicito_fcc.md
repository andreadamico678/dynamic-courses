# Esercizio: Progetto del Regolatore tramite Passaggio Esplicito in Forma Canonica di Controllo (FCC)

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta una metodologia fondamentale di sintesi di controllo basata sulla matrice di cambio base $T = \mathcal{M}_c \mathcal{M}_{c,fcc}^{-1}$, molto richiesta nelle domande d'esame).*

**Fonti:** `esercizi_svolti_Linearizz_regolatore.pdf` (pp. 3–4 - R. Caponetto, M. Frasca)

---

## Esercizio 6.5: Progetto del Regolatore tramite Trasformazione in FCC

### Testo
Si consideri il sistema lineare e stazionario del secondo ordine:
$$\dot{x}(t) = Ax(t) + Bu(t)$$
con matrici:
$$A = \begin{bmatrix} 1 & 1 \\ 2 & -3 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

1. Calcolare gli autovalori del sistema a ciclo aperto e verificarne la stabilità e la controllabilità.
2. Progettare la matrice dei guadagni di retroazione di stato $K$ tale che il sistema a ciclo chiuso abbia entrambi i poli coincidenti in $\lambda_1 = \lambda_2 = -5$ utilizzando:
   - Metodo 1: Progetto diretto nello stato originale.
   - Metodo 2: Passaggio alla **Forma Canonica di Controllo (FCC)** tramite la matrice di trasformazione $T = \mathcal{M}_c \mathcal{M}_{c,fcc}^{-1}$ e ritorno alle coordinate originarie.

---

### Risoluzione

#### 1. Autovalori a Ciclo Aperto e Controllabilità
Calcoliamo il polinomio caratteristico:
$$P(\lambda) = \det(\lambda I - A) = \det \begin{bmatrix} \lambda - 1 & -1 \\ -2 & \lambda + 3 \end{bmatrix} = (\lambda - 1)(\lambda + 3) - 2 = \lambda^2 + 2\lambda - 5 = 0$$

Gli autovalori valgono:
$$\lambda_{1,2} = \frac{-2 \pm \sqrt{4 - 4(1)(-5)}}{2} = -1 \pm \sqrt{6} \approx \begin{cases} \lambda_1 = -3.45 \\ \lambda_2 = +1.45 \end{cases}$$
Poiché $\lambda_2 > 0$, **il sistema a ciclo aperto è instabile**.

Verifichiamo la controllabilità costruendo la matrice $\mathcal{M}_c$:
$$B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad AB = \begin{bmatrix} 1 & 1 \\ 2 & -3 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ -1 \end{bmatrix} \implies \mathcal{M}_c = \begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}$$
$$\det(\mathcal{M}_c) = 1(-1) - 2(1) = -3 \neq 0 \implies \rho(\mathcal{M}_c) = 2 = n$$
Il sistema è **completamente controllabile**.

Polinomio desiderato a ciclo chiuso con doppio polo in $-5$:
$$P_d(\lambda) = (\lambda + 5)^2 = \lambda^2 + 10\lambda + 25$$

---

#### 2. Metodo 1: Progetto Diretto nello Stato Originale
Poniamo $K = \begin{bmatrix} k_1 & k_2 \end{bmatrix}$:
$$A - BK = \begin{bmatrix} 1 & 1 \\ 2 & -3 \end{bmatrix} - \begin{bmatrix} 1 \\ 1 \end{bmatrix} \begin{bmatrix} k_1 & k_2 \end{bmatrix} = \begin{bmatrix} 1 - k_1 & 1 - k_2 \\ 2 - k_1 & -3 - k_2 \end{bmatrix}$$

Calcoliamo il polinomio caratteristico:
$$\begin{aligned}
P_c(\lambda) &= \det(\lambda I - (A - BK)) = (\lambda - 1 + k_1)(\lambda + 3 + k_2) - (1 - k_2)(2 - k_1) \\
&= \lambda^2 + (2 + k_1 + k_2)\lambda - 3 - k_2 + 3k_1 + k_1 k_2 - (2 - k_1 - 2k_2 + k_1 k_2) \\
&= \lambda^2 + (2 + k_1 + k_2)\lambda + (-5 + 4k_1 + k_2)
\end{aligned}$$

Uguagliando i coefficienti a $P_d(\lambda) = \lambda^2 + 10\lambda + 25$:
$$\begin{cases}
2 + k_1 + k_2 = 10 \implies k_1 + k_2 = 8 \\
-5 + 4k_1 + k_2 = 25 \implies 4k_1 + k_2 = 30
\end{cases}$$
Sottraendo la prima equazione dalla seconda:
$$3k_1 = 22 \implies k_1 = \frac{22}{3}$$
$$k_2 = 8 - \frac{22}{3} = \frac{2}{3}$$

Pertanto:
$$K = \begin{bmatrix} \dfrac{22}{3} & \dfrac{2}{3} \end{bmatrix}$$

---

#### 3. Metodo 2: Progetto tramite la Forma Canonica di Controllo (FCC)

Dal polinomio caratteristico di ciclo aperto $P(\lambda) = \lambda^2 + 2\lambda - 5$, la rappresentazione in FCC (forma compagna) è:
$$A_{fcc} = \begin{bmatrix} 0 & 1 \\ 5 & -2 \end{bmatrix}, \quad B_{fcc} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

Calcoliamo il guadagno $K_{fcc} = \begin{bmatrix} k_{1,fcc} & k_{2,fcc} \end{bmatrix}$ in coordinate FCC:
$$A_{fcc} - B_{fcc} K_{fcc} = \begin{bmatrix} 0 & 1 \\ 5 - k_{1,fcc} & -2 - k_{2,fcc} \end{bmatrix}$$
Il polinomio caratteristico ad anello chiuso è:
$$\det(\lambda I - (A_{fcc} - B_{fcc} K_{fcc})) = \lambda^2 + (2 + k_{2,fcc})\lambda + (-5 + k_{1,fcc})$$

Uguagliando direttamente con $P_d(\lambda) = \lambda^2 + 10\lambda + 25$:
$$\begin{cases}
2 + k_{2,fcc} = 10 \implies k_{2,fcc} = 8 \\
-5 + k_{1,fcc} = 25 \implies k_{1,fcc} = 30
\end{cases} \implies K_{fcc} = \begin{bmatrix} 30 & 8 \end{bmatrix}$$

Costruiamo la matrice di trasformazione $T$ tale che $x(t) = T x_{fcc}(t)$:
$$T = \mathcal{M}_c \mathcal{M}_{c,fcc}^{-1}$$

Calcoliamo la matrice di controllabilità in FCC:
$$\mathcal{M}_{c,fcc} = \begin{bmatrix} B_{fcc} & A_{fcc} B_{fcc} \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & -2 \end{bmatrix}$$
La sua inversa è:
$$\mathcal{M}_{c,fcc}^{-1} = \frac{1}{-1} \begin{bmatrix} -2 & -1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$$

Calcoliamo $T$:
$$T = \begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1\cdot 2 + 2\cdot 1 & 1\cdot 1 + 2\cdot 0 \\ 1\cdot 2 - 1\cdot 1 & 1\cdot 1 - 1\cdot 0 \end{bmatrix} = \begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix}$$

Calcoliamo $T^{-1}$:
$$\det(T) = 4(1) - 1(1) = 3 \implies T^{-1} = \frac{1}{3} \begin{bmatrix} 1 & -1 \\ -1 & 4 \end{bmatrix}$$

La legge di controllo è:
$$u = -K_{fcc} x_{fcc} = -K_{fcc} T^{-1} x = -K x \implies K = K_{fcc} T^{-1}$$
Sostituendo i valori numerici:
$$K = \begin{bmatrix} 30 & 8 \end{bmatrix} \frac{1}{3} \begin{bmatrix} 1 & -1 \\ -1 & 4 \end{bmatrix} = \frac{1}{3} \begin{bmatrix} 30(1) + 8(-1) & 30(-1) + 8(4) \end{bmatrix} = \frac{1}{3} \begin{bmatrix} 22 & 2 \end{bmatrix} = \begin{bmatrix} \dfrac{22}{3} & \dfrac{2}{3} \end{bmatrix}$$
Il risultato coincide esattamente con il metodo diretto.
