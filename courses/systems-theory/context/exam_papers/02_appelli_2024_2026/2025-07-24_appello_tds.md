# II Appello Automatica — Teoria dei Sistemi (24/07/2025)

- **Data:** 2025-07-24
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-07-24 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema costituito da un generatore ideale di tensione $v(t)$ che alimenta una rete elettrica costituita da un induttore $L$, da un condensatore $C$ e da due resistenze dello stesso valore $R$ collegati come mostrato in figura. Scrivere il modello in forma di stato considerando come uscita $y(t)$ la tensione sulla resistenza più a destra nella figura.

- **Topologia:** generatore $v(t)$ in serie con $L$; nodo intermedio con $R$ verso massa e ramo serie ($C + R$) verso massa. Uscita $y(t)$ = tensione sulla resistenza più a destra.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -a & 0 & 0 \\ 1 & -b & 0 \\ 1 & 1 & -(a+b) \end{bmatrix}; \quad B = [b\ 1\ 1]^T; \quad C = [a\ 1\ 1]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Se possibile, progettare un osservatore asintotico del sistema stesso;
- Determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
