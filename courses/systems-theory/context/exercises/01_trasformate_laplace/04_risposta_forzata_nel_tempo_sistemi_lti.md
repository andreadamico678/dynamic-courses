# Esercizio: Risposta Forzata nel Dominio del Tempo di Sistemi LTI

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
**Fonti:** `07.md` (pp. 7–8), `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf`

---

## Esercizio 1.7: Risposta forzata nel dominio del tempo di un sistema LTI

### Testo
Si consideri il sistema lineare e stazionario a riposo caratterizzato dalla seguente funzione di trasferimento:
$$W(s) = \frac{1}{s^2 + 4}$$

Calcolare l'andamento temporale dell'uscita forzata $y(t)$ per $t \ge 0$ considerando, separatamente, i due seguenti segnali di ingresso:
1. Ingresso sinusoidale: $u_1(t) = 3\sin(3t)\,u(t)$
2. Ingresso esponenziale: $u_2(t) = e^{-t}\,u(t)$

#### Rappresentazione a Blocchi Vettoriale LaTeX (TikZ)
```latex
\begin{tikzpicture}[>=latex, auto, node distance=2.5cm]
  \node [coordinate] (input) {};
  \node [draw, thick, rectangle, minimum height=1.2cm, minimum width=2.4cm, right of=input, fill=blue!5] (system) {$W(s) = \dfrac{1}{s^2+4}$};
  \node [coordinate, right of=system, node distance=2.5cm] (output) {};

  \draw [->, thick] (input) -- node[above] {$u(t)$} (system);
  \draw [->, thick] (system) -- node[above] {$y(t)$} (output);
\end{tikzpicture}
```

---

### Risoluzione

#### Caso 1: Ingresso sinusoidale $u_1(t) = 3\sin(3t)\,u(t)$

##### 1.1 Trasformata di Laplace di ingresso e uscita
Trasformando l'ingresso armonico:
$$U_1(s) = \mathcal{L}\{3\sin(3t)\} = 3 \cdot \frac{3}{s^2 + 3^2} = \frac{9}{s^2 + 9}$$

Nel dominio della variabile complessa $s$, la risposta forzata vale:
$$Y_1(s) = W(s) U_1(s) = \frac{1}{s^2 + 4} \cdot \frac{9}{s^2 + 9} = \frac{9}{(s^2 + 9)(s^2 + 4)}$$

##### 1.2 Scomposizione in fratti semplici
Poiché il denominatore presenta due coppie di radici complesse coniugate pure ($s = \pm j3$ e $s = \pm j2$), impostiamo l'espansione:
$$Y_1(s) = \frac{As + B}{s^2 + 9} + \frac{Cs + D}{s^2 + 4} = \frac{(As+B)(s^2+4) + (Cs+D)(s^2+9)}{(s^2+9)(s^2+4)}$$

Sviluppando il numeratore:
$$(A+C)s^3 + (B+D)s^2 + (4A+9C)s + (4B+9D) = 9$$

Uguagliando i coefficienti delle stesse potenze di $s$:
$$\begin{cases}
A + C = 0 \\
B + D = 0 \\
4A + 9C = 0 \\
4B + 9D = 9
\end{cases} \implies \begin{cases}
A = 0 \\
C = 0 \\
B = -D \\
-4D + 9D = 9 \implies 5D = 9 \implies D = \dfrac{9}{5}, \quad B = -\dfrac{9}{5}
\end{cases}$$

Riscriviamo $Y_1(s)$:
$$Y_1(s) = -\frac{9}{5}\frac{1}{s^2 + 9} + \frac{9}{5}\frac{1}{s^2 + 4} = -\frac{3}{5}\cdot\frac{3}{s^2 + 3^2} + \frac{9}{10}\cdot\frac{2}{s^2 + 2^2}$$

##### 1.3 Antitrasformazione temporale
Applicando l'antitrasformata immediata $\mathcal{L}^{-1}\left\{\frac{\omega}{s^2+\omega^2}\right\} = \sin(\omega t)$:
$$y_1(t) = \mathcal{L}^{-1}\{Y_1(s)\} = \left(-\frac{3}{5}\sin(3t) + \frac{9}{10}\sin(2t)\right) u(t)$$

---

#### Caso 2: Ingresso esponenziale $u_2(t) = e^{-t}\,u(t)$

##### 2.1 Trasformata di Laplace di ingresso e uscita
Trasformando l'esponenziale reale:
$$U_2(s) = \mathcal{L}\{e^{-t}u(t)\} = \frac{1}{s + 1}$$

La risposta forzata nel dominio di Laplace risulta:
$$Y_2(s) = W(s) U_2(s) = \frac{1}{(s^2 + 4)(s + 1)}$$

##### 2.2 Scomposizione in fratti semplici
Il denominatore presenta un polo reale semplice in $s = -1$ e una coppia di poli complessi coniugati in $s = \pm j2$:
$$Y_2(s) = \frac{A}{s + 1} + \frac{Bs + C}{s^2 + 4}$$

Calcoliamo il residuo $A$ associato al polo reale $s = -1$:
$$A = \lim_{s \to -1} (s + 1) Y_2(s) = \left.\frac{1}{s^2 + 4}\right|_{s = -1} = \frac{1}{(-1)^2 + 4} = \frac{1}{5}$$

Per ricavare i coefficienti $B$ e $C$, sommiamo le frazioni a comune denominatore:
$$\frac{\frac{1}{5}(s^2 + 4) + (Bs + C)(s + 1)}{(s + 1)(s^2 + 4)} = \frac{\left(B + \frac{1}{5}\right)s^2 + (B + C)s + \left(C + \frac{4}{5}\right)}{(s + 1)(s^2 + 4)} = \frac{1}{(s + 1)(s^2 + 4)}$$

Uguagliando i coefficienti:
$$\begin{cases}
B + \dfrac{1}{5} = 0 \implies B = -\dfrac{1}{5} \\[6pt]
B + C = 0 \implies C = -B = \dfrac{1}{5} \\[6pt]
C + \dfrac{4}{5} = \dfrac{1}{5} + \dfrac{4}{5} = 1 \quad \text{(identità verificata)}
\end{cases}$$

Riscriviamo il termine quadratico evidenziando le forme canoniche per il coseno e il seno:
$$\frac{Bs + C}{s^2 + 4} = \frac{-\frac{1}{5}s + \frac{1}{5}}{s^2 + 4} = -\frac{1}{5}\frac{s}{s^2 + 2^2} + \frac{1}{10}\frac{2}{s^2 + 2^2}$$

Dunque:
$$Y_2(s) = \frac{1}{5}\frac{1}{s + 1} - \frac{1}{5}\frac{s}{s^2 + 2^2} + \frac{1}{10}\frac{2}{s^2 + 2^2}$$

##### 2.3 Antitrasformazione temporale
Applicando la linearità dell'operatore $\mathcal{L}^{-1}$:
$$y_2(t) = \mathcal{L}^{-1}\{Y_2(s)\} = \left(\frac{1}{5}e^{-t} - \frac{1}{5}\cos(2t) + \frac{1}{10}\sin(2t)\right) u(t)$$
