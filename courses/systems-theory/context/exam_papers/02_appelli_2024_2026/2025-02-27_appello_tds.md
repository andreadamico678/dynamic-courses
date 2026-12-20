# Appello Automatica — Teoria dei Sistemi (27/02/2025)

- **Data:** 2025-02-27
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-02-27 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema dinamico costituito da una massa che si muove in un piano verticale sotto l'azione della forza peso e della forza esterna $f(t)$. Sulla massa agiscono inoltre una forza elastica di costante $K$ ed una forza di attrito viscoso di coefficiente $B$.

- **Topologia:** soffitto fisso — in parallelo smorzatore $B$ (sinistra) e molla $K$ (destra) — massa $M$ — forza esterna $f(t)$ diretta verso il basso.

Scrivere il modello in forma di stato. Quindi posto $K = a$ e $B = b$ calcolare la risposta ad un impulso unitario.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & K \\ -b & -a & -3b \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = [1\ 0\ 0]$$

- Analizzare stabilità per $K \in [-1, 1]$.
- Posto $K = 1$, analizzare la raggiungibilità e osservabilità.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS. Posto $K = 1$,
- progettare un controllore lineare sullo stato che ponga due poli dominanti in $-a \pm ib$.
