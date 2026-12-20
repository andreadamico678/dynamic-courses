# Appello Automatica — Teoria dei Sistemi (22/06/2026 — data da chat)

- **Data:** 2026-06-22 *(data indicata nel nome del file originale come "data da chat", non stampata sul foglio)*
- **Categoria:** Appello 2024–2026 (sola parte TdS disponibile)
- **Modulo:** Teoria dei Sistemi (TdS)
- **Fonte primaria:** `../../archive/raw_sources/02_banca_prove/02 Appelli 2024-2026/2026-06-22 Appello - parte TdS - data da chat.jpg`

**Opzione di consegna:** solo parte TdS (1.5 ore) / solo parte CA (1.5 ore) / compito intero (3 ore).

---

## Esercizio 1-TS

Nel modello in Figura, le due masse $m_1$ ed $m_2$ si muovono su un piano orizzontale, collegate da elementi elastici e smorzatori. Il sistema è soggetto ad una forza esterna $F(t)$. Determinarne una rappresentazione di stato, considerando come uscita la posizione della massa $m_2$.

- **Topologia (disegno a mano):** parete sinistra — molla $K_1$ — massa $M_1$ — (in parallelo molla $K_2$ e smorzatore $B_2$) — massa $M_2$ — forza esterna $F$ verso destra.
> *[Schema disegnato a mano: consultare la foto archiviata.]*

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ pari:** $A = \begin{bmatrix} 0 & 0 & -6 \\ 1 & 0 & 5 \\ 0 & 1 & -2 \end{bmatrix}$, $B = [-3\ 2\ 0]^T$, $C = [0\ 0\ 1]$
- **$a$ dispari:** $A = \begin{bmatrix} 0 & 0 & 6 \\ 1 & 0 & 7 \\ 0 & 1 & 0 \end{bmatrix}$, $B = [1\ 2\ 0]^T$, $C = [0\ 0\ 1]$

Richieste:
- Analizzare raggiungibilità, osservabilità, stabilizzabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Determinare la risposta all'impulso (nel dominio del tempo);
- Se possibile, progettare un regolatore lineare sullo stato tale da allocare tutti gli autovalori in $\lambda = -1$.
