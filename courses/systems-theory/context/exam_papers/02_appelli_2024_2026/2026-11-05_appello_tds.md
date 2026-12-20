# Appello Automatica — Teoria dei Sistemi (05/11/2026)

- **Data:** 2026-11-05
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2026-11-05 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Avvertenze:** È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alla traduzione delle specifiche di controllo. I telefoni cellulari vanno tenuti rigorosamente spenti.

---

## Esercizio 1-TS

Ridurre il seguente schema a blocchi in forma minima, *utilizzando le regole dell'algebra degli schemi a blocchi*.

- **Catena diretta:** $R(s) \to \Sigma_1(+,-) \to G_1 \to \Sigma_2(+,-) \to G_2 \to \Sigma_3(+,-) \to G_3 \to G_4 \to C(s)$
- **Anello $H_3$:** prelevato a valle di $G_4$ (su $C(s)$), rientra in $\Sigma_3$ dall'alto con segno **$-$**.
- **Anello $H_2$:** prelevato tra $G_3$ e $G_4$, rientra in $\Sigma_2$ dal basso con segno **$-$**.
- **Anello $H_1$:** prelevato a valle di $G_4$ (su $C(s)$), rientra in $\Sigma_1$ dal basso con segno **$-$**.

> *[Schema grafico originale: consultare la foto archiviata `2026-11-05 Appello - parte TdS.jpg`.]*

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ dispari:** $A = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & -2 \end{bmatrix}$, $B = [0\ 1\ 0]^T$, $C = [2\ 1\ 0]$
- **$a$ pari:** $A = \begin{bmatrix} 0 & 1 & 1 \\ 4 & 0 & 1 \\ 0 & 0 & -1 \end{bmatrix}$, $B = [0\ 1\ 0]^T$, $C = [2\ 1\ 0]$

Richieste:
- È possibile stabilizzarlo?
- Se possibile, determinare la forma canonica di Kalman per la controllabilità e progettare un regolatore lineare in modo che il sistema controllato abbia autovalori dominanti con smorzamento $\zeta = 0.5$ e $\omega_n$ arbitraria;
- Calcolare l'evoluzione libera dello stato del sistema controllato nel dominio del tempo a partire da condizioni iniziali unitarie;
- Calcolare la risposta all'impulso nel dominio del tempo del sistema controllato.
