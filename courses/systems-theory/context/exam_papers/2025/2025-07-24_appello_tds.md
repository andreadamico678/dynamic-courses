# II Appello Automatica — Teoria dei Sistemi (24/07/2025)

- **Data:** 2025-07-24
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2025-07-24 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2025-07-24%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

**Opzione:** $\circ$ solo parte TdS, $\circ$ solo parte CA, $\circ$ compito intero

---

## Esercizio 1-TS

Si consideri il sistema costituito da un generatore ideale di tensione $v(t)$ che alimenta una rete elettrica costituita da un induttore $L$, da un condensatore $C$ e da due resistenze dello stesso valore $R$ collegati come mostrato in figura. Scrivere il modello in forma di stato considerando come uscita $y(t)$ la tensione sulla resistenza più a destra nella figura.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 205" width="580" height="205" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2025-07-24" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Outer rails -->
  <polyline points="100,92 100,48 162,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="218,48 345,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="357,48 440,48 440,85" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="440,135 440,175 100,175 100,132" fill="none" stroke="#111827" stroke-width="1.8"/>

  <!-- Voltage source v(t) (European circle with line) -->
  <circle cx="100" cy="112" r="20" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="80" y1="112" x2="120" y2="112" stroke="#111827" stroke-width="1.6"/>
  <text x="128" y="117" font-family="serif" font-size="16" font-style="italic" fill="#111827">v(t)</text>

  <!-- Inductor L -->
  <path d="M 162,48 C 162,35 176,35 176,48 C 176,35 190,35 190,48 C 190,35 204,35 204,48 C 204,35 218,35 218,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="190" y="28" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">L</text>

  <!-- Middle Resistor R -->
  <circle cx="275" cy="48" r="3" fill="#111827"/>
  <line x1="275" y1="48" x2="275" y2="85" stroke="#111827" stroke-width="1.8"/>
  <polyline points="275,85 283,90 267,98 283,106 267,114 283,122 267,130 275,135" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="275" y1="135" x2="275" y2="175" stroke="#111827" stroke-width="1.8"/>
  <circle cx="275" cy="175" r="3" fill="#111827"/>
  <text x="292" y="114" font-family="serif" font-size="16" font-style="italic" fill="#111827">R</text>

  <!-- Capacitor C (top right) -->
  <line x1="345" y1="33" x2="345" y2="63" stroke="#111827" stroke-width="2.2"/>
  <line x1="357" y1="33" x2="357" y2="63" stroke="#111827" stroke-width="2.2"/>
  <text x="351" y="25" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">C</text>

  <!-- Right Resistor R -->
  <polyline points="440,85 448,90 432,98 448,106 432,114 448,122 432,130 440,135" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="458" y="114" font-family="serif" font-size="16" font-style="italic" fill="#111827">R</text>

  <!-- Output voltage arrow y(t) -->
  <line x1="490" y1="168" x2="490" y2="55" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-2025-07-24)"/>
  <text x="502" y="116" font-family="serif" font-size="17" font-weight="bold" fill="#111827">y(t)</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -a & 0 & 0 \\ 1 & -b & 0 \\ 1 & 1 & -(a+b) \end{bmatrix}; \quad B = \begin{bmatrix} b & 1 & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} a & 1 & 1 \end{bmatrix}$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, progettare un osservatore asintotico del sistema stesso;
- determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
