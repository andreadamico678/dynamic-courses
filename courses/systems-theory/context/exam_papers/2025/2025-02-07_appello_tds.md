# Appello Automatica — Teoria dei Sistemi (07/02/2025)

- **Data:** 2025-02-07
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2025-02-07 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2025-02-07%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il sistema dinamico costituito da una resistenza $R$, una capacità $C$ ed una induttanza $L_1$ collegate come mostrato in figura. Il sistema è soggetto all'azione di un generatore di tensione $v(t)$.

- Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la tensione sulla resistenza $R$
- Assumendo $R = C = a$ e $L_1 = L_2 = b$ *(dicitura letterale stampata sul foglio)*, determinare la risposta all'impulso del sistema.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 220" width="500" height="220" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Outer wires -->
  <polyline points="110,92 110,48 214,48" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="226,48 400,48 400,85" fill="none" stroke="#111827" stroke-width="1.8"/>
  <polyline points="400,135 400,175 110,175 110,132" fill="none" stroke="#111827" stroke-width="1.8"/>

  <!-- Voltage source v(t) (European circle with vertical line) -->
  <circle cx="110" cy="112" r="20" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="110" y1="92" x2="110" y2="132" stroke="#111827" stroke-width="1.6"/>
  <text x="80" y="117" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">v(t)</text>

  <!-- Capacitor C (top) -->
  <line x1="214" y1="33" x2="214" y2="63" stroke="#111827" stroke-width="2.2"/>
  <line x1="226" y1="33" x2="226" y2="63" stroke="#111827" stroke-width="2.2"/>
  <text x="220" y="24" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">C</text>

  <!-- Middle Inductor L1 -->
  <circle cx="300" cy="48" r="3" fill="#111827"/>
  <line x1="300" y1="48" x2="300" y2="84" stroke="#111827" stroke-width="1.8"/>
  <path d="M 300,84 C 312,84 312,97 300,97 C 312,97 312,110 300,110 C 312,110 312,123 300,123 C 312,123 312,136 300,136" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="300" y1="136" x2="300" y2="175" stroke="#111827" stroke-width="1.8"/>
  <circle cx="300" cy="175" r="3" fill="#111827"/>
  <text x="318" y="116" font-family="serif" font-size="16" font-style="italic" fill="#111827">L<tspan dy="3" font-size="11">1</tspan></text>

  <!-- Right Resistor R -->
  <polyline points="400,85 408,90 392,98 408,106 392,114 408,122 392,130 400,135" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="418" y="116" font-family="serif" font-size="16" font-style="italic" fill="#111827">R</text>

  <!-- Caption -->
  <text x="250" y="205" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Figura 1: Rete elettrica per l'Esercizio 1-TS</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & K \\ -a & -b & -2b \end{bmatrix}; \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}; \quad C = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}$$

- Analizzare stabilità per $K \in [-2, 2]$.
- Posto $K = 2$, analizzare la raggiungibilità e osservabilità.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- progettare un osservatore lineare sullo stato;
