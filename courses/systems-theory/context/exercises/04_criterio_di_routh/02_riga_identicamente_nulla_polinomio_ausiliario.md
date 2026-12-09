# Esercizio: Criterio di Routh - Caso Singolare della Riga Identicamente Nulla (Polinomio Ausiliario $Q(s)$)

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
*(Rileva la presenza di poli a simmetria polare o coppie complesse sull'asse immaginario $\pm j\omega$).*

**Fonti:** `slides/2025_12_16_Criterio_Routh.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 21–23)

---

## Esercizio 4.3: Riga Nulla e Polinomio Ausiliario

### Testo
Studiare la stabilità del polinomio caratteristico di $6^\circ$ grado:
$$p(s) = s^6 + s^5 - 2s^4 - 3s^3 - 7s^2 - 4s - 4$$

---

### Risoluzione

#### 1. Inizio della Tabella di Routh
$$\begin{array}{c|cccc}
s^6 & 1 & -2 & -7 & -4 \\
s^5 & 1 & -3 & -4 & 0
\end{array}$$

Calcoliamo la riga $s^4$:
- $b_1 = -\frac{1 \cdot (-3) - 1 \cdot (-2)}{1} = -\frac{-3 + 2}{1} = +1$
- $b_2 = -\frac{1 \cdot (-4) - 1 \cdot (-7)}{1} = -\frac{-4 + 7}{1} = -3$
- $b_3 = -\frac{1 \cdot 0 - 1 \cdot (-4)}{1} = -4$

La riga $s^4$ è: $[1, \quad -3, \quad -4, \quad 0]$.

Calcoliamo la riga $s^3$:
- $c_1 = -\frac{1 \cdot (-3) - 1 \cdot (-3)}{1} = 0$
- $c_2 = -\frac{1 \cdot (-4) - 1 \cdot (-4)}{1} = 0$
- $c_3 = 0$

La riga $s^3$ risulta **completamente nulla**: $[0, \quad 0, \quad 0, \quad 0]$.

#### 2. Costruzione del Polinomio Ausiliario $Q(s)$
La riga nulla indica simmetria delle radici rispetto all'origine (presenza di poli sull'asse immaginario o coppie a simmetria polare).  
Prendiamo la riga precedente ($s^4$):
$$Q(s) = s^4 - 3s^2 - 4$$

Calcoliamo la derivata prima $\frac{dQ(s)}{ds}$:
$$Q'(s) = 4s^3 - 6s$$

Sostituiamo i coefficienti di $Q'(s)$ nella riga nulla $s^3$:
$$\text{Nuova riga } s^3: \quad [4, \quad -6, \quad 0, \quad 0]$$

#### 3. Completamento della Tabella
$$\begin{array}{c|cccc}
s^6 & 1 & -2 & -7 & -4 \\
s^5 & 1 & -3 & -4 & 0 \\
s^4 & 1 & -3 & -4 & 0 \\
s^3 & 4 & -6 & 0 & 0 \\
s^2 & d_1 & d_2 & 0 & \\
s^1 & e_1 & 0 & & \\
s^0 & f_1 & & &
\end{array}$$

Calcolo dei coefficienti successivi:
- **Riga $s^2$:**
  $$d_1 = -\frac{4 \cdot (-3) - 1 \cdot (-6)}{4} = \frac{6}{4} = \frac{3}{2}, \quad d_2 = -4$$
- **Riga $s^1$:**
  $$e_1 = -\frac{\frac{3}{2}(-6) - 4(-4)}{\frac{3}{2}} = -\frac{-9 + 16}{\frac{3}{2}} = -\frac{14}{3}$$
- **Riga $s^0$:**
  $$f_1 = -4$$

#### 4. Analisi delle Radici
Le radici del polinomio ausiliario $Q(s) = s^4 - 3s^2 - 4 = 0$ valgono:
$$(s^2 - 4)(s^2 + 1) = 0 \implies s^2 = 4 \implies s = \pm 2; \quad s^2 = -1 \implies s = \pm j$$
La radice $s = +2$ è reale positiva, e $s = \pm j$ sono sull'asse immaginario.  
**Conclusione:** **Il sistema è nettamente instabile**.
