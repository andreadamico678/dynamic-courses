# Compito di Automatica — Ingegneria Informatica A-L e M-Z (21/06/2021)

- **Data:** 2021-06-21
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2021-06-21 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2021-06-21%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Compito di Automatica - Ingegneria Informatica - A-L e M-Z - 21/06/2021**

- **Regola parametri matricola (intestazione):**
  Il valore delle costanti $a, b$ è il seguente:
  - $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
  - $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$

Avvertenza. La parte del compito che si riferisce alla Teoria dei Sistemi deve essere affrontata solo dagli studenti che **non** hanno superato le relative prove in itinere.
La parte di Controlli Automatici deve essere svolta da tutti i partecipanti all'appello. E' possibile utilizzare tool software (es. Matlab, programcc etc) ma tutti i passaggi devono essere motivati.
Temp assegnato: 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di Controlli Automatici.

---

## Esercizi di Teoria dei Sistemi

### Esercizio 1-TS

Si consideri il del sistema dinamico rappresentato in Figura, costituito da una massa $M$ che si muove in un piano verticale. La massa oltre alla forza peso è soggetta alla forza elastica secondo il coefficiente $k$ e alla forza di attrivo viscoso, secondo il coefficiente $B$. Inoltre su $M$ agisce la forza esterna $f(t)$. Determinare una rappresentazione in forma di stato di tale sistema considerando come uscita la posizione della massa.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 220" width="260" height="220" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Fixed ceiling with hatching -->
  <line x1="75" y1="25" x2="185" y2="25" stroke="#111827" stroke-width="2.5"/>
  <line x1="85" y1="25" x2="100" y2="10" stroke="#111827" stroke-width="1.5"/>
  <line x1="110" y1="25" x2="125" y2="10" stroke="#111827" stroke-width="1.5"/>
  <line x1="135" y1="25" x2="150" y2="10" stroke="#111827" stroke-width="1.5"/>
  <line x1="160" y1="25" x2="175" y2="10" stroke="#111827" stroke-width="1.5"/>
  <!-- Top connector bar -->
  <line x1="130" y1="25" x2="130" y2="42" stroke="#111827" stroke-width="2"/>
  <line x1="95" y1="42" x2="165" y2="42" stroke="#111827" stroke-width="2"/>
  <!-- Damper B (left branch) -->
  <line x1="95" y1="42" x2="95" y2="62" stroke="#111827" stroke-width="2"/>
  <rect x="85" y="62" width="20" height="32" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="88" y1="78" x2="102" y2="78" stroke="#111827" stroke-width="2.5"/>
  <line x1="95" y1="78" x2="95" y2="115" stroke="#111827" stroke-width="2"/>
  <text x="68" y="83" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">B</text>
  <!-- Spring K (right branch) -->
  <line x1="165" y1="42" x2="165" y2="56" stroke="#111827" stroke-width="2"/>
  <polyline points="165,56 176,61 154,68 176,75 154,82 176,89 154,96 165,101" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="165" y1="101" x2="165" y2="115" stroke="#111827" stroke-width="2"/>
  <text x="192" y="83" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">K</text>
  <!-- Mass M -->
  <rect x="75" y="115" width="110" height="45" fill="none" stroke="#111827" stroke-width="2.5"/>
  <text x="130" y="143" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">M</text>
  <!-- Downward block arrow f(t) -->
  <polygon points="124,160 136,160 136,184 146,184 130,204 114,184 124,184" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="155" y="206" font-family="sans-serif" font-size="14" fill="#111827">f(t)</text>
</svg>

### Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$
A = \begin{bmatrix} 0 & 1 & 0 \\ -b & -a & 0 \\ 0 & 0 & -a \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 1 & b \end{bmatrix} \qquad (1)
$$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.
- Calcolare la funzione di trasferimento.

### Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS :

- mediante retroazione dello stato, progettare un controllore in modo da posizionare i poli del sistema a cilco chiuso in $-a$.
- determinare la risposta al gradino del sistema controllato
