# Test TdS — Varianti A, B, C (19/07/2016)

- **Data:** 2016-07-19
- **Tipo:** `Test (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2016-07-19 Test TdS - varianti A B C.pdf](../../archive/raw_sources/02_banca_prove/04%20Test%20storici%202016-2019/2016-07-19%20Test%20TdS%20-%20varianti%20A%20B%20C.pdf)
- **Verifica visiva:** Verificato visivamente su 3 pagine ad alta risoluzione dell'originale.

---

## Pagina 1 — Variante A

*Cognome e Nome* — *Matricola*

**Test TDS-A del 19.07.2016**

### 1) Dato il seguente sistema continuo

$$
A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}
$$

- Studiare la stabilità
- Calcolare la risposta del sistema per un ingresso costante ($u(t) = 1$) e con

$$
x(0) = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
$$

- Studiare la controllabilità e progettare un controllore in modo da garantire la stabilità del sistema
- Studiare l'osservabilità e progettare un osservatore asintotico
- Progettare il regolatore in modo da garantire la stabilità del sistema.

### 2) Data il seguente schema a blocchi

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 185" width="640" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- u(s) -> Sum1 -->
  <line x1="40" y1="60" x2="98" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <text x="45" y="50" font-family="serif" font-style="italic" font-size="16" fill="#111827">u(s)</text>
  <text x="86" y="48" font-family="serif" font-size="15" fill="#111827">+</text>
  <circle cx="110" cy="60" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <!-- Sum1 -> F1(s) -->
  <line x1="120" y1="60" x2="178" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <rect x="180" y="42" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="218" y="65" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">(s)</tspan></text>
  <!-- F1(s) -> Sum2 -->
  <line x1="256" y1="60" x2="310" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <text x="298" y="80" font-family="serif" font-size="15" fill="#111827">+</text>
  <!-- d1(s) -> Sum2 -->
  <line x1="322" y1="22" x2="322" y2="48" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <text x="330" y="34" font-family="serif" font-style="italic" font-size="16" fill="#111827">d<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">(s)</tspan></text>
  <circle cx="322" cy="60" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <!-- Sum2 -> F2(s) -->
  <line x1="332" y1="60" x2="388" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <rect x="390" y="42" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="428" y="65" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">(s)</tspan></text>
  <!-- F2(s) -> y(s) -->
  <line x1="466" y1="60" x2="585" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <text x="545" y="50" font-family="serif" font-style="italic" font-size="16" fill="#111827">y(s)</text>
  <circle cx="525" cy="60" r="3.5" fill="#111827"/>
  <!-- Feedback path -->
  <polyline points="525,60 525,130 398,130" fill="none" stroke="#111827" stroke-width="1.8"/>
  <circle cx="390" cy="130" r="8" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="390" y1="168" x2="390" y2="140" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <text x="404" y="160" font-family="serif" font-style="italic" font-size="16" fill="#111827">d<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">(s)</tspan></text>
  <polyline points="382,130 110,130 110,72" fill="none" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-a)"/>
  <text x="90" y="92" font-family="serif" font-size="16" fill="#111827">-</text>
</svg>

$$
F_1(s) = 4, \quad F_2(s) = \frac{1}{s(s + 1)}
$$

- Calcolare la risposta quando
  - $u(t)$ segnale costante ad ampiezza unitaria
  - $d_1(t)$ un disturbo costante ad ampiezza $0.1$
  - $d_2(t)$ un disturbo di ampiezza unitaria e durata finita per $1\text{ [s]} \le t \le 2\text{ [s]}$

Data la funzione di trasferimento del sistema retroazionato $F_{cc}(s) = Y(s)/U(s)$:
- tracciare i diagrammi di Bode
- calcolare la risposta a regime al segnale sinusoidale $u(t) = 2\sin(1 \cdot t)$, $d_1(t) = 0$ e $d_2(t) = 0$
- tramite la realizzazione in forma canonica di controllabilità, progettare il regolatore in modo da posizionare gli autovalori a $\lambda = -1$

---

## Pagina 2 — Variante B

*Cognome e Nome* — *Matricola*

**Test TDS-B del 19.07.2016**

### 1) Dato il seguente sistema continuo

$$
A = \begin{bmatrix} -2 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 0 & 2 \end{bmatrix}
$$

- Studiare la stabilità
- Calcolare la risposta del sistema per un ingresso costante ($u(t) = 1$) e con

$$
x(0) = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
$$

- Studiare la controllabilità e progettare un controllore in modo da garantire la stabilità del sistema
- Studiare l'osservabilità e progettare un osservatore asintotico
- Progettare il regolatore in modo da garantire la stabilità del sistema.

### 2) Data il seguente schema a blocchi

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 185" width="640" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="40" y1="60" x2="98" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="45" y="50" font-family="serif" font-style="italic" font-size="16" fill="#111827">u(s)</text>
  <text x="86" y="48" font-family="serif" font-size="15" fill="#111827">+</text>
  <circle cx="110" cy="60" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="120" y1="60" x2="178" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <rect x="180" y="42" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="218" y="65" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="256" y1="60" x2="310" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="298" y="80" font-family="serif" font-size="15" fill="#111827">+</text>
  <line x1="322" y1="22" x2="322" y2="48" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="330" y="34" font-family="serif" font-style="italic" font-size="16" fill="#111827">d<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">(s)</tspan></text>
  <circle cx="322" cy="60" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="332" y1="60" x2="388" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <rect x="390" y="42" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="428" y="65" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="466" y1="60" x2="585" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="545" y="50" font-family="serif" font-style="italic" font-size="16" fill="#111827">y(s)</text>
  <circle cx="525" cy="60" r="3.5" fill="#111827"/>
  <polyline points="525,60 525,130 398,130" fill="none" stroke="#111827" stroke-width="1.8"/>
  <circle cx="390" cy="130" r="8" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="390" y1="168" x2="390" y2="140" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="404" y="160" font-family="serif" font-style="italic" font-size="16" fill="#111827">d<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">(s)</tspan></text>
  <polyline points="382,130 110,130 110,72" fill="none" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="90" y="92" font-family="serif" font-size="16" fill="#111827">-</text>
</svg>

$$
F_1(s) = 4, \quad F_2(s) = \frac{1}{s(s + 2)}
$$

- Calcolare la risposta quando
  - $u(t)$ segnale costante ad ampiezza unitaria
  - $d_1(t)$ un disturbo costante ad ampiezza $0.2$
  - $d_2(t)$ un disturbo di ampiezza unitaria e durata finita per $1\text{ [s]} \le t \le 2\text{ [s]}$

Data la funzione di trasferimento del sistema retroazionato $F_{cc}(s) = Y(s)/U(s)$:
- tracciare i diagrammi di Bode
- calcolare la risposta a regime al segnale sinusoidale $u(t) = 2\sin(2 \cdot t)$, $d_1(t) = 0$ e $d_2(t) = 0$
- tramite la realizzazione in forma canonica di controllabilità, progettare il regolatore in modo da posizionare gli autovalori a $\lambda = -1$

---

## Pagina 3 — Variante C

*Cognome e Nome* — *Matricola*

**Test TDS-C del 19.07.2016**

### 1) Dato il seguente sistema continuo

$$
A = \begin{bmatrix} -3 & 0 & 0 \\ 0 & 3 & 1 \\ 0 & 0 & 3 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 0 & 3 \end{bmatrix}
$$

- Studiare la stabilità
- Calcolare la risposta del sistema per un ingresso costante ($u(t) = 1$) e con

$$
x(0) = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
$$

- Studiare la controllabilità e progettare un controllore in modo da garantire la stabilità del sistema
- Studiare l'osservabilità e progettare un osservatore asintotico
- Progettare il regolatore in modo da garantire la stabilità del sistema.

### 2) Data il seguente schema a blocchi

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 185" width="640" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-c" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="40" y1="60" x2="98" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <text x="45" y="50" font-family="serif" font-style="italic" font-size="16" fill="#111827">u(s)</text>
  <text x="86" y="48" font-family="serif" font-size="15" fill="#111827">+</text>
  <circle cx="110" cy="60" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="120" y1="60" x2="178" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <rect x="180" y="42" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="218" y="65" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="256" y1="60" x2="310" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <text x="298" y="80" font-family="serif" font-size="15" fill="#111827">+</text>
  <line x1="322" y1="22" x2="322" y2="48" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <text x="330" y="34" font-family="serif" font-style="italic" font-size="16" fill="#111827">d<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">(s)</tspan></text>
  <circle cx="322" cy="60" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="332" y1="60" x2="388" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <rect x="390" y="42" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="428" y="65" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="466" y1="60" x2="585" y2="60" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <text x="545" y="50" font-family="serif" font-style="italic" font-size="16" fill="#111827">y(s)</text>
  <circle cx="525" cy="60" r="3.5" fill="#111827"/>
  <polyline points="525,60 525,130 398,130" fill="none" stroke="#111827" stroke-width="1.8"/>
  <circle cx="390" cy="130" r="8" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="390" y1="168" x2="390" y2="140" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <text x="404" y="160" font-family="serif" font-style="italic" font-size="16" fill="#111827">d<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">(s)</tspan></text>
  <polyline points="382,130 110,130 110,72" fill="none" stroke="#111827" stroke-width="1.8" marker-end="url(#arr-c)"/>
  <text x="90" y="92" font-family="serif" font-size="16" fill="#111827">-</text>
</svg>

$$
F_1(s) = 4, \quad F_2(s) = \frac{1}{s(s + 3)}
$$

- Calcolare la risposta quando
  - $u(t)$ segnale costante ad ampiezza unitaria
  - $d_1(t)$ rumore costante ad ampiezza $0.1$
  - $d_2(t)$ un disturbo di ampiezza unitaria e durata finita per $1\text{ [s]} \le t \le 2\text{ [s]}$

Data la funzione di trasferimento del sistema retroazionato $F_{cc}(s) = Y(s)/U(s)$:
- tracciare i diagrammi di Bode
- calcolare la risposta a regime al segnale sinusoidale $u(t) = 2\sin(3 \cdot t)$, $d_1(t) = 0$ e $d_2(t) = 0$
- tramite la realizzazione in forma canonica di controllabilità, progettare il regolatore in modo da posizionare gli autovalori a $\lambda = -1$
