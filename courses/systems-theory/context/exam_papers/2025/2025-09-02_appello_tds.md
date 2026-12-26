# Appello Automatica — Teoria dei Sistemi (02/09/2025)

- **Data:** 2025-09-02 *(data dal nome del file originale; intestazione superiore non visibile nella porzione fotografata)*
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2025-09-02 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2025-09-02%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

**Opzione:** $\circ$ solo parte TdS, $\circ$ solo parte CA, $\circ$ compito intero

---

## Esercizio 1-TS

Si consideri il sistema costituito da un generatore ideale di tensione $u(t)$ che alimenta una rete elettrica costituita da un induttore $L$, da un condensatore $C$ e da due resistenze $R_1$ ed $R_2$ collegati come mostrato in figura. Scrivere il modello in forma di stato considerando come uscita $y(t)$ la tensione sulla capacità $C$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 220" width="560" height="220" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Outer wires -->
  <polyline points="110,92 110,48 168,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="222,48 345,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="399,48 470,48 470,104" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="470,116 470,175 110,175 110,132" fill="none" stroke="#111827" stroke-width="1.8"/>

  <!-- Voltage source u(t) -->
  <circle cx="110" cy="112" r="20" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="110" y="106" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="110" y="125" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#111827">−</text>
  <text x="80" y="116" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">u(t)</text>

  <!-- Inductor L -->
  <path d="M 168,48 C 168,35 181,35 181,48 C 181,35 195,35 195,48 C 195,35 208,35 208,48 C 208,35 222,35 222,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="195" y="28" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">L</text>

  <!-- Resistor R1 (middle vertical) -->
  <circle cx="290" cy="48" r="3" fill="#111827"/>
  <line x1="290" y1="48" x2="290" y2="85" stroke="#111827" stroke-width="1.8"/>
  <polyline points="290,85 298,90 282,98 298,106 282,114 298,122 282,130 290,135" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="290" y1="135" x2="290" y2="175" stroke="#111827" stroke-width="1.8"/>
  <circle cx="290" cy="175" r="3" fill="#111827"/>
  <text x="308" y="114" font-family="serif" font-size="15" font-style="italic" fill="#111827">R<tspan dy="3" font-size="11">1</tspan></text>

  <!-- Ground symbol under R1 -->
  <line x1="290" y1="175" x2="290" y2="192" stroke="#111827" stroke-width="1.8"/>
  <line x1="274" y1="192" x2="306" y2="192" stroke="#111827" stroke-width="1.8"/>
  <line x1="280" y1="198" x2="300" y2="198" stroke="#111827" stroke-width="1.8"/>
  <line x1="285" y1="204" x2="295" y2="204" stroke="#111827" stroke-width="1.8"/>

  <!-- Resistor R2 (top right) -->
  <polyline points="345,48 350,40 358,56 366,40 374,56 382,40 390,56 399,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="372" y="30" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" fill="#111827">R<tspan dy="3" font-size="11">2</tspan></text>

  <!-- Capacitor C (right vertical) -->
  <line x1="454" y1="104" x2="486" y2="104" stroke="#111827" stroke-width="2.2"/>
  <line x1="454" y1="116" x2="486" y2="116" stroke="#111827" stroke-width="2.2"/>
  <text x="442" y="115" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">C</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -a & 1 & 1 \\ 0 & -b & 1 \\ 0 & 0 & -(a+b) \end{bmatrix}; \quad B = \begin{bmatrix} b & a & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} a & 1 & b \end{bmatrix}$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Calcolare la matrice dei guadagni al fine di posizionare i poli dominanti del sistema a ciclo chiuso in $-a \pm ib$. Nel caso in cui il sistema non risultasse completamente raggiungibile modificare il valore del parametro $a$ o $b$ in modo tale che il sistema soddisfi la condizione di completa raggiungibilità;
- determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
