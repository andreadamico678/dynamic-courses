# I Prova in Itinere Automatica — Teoria dei Sistemi (16/01/2026)

- **Data:** 2026-01-16
- **Categoria:** Prova di Riferimento (In Itinere — completa, 2 pagine)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/00 Prove di riferimento/2026-01-16 Itinere TdS.pdf` *(duplicato esatto SHA-256 `7399f82f202b` rimosso da `raw/I PROVA IN ITINERE AUTOMATICA...pdf`)*
- **Nota:** Integra e sostituisce il precedente file parziale di una sola pagina (`../../archive/exam_papers_old_combined_md/2026-01-16_itinere_1_automatica.md`), correggendo la topologia degli schemi a blocchi di Esercizio 1 e aggiungendo gli Esercizi 2, 3 e 4 dalla pagina 2.

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Avvertenze:** È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alle correzioni in frequenza. I telefoni cellulari vanno tenuti rigorosamente spenti. Il testo va consegnato con il compito.

---

## Esercizio 1 (Punti 6)

Si risolva uno dei seguenti schemi a blocchi, per $a$ pari o dispari:

### Figura 1: $a$ pari
- **Catena diretta:** $R(s) \to \Sigma_1(+,-) \to G_1 \to \Sigma_2(+,-) \to G_2 \to \Sigma_3(+,-) \to G_3 \to G_4 \to C(s)$
- **Anello $H_3$:** prelevato a valle di $G_4$ (uscita $C(s)$), rientra in $\Sigma_3$ dall'alto con segno **$-$**.
- **Anello $H_2$:** prelevato tra $G_3$ e $G_4$, rientra in $\Sigma_2$ dal basso con segno **$-$**.
- **Anello $H_1$:** prelevato a valle di $G_4$ (uscita $C(s)$), rientra in $\Sigma_1$ dal basso con segno **$-$**.

### Figura 2: $a$ dispari
- **Catena diretta:** $R(s) \to \Sigma_1(+,-) \to G_1 \to \Sigma_2(+,-) \to G_2 \to G_3 \to G_4 \to C(s)$
- **Anello $H_3$:** prelevato tra $G_3$ e $G_4$, rientra in $\Sigma_2$ dal basso con segno **$-$**.
- **Sommatore ausiliario $\Sigma_3$:** riceve $H_2$ (prelevato tra $G_3$ e $G_4$, ingresso da destra con segno **$+$**) e $H_1$ (prelevato a valle di $G_4$, ingresso dal basso con segno **$-$**).
- **Uscita di $\Sigma_3$:** rientra in $\Sigma_1$ dal basso con segno **$-$**.

> *[Nota: verificare visivamente gli schemi originali a pagina 1 del PDF archiviato.]*

---

## Esercizio 2 (Punti 9)

Si traccino i diagrammi di Bode per il sistema dinamico assegnato, in base al parametro $b$:

- **$b = 1$:** $F(s) = \dfrac{10^3(s + 2)}{s(s^2 + 100)}$
- **$b = 2$:** $F(s) = \dfrac{2(s^2 + 100)}{s(s + 2)}$
- **$b = 3$:** $F(s) = \dfrac{4(s^2 + 25)}{s(s + 2)^2}$
- **$b = 4$:** $F(s) = \dfrac{2{,}5 \cdot 10^3(s + 1)}{s(s^2 + 25)}$

---

## Esercizio 3 (Punti 10)

Per uno dei seguenti sistemi dinamici lineari elencati di seguito:

- **$b = 1$:** $A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -2 & 0 \\ 2 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$
- **$b = 2$:** $A = \begin{bmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 3 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$
- **$b = 3$:** $A = \begin{bmatrix} -3 & 0 & 0 \\ 0 & -2 & 0 \\ 4 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$
- **$b = 4$:** $A = \begin{bmatrix} -4 & 0 & 0 \\ 0 & -2 & 0 \\ 5 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}$

Richieste:
- Analizzare stabilità, raggiungibilità, stabilizzabilità;
- Calcolare la funzione di trasferimento;
- Progettare, se possibile, un regolatore lineare sullo stato tale da allocare tutti gli autovalori in $\lambda = -b$;
- Determinare l'evoluzione libera dello stato, nel dominio del tempo, del sistema controllato a partire da condizioni iniziali $x_0 = [1\ 1\ 1]^T$.

---

## Esercizio 4 (Punti 5)

Data la funzione di trasferimento $F(s)$ sotto riportata, determinare la stabilità, al variare del parametro $K$, della corrispondente funzione a ciclo chiuso in retroazione negativa:

- **$b = 1$:** $F(s) = \dfrac{K}{s^4 + 8s^3 + 19s^2 + 12s}$
- **$b = 2$:** $F(s) = \dfrac{K(s + 1)}{s^3 + 3s^2 + 3s + 1}$
- **$b = 3$:** $F(s) = \dfrac{10(s + 1)}{s^4 + 4s^3 + 6s^2 + 4s + K}$
- **$b = 4$:** $F(s) = \dfrac{10(s + 2)}{s^3 + s^2 - Ks + 1}$
