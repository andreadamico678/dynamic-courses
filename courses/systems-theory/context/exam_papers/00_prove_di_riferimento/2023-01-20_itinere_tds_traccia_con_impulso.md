# Prova Intermedia Teoria dei Sistemi — Traccia con Impulso (20/01/2023)

- **Data:** 2023-01-20
- **Categoria:** Prova di Riferimento (In Itinere — traccia con risposta all'impulso)
- **Canali:** Ing. Inf. A-L e M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/00 Prove di riferimento/2023-01-20 Itinere TdS - traccia con impulso.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

---

## Esercizio 1 (Punti 5)

Si calcoli la funzione di trasferimento da $I$ a $U$ per il sistema descritto dal seguente schema a blocchi a scelta del docente:

- **Schema a)** e **Schema b)** con blocchi $G_1, G_2, G_3, G_4, G_5, H_1, H_2$ (e $H_3$ nello schema b).
> *[Schemi grafici originali con tutti i segni di sommatori e nodi di prelievo: consultare la foto archiviata `2023-01-20 Itinere TdS - traccia con impulso.jpg`.]*

---

## Esercizio 2 (Punti 10)

Data la seguente funzione di trasferimento tracciare i diagrammi di Bode di modulo e fase e calcolare la risposta all'impulso.

$$F(s) = \frac{(s + a)}{s^2(s + 3a)}$$

---

## Esercizio 3 (Punti 7)

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ a & -b & 0 \\ a+1 & a & -b \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad C = [0\ b\ 0]$$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.

---

## Esercizio 4 (Punti 8)

Dato il sistema di cui all'esercizio 3:

- Progettare, se esistono le condizioni, un regolatore lineare sullo stato in modo da allocare gli autovalori arbitrariamente, nella posizione che il candidato ritiene più opportuna.
