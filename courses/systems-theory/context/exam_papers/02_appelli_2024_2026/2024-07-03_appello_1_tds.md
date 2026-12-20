# I Appello Automatica — Teoria dei Sistemi (03/07/2024)

- **Data:** 2024-07-03
- **Categoria:** Appello 2024–2026 (Modulo separato da prova combinata Automatica)
- **Canali:** Ing. Inf. A-L / M-Z
- **Modulo:** Teoria dei Sistemi (TdS)
- **Modulo gemello:** [`../07_controlli_automatici/2024-07-03_appello_1_ca.md`](../07_controlli_automatici/2024-07-03_appello_1_ca.md)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2024-07-03 Appello - parte TdS.jpg`

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore (entrambi i moduli), 1.5 ore (un solo modulo).

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da componenti le cui costanti sono indicate. Il sistema è anche soggetto ad una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa $m_2$.

- **Topologia (verificata dalla foto originale):** parete sinistra — parallelo $(B_1 \parallel k_1)$ — massa $m_1$ (coordinata $x_1$, forza esterna $F(t)$ verso destra) — molla $k_2$ — massa $m_2$ (coordinata $x_2$).
  *(Nota: il vecchio file trascriveva erroneamente solo $B_1$ a sinistra e chiamava $k$ la molla $k_2$.)*

---

## Esercizio 2-TS *(dicitura letterale sulla foto: "da sistemare i valori delle mtrici")*

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici **(foto originale)**:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -ab & -(a+b+ab) & -(1+a+b) \end{bmatrix}; \quad B = [0\ 0\ 1]^T; \quad C = [2a\ 2b\ 1]$$

*(Nota di trasparenza: nella precedente trascrizione `../../archive/exam_papers_old_combined_md/2024-07-03_appello_1_automatica.md` era riportata la trasposta $A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -(a+b+ab) \\ 0 & 1 & -(1+a+b) \end{bmatrix}$ con gli stessi $B, C$. Entrambe hanno gli stessi autovalori $-1, -a, -b$. La foto originale è la fonte primaria.)*

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, mediante retroazione dello stato, progettare una legge di controllo in modo da posizionare i poli dominanti del sistema a ciclo chiuso in $-a \pm ib$;
- determinare la risposta impulsiva (nel dominio del tempo) del sistema controllato.
