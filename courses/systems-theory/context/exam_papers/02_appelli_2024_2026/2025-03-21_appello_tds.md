# Appello Automatica — Teoria dei Sistemi (21/03/2025)

- **Data:** 2025-03-21
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-03-21 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS (Variante)

Si consideri il sistema dinamico costituito da una resistenza $R$, una capacità $C$ e un'induttanza $L$ collegate come mostrato in figura. Il sistema è soggetto all'azione di un generatore di corrente $i(t)$.

- Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la corrente sulla resistenza $R$.
- Assumendo $R = 2a$, $C = a$ e $L = b$, determinare la risposta al gradino del sistema.

- **Topologia (Figura 1):** generatore di corrente $i(t)$ in serie con $C$, poi parallelo tra $L$ e $R$.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & K \\ -b & -a & -3b \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = [1\ 0\ 0]$$

- Analizzare la stabilità per $K = a$.
- Posto $K = b$, analizzare la raggiungibilità e osservabilità.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS. Posto $K = b$,
- progettare un controllore lineare sullo stato che ponga due poli in $-a \pm ib$ ed il terzo polo in $-5a$.
