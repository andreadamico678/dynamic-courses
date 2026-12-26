# Test TdS — Varianti A, B, C, D (07/05/2018)

- **Data:** 2018-05-07
- **Tipo:** `Test (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2018-05-07 Test TdS - varianti.pdf](../../archive/raw_sources/02_banca_prove/04%20Test%20storici%202016-2019/2018-05-07%20Test%20TdS%20-%20varianti.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale (8 pagine).

---

## Test A del 07.05.2018

### Esercizio 1 (Test A)

Dato il sistema a seguire dove $u(t) = I(t)$ e $y(t) = V_L(t)$, determinare la rappresentazione in forma di stato parametrica. Successivamente sostituire i valori numerici dei componenti $\{R = 2\ \text{k}\Omega,\ L = 2\ \text{mH},\ C = 1\ \mu\text{F}\}$ e calcolare la risposta all'impulso con $x(0) = [0,\ 0]^T$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 175" width="420" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Outer rails -->
  <line x1="70" y1="22" x2="335" y2="22" stroke="#111827" stroke-width="2"/>
  <line x1="70" y1="152" x2="335" y2="152" stroke="#111827" stroke-width="2"/>
  <!-- Left branch: Current source I(t) -->
  <line x1="70" y1="22" x2="70" y2="65" stroke="#111827" stroke-width="2"/>
  <circle cx="70" cy="87" r="22" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <path d="M 55 87 Q 62.5 76 70 87 Q 77.5 98 85 87" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="102" x2="70" y2="72" stroke="#111827" stroke-width="1.8"/>
  <polyline points="66,77 70,70 74,77" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="70" y1="109" x2="70" y2="152" stroke="#111827" stroke-width="2"/>
  <text x="98" y="92" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">I(t)</text>
  <!-- Middle branch: Resistor R -->
  <circle cx="185" cy="22" r="3.5" fill="#111827"/>
  <circle cx="185" cy="152" r="3.5" fill="#111827"/>
  <line x1="185" y1="22" x2="185" y2="64" stroke="#111827" stroke-width="2"/>
  <polyline points="185,64 192,69 178,76 192,83 178,90 192,97 178,104 185,109" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="109" x2="185" y2="152" stroke="#111827" stroke-width="2"/>
  <text x="200" y="92" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">R</text>
  <!-- Right branch: Series L and C -->
  <line x1="335" y1="22" x2="335" y2="42" stroke="#111827" stroke-width="2"/>
  <path d="M 335 42 Q 323 48 335 54 Q 323 60 335 66 Q 323 72 335 78 Q 323 84 335 90" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="348" y="69" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">L</text>
  <line x1="335" y1="90" x2="335" y2="112" stroke="#111827" stroke-width="2"/>
  <line x1="319" y1="112" x2="351" y2="112" stroke="#111827" stroke-width="2.2"/>
  <line x1="319" y1="122" x2="351" y2="122" stroke="#111827" stroke-width="2.2"/>
  <line x1="335" y1="122" x2="335" y2="152" stroke="#111827" stroke-width="2"/>
  <text x="360" y="122" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">C</text>
</svg>

### Esercizio 2 (Test A)

Dato il seguente schema a blocchi nel discreto: (a) derminare la funzione di trasferimento globale, (b) i primi tre campioni della risposta all'impulso, (c) la risposta all'impulso.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 155" width="560" height="155" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input to take-off to F1(z) -->
  <line x1="25" y1="40" x2="108" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <circle cx="52" cy="40" r="3.5" fill="#111827"/>
  <!-- Block F1(z) -->
  <rect x="110" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="148" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₁(z)</text>
  <!-- F1(z) to summing junction 1 -->
  <line x1="186" y1="40" x2="225" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <circle cx="232" cy="40" r="5" fill="#111827"/>
  <!-- Summing junction 1 to F2(z) -->
  <line x1="237" y1="40" x2="288" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <!-- Block F2(z) -->
  <rect x="290" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="328" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₂(z)</text>
  <!-- F2(z) to take-off and summing junction 2 -->
  <line x1="366" y1="40" x2="462" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <circle cx="408" cy="40" r="3.5" fill="#111827"/>
  <text x="448" y="31" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <circle cx="469" cy="40" r="5" fill="#111827"/>
  <!-- Output -->
  <line x1="474" y1="40" x2="532" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <!-- Inner feedback loop -->
  <polyline points="408,40 408,92 232,92 232,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <text x="218" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
  <!-- Outer feedforward branch -->
  <polyline points="52,40 52,130 469,130 469,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-a)"/>
  <text x="454" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
</svg>

$$
F_1(z) = \frac{z}{z - 1}, \qquad F_2(z) = \frac{1}{2z}
$$

### Esercizio 3 (Test A)

Dato il sistema a seguire calcolare la matrice delle funzioni di trasferimento e determinare l'evoluzine forzara $y(t)$, quando $u_1(t) = u_2(t) = \delta(t)$.

$$
A = \begin{bmatrix} -3 & 0 & 0 & 0 \\ 0 & -1 & 1 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -4 \end{bmatrix} \qquad B = \begin{bmatrix} 1 & 2 \\ 0 & 1 \\ 1 & 1 \\ 1 & 2 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 1 & 0 & 1 \end{bmatrix}
$$

### Test A — Risposte

**1)**

**Rappresentazione parametrica**

$$
A = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad B = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad C = \begin{bmatrix} \qquad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta all'impulso**

$$
y(t) =
$$

**2)**

**Funzione di trasferimento**

$$
F(z) =
$$

**Risposta all'impulso**

$$
y(n) =
$$

**I primi tre campioni della risposta all'impulso**

$$
\{y(0),\ y(1),\ y(2)\} =
$$

**3)**

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta all'impulso**

$$
y_F(t) =
$$

---

## Test B del 07.05.2018

### Esercizio 1 (Test B)

Dato il sistema a seguire dove $u(t) = V(t)$ e $y(t) = I(t)$, determinare la rappresentazione in forma di stato parametrica. Successivamente sostituire i valori numerici dei componenti $\{R = 1\ \text{k}\Omega,\ L = 1\ \text{mH},\ C = 1\ \mu\text{F}\}$ e calcolare la risposta al gradino con $x(0) = [0,\ 1]^T$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 185" width="420" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-b1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Outer rails -->
  <line x1="70" y1="26" x2="185" y2="26" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="26" x2="335" y2="26" stroke="#111827" stroke-width="2"/>
  <line x1="70" y1="158" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <!-- Current arrow I(t) -->
  <line x1="115" y1="26" x2="148" y2="26" stroke="#111827" stroke-width="2.5" marker-end="url(#arr-b1)"/>
  <text x="132" y="52" text-anchor="middle" font-family="serif" font-size="16" font-weight="600" fill="#111827">I(t)</text>
  <!-- Left branch: Voltage source V(t) -->
  <line x1="70" y1="26" x2="70" y2="70" stroke="#111827" stroke-width="2"/>
  <circle cx="70" cy="92" r="22" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="70" y="86" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">+</text>
  <path d="M 55 98 Q 62.5 89 70 98 Q 77.5 107 85 98" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="114" x2="70" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="98" y="97" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">V(t)</text>
  <!-- Middle branch: Resistor R -->
  <circle cx="185" cy="26" r="3.5" fill="#111827"/>
  <circle cx="185" cy="158" r="3.5" fill="#111827"/>
  <line x1="185" y1="26" x2="185" y2="68" stroke="#111827" stroke-width="2"/>
  <polyline points="185,68 192,73 178,80 192,87 178,94 192,101 178,108 185,113" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="113" x2="185" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="200" y="96" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">R</text>
  <!-- Right branch: Series L and C -->
  <line x1="335" y1="26" x2="335" y2="46" stroke="#111827" stroke-width="2"/>
  <path d="M 335 46 Q 323 52 335 58 Q 323 64 335 70 Q 323 76 335 82 Q 323 88 335 94" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="348" y="73" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">L</text>
  <line x1="335" y1="94" x2="335" y2="116" stroke="#111827" stroke-width="2"/>
  <line x1="319" y1="116" x2="351" y2="116" stroke="#111827" stroke-width="2.2"/>
  <line x1="319" y1="126" x2="351" y2="126" stroke="#111827" stroke-width="2.2"/>
  <line x1="335" y1="126" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="360" y="126" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">C</text>
</svg>

### Esercizio 2 (Test B)

Dato il seguente schema a blocchi nel discreto: (a) derminare la funzione di trasferimento globale, (b) i primi tre campioni della risposta all'impulso, (c) la risposta all'impulso.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 155" width="560" height="155" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-b2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="88" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <circle cx="52" cy="40" r="3.5" fill="#111827"/>
  <circle cx="95" cy="40" r="5" fill="#111827"/>
  <line x1="100" y1="40" x2="148" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <rect x="150" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="188" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₁(z)</text>
  <line x1="226" y1="40" x2="288" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <circle cx="268" cy="40" r="3.5" fill="#111827"/>
  <rect x="290" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="328" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₂(z)</text>
  <line x1="366" y1="40" x2="462" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <text x="448" y="31" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <circle cx="469" cy="40" r="5" fill="#111827"/>
  <line x1="474" y1="40" x2="532" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <!-- Inner feedback loop from output of F1(z) to summing junction before F1(z) -->
  <polyline points="268,40 268,92 95,92 95,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <text x="81" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
  <!-- Outer feedforward branch -->
  <polyline points="52,40 52,130 469,130 469,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-b2)"/>
  <text x="454" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
</svg>

$$
F_1(z) = \frac{1}{3z}, \qquad F_2(z) = \frac{z}{z - 1}
$$

### Esercizio 3 (Test B)

Dato il sistema a seguire calcolare la matrice delle funzioni di trasferimento e determinare l'evoluzine forzara $y(t)$, quando $u(t) = \delta(t)$.

$$
A = \begin{bmatrix} -1 & 0 & 0 & 0 \\ 0 & -2 & 1 & 0 \\ 0 & 0 & -2 & 0 \\ 0 & 0 & 0 & -3 \end{bmatrix} \qquad B = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 1 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 2 & 2 & 1 \\ 1 & 1 & 0 & 1 \end{bmatrix}
$$

### Test B — Risposte

**1)**

**Rappresentazione parametrica**

$$
A = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad B = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad C = \begin{bmatrix} \qquad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta al gradino**

$$
y(t) =
$$

**2)**

**Funzione di trasferimento**

$$
F(z) =
$$

**Risposta all'impulso**

$$
y(n) =
$$

**I primi tre campioni della risposta all'impulso**

$$
\{y(0),\ y(1),\ y(2)\} =
$$

**3)**

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta all'impulso**

$$
y_F(t) =
$$

---

## Test C del 07.05.2018

### Esercizio 1 (Test C)

Dato il sistema a seguire dove $u(t) = I(t)$ e $y(t) = V_L(t)$, determinare la rappresentazione in forma di stato parametrica. Successivamente sostituire i valori numerici dei componenti $\{R = 3\ \text{k}\Omega,\ L = 3\ \text{mH},\ C = 1\ \mu\text{F}\}$ e calcolare la risposta all'impulso con $x(0) = [0,\ 0]^T$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 175" width="420" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <line x1="70" y1="22" x2="335" y2="22" stroke="#111827" stroke-width="2"/>
  <line x1="70" y1="152" x2="335" y2="152" stroke="#111827" stroke-width="2"/>
  <!-- Current source I(t) -->
  <line x1="70" y1="22" x2="70" y2="65" stroke="#111827" stroke-width="2"/>
  <circle cx="70" cy="87" r="22" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <path d="M 55 87 Q 62.5 76 70 87 Q 77.5 98 85 87" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="102" x2="70" y2="72" stroke="#111827" stroke-width="1.8"/>
  <polyline points="66,77 70,70 74,77" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="70" y1="109" x2="70" y2="152" stroke="#111827" stroke-width="2"/>
  <text x="98" y="92" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">I(t)</text>
  <!-- Resistor R -->
  <circle cx="185" cy="22" r="3.5" fill="#111827"/>
  <circle cx="185" cy="152" r="3.5" fill="#111827"/>
  <line x1="185" y1="22" x2="185" y2="64" stroke="#111827" stroke-width="2"/>
  <polyline points="185,64 192,69 178,76 192,83 178,90 192,97 178,104 185,109" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="109" x2="185" y2="152" stroke="#111827" stroke-width="2"/>
  <text x="200" y="92" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">R</text>
  <!-- Series L and C -->
  <line x1="335" y1="22" x2="335" y2="42" stroke="#111827" stroke-width="2"/>
  <path d="M 335 42 Q 323 48 335 54 Q 323 60 335 66 Q 323 72 335 78 Q 323 84 335 90" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="348" y="69" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">L</text>
  <line x1="335" y1="90" x2="335" y2="112" stroke="#111827" stroke-width="2"/>
  <line x1="319" y1="112" x2="351" y2="112" stroke="#111827" stroke-width="2.2"/>
  <line x1="319" y1="122" x2="351" y2="122" stroke="#111827" stroke-width="2.2"/>
  <line x1="335" y1="122" x2="335" y2="152" stroke="#111827" stroke-width="2"/>
  <text x="360" y="122" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">C</text>
</svg>

### Esercizio 2 (Test C)

Dato il seguente schema a blocchi nel discreto: (a) derminare la funzione di trasferimento globale, (b) i primi tre campioni della risposta all'impulso, (c) la risposta all'impulso.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 155" width="560" height="155" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-c2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="88" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <circle cx="52" cy="40" r="3.5" fill="#111827"/>
  <circle cx="95" cy="40" r="5" fill="#111827"/>
  <line x1="100" y1="40" x2="148" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <rect x="150" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="188" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₁(z)</text>
  <line x1="226" y1="40" x2="288" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <circle cx="268" cy="40" r="3.5" fill="#111827"/>
  <rect x="290" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="328" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₂(z)</text>
  <line x1="366" y1="40" x2="462" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <text x="448" y="31" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <circle cx="469" cy="40" r="5" fill="#111827"/>
  <line x1="474" y1="40" x2="532" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <polyline points="268,40 268,92 95,92 95,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <text x="81" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
  <polyline points="52,40 52,130 469,130 469,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-c2)"/>
  <text x="454" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
</svg>

$$
F_1(z) = \frac{1}{2z}, \qquad F_2(z) = \frac{z}{z - 1}
$$

### Esercizio 3 (Test C)

Dato il sistema a seguire calcolare la matrice delle funzioni di trasferimento e determinare l'evoluzine forzara $y(t)$, quando $u_1(t) = u_2(t) = \delta(t)$.

$$
A = \begin{bmatrix} -1 & 0 & 0 & 0 \\ 0 & -3 & 1 & 0 \\ 0 & 0 & -3 & 0 \\ 0 & 0 & 0 & -4 \end{bmatrix} \qquad B = \begin{bmatrix} 1 & 3 \\ 0 & 1 \\ 1 & 1 \\ 1 & 3 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 1 & 0 & 1 \end{bmatrix}
$$

### Test C — Risposte

**1)**

**Rappresentazione parametrica**

$$
A = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad B = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad C = \begin{bmatrix} \qquad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta all'impulso**

$$
y(t) =
$$

**2)**

**Funzione di trasferimento**

$$
F(z) =
$$

**Risposta all'impulso**

$$
y(n) =
$$

**I primi tre campioni della risposta all'impulso**

$$
\{y(0),\ y(1),\ y(2)\} =
$$

**3)**

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta all'impulso**

$$
y_F(t) =
$$

---

## Test D del 07.05.2018

### Esercizio 1 (Test D)

Dato il sistema a seguire dove $u(t) = v(t)$ e $y(t) = I(t)$, determinare la rappresentazione in forma di stato parametrica. Successivamente sostituire i valori numerici dei componenti $\{R = 2\ \text{k}\Omega,\ L = 1\ \text{mH},\ C = 1\ \mu\text{F}\}$ e calcolare la risposta al gradino con $x(0) = [0,\ 1]^T$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 185" width="420" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-d1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="70" y1="26" x2="185" y2="26" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="26" x2="335" y2="26" stroke="#111827" stroke-width="2"/>
  <line x1="70" y1="158" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <line x1="115" y1="26" x2="148" y2="26" stroke="#111827" stroke-width="2.5" marker-end="url(#arr-d1)"/>
  <text x="132" y="52" text-anchor="middle" font-family="serif" font-size="16" font-weight="600" fill="#111827">I(t)</text>
  <!-- Voltage source V(t) -->
  <line x1="70" y1="26" x2="70" y2="70" stroke="#111827" stroke-width="2"/>
  <circle cx="70" cy="92" r="22" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="70" y="86" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">+</text>
  <path d="M 55 98 Q 62.5 89 70 98 Q 77.5 107 85 98" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="114" x2="70" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="98" y="97" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">V(t)</text>
  <!-- Resistor R -->
  <circle cx="185" cy="26" r="3.5" fill="#111827"/>
  <circle cx="185" cy="158" r="3.5" fill="#111827"/>
  <line x1="185" y1="26" x2="185" y2="68" stroke="#111827" stroke-width="2"/>
  <polyline points="185,68 192,73 178,80 192,87 178,94 192,101 178,108 185,113" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="185" y1="113" x2="185" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="200" y="96" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">R</text>
  <!-- Series L and C -->
  <line x1="335" y1="26" x2="335" y2="46" stroke="#111827" stroke-width="2"/>
  <path d="M 335 46 Q 323 52 335 58 Q 323 64 335 70 Q 323 76 335 82 Q 323 88 335 94" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="348" y="73" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">L</text>
  <line x1="335" y1="94" x2="335" y2="116" stroke="#111827" stroke-width="2"/>
  <line x1="319" y1="116" x2="351" y2="116" stroke="#111827" stroke-width="2.2"/>
  <line x1="319" y1="126" x2="351" y2="126" stroke="#111827" stroke-width="2.2"/>
  <line x1="335" y1="126" x2="335" y2="158" stroke="#111827" stroke-width="2"/>
  <text x="360" y="126" font-family="sans-serif" font-size="14" fill="#6366f1" font-weight="600">C</text>
</svg>

### Esercizio 2 (Test D)

Dato il seguente schema a blocchi nel discreto: (a) derminare la funzione di trasferimento globale, (b) i primi tre campioni della risposta all'impulso, (c) la risposta all'impulso.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 155" width="560" height="155" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-d2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="108" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <circle cx="52" cy="40" r="3.5" fill="#111827"/>
  <rect x="110" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="148" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₁(z)</text>
  <line x1="186" y1="40" x2="225" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <circle cx="232" cy="40" r="5" fill="#111827"/>
  <line x1="237" y1="40" x2="288" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <rect x="290" y="22" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="328" y="45" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₂(z)</text>
  <line x1="366" y1="40" x2="462" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <circle cx="408" cy="40" r="3.5" fill="#111827"/>
  <text x="448" y="31" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <circle cx="469" cy="40" r="5" fill="#111827"/>
  <line x1="474" y1="40" x2="532" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <polyline points="408,40 408,92 232,92 232,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <text x="218" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
  <polyline points="52,40 52,130 469,130 469,47" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-d2)"/>
  <text x="454" y="64" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
</svg>

$$
F_1(z) = \frac{z}{z - 1}, \qquad F_2(z) = \frac{1}{3z}
$$

### Esercizio 3 (Test D)

Dato il sistema a seguire calcolare la matrice delle funzioni di trasferimento e determinare l'evoluzine forzara $y(t)$, quando $u(t) = \delta(t)$.

$$
A = \begin{bmatrix} -2 & 0 & 0 & 0 \\ 0 & -3 & 1 & 0 \\ 0 & 0 & -3 & 0 \\ 0 & 0 & 0 & -1 \end{bmatrix} \qquad B = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 1 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 3 & 3 & 1 \\ 1 & 1 & 0 & 1 \end{bmatrix}
$$

### Test D — Risposte

**1)**

**Rappresentazione parametrica**

$$
A = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad B = \begin{bmatrix} \qquad \\ \qquad \end{bmatrix} \quad C = \begin{bmatrix} \qquad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta al gradino**

$$
y(t) =
$$

**2)**

**Funzione di trasferimento**

$$
F(z) =
$$

**Risposta all'impulso**

$$
y(n) =
$$

**I primi tre campioni della risposta all'impulso**

$$
\{y(0),\ y(1),\ y(2)\} =
$$

**3)**

**Funzione di trasferimento**

$$
F(s) =
$$

**Risposta all'impulso**

$$
y_F(t) =
$$
