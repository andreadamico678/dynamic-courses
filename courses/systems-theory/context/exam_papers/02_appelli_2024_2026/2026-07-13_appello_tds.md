# II Appello Automatica — Teoria dei Sistemi (13/07/2026)

- **Data:** 2026-07-13
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2026-07-13 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Opzione di consegna:** solo parte TdS (1.5 ore) / solo parte CA (1.5 ore) / compito intero (3 ore).

---

## Esercizio 1-TS

Ridurre il seguente schema a blocchi in forma minima.

- Schema con ingresso $U$, uscita $Y$, catena diretta con due integratori $1/s$, $1/s$ e blocco $K_5$, guadagni in avanti $K_3, K_4$ e retroazioni $-K_1, -K_2$.
> *[Schema disegnato a mano: verificare punti di prelievo e segni esatti nella foto archiviata `2026-07-13 Appello - parte TdS.jpg`.]*

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ pari:** $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 2 & 1 \\ 0 & 1 & -1 \end{bmatrix}$, $B = [1\ 1\ 0]^T$, $C = [1\ 1\ 0]$
- **$a$ dispari:** $A = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -2 \end{bmatrix}$, $B = [1\ 1\ 0]^T$, $C = [1\ 1\ 0]$

Richieste:
- Calcolare l'evoluzione libera a partire da condizioni iniziali unitarie;
- Calcolare la risposta al gradino nel dominio del tempo;
- Determinare stabilità, raggiungibilità, osservabilità, stabilizzabilità;
- Se possibile, progettare un regolatore lineare stabilizzante.
