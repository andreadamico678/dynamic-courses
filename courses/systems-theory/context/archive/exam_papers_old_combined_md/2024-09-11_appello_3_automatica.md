# Appello Automatica - Ing. Inf. A-L / M-Z (11/09/2024)

**Cognome e Nome a stampatello:** ________________________________________  
**Numero di Matricola:** ____________________

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \_\_\_\_$  
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \_\_\_\_$  
*(es. $a = 1 + 6/4 = 1 + 2 = 3$)*

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## ESERCIZI DI TEORIA DEI SISTEMI

### Esercizio 1-TS
Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da una massa $M$ che si muove su un piano verticale, soggetta all'azione resistente di uno smorzatore di costante $B$ e di una molla di costante elastica $K$. Il sistema è anche soggetto ad una forza esterna $f(t)$.  
Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa.

```latex
\begin{tikzpicture}[scale=0.9, >=latex, every node/.style={font=\small}]
    % Ceiling
    \fill[pattern=north east lines, pattern color=gray!70] (-1,3) rectangle (3,3.3);
    \draw[thick] (-1,3) -- (3,3);

    % Left connection (Damper B)
    \draw[thick] (0,3) -- (0,2.3);
    \draw[thick] (-0.35,2.3) rectangle (0.35,1.5);
    \draw[thick] (-0.35,1.9) -- (0.35,1.9);
    \draw[thick] (0,1.9) -- (0,1.1);
    \draw[thick] (0,1.1) -- (0,0.8);
    \node[left] at (-0.45,1.9) {$B$};

    % Right connection (Spring K)
    \draw[thick] (2,3) -- (2,2.4);
    \draw[thick, decorate, decoration={zigzag, segment length=8, amplitude=6}] (2,2.4) -- (2,1.2);
    \draw[thick] (2,1.2) -- (2,0.8);
    \node[right] at (2.4,1.8) {$K$};

    % Mass M
    \draw[thick, fill=white] (-0.8,-0.2) rectangle (2.8,0.8);
    \node[font=\large] at (1,0.3) {$M$};

    % External force f(t) pointing downwards
    \draw[->, double, double distance=2pt, very thick] (1,-0.2) -- (1,-1.1);
    \node[below] at (1,-1.15) {$f(t)$};
\end{tikzpicture}
```

---

### Esercizio 2-TS
Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$
A = \begin{bmatrix}
0 & 0 & -ab \\
1 & 0 & -(a+b+ab) \\
0 & 1 & -(1+a+b)
\end{bmatrix}; \quad
B = \begin{bmatrix} 2a \\ 2b \\ 1 \end{bmatrix}; \quad
C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}
$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

### Esercizio 3-TS
Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, progettare un controllore asintotico sullo stato che ponga i poli dominanti a $-a \pm ib$;
- determinare la risposta al gradino (nel dominio del tempo) del sistema controllato.

---

## ESERCIZI DI CONTROLLI AUTOMATICI

### Esercizio 1-CA
Si consideri il sistema descritto dalla seguente funzione di trasferimento:

$$P(s) = \frac{100a(s+a+1)}{s(s+a)^2}$$

Utilizzando la sintesi per tentativi, tramite i diagrammi di Bode, progettare un controllore che soddisfi le seguenti specifiche:
- errore a regime per ingressi a rampa: $e_\infty \le \frac{1}{10a}$
- sovraelongazione percentuale: $S\% \le 25\%$
- tempo di assestamento: $t_s$

In particolare, dopo aver tracciato i diagrammi di Bode del sistema compensato staticamente, si determinino:
- la pulsazione di attraversamento del sistema compensato staticamente. Il sistema con il solo compensatore statico è stabile a ciclo chiuso? Ha il margine di fase desiderato?
- Se è necessario un compensatore dinamico, si riportino sui diagrammi di Bode le reti compensatrici ed i risultati della compensazione.

---

### Esercizio 2-CA
Si consideri il sistema rappresentato dalla seguente funzione di trasferimento a ciclo aperto:

$$F(s) = \frac{K}{s(s+a+1)^2}$$

- Utilizzando il criterio di Nyquist, analizzare la stabilità del sistema ottenuto retroazionando $F(s)$ con retroazione unitaria, al variare di $K \in [-\infty, +\infty]$.

---

### Esercizio 3-CA
Si consideri il sistema dinamico descritto dalla seguente funzione di trasferimento:

$$F(s) = \frac{10a}{s(s+2b)}$$

Progettare un regolatore PID, utilizzando la sintesi analitica, che soddisfi le seguenti specifiche:
- errore a regime per ingressi a rampa: $e_r \le 0.1$
- sovraelongazione percentuale: $S\% \le 20\%$
- tempo di assestamento: $t_s \simeq \frac{a}{4}$

Dopo aver progettato il PID analogico, proporne anche una versione digitale.