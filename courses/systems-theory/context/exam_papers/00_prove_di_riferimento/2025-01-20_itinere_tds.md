# Prova in Itinere di Automatica — Teoria dei Sistemi (20/01/2025)

- **Data:** 2025-01-20
- **Categoria:** Prova di Riferimento (In Itinere — completa, 2 pagine)
- **Canali:** Ing. Inf. A-L / M-Z (A.A. 2024–2025)
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/00 Prove di riferimento/2025-01-20 Itinere TdS.pdf`
- **Nota:** Verifica e corregge gli schemi a blocchi di Esercizio 4 rispetto alla trascrizione precedente (`../../archive/exam_papers_old_combined_md/2025-01-20_itinere_teoria_dei_sistemi.md`), che conteneva schemi non conformi alla foto originale.

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo:** 180 minuti. È vietato uscire dall'aula prima di aver consegnato. È vietato l'utilizzo di libri o appunti, esclusi i grafici e le tabelle consegnate dal docente. I cellulari vanno tenuti spenti.

---

## Esercizio 1 (Punti 8)

Si consideri il seguente sistema dinamico descritto dalle seguenti matrici:

| Parametro | $A$ | $B$ | $C$ |
| :---: | :--- | :--- | :--- |
| $a = 1$ | $\begin{pmatrix} 0 & 2 \\ -5/2 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ 1/2 \end{pmatrix}$ | $(2\quad 0)$ |
| $a = 2$ | $\begin{pmatrix} 0 & -1 \\ 5 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ -1 \end{pmatrix}$ | $(2\quad 0)$ |
| $a = 3$ | $\begin{pmatrix} 0 & -1 \\ 5 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ | $(-2\quad 0)$ |
| $a = 4$ | $\begin{pmatrix} 0 & 1 \\ -5 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ -1 \end{pmatrix}$ | $(-2\quad 0)$ |

Determinare: **1.** stabilità, **2.** funzione di trasferimento, **3.** evoluzione libera dello stato a partire da condizioni iniziali unitarie, **4.** risposta all'impulso.

---

## Esercizio 2 (Punti 8)

Tracciare su carta semilogaritmica i diagrammi di Bode relativi alla Funzione di Trasferimento corrispondente al valore del parametro "$a$" già calcolato:

- **$a = 1$:** $G_1(s) = 1000\,\dfrac{s - 1}{s(s + 10)}$
- **$a = 2$:** $G_2(s) = \dfrac{s + 10}{s(s - 1)}$
- **$a = 3$:** $G_3(s) = 200\,\dfrac{s - 2}{s(s + 20)}$
- **$a = 4$:** $G_4(s) = \dfrac{s + 1}{s(s - 5)}$

---

## Esercizio 3 (Punti 7)

Dato il sistema dinamico descritto dalle matrici di stato $A, B, C$ indicate, determinarne: **1.** controllabilità, **2.** stabilizzabilità, **3.** eventualmente indicarne la relativa forma canonica di Kalman.

| Parametro | $A$ | $B$ | $C$ |
| :---: | :--- | :--- | :--- |
| $a = 1$ | $\begin{pmatrix} 0 & 1 & -1 \\ 1 & 0 & -1 \\ 0 & 0 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ | $(1\quad 1\quad 1)$ |
| $a = 2$ | $\begin{pmatrix} 0 & -1 & 1 \\ -1 & 0 & -1 \\ 0 & 0 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ -1 \\ 0 \end{pmatrix}$ | $(1\quad -1\quad 1)$ |
| $a = 3$ | $\begin{pmatrix} 0 & -1 & -1 \\ -1 & 0 & 1 \\ 0 & 0 & -2 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ | $(-1\quad 1\quad 1)$ |
| $a = 4$ | $\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & -1 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ -1 \\ 0 \end{pmatrix}$ | $(-1\quad -1\quad -1)$ |

---

## Esercizio 4 (Punti 5)

Ridurre in **Forma Minima** lo Schema a Blocchi corrispondente al valore del parametro "$a$" già calcolato *(trascrizione verificata dalla foto di pagina 2)*:

### Caso $a = 1,\ a = 3$
- **Catena diretta:** $u(t) \to \Sigma_1(+,+) \to \Sigma_2(+,+) \to F \to \Sigma_3(+,-) \to B \to C \to y(t)$
- **Blocco $A$ (retroazione superiore):** prelevato tra $B$ e $C$, rientra in $\Sigma_1$ dall'alto con segno **$+$**.
- **Blocco $D$ (retroazione inferiore interna):** prelevato a valle di $C$ (su $y(t)$), rientra in $\Sigma_3$ dal basso con segno **$-$**.
- **Blocco $E$ (retroazione inferiore esterna):** prelevato a valle di $C$ (su $y(t)$), rientra in $\Sigma_2$ dal basso con segno **$+$**.

### Caso $a = 2,\ a = 4$
- **Catena diretta:** $u(t) \to \Sigma_1(+,-) \to \Sigma_2(+,-) \to F \to \Sigma_3(+,+) \to B \to C \to \Sigma_4(+,-) \to y(t)$
- **Blocco $A$ (retroazione superiore):** prelevato tra $\Sigma_3$ e $B$, rientra in $\Sigma_1$ dall'alto con segno **$-$**.
- **Bypass in avanti (guadagno unitario, sopra $B$ e $C$):** prelevato tra $\Sigma_3$ e $B$, entra in $\Sigma_4$ dall'alto con segno **$-$**.
- **Blocco $D$ (retroazione inferiore interna):** prelevato tra $C$ e $\Sigma_4$, rientra in $\Sigma_3$ dal basso con segno **$+$**.
- **Blocco $E$ (retroazione inferiore esterna):** prelevato a valle di $\Sigma_4$ (su $y(t)$), rientra in $\Sigma_2$ dal basso con segno **$-$**.

> *[Nota: verificare visivamente gli schemi originali a pagina 2 del PDF archiviato.]*

---

## Esercizio 5 (Punti 2)

Quali sono state le principali attività svolte durante l'esperimento in laboratorio e come hanno contribuito alla comprensione pratica dei concetti teorici studiati?
