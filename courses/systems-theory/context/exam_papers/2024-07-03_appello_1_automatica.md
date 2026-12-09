# I Appello Automatica - Ing. Inf. A-L / M-Z (03/07/2024)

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
Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da componenti le cui costanti sono indicate. Il sistema è anche soggetto ad una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa $m_2$.

```latex
\begin{tikzpicture}[scale=0.9, >=latex, every node/.style={font=\small}]
    % Ground and Left Wall
    \fill[pattern=north east lines, pattern color=gray!70] (-1.5,-0.3) rectangle (8,-0.6);
    \draw[thick] (-1.5,-0.3) -- (8,-0.3);
    \fill[pattern=north east lines, pattern color=gray!70] (-1.5,-0.3) rectangle (-1.2,2.5);
    \draw[thick] (-1.2,-0.3) -- (-1.2,2.5);

    % Mass 1
    \draw[thick, fill=cyan!15] (0.5,0) rectangle (2.5,1.5);
    \node at (1.5,0.75) {$m_1$};
    \draw[thick, fill=white] (0.8,-0.15) circle (0.15);
    \draw[thick, fill=white] (2.2,-0.15) circle (0.15);

    % Mass 2
    \draw[thick, fill=cyan!15] (5,0) rectangle (7,1.5);
    \node at (6,0.75) {$m_2$};
    \draw[thick, fill=white] (5.3,-0.15) circle (0.15);
    \draw[thick, fill=white] (6.7,-0.15) circle (0.15);

    % Damper B1 between Wall and Mass 1
    \draw[thick] (-1.2,0.75) -- (-0.6,0.75);
    \draw[thick] (-0.6,0.45) -- (-0.6,1.05);
    \draw[thick] (-0.6,0.45) -- (0,0.45);
    \draw[thick] (-0.6,1.05) -- (0,1.05);
    \draw[thick] (-0.2,0.55) -- (-0.2,0.95);
    \draw[thick] (-0.2,0.75) -- (0.5,0.75);
    \node[above] at (-0.3,1.05) {$B_1$};

    % Spring k between Mass 1 and Mass 2
    \draw[thick] (2.5,0.75) -- (3.1,0.75);
    \draw[thick, decorate, decoration={zigzag, segment length=6, amplitude=5}] (3.1,0.75) -- (4.4,0.75);
    \draw[thick] (4.4,0.75) -- (5,0.75);
    \node[below] at (3.75,0.45) {$k$};

    % External Force F(t) on m1
    \draw[->, very thick, blue!80!black] (2.5,1.1) -- (3.8,1.1) node[above, black] {$F(t)$};

    % Coordinates x1 and x2
    \draw[gray, thin] (1.5,1.5) -- (1.5,2.1);
    \draw[->, thick] (1.5,1.9) -- (2.3,1.9) node[above] {$x_1$};
    
    \draw[gray, thin] (6,1.5) -- (6,2.1);
    \draw[->, thick] (6,1.9) -- (6.8,1.9) node[above] {$x_2$};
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
B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad
C = \begin{bmatrix} 2a & 2b & 1 \end{bmatrix}
$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

### Esercizio 3-TS
Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, mediante retroazione dello stato, progettare una legge di controllo in modo da posizionare i poli dominanti del sistema a ciclo chiuso in $-a \pm ib$;
- determinare la risposta impulsiva (nel dominio del tempo) del sistema controllato.

---

## ESERCIZI DI CONTROLLI AUTOMATICI

### Esercizio 1-CA
Si consideri il sistema descritto dalla seguente funzione di trasferimento:

$$P(s) = \frac{100}{s(s + 10a)^2}$$

Utilizzando la sintesi per tentativi, tramite i diagrammi di Bode, progettare un controllore che soddisfi le seguenti specifiche:
- errore a regime per ingressi a rampa: $e_\infty \le \frac{0.01}{a}$
- sovraelongazione percentuale: $S\% \le 37\%$
- tempo di assestamento: $t_s \le 4\text{ s}$

In particolare, dopo aver tracciato i diagrammi di Bode del sistema compensato staticamente, si determinino:
- la pulsazione di attraversamento del sistema compensato staticamente. Il sistema con il solo compensatore statico è stabile a ciclo chiuso? Ha il margine di fase desiderato?
- Se è necessario un compensatore dinamico, si riportino sui diagrammi di Bode le reti compensatrici ed i risultati della compensazione.

---

### Esercizio 2-CA
Si consideri il sistema rappresentato dalla seguente funzione di trasferimento a ciclo aperto:

$$F(s) = \frac{K(s + a)}{s(s + a + 1)^2}$$

- Utilizzando il criterio di Nyquist, analizzare la stabilità del sistema ottenuto retroazionando $F(s)$ con retroazione unitaria, al variare di $K \in [-\infty, +\infty]$.

---

### Esercizio 3-CA
Si consideri il sistema dinamico descritto dalla seguente funzione di trasferimento:

$$F(s) = \frac{10a}{(s + 2a)(s + b)}$$

Progettare un regolatore PID, utilizzando la sintesi analitica, che soddisfi le seguenti specifiche:
- errore a regime per ingressi a rampa: $e_r < 0.1$
- sovraelongazione percentuale: $S\% \le 20\%$
- tempo di assestamento: $t_s \simeq \frac{a}{4}$

Dopo aver progettato il PID analogico, proporne anche una versione digitale.