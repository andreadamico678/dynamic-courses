# Esercizio: Trasformata di Laplace con Traslazione Temporale e Derivazione Complessa

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
**Fonti:** `07.md` (pp. 1–2), `slides/2025_12_19_Esercizi_proposti.pdf`

---

## Esercizio 1.5: Trasformata con traslazione temporale e derivazione complessa

### Testo
Calcolare la trasformata di Laplace del segnale:
$$f(t) = t^2 e^{-t} \sin(2t)\,u(t) + t e^t\, u(t-1)$$

---

### Risoluzione
Scomponiamo la funzione in due componenti distinte per linearità:
$$f(t) = f_1(t) + f_2(t)$$
dove:
- $f_1(t) = t^2 e^{-t}\sin(2t)\,u(t) = t^2 g_1(t)$, con $g_1(t) = e^{-t}\sin(2t)\,u(t)$
- $f_2(t) = t e^t\,u(t-1)$

#### 1. Trasformata di $f_1(t)$
Ricordando che:
$$G_1(s) = \mathcal{L}\{e^{-t}\sin(2t)\,u(t)\} = \frac{2}{(s+1)^2 + 4}$$

e applicando la proprietà di moltiplicazione per $t^n$ nel tempo (derivata $n$-esima nel dominio complesso):
$$\mathcal{L}\{t^2 g_1(t)\} = (-1)^2 \frac{d^2}{ds^2} G_1(s) = \frac{d^2}{ds^2}\left[\frac{2}{(s+1)^2 + 4}\right]$$

Calcoliamo la derivata prima:
$$\frac{d}{ds}\left[\frac{2}{(s+1)^2 + 4}\right] = -\frac{2 \cdot 2(s+1)}{\left[(s+1)^2 + 4\right]^2} = -\frac{4(s+1)}{\left[(s+1)^2 + 4\right]^2}$$

Calcoliamo la derivata seconda:
$$\begin{aligned}
\frac{d}{ds}\left[-\frac{4(s+1)}{\left[(s+1)^2 + 4\right]^2}\right] &= -4 \cdot \frac{1 \cdot \left[(s+1)^2 + 4\right]^2 - (s+1) \cdot 2\left[(s+1)^2 + 4\right] \cdot 2(s+1)}{\left[(s+1)^2 + 4\right]^4} \\
&= -4 \cdot \frac{\left[(s+1)^2 + 4\right] - 4(s+1)^2}{\left[(s+1)^2 + 4\right]^3} \\
&= -4 \cdot \frac{4 - 3(s+1)^2}{\left[(s+1)^2 + 4\right]^3} = \frac{12(s+1)^2 - 16}{\left[(s+1)^2 + 4\right]^3}
\end{aligned}$$

Quindi:
$$F_1(s) = \frac{12(s+1)^2 - 16}{\left[(s+1)^2 + 4\right]^3}$$

#### 2. Trasformata di $f_2(t)$
Riscriviamo $f_2(t) = t e^t u(t-1)$ allineando la base dei tempi sul ritardo $t-1$:
$$t = (t - 1) + 1, \quad e^t = e \cdot e^{t-1}$$
$$f_2(t) = e \cdot \left[(t - 1) + 1\right] e^{t-1} u(t-1) = e(t-1)e^{t-1}u(t-1) + e\cdot e^{t-1}u(t-1)$$

Applicando il teorema del ritardo temporale $\mathcal{L}\{h(t-1)u(t-1)\} = e^{-s} \mathcal{L}\{h(t)u(t)\}$:
- $\mathcal{L}\{e^{t}u(t)\} = \frac{1}{s-1}$
- $\mathcal{L}\{t e^t u(t)\} = \frac{1}{(s-1)^2}$

Otteniamo direttamente:
$$F_2(s) = e \cdot e^{-s} \left[\frac{1}{(s-1)^2} + \frac{1}{s-1}\right] = e \cdot e^{-s} \frac{1 + (s-1)}{(s-1)^2} = \frac{s \cdot e^{-(s-1)}}{(s-1)^2}$$

#### 3. Risultato complessivo
Sommando per linearità:
$$F(s) = F_1(s) + F_2(s) = \frac{12(s+1)^2 - 16}{\left[(s+1)^2 + 4\right]^3} + \frac{s \cdot e^{-(s-1)}}{(s-1)^2}$$
