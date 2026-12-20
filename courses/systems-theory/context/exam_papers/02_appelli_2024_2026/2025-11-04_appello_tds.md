# Appello Automatica — Teoria dei Sistemi (04/11/2025)

- **Data:** 2025-11-04
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2025-11-04 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il sistema dinamico mostrato in figura. Si tratta di un circuito elettrico RLC parallelo alimentato da un generatore ideale di corrente $i(t)$. Scrivere il modello in forma di stato considerando come uscita la tensione $v(t)$.

- **Topologia:** $i(t)$ (verso l'alto), $R$, $L$, $C$ tutti in parallelo; correnti $i_R(t), i_L(t), i_C(t)$ verso il basso, tensione $v(t)$ ($+$ in alto, $-$ in basso).

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -3 \end{bmatrix}; \quad B = [1\ q\ 1]^T; \quad C = [1\ q\ 1]$$

- Analizzare la raggiungibilità e osservabilità al variare del parametro $q$;
- Posto $q = b$, determinare la risposta all'impulso.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Scelto un valore del parametro $q$ per cui il sistema risulta controllabile, progettare un controllore che mediante retroazione dello stato pone due poli dominanti in $-a \pm ib$ ed il terzo polo in $-5a$.
