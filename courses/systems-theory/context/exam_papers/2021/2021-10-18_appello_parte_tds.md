# Compito di Automatica — Ingegneria Informatica A-L e M-Z (18/10/2021)

- **Data:** 2021-10-18
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2021-10-18 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2021-10-18%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Compito di Automatica - Ingegneria Informatica - A-L e M-Z - 18/10/2021**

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

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da molle le cui costanti elastiche sono indicate. Le masse sono inoltre soggette all'azione di una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita sia la posizione che la velocità della massa $m_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 175" width="460" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Left wall and ground floor -->
  <rect x="20" y="55" width="16" height="88" fill="#cbd5e1" stroke="#111827" stroke-width="1.8"/>
  <rect x="20" y="133" width="380" height="10" fill="#cbd5e1" stroke="#111827" stroke-width="1.8"/>
  <!-- Spring k1 between wall and m1 -->
  <line x1="36" y1="95" x2="46" y2="95" stroke="#111827" stroke-width="2"/>
  <polyline points="46,95 51,83 57,107 63,83 69,107 75,83 81,107 86,95" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="86" y1="95" x2="100" y2="95" stroke="#111827" stroke-width="2"/>
  <text x="66" y="124" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#111827">k₁</text>
  <!-- Mass m1 -->
  <rect x="100" y="65" width="66" height="54" fill="#e2e8f0" stroke="#111827" stroke-width="2"/>
  <text x="133" y="96" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">m₁</text>
  <circle cx="114" cy="126" r="7" fill="#e2e8f0" stroke="#111827" stroke-width="2"/>
  <circle cx="152" cy="126" r="7" fill="#e2e8f0" stroke="#111827" stroke-width="2"/>
  <!-- Coordinate x1 -->
  <line x1="133" y1="65" x2="133" y2="36" stroke="#111827" stroke-width="1.5"/>
  <line x1="133" y1="36" x2="178" y2="36" stroke="#111827" stroke-width="1.8"/>
  <polygon points="184,36 174,31 174,41" fill="#111827"/>
  <text x="158" y="28" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">x1</text>
  <!-- Spring k2 between m1 and m2 -->
  <line x1="166" y1="95" x2="178" y2="95" stroke="#111827" stroke-width="2"/>
  <polyline points="178,95 183,83 189,107 195,83 201,107 207,83 213,107 218,95" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="218" y1="95" x2="232" y2="95" stroke="#111827" stroke-width="2"/>
  <text x="198" y="124" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#111827">k₂</text>
  <!-- Mass m2 -->
  <rect x="232" y="65" width="66" height="54" fill="#e2e8f0" stroke="#111827" stroke-width="2"/>
  <text x="265" y="96" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">m₂</text>
  <circle cx="246" cy="126" r="7" fill="#e2e8f0" stroke="#111827" stroke-width="2"/>
  <circle cx="284" cy="126" r="7" fill="#e2e8f0" stroke="#111827" stroke-width="2"/>
  <!-- Coordinate x2 -->
  <line x1="265" y1="65" x2="265" y2="36" stroke="#111827" stroke-width="1.5"/>
  <line x1="265" y1="36" x2="310" y2="36" stroke="#111827" stroke-width="1.8"/>
  <polygon points="316,36 306,31 306,41" fill="#111827"/>
  <text x="290" y="28" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">x2</text>
  <!-- External force F(t) -->
  <line x1="298" y1="95" x2="365" y2="95" stroke="#111827" stroke-width="3"/>
  <polygon points="376,95 362,88 362,102" fill="#111827"/>
  <text x="336" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="18" fill="#111827">F(t)</text>
</svg>

### Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$
A = \begin{bmatrix} -a & 0 & 0 \\ 0 & 0 & 1 \\ 0 & -b & -a \end{bmatrix} \quad B = \begin{bmatrix} b \\ 0 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 0 & a & b \end{bmatrix} \qquad (1)
$$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.
- Calcolare la funzione di trasferimento.

### Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS :

- mediante retroazione dello stato, progettare un controllore in modo da posizionare i poli del sistema a cilco chiuso in $-a$.
- determinare la risposta al gradino del sistema controllato.
