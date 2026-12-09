# Esercizio: Antitrasformata di Laplace tramite Scomposizione in Fratti Semplici e Regola di Ruffini

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO OBBLIGATORIO]`  
*(Tecnica indispensabile per il calcolo dell'evoluzione libera $x_\ell(t) = \mathcal{L}^{-1}\{(sI-A)^{-1}\}x(0)$ e della risposta impulsiva $h(t) = \mathcal{L}^{-1}\{W(s)\}$ nel Problema 1 del compito scritto).*

**Fonti:** `07.md` (pp. 9–10), `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf`

---

## Esercizio 1.8: Antitrasformata tramite scomposizione in fratti semplici e metodo di Ruffini

### Testo
Determinare la funzione temporale $f(t)$ per $t \ge 0$ avente come trasformata di Laplace:
$$F(s) = \frac{s+1}{s^3 + 15s^2 + 74s + 120}$$

---

### Risoluzione

#### 1. Fattorizzazione del denominatore di terzo grado
Cerchiamo le radici del polinomio monico $D(s) = s^3 + 15s^2 + 74s + 120$ tra i divisori interi del termine noto $120$:
$$\text{Divisori: } \pm 1, \pm 2, \pm 3, \pm 4, \pm 5, \pm 6, \dots$$

Valutiamo:
- $D(-1) = -1 + 15 - 74 + 120 = 60 \neq 0$
- $D(-4) = (-4)^3 + 15(-4)^2 + 74(-4) + 120 = -64 + 240 - 296 + 120 = 0$

Poiché $s = -4$ è radice, applichiamo la **regola di Ruffini**:
$$\begin{array}{r|rrr|r}
 & 1 & 15 & 74 & 120 \\
-4 & & -4 & -44 & -120 \\
\hline
 & 1 & 11 & 30 & 0
\end{array}$$

Il polinomio quoziente è:
$$Q(s) = s^2 + 11s + 30 = (s+5)(s+6)$$

I tre poli del sistema sono reali, distinti e tutti a parte reale negativa:
$$p_1 = -4, \quad p_2 = -5, \quad p_3 = -6$$
Dunque:
$$F(s) = \frac{s+1}{(s+4)(s+5)(s+6)}$$

#### 2. Espansione in fratti semplici e calcolo dei residui
Impostiamo la scomposizione per poli semplici:
$$F(s) = \frac{A}{s+6} + \frac{B}{s+5} + \frac{C}{s+4}$$

Calcoliamo i coefficienti tramite il **teorema dei residui di Heaviside**:
$$A = \lim_{s \to -6} (s+6)F(s) = \left.\frac{s+1}{(s+4)(s+5)}\right|_{s=-6} = \frac{-5}{(-2)(-1)} = -\frac{5}{2}$$
$$B = \lim_{s \to -5} (s+5)F(s) = \left.\frac{s+1}{(s+4)(s+6)}\right|_{s=-5} = \frac{-4}{(-1)(1)} = 4$$
$$C = \lim_{s \to -4} (s+4)F(s) = \left.\frac{s+1}{(s+5)(s+6)}\right|_{s=-4} = \frac{-3}{(1)(2)} = -\frac{3}{2}$$

Pertanto:
$$F(s) = -\frac{5}{2}\frac{1}{s+6} + \frac{4}{s+5} - \frac{3}{2}\frac{1}{s+4}$$

#### 3. Antitrasformazione temporale
Ricordando che $\mathcal{L}^{-1}\left\{\frac{1}{s-p}\right\} = e^{pt}u(t)$:
$$f(t) = \mathcal{L}^{-1}\{F(s)\} = \left(-\frac{5}{2}e^{-6t} + 4e^{-5t} - \frac{3}{2}e^{-4t}\right) u(t)$$
