# Esercizio: Trasformate di Laplace di Segnali Canonici e Integrali Temporali

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
**Fonti:** `slides/2025_12_19_Esercizi_proposti.pdf` (p. 1)

---

## Esercizio 1.1: Trasformata di segnale polinomiale ed esponenziale

### Testo
Calcolare la trasformata secondo Laplace del segnale:
$$r(t) = 4t^2 - 3\cos(2t) + 5e^{-t}, \quad t \ge 0$$

### Risoluzione
Ricordando la trasformata notevole canonica:
$$\mathcal{L}\{t^n e^{-at}\} = \frac{n!}{(s+a)^{n+1}}$$

e sfruttando la linearità dell'operatore di Laplace $\mathcal{L}$:
$$\mathcal{L}\{r(t)\} = 4\mathcal{L}\{t^2\} - 3\mathcal{L}\{\cos(2t)\} + 5\mathcal{L}\{e^{-t}\}$$

Applicando le trasformate fondamentali:
- $\mathcal{L}\{t^2\} = \frac{2!}{s^3} = \frac{2}{s^3}$
- $\mathcal{L}\{\cos(2t)\} = \frac{s}{s^2 + 2^2} = \frac{s}{s^2 + 4}$
- $\mathcal{L}\{e^{-t}\} = \frac{1}{s+1}$

Si ottiene:
$$R(s) = 4 \cdot \frac{2}{s^3} - 3 \cdot \frac{s}{s^2 + 4} + 5 \cdot \frac{1}{s+1} = \frac{8}{s^3} - \frac{3s}{s^2 + 4} + \frac{5}{s+1}$$

---

## Esercizio 1.2: Trasformata di un integrale temporale

### Testo
Calcolare la trasformata secondo Laplace del segnale:
$$r(t) = \int_0^t \sin(2\tau)\, d\tau$$

### Risoluzione
In base al **teorema dell'integrazione nel tempo**:
$$\mathcal{L}\left\{\int_0^t h(\tau)\, d\tau\right\} = \frac{1}{s} \mathcal{L}\{h(t)\}$$

Poiché:
$$\mathcal{L}\{\sin(2t)\} = \frac{2}{s^2 + 2^2} = \frac{2}{s^2 + 4}$$

Risulta direttamente:
$$R(s) = \frac{1}{s} \cdot \frac{2}{s^2 + 4} = \frac{2}{s(s^2 + 4)}$$
