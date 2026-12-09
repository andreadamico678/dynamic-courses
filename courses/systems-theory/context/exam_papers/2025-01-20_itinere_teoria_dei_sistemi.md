# Prova in Itinere di AUTOMATICA – Teoria dei Sistemi

**Corso di Laurea in Ingegneria Informatica – Canali A_L / M_Z**  
**Anno Accademico:** 2024 – 2025  
**Data:** 20 Gennaio 2025  
**Docenti:** Prof.ssa Salvina Gagliano / Docenti del Corso  

---

### Dati dello Studente
- **Cognome e Nome (in stampatello):** `[                                                            ]`
- **Numero di Matricola:** `[        ]`

#### Parametri di Personalizzazione del Compito
Il valore delle costanti $a$ e $b$ per lo svolgimento degli esercizi successivi è calcolato come segue:
- **$a$:** $1 + \text{resto intero della divisione tra il penultimo numero di matricola e } 4$: **$a = \underline{\quad}$**
- **$b$:** $1 + \text{resto intero della divisione tra l'ultimo numero di matricola e } 4$: **$b = \underline{\quad}$**

*Esempio:* $1 + \text{resto intero di } (6/4) = 1 + 2 = 3$.

> **Regolamento d'Aula:**  
> **Tempo:** 180 minuti.  
> **È vietato uscire dall'aula prima di aver consegnato.**  
> **È vietato l'utilizzo di libri o appunti, esclusi i grafici e le tabelle consegnate dal docente. I cellulari vanno tenuti spenti.**

---

## Esercizio 1: Risposta Libera, FdT e Risposta Impulsiva (Punti 8)

Si consideri il seguente sistema dinamico a tempo continuo descritto dalle seguenti matrici di stato in funzione del parametro $a$:

| Parametro | Matrice Dinamica $A$ | Vettore Ingresso $B$ | Vettore Uscita $C$ |
| :---: | :---: | :---: | :---: |
| **$a = 1$** | $$A = \begin{pmatrix} 0 & 2 \\ -5/2 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ 1/2 \end{pmatrix}$$ | $$C = \begin{pmatrix} 2 & 0 \end{pmatrix}$$ |
| **$a = 2$** | $$A = \begin{pmatrix} 0 & -1 \\ 5 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ -1 \end{pmatrix}$$ | $$C = \begin{pmatrix} 2 & 0 \end{pmatrix}$$ |
| **$a = 3$** | $$A = \begin{pmatrix} 0 & -1 \\ 5 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$$ | $$C = \begin{pmatrix} -2 & 0 \end{pmatrix}$$ |
| **$a = 4$** | $$A = \begin{pmatrix} 0 & 1 \\ -5 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ -1 \end{pmatrix}$$ | $$C = \begin{pmatrix} -2 & 0 \end{pmatrix}$$ |

Si richiede di determinare per il sistema corrispondente al proprio valore di $a$:
1. **Stabilità:** calcolo degli autovalori $\det(\lambda I - A) = 0$ e classificazione della stabilità interna (semplicemente stabile, asintoticamente stabile, instabile);
2. **Funzione di trasferimento:** $G(s) = C(sI - A)^{-1}B$;
3. **Evoluzione libera dello stato:** $x_l(t) = e^{At} x(0)$ a partire da condizioni iniziali unitarie:
   $$x(0) = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$
4. **Risposta all'impulso unitario:** $w(t) = C e^{At} B \cdot 1(t) = \mathcal{L}^{-1}\{G(s)\}$.

---

## Esercizio 2: Tracciamento Diagrammi di Bode (Punti 8)

Tracciare su carta semilogaritmica i **Diagrammi di Bode** (modulo in dB e fase in gradi) relativi alla Funzione di Trasferimento corrispondente al valore del parametro $a$ precedentemente calcolato:

| Parametro | Funzione di Trasferimento |
| :---: | :--- |
| **$a = 1$** | $$G_1(s) = 1000 \, \frac{s - 1}{s (s + 10)}$$ |
| **$a = 2$** | $$G_2(s) = \frac{s + 10}{s (s - 1)}$$ |
| **$a = 3$** | $$G_3(s) = 200 \, \frac{s - 2}{s (s + 20)}$$ |
| **$a = 4$** | $$G_4(s) = \frac{s + 1}{s (s - 5)}$$ |

*Caratteristiche salienti:* Presenza di poli o zeri a parte reale positiva (sistemi a fase non minima con contributi di fase ritardanti associati a zeri nel semipiano destro o poli instabili).

---

## Esercizio 3: Controllabilità, Stabilizzabilità e Decomposizione di Kalman (Punti 7)

Dato il sistema dinamico descritto dalle matrici di stato $A$, $B$, $C$ indicate, in corrispondenza del parametro $a$:

| Parametro | Matrice $A$ | Matrice $B$ | Matrice $C$ |
| :---: | :---: | :---: | :---: |
| **$a = 1$** | $$A = \begin{pmatrix} 0 & 1 & -1 \\ 1 & 0 & -1 \\ 0 & 0 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$$ | $$C = \begin{pmatrix} 1 & 1 & 1 \end{pmatrix}$$ |
| **$a = 2$** | $$A = \begin{pmatrix} 0 & -1 & 1 \\ -1 & 0 & -1 \\ 0 & 0 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ -1 \\ 0 \end{pmatrix}$$ | $$C = \begin{pmatrix} 1 & -1 & 1 \end{pmatrix}$$ |
| **$a = 3$** | $$A = \begin{pmatrix} 0 & -1 & -1 \\ -1 & 0 & 1 \\ 0 & 0 & -2 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$$ | $$C = \begin{pmatrix} -1 & 1 & 1 \end{pmatrix}$$ |
| **$a = 4$** | $$A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & -1 \end{pmatrix}$$ | $$B = \begin{pmatrix} 0 \\ -1 \\ 0 \end{pmatrix}$$ | $$C = \begin{pmatrix} -1 & -1 & -1 \end{pmatrix}$$ |

Si richiede di determinarne:
1. **Controllabilità:** calcolo della matrice di controllabilità $\mathcal{P} = \begin{bmatrix} B & AB & A^2B \end{bmatrix}$ e del suo rango $\operatorname{rank}(\mathcal{P})$;
2. **Stabilizzabilità:** verifica della stabilità asintotica dei modi non controllabili (autovalori associati al sottospazio non controllabile);
3. **Forma Canonica di Kalman per la controllabilità:** eventuale trasformazione di coordinate $x = T z$ che isola il sottosistema controllabile da quello non controllabile.

---

## Esercizio 4: Riduzione in Forma Minima dello Schema a Blocchi (Punti 5)

Ridurre in **Forma Minima** lo schema a blocchi corrispondente al valore del parametro $a$ precedentemente calcolato:

### Caso $a = 1, \, a = 3$

```
                   +----------------------------------[ C ]-----------------------------------+
                   |                                                                          | (+)
                   v                                                                          v
u(t) --->( + )--->( + )--->[ A ]---+--->[ B ]---+--->[ D ]--------------------------------->( + )---> y(t)
           ^        ^              |            |                                             ^         |
       (-) |    (-) |              |            +----->[ E ]----+                             |         |
           |        +--------------+----------------------------+                             |         |
           |                                                                                  |         |
           +------------------------------------[ F ]<----------------------------------------+---------+
```

#### Rappresentazione Vettoriale LaTeX (TikZ) - ($a = 1, a = 3$)
```latex
\begin{tikzpicture}[>=latex, scale=1.05, auto]
  \node (u) at (0,0) {$u(t)$};
  \node[circle, draw, inner sep=2pt] (s1) at (1.5,0) {};
  \node[circle, draw, inner sep=2pt] (s2) at (3.0,0) {};
  \node[draw, rectangle, minimum width=1cm, minimum height=0.7cm] (A) at (4.5,0) {$A$};
  \node[draw, rectangle, minimum width=1cm, minimum height=0.7cm] (B) at (6.8,0) {$B$};
  \node[draw, rectangle, minimum width=1cm, minimum height=0.7cm] (D) at (9.0,0) {$D$};
  \node[circle, draw, inner sep=2pt] (s3) at (10.5,0) {};
  \node (y) at (12.0,0) {$y(t)$};

  % Upper feedforward block C
  \node[draw, rectangle, minimum width=1cm, minimum height=0.7cm] (C) at (7.8,1.5) {$C$};
  % Lower feedback block E
  \node[draw, rectangle, minimum width=1cm, minimum height=0.7cm] (E) at (6.8,-1.2) {$E$};
  % Global feedback block F
  \node[draw, rectangle, minimum width=1cm, minimum height=0.7cm] (F) at (6.8,-2.4) {$F$};

  \draw[->] (u) -- node[above, very near end] {$+$} (s1);
  \draw[->] (s1) -- node[above, very near end] {$+$} (s2);
  \draw[->] (s2) -- (A);
  \draw[->] (A) -- (B);
  \draw[->] (B) -- (D);
  \draw[->] (D) -- node[above, very near end] {$+$} (s3);
  \draw[->] (s3) -- (y);

  % Feedforward to C
  \filldraw (5.6,0) circle (1.5pt);
  \draw[->] (5.6,0) |- (C);
  \draw[->] (C) -| node[above, very near end] {$+$} (s3);

  % Feedback E
  \filldraw (7.9,0) circle (1.5pt);
  \draw[->] (7.9,0) |- (E);
  \draw[->] (E) -| node[below, very near end] {$-$} (s2);

  % Global feedback F
  \filldraw (11.2,0) circle (1.5pt);
  \draw[->] (11.2,0) |- (F);
  \draw[->] (F) -| node[below, very near end] {$-$} (s1);
\end{tikzpicture}
```

```mermaid
graph LR
    U([u_t]) -->|+ | S1((+))
    S1 -->|+ | S2((+))
    S2 --> A[A]
    A --> B[B]
    A --> C[C]
    B --> D[D]
    B --> E[E]
    E -->|- | S2
    D -->|+ | S3((+))
    C -->|+ | S3
    S3 --> Y([y_t])
    Y --> F[F]
    F -->|- | S1
```

---

### Caso $a = 2, \, a = 4$

```
                   +------------------------+
                   |                        v (+)
u(t) --->( + )----+---->--->[ A ]--->( + )--->( + )--->[ B ]---+--->[ C ]--->[ D ]--->( + )--->( + )---> y(t)
           ^                         ^                         |                        ^        ^         |
       (-) |                     (+) |                         +------------------------+    (+) |         |
           |                         +<----[ E ]<--------------------------------------------+   |         |
           |                                                                                     |         |
           +-----------------------------------[ F ]<--------------------------------------------+---------+
```

#### Rappresentazione Vettoriale LaTeX (TikZ) - ($a = 2, a = 4$)
```latex
\begin{tikzpicture}[>=latex, scale=1.05, auto]
  \node (u) at (0,0) {$u(t)$};
  \node[circle, draw, inner sep=2pt] (s1) at (1.4,0) {};
  \node[draw, rectangle, minimum width=0.9cm, minimum height=0.6cm] (A) at (3.0,0) {$A$};
  \node[circle, draw, inner sep=2pt] (s2a) at (4.3,0) {};
  \node[circle, draw, inner sep=2pt] (s2b) at (5.3,0) {};
  \node[draw, rectangle, minimum width=0.9cm, minimum height=0.6cm] (B) at (6.7,0) {$B$};
  \node[draw, rectangle, minimum width=0.9cm, minimum height=0.6cm] (C) at (8.8,0) {$C$};
  \node[draw, rectangle, minimum width=0.9cm, minimum height=0.6cm] (D) at (10.4,0) {$D$};
  \node[circle, draw, inner sep=2pt] (s3a) at (11.8,0) {};
  \node[circle, draw, inner sep=2pt] (s3b) at (12.8,0) {};
  \node (y) at (13.8,0) {$y(t)$};

  % Feedback block E
  \node[draw, rectangle, minimum width=0.9cm, minimum height=0.6cm] (E) at (7.8,-1.2) {$E$};
  % Global feedback block F
  \node[draw, rectangle, minimum width=0.9cm, minimum height=0.6cm] (F) at (6.7,-2.4) {$F$};

  \draw[->] (u) -- node[above, very near end] {$+$} (s1);
  \draw[->] (s1) -- (A);
  \draw[->] (A) -- node[above, very near end] {$+$} (s2a);
  \draw[->] (s2a) -- node[above, very near end] {$+$} (s2b);
  \draw[->] (s2b) -- (B);
  \draw[->] (B) -- (C);
  \draw[->] (C) -- (D);
  \draw[->] (D) -- node[above, very near end] {$+$} (s3a);
  \draw[->] (s3a) -- node[above, very near end] {$+$} (s3b);
  \draw[->] (s3b) -- (y);

  % Feedforward over A: from between s1 and A to s2b
  \filldraw (2.1,0) circle (1.5pt);
  \draw[->] (2.1,0) -- (2.1,1.3) -- (5.3,1.3) -- node[above, very near end] {$+$} (s2b);

  % Feedforward over C and D: from after B to s3b
  \filldraw (7.6,0) circle (1.5pt);
  \draw[->] (7.6,0) -- (7.6,1.3) -- (12.8,1.3) -- node[above, very near end] {$+$} (s3b);

  % Feedback E: from after D (before s3a) to s2a
  \filldraw (11.1,0) circle (1.5pt);
  \draw[->] (11.1,0) |- (E);
  \draw[->] (E) -| node[below, very near end] {$+$} (s2a);

  % Global feedback F: from after s3b to s1
  \filldraw (13.3,0) circle (1.5pt);
  \draw[->] (13.3,0) |- (F);
  \draw[->] (F) -| node[below, very near end] {$-$} (s1);
\end{tikzpicture}
```

```mermaid
graph LR
    U([u_t]) -->|+ | S1((+))
    S1 --> A[A]
    S1 -->|+ | S2B((+))
    A -->|+ | S2A((+))
    S2A -->|+ | S2B
    S2B --> B[B]
    B --> C[C]
    B -->|+ | S3B((+))
    C --> D[D]
    D --> E[E]
    D -->|+ | S3A((+))
    E -->|+ | S2A
    S3A -->|+ | S3B
    S3B --> Y([y_t])
    Y --> F[F]
    F -->|- | S1
```

---

## Esercizio 5: Domanda di Laboratorio (Punti 2)

Si descriva l'esercitazione / l'esperienza di laboratorio (obiettivi, modelli dinamici analizzati in ambiente MATLAB/Simulink, script di simulazione, calcolo delle risposte temporali e frequenziali, confronto tra modello teorico e risposta simulata).

---

### Note Importanti per la Consegna

> - Assieme al presente testo, vanno consegnati, **numerati ad uno ad uno nella giusta sequenza, ordinati e tutti firmati**, solo i fogli di **BELLA COPIA**, indicando qual è l'**ULTIMA PAGINA**.
> - Non verranno presi in considerazione per la correzione, svolgimenti eccessivamente disordinati e di difficile lettura.
> - Si autorizza il docente all'eventuale pubblicazione dei risultati valutativi della correzione della prova su "Studium", o sul sito del D.I.E.E.I., riportando il proprio numero di matricola come identificativo della prova scritta.

- **Cognome:** __________________________________
- **Nome:** __________________________________
- **N° Matricola:** __________________________________