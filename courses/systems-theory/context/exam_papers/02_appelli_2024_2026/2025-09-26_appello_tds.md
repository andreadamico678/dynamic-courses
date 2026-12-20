# Appello Automatica — Teoria dei Sistemi (26/09/2025)

- **Data:** 2025-09-26
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-09-26 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema dinamico mostrato in figura consistente in una massa $M$ che si muove in un piano verticale soggetta alla forza peso e ad una forza esterna $f(t)$, oltre che a delle forze resistenti dovute ad una molla e ad uno smorzatore di costanti rispettivamente $K$ e $B$. Scrivere il modello in forma di stato del sistema considerando come ingresso la forza $f(t)$ e come uscita la posizione verticale della massa.

- **Topologia:** soffitto fisso — in parallelo smorzatore $B$ (sinistra) e molla $K$ (destra) — massa $M$ — forza esterna $f(t)$ diretta verso il basso.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -3 \end{bmatrix}; \quad B = [2\ 1\ 1]^T; \quad C = [1\ 2\ 1]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Determinare la risposta all'impulso.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Progettare un osservatore asintotico dello stato.
