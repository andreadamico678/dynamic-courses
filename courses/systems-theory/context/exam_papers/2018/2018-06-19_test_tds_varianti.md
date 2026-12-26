# Test TdS — Varianti A e B (19/06/2018)

- **Data:** 2018-06-19
- **Tipo:** `Test (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2018-06-19 Test TdS - varianti.pdf](../../archive/raw_sources/02_banca_prove/04%20Test%20storici%202016-2019/2018-06-19%20Test%20TdS%20-%20varianti.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale (4 pagine).

---

## Test A del 19.06.2018

### Esercizio 1 (Test A)

Dato il sistema a seguire dove $u(t) = V(t)$ e $y(t) = I(t)$:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 185" width="420" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-19a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Top and bottom rails -->
  <line x1="70" y1="26" x2="335" y2="26" stroke="#111827" stroke-width="2"/>
  <line x1="70" y1="158" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <!-- Current arrow I(t) -->
  <line x1="115" y1="26" x2="148" y2="26" stroke="#111827" stroke-width="2.5" marker-end="url(#arr-19a)"/>
  <text x="132" y="52" text-anchor="middle" font-family="serif" font-size="16" font-weight="600" fill="#111827">I(t)</text>
  <!-- Left branch: Voltage source V(t) -->
  <line x1="70" y1="26" x2="70" y2="70" stroke="#111827" stroke-width="2"/>
  <circle cx="70" cy="92" r="22" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="70" y="86" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">+</text>
  <path d="M 55 98 Q 62.5 89 70 98 Q 77.5 107 85 98" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="114" x2="70" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="98" y="97" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">V(t)</text>
  <!-- Middle branch: Inductor L -->
  <circle cx="185" cy="26" r="3.5" fill="#111827"/>
  <circle cx="185" cy="158" r="3.5" fill="#111827"/>
  <line x1="185" y1="26" x2="185" y2="66" stroke="#111827" stroke-width="2"/>
  <path d="M 185 66 Q 197 72 185 78 Q 197 84 185 90 Q 197 96 185 102 Q 197 108 185 114" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="114" x2="185" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="200" y="95" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">L</text>
  <!-- Right branch: Series R and C -->
  <line x1="335" y1="26" x2="335" y2="48" stroke="#111827" stroke-width="2"/>
  <polyline points="335,48 342,53 328,60 342,67 328,74 342,81 328,88 335,93" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="350" y="74" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">R</text>
  <line x1="335" y1="93" x2="335" y2="116" stroke="#111827" stroke-width="2"/>
  <line x1="319" y1="116" x2="351" y2="116" stroke="#111827" stroke-width="2.2"/>
  <line x1="319" y1="126" x2="351" y2="126" stroke="#111827" stroke-width="2.2"/>
  <line x1="335" y1="126" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="360" y="126" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">C</text>
</svg>

- determinare la rappresentazione in forma di stato parametrica assegnati $\{C = 1\ \mu\text{F},\ L_1 = 1\ \text{mH},\ R = 1\ \text{k}\Omega\}$
- calcolare la funzione di trasferimento
- calcolare la risposta del sistema quando $u(t) = 1$ e $x(0) = [1,\ 1]^T$.

### Esercizio 2 (Test A)

Data la seguente funzione di trasferimento:

$$
F(s) = \frac{s(s + 3)}{(s^2 + 5s + 6)}
$$

- tracciare il diagramma di Bode
- calcolare la risposta a regime al segnale sinusoidale $u(t) = 5\sin(2 \cdot t)$.

### Esercizio 3 (Test A)

Il sistema continuo $\Sigma$ a seguire:

$$
A = \begin{bmatrix} -1 & 0 & 0 \\ 1 & 0 & 1 \\ 1 & -6 & -5 \end{bmatrix} \qquad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \qquad C = \begin{bmatrix} 0 & 3 & 1 \end{bmatrix}
$$

- studiare la stabilità, la raggiungibilità, l'osservabilità
- calcolare la funzione di trasferimento
- progettare il controllore, in modo che la costante di tempo del sistema sia $0.1\ \text{s}$
- calcolare la risposta al gradino del sistema controllato
- progettare un regolatore lineare sullo stato in modo che la costante di tempo del sistema sia $0.1\ \text{s}$

### Test A — Risposte

**(1)**

**Rappresentazione parametrica**

$$
A = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad B = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad C = \begin{bmatrix} \qquad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta del sistema**

$$
y(t) =
$$

**(2)**

**Diagramma di Bode**

- [ ] MODULO
- [ ] FASE

**Risposta a regime al segnale sinusoidale**

$$
y(t) =
$$

**(3)**

| AUTOVALORE | STABILITA | RAGGIUNGIBILITA' | OSSERVBILITA' |
| :--- | :--- | :--- | :--- |
| | | | |
| | | | |
| | | | |

**Funzione di trasferimento**

$$
F(s) =
$$

| CONTROLLORE | REGOLATORE | |
| :--- | :--- | :--- |
| $K =$ | $K =$ | $L^T =$ |

**Risposta al gradino del sistema controllato**

$$
y(t) =
$$

---

## Test B del 19.06.2018

### Esercizio 1 (Test B)

Dato il sistema a seguire dove $u(t) = V(t)$ e $y(t) = I(t)$:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 185" width="420" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-19b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="70" y1="26" x2="335" y2="26" stroke="#111827" stroke-width="2"/>
  <line x1="70" y1="158" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <line x1="115" y1="26" x2="148" y2="26" stroke="#111827" stroke-width="2.5" marker-end="url(#arr-19b)"/>
  <text x="132" y="52" text-anchor="middle" font-family="serif" font-size="16" font-weight="600" fill="#111827">I(t)</text>
  <!-- Left branch: Voltage source V(t) -->
  <line x1="70" y1="26" x2="70" y2="70" stroke="#111827" stroke-width="2"/>
  <circle cx="70" cy="92" r="22" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="70" y="86" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">+</text>
  <path d="M 55 98 Q 62.5 89 70 98 Q 77.5 107 85 98" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="114" x2="70" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="98" y="97" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">V(t)</text>
  <!-- Middle branch: Inductor L -->
  <circle cx="185" cy="26" r="3.5" fill="#111827"/>
  <circle cx="185" cy="158" r="3.5" fill="#111827"/>
  <line x1="185" y1="26" x2="185" y2="66" stroke="#111827" stroke-width="2"/>
  <path d="M 185 66 Q 197 72 185 78 Q 197 84 185 90 Q 197 96 185 102 Q 197 108 185 114" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="114" x2="185" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="200" y="95" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">L</text>
  <!-- Right branch: Series R and C -->
  <line x1="335" y1="26" x2="335" y2="48" stroke="#111827" stroke-width="2"/>
  <polyline points="335,48 342,53 328,60 342,67 328,74 342,81 328,88 335,93" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="350" y="74" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">R</text>
  <line x1="335" y1="93" x2="335" y2="116" stroke="#111827" stroke-width="2"/>
  <line x1="319" y1="116" x2="351" y2="116" stroke="#111827" stroke-width="2.2"/>
  <line x1="319" y1="126" x2="351" y2="126" stroke="#111827" stroke-width="2.2"/>
  <line x1="335" y1="126" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="360" y="126" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">C</text>
</svg>

- determinare la rappresentazione in forma di stato parametrica assegnati $\{C = 1/2\ \mu\text{F},\ L = 1\ \text{mH},\ R = 2\ \text{k}\Omega\}$
- calcolare la funzione di trasferimento
- calcolare la risposta del sistema quando $u(t) = 1$ e $x(0) = [1,\ 1]^T$.

### Esercizio 2 (Test B)

Data la seguente funzione di trasferimento:

$$
F(s) = \frac{s(s + 1)}{(s^2 + 3s + 2)}
$$

- tracciare il diagramma di Bode
- calcolare la risposta a regime al segnale sinusoidale $u(t) = 5\sin(2 \cdot t)$.

### Esercizio 3 (Test B)

Il sistema continuo $\Sigma$ a seguire:

$$
A = \begin{bmatrix} -4 & 0 & 0 \\ 2 & 0 & 1 \\ 2 & -2 & -3 \end{bmatrix} \qquad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \qquad C = \begin{bmatrix} 0 & 1 & 1 \end{bmatrix}
$$

- studiare la stabilità, la raggiungibilità, l'osservabilità
- calcolare la funzione di trasferimento
- progettare il controllore, in modo che la costante di tempo del sistema sia $0.1\ \text{s}$
- calcolare la risposta al gradino del sistema controllato
- progettare un regolatore lineare sullo stato in modo che la costante di tempo del sistema sia $0.1\ \text{s}$

### Test B — Risposte

**(1)**

**Rappresentazione parametrica**

$$
A = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad B = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad C = \begin{bmatrix} \qquad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta del sistema**

$$
y(t) =
$$

**(2)**

**Diagramma di Bode**

- [ ] MODULO
- [ ] FASE

**Risposta a regime al segnale sinusoidale**

$$
y(t) =
$$

**(3)**

| AUTOVALORE | STABILITA | RAGGIUNGIBILITA' | OSSERVBILITA' |
| :--- | :--- | :--- | :--- |
| | | | |
| | | | |
| | | | |

**Funzione di trasferimento**

$$
F(s) =
$$

| CONTROLLORE | REGOLATORE | |
| :--- | :--- | :--- |
| $K =$ | $K =$ | $L^T =$ |

**Risposta al gradino del sistema controllato**

$$
y(t) =
$$
