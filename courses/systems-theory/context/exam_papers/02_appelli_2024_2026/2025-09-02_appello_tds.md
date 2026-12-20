# Appello Automatica — Teoria dei Sistemi (02/09/2025)

- **Data:** 2025-09-02
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-09-02 Appello - parte TdS.jpg`
- **Nota:** Traccia identica al precedente file senza data certa `../../archive/exam_papers_old_combined_md/2024-07-03_compito_circuito_teoria_dei_sistemi.md` (sul retro della foto traspare la parte CA non fotografata integralmente).

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema costituito da un generatore ideale di tensione $u(t)$ che alimenta una rete elettrica costituita da un induttore $L$, da un condensatore $C$ e da due resistenze $R_1$ ed $R_2$ collegati come mostrato in figura. Scrivere il modello in forma di stato considerando come uscita $y(t)$ la tensione sulla capacità $C$.

- **Topologia:** generatore $u(t)$ ($+$ sopra, $-$ sotto) in serie con $L$; nodo intermedio con $R_1$ verso massa e ramo serie ($R_2 + C$) verso massa.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -a & 1 & 1 \\ 0 & -b & 1 \\ 0 & 0 & -(a+b) \end{bmatrix}; \quad B = [b\ a\ 1]^T; \quad C = [a\ 1\ b]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Calcolare la matrice dei guadagni al fine di posizionare i poli dominanti del sistema a ciclo chiuso in $-a \pm ib$. Nel caso in cui il sistema non risultasse completamente raggiungibile modificare il valore del parametro $a$ o $b$ in modo tale che il sistema soddisfi la condizione di completa raggiungibilità;
- Determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
