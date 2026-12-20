# Appello Automatica — Teoria dei Sistemi (05/11/2024)

- **Data:** 2024-11-05
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2024-11-05 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema dinamico costituito da una resistenza $R$, due capacità $C_1$ e $C_2$ e due induttanze $L_1$ ed $L_2$, collegate come mostrato in figura. Il sistema è soggetto all'azione di un generatore di tensione $v(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la tensione sulla resistenza $R$.

- **Topologia:** generatore $v(t)$ in serie con il parallelo $(C_1 \parallel C_2)$, seguito in serie da $L_1$, $L_2$ e $R$.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -(a+b) \\ 0 & 1 & -(4+a-b) \end{bmatrix}; \quad B = [2a\ 2b\ 1]^T; \quad C = [0\ 0\ 1]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Determinare la risposta all'impulso.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- progettare un controllore sullo stato che ponga i poli dominanti in $-a \pm ib$.
