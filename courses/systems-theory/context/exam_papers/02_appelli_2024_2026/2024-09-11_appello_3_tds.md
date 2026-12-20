# Appello Automatica — Teoria dei Sistemi (11/09/2024)

- **Data:** 2024-09-11
- **Categoria:** Appello 2024–2026 (Modulo separato da prova combinata Automatica)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Modulo gemello:** [`../07_controlli_automatici/2024-09-11_appello_3_ca.md`](../07_controlli_automatici/2024-09-11_appello_3_ca.md)
- **Fonte primaria:** `../../archive/exam_papers_old_combined_md/2024-09-11_appello_3_automatica.md` *(nessuna foto/PDF originale presente in `02 Banca prove`)*

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da una massa $M$ che si muove su un piano verticale, soggetta all'azione resistente di uno smorzatore di costante $B$ e di una molla di costante elastica $K$. Il sistema è anche soggetto ad una forza esterna $f(t)$.
Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa.

- **Topologia:** soffitto fisso — in parallelo smorzatore $B$ (sinistra) e molla $K$ (destra) — massa $M$ — forza esterna $f(t)$ diretta verso il basso.

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -(a+b+ab) \\ 0 & 1 & -(1+a+b) \end{bmatrix}; \quad B = [2a\ 2b\ 1]^T; \quad C = [0\ 0\ 1]$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, progettare un controllore asintotico sullo stato che ponga i poli dominanti a $-a \pm ib$;
- determinare la risposta al gradino (nel dominio del tempo) del sistema controllato.
