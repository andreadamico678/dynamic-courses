# I Appello Automatica — Teoria dei Sistemi (04/07/2025)

- **Data:** 2025-07-04
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-07-04 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da componenti le cui costanti sono indicate. Il sistema è anche soggetto ad una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la velocità della massa $m_2$.

- **Topologia:** parete sinistra — smorzatore $B_1$ — massa $m_1$ (coordinata $x_1$, forza esterna $F(t)$ verso destra) — molla $k_2$ — massa $m_2$ (coordinata $x_2$).

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -a^2b \\ 1 & 0 & -(2ab + a^2) \\ 0 & 1 & -(2a + b) \end{bmatrix}; \quad B = [b\ 1\ 0]^T; \quad C = [0\ 0\ 1]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Se possibile, progettare un osservatore asintotico del sistema stesso;
- Determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
