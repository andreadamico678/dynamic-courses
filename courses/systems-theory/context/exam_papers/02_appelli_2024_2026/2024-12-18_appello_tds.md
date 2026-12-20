# Appello Automatica — Teoria dei Sistemi (18/12/2024)

- **Data:** 2024-12-18
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2024-12-18 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema dinamico costituito da una resistenza $R$, una capacità $C$, e due induttanze $L_1$ ed $L_2$, collegate come mostrato in figura. Il sistema è soggetto all'azione di un generatore di tensione $v(t)$.

- Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la tensione sulla resistenza $R$.
- Assumendo $R = C = a$ e $L_1 = L_2 = b$, determinare la risposta all'impulso del sistema.

- **Topologia (Figura 1):** maglia unica serie con $v(t)$, $C$, $L_1$, $L_2$, $R$.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & K \\ -a & -b & -2b \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = [1\ 0\ 0]$$

- Analizzare stabilità per $K \in [-1, 1]$.
- Posto $K = 1$, analizzare la raggiungibilità e osservabilità.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- progettare un controllore sullo stato che ponga i poli dominanti in $-a \pm ib$.
