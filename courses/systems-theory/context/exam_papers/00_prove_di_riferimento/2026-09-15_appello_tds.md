# IV Appello Automatica — Teoria dei Sistemi (15/09/2026)

- **Data:** 2026-09-15
- **Categoria:** Prova di Riferimento (Appello — sola parte TdS)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/00 Prove di riferimento/2026-09-15 Appello - parte TdS.jpg`
- **Nota:** Sostituisce `../../archive/exam_papers_old_combined_md/2026-09-15_appello_4_teoria_dei_sistemi.md` (stessi dati verificati sulla foto originale).

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Opzione di consegna:** solo parte TdS (1.5 ore) / solo parte CA (1.5 ore) / compito intero (3 ore).

**Avvertenze:** È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alla traduzione delle specifiche di controllo. I telefoni cellulari vanno tenuti rigorosamente spenti.

---

## Esercizio 1-TS

Ridurre il seguente schema a blocchi in forma minima, *utilizzando le regole dell'algebra degli schemi a blocchi*.

- **Catena diretta:** $U \to \Sigma_1 \to G_1 \to \Sigma_2 \to G_3 \to Y$
- **Ramo in avanti $G_2$:** prelevato tra $\Sigma_1$ e $G_1$, entra in $\Sigma_2$ dall'alto con segno **$+$** (anche il ramo da $G_1$ entra con segno **$+$**).
- **Anelli di retroazione $H_1$ e $H_2$:** $H_1$ prelevato tra $\Sigma_2$ e $G_3$; $H_2$ prelevato su $Y$ (a valle di $G_3$). Entrambi entrano in un sommatore ausiliario con segni **$-$** *(verificare esattamente i segni su $\Sigma_1$ e sul sommatore ausiliario nella foto originale archiviata)*.

> *[Schema grafico originale: consultare la foto archiviata `2026-09-15 Appello - parte TdS.jpg`.]*

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ dispari:** $A = \begin{bmatrix} 0 & 0 & 2 \\ 1 & 0 & 1 \\ 0 & 1 & -2 \end{bmatrix}$, $B = [3\ 2\ 0]^T$, $C = [0\ 0\ 1]$
- **$a$ pari:** $A = \begin{bmatrix} 0 & 0 & 4 \\ 1 & 0 & 4 \\ 0 & 1 & -1 \end{bmatrix}$, $B = [2\ 2\ 0]^T$, $C = [0\ 0\ 1]$

Richieste:
- È possibile stabilizzarlo?
- Se possibile, determinare la forma canonica di Kalman per la controllabilità e progettare un regolatore lineare in modo che il sistema controllato abbia autovalori dominanti con smorzamento $\zeta = 0.5$ e $\omega_n$ arbitraria;
- Calcolare l'evoluzione libera del sistema controllato a partire da condizioni iniziali unitarie;
- Calcolare la risposta al gradino nel dominio del tempo del sistema controllato.
