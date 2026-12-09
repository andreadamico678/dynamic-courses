# Esercizio: Antitrasformate con Frazioni Improprie, Completamento del Quadrato e Modi Complessi Coniugati

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO OBBLIGATORIO]`  
*(La comparsa dell'impulso $\delta(t)$ nella parte intera di $W(s)$ quando grado num = grado den, e il completamento del quadrato per poli complessi coniugati, compaiono sistematicamente nei compiti scritti d'esame).*

**Fonti:** `07.md` (pp. 12–16), `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf`

---

## Esercizio 1.10: Tre casi avanzati di antitrasformata

### Testo
Calcolare l'antitrasformata di Laplace delle seguenti tre funzioni di variabile complessa $s$:
1. $F_1(s) = \dfrac{s+2}{s+4}$
2. $F_2(s) = \dfrac{s^2 + s + 9}{(s+1)^2 + 9}$
3. $F_3(s) = \dfrac{s^3 + s + 1}{s^3 + 1}$

---

### Risoluzione

#### Caso 1: $F_1(s) = \frac{s+2}{s+4}$
Poiché numeratore e denominatore hanno grado uguale ($n = m = 1$), la frazione è impropria. Eseguiamo la divisione polinomiale:
$$F_1(s) = \frac{(s+4) - 2}{s+4} = 1 - \frac{2}{s+4}$$

Antitrasformando termine a termine (ricordando che $\mathcal{L}^{-1}\{1\} = \delta(t)$):
$$f_1(t) = \delta(t) - 2e^{-4t}u(t)$$

---

#### Caso 2: $F_2(s) = \frac{s^2+s+9}{(s+1)^2+9}$
Sviluppiamo il denominatore:
$$D(s) = (s+1)^2 + 9 = s^2 + 2s + 10$$

Essendo una frazione impropria ($n = m = 2$), dividiamo il numeratore per il denominatore:
$$\begin{array}{r|l}
s^2 + s + 9 & s^2 + 2s + 10 \\
\cline{2-2}
-s^2 - 2s - 10 & 1 \\
\hline
-s - 1 & 
\end{array} \implies s^2 + s + 9 = 1 \cdot (s^2 + 2s + 10) - (s+1)$$

Quindi:
$$F_2(s) = 1 - \frac{s+1}{(s+1)^2 + 9} = 1 - \frac{s+1}{(s+1)^2 + 3^2}$$

Ricordando la trasformata notevole del coseno smorzato:
$$\mathcal{L}\{e^{-at}\cos(\omega t)u(t)\} = \frac{s+a}{(s+a)^2 + \omega^2}$$

con $a = 1$ e $\omega = 3$, otteniamo direttamente:
$$f_2(t) = \delta(t) - e^{-t}\cos(3t)\,u(t)$$

---

#### Caso 3: $F_3(s) = \frac{s^3+s+1}{s^3+1}$
Anche in questo caso numeratore e denominatore hanno grado uguale ($n = m = 3$). Effettuiamo la divisione polinomiale:
$$\frac{s^3 + s + 1}{s^3 + 1} = 1 + \frac{s}{s^3 + 1}$$

Scomponiamo la somma di cubi $s^3 + 1 = (s+1)(s^2 - s + 1)$:
$$\tilde{F}_3(s) = \frac{s}{(s+1)(s^2 - s + 1)}$$

Per il termine quadratico irriducibile nel campo reale ($s^2 - s + 1$), operiamo il **completamento del quadrato**:
$$s^2 - s + 1 = \left(s - \frac{1}{2}\right)^2 + \frac{3}{4} = \left(s - \frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2$$

Impostiamo la decomposizione in fratti semplici:
$$\frac{s}{(s+1)(s^2 - s + 1)} = \frac{A}{s+1} + \frac{Bs + C}{s^2 - s + 1} = \frac{A(s^2 - s + 1) + (Bs + C)(s+1)}{(s+1)(s^2 - s + 1)}$$
$$= \frac{(A+B)s^2 + (-A+B+C)s + (A+C)}{(s+1)(s^2 - s + 1)}$$

Uguagliando i coefficienti al numeratore $s$:
$$\begin{cases}
A + B = 0 \\
-A + B + C = 1 \\
A + C = 0
\end{cases} \implies \begin{cases}
B = -A \\
C = -A \\
-A - A - A = 1 \implies A = -\dfrac{1}{3}, \quad B = \dfrac{1}{3}, \quad C = \dfrac{1}{3}
\end{cases}$$

Riscriviamo il termine quadratico spezzandolo nella forma canonica $(s-\alpha)$ e $\omega$:
$$\begin{aligned}
\frac{Bs + C}{s^2 - s + 1} &= \frac{1}{3}\frac{s+1}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2} \\
&= \frac{1}{3}\frac{\left(s-\frac{1}{2}\right) + \frac{3}{2}}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2} \\
&= \frac{1}{3}\frac{s-\frac{1}{2}}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2} + \frac{1}{2}\frac{1}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2} \\
&= \frac{1}{3}\frac{s-\frac{1}{2}}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2} + \frac{1}{\sqrt{3}}\frac{\frac{\sqrt{3}}{2}}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2}
\end{aligned}$$

Antitrasformando termine a termine con $\alpha = \frac{1}{2}$ e $\omega = \frac{\sqrt{3}}{2}$:
- $\mathcal{L}^{-1}\left\{-\frac{1}{3}\frac{1}{s+1}\right\} = -\frac{1}{3}e^{-t}u(t)$
- $\mathcal{L}^{-1}\left\{\frac{1}{3}\frac{s-\frac{1}{2}}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2}\right\} = \frac{1}{3}e^{\frac{1}{2}t}\cos\left(\frac{\sqrt{3}}{2}t\right)u(t)$
- $\mathcal{L}^{-1}\left\{\frac{\sqrt{3}}{3}\frac{\frac{\sqrt{3}}{2}}{\left(s-\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2}\right\} = \frac{\sqrt{3}}{3}e^{\frac{1}{2}t}\sin\left(\frac{\sqrt{3}}{2}t\right)u(t)$

Ricongiungendo con l'impulso unitario generato dalla parte intera $1$:
$$f_3(t) = \delta(t) + \left(-\frac{1}{3}e^{-t} + \frac{1}{3}e^{\frac{1}{2}t}\cos\left(\frac{\sqrt{3}}{2}t\right) + \frac{\sqrt{3}}{3}e^{\frac{1}{2}t}\sin\left(\frac{\sqrt{3}}{2}t\right)\right) u(t)$$
