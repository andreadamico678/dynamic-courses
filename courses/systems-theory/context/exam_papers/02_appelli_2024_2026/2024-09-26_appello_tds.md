# Appello Automatica — Teoria dei Sistemi (26/09/2024)

- **Data:** 2024-09-26
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2024-09-26 Appello - parte TdS.pdf`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in figura, costituito da un circuito elettrico RLC parallelo, alimentato da un generatore di corrente $I$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la corrente sulla resistenza.

- **Topologia:** generatore di corrente $I$ (verso l'alto) in parallelo con $R$, $L$ e $C$.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -a \\ 0 & 1 & -b \end{bmatrix}; \quad B = [a\ b\ 1]^T; \quad C = [0\ 0\ 1]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Progettare un osservatore asintotico dello stato;
- Determinare la risposta all'impulso (nel dominio del tempo) del sistema controllato.
