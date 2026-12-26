# Test TdS — Varianti A, B, C, D (29/04/2019)

- **Data:** 2019-04-29
- **Tipo:** `Test (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2019-04-29 Test TdS - varianti.pdf](../../archive/raw_sources/02_banca_prove/04%20Test%20storici%202016-2019/2019-04-29%20Test%20TdS%20-%20varianti.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

## Test A (Pagine 1–2)

### Pagina 1 — Test A

**Test A del 29.04.2019**

1) Dato il sistema a seguire dove $\{u(t) = I(t)\text{ e }y(t) = I_c(t)\}$, determinare la rappresentazione in forma di stato parametrica assumendo $\{x_1(t) = I_L(t)\text{ e }x_2(t) = V_c(t)\}$. Successivamente sostituire i valori numerici dei componenti $\{R_1 = 1\ \text{k}\Omega,\ L = 1\ \text{mH},\ C = 1\ \mu\text{F}\}$ calcolare la funzione di trasferimento e studiare la stabilità del sistema al variare di $R_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 175" width="560" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Top wire -->
  <line x1="90" y1="45" x2="150" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 150 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="175" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R1</text>
  <line x1="200" y1="45" x2="310" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 310 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="335" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R2</text>
  <line x1="360" y1="45" x2="465" y2="45" stroke="#111827" stroke-width="2"/>

  <!-- Bottom wire -->
  <line x1="90" y1="150" x2="465" y2="150" stroke="#111827" stroke-width="2"/>

  <!-- Left source I(t) -->
  <line x1="90" y1="45" x2="90" y2="75" stroke="#111827" stroke-width="2"/>
  <text x="98" y="71" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827">+</text>
  <circle cx="90" cy="95" r="20" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <path d="M 78 95 q 6 -10 12 0 t 12 0" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="90" y1="115" x2="90" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="58" y="76" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827" text-anchor="end">I(t)</text>

  <!-- Middle branch L1 -->
  <circle cx="255" cy="45" r="3.5" fill="#111827"/>
  <circle cx="255" cy="150" r="3.5" fill="#111827"/>
  <line x1="255" y1="45" x2="255" y2="72" stroke="#111827" stroke-width="2"/>
  <path d="M 255 72 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="255" y1="124" x2="255" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="236" y="103" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">L1</text>

  <!-- Right branch C1 -->
  <line x1="465" y1="45" x2="465" y2="92" stroke="#111827" stroke-width="2"/>
  <line x1="448" y1="92" x2="482" y2="92" stroke="#111827" stroke-width="2.5"/>
  <line x1="448" y1="103" x2="482" y2="103" stroke="#111827" stroke-width="2.5"/>
  <line x1="465" y1="103" x2="465" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="442" y="102" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">C1</text>
</svg>

2) Determinate le funzioni di trasferimento $\{F_1(s)\text{ e }F_2(s)\}$ dei sistemi continui $\{S_1\text{ e }S_2\}$. Collegarle secondo lo schema a blocchi a seguire e determinare: le funzioni di trasferimento $\{G_1(s)\text{ e }G_2(s)\}$ e la risposta del sistema (evoluzione forzata) quando $\{u(t) = 1\text{ e }d(t) = \delta(t)\}$.

$$S_1: \left\{\ A_1 = [-4] \quad B_1 = [2] \quad C_1 = [1/2] \quad D_1 = [1]\ \right\}$$

$$S_2: \left\{\ A_2 = \begin{bmatrix} 0 & -25 \\ 1 & -10 \end{bmatrix} \quad B_2 = \begin{bmatrix} 4 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 0 & 1 \end{bmatrix}\ \right\}$$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 165" width="600" height="165" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-0429a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>

  <!-- u(s) to Sum 1 -->
  <line x1="55" y1="65" x2="104" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>
  <text x="64" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">u(s)</text>
  <text x="95" y="54" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>
  <text x="94" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#111827">-</text>

  <!-- Sum 1 -->
  <circle cx="112" cy="65" r="5" fill="#111827"/>
  <line x1="117" y1="65" x2="156" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>

  <!-- Block F1(s) -->
  <rect x="160" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="202" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₁(s)</text>

  <!-- F1(s) to Sum 2 -->
  <line x1="244" y1="65" x2="294" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>
  <text x="284" y="84" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>

  <!-- Sum 2 + d(s) -->
  <circle cx="302" cy="65" r="5" fill="#111827"/>
  <line x1="302" y1="26" x2="302" y2="57" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>
  <text x="314" y="34" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="start">d(s)</text>

  <!-- Sum 2 to F2(s) -->
  <line x1="307" y1="65" x2="348" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>

  <!-- Block F2(s) -->
  <rect x="352" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="394" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₂(s)</text>

  <!-- F2(s) to y(s) -->
  <line x1="436" y1="65" x2="545" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>
  <text x="515" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">y(s)</text>

  <!-- Feedback loop -->
  <circle cx="495" cy="65" r="3" fill="#111827"/>
  <polyline points="495,65 495,126 112,126 112,73" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429a)"/>
</svg>

3) Dato il **sistema discreto $\{S\}$** a seguire calcolare la matrice delle funzioni di trasferimento, studiare la stabilità e determinare l'evoluzione forzata $y(t)$ quando $\{u_1(t) = u_2(t) = \delta(t)\}$.

$$A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix} \qquad B = \begin{bmatrix} 1 & 0 \\ 1 & 0 \\ 0 & 1 \\ 0 & 1 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 1 & 1 & 0 \end{bmatrix}$$

### Pagina 2 — Test A - Risposte (Modulo in bianco)

**TEST A- RISPOSTE**

1) **RAPPRESENTAZIONE PARAMETRICA**

$$A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \qquad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \qquad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \qquad D = \begin{bmatrix} \quad \end{bmatrix}$$

**FUNZIONE DI TRASFERIMENTO**

$F(s) =$

**STUDIO DELLA STABILITA' Al VARIARE DI R2**

| Asintotica Stab. | Semplice Stab. | Debole Inst. | Forte Inst. |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

2) **FUNZIONI DI TRASFERIMENTO**

| F1(s) | F2(s) | G1(s) | G2(s) |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**RISPOSTA CON $\{u(t)=1\text{ e }d(t)=\delta(t)\}$**

$y(t) =$

3) **FUNZIONE DI TRASFERIMENTO**

$M(s) =$

**STUDIARE LA STABILITA'**

| $\lambda_1$ | | $\lambda_2$ | | $\lambda_3$ | | $\lambda_3$ *(sic)* | | $S$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**EVOLUZIONE FORMZATA** *(sic nel testo originale)*

$y_F(t) =$

---

## Test B (Pagine 3–4)

### Pagina 3 — Test B

**Test B del 29.04.2019**

1) Dato il sistema a seguire dove $\{u(t) = V(t)\text{ e }y(t) = V_{R1}(t)\}$, determinare la rappresentazione in forma di stato parametrica assumendo $\{x_1(t) = V_c(t)\text{ e }x_2(t) = I_L(t)\}$. Successivamente sostituire i valori numerici dei componenti $\{R_1 = 1\ \text{k}\Omega,\ L = 1\ \text{mH},\ C = 1\ \mu\text{F}\}$ calcolare la funzione di trasferimento e studiare la stabilità del sistema al variare di $R_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 175" width="560" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Top wire -->
  <line x1="90" y1="45" x2="150" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 150 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="175" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R1</text>
  <line x1="200" y1="45" x2="310" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 310 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="335" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R2</text>
  <line x1="360" y1="45" x2="465" y2="45" stroke="#111827" stroke-width="2"/>

  <!-- Bottom wire -->
  <line x1="90" y1="150" x2="465" y2="150" stroke="#111827" stroke-width="2"/>

  <!-- Left source V(t) -->
  <line x1="90" y1="45" x2="90" y2="75" stroke="#111827" stroke-width="2"/>
  <text x="98" y="71" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827">+</text>
  <circle cx="90" cy="95" r="20" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <path d="M 78 95 q 6 -10 12 0 t 12 0" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="90" y1="115" x2="90" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="58" y="76" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827" text-anchor="end">V(t)</text>

  <!-- Middle branch C1 -->
  <circle cx="255" cy="45" r="3.5" fill="#111827"/>
  <circle cx="255" cy="150" r="3.5" fill="#111827"/>
  <line x1="255" y1="45" x2="255" y2="92" stroke="#111827" stroke-width="2"/>
  <line x1="238" y1="92" x2="272" y2="92" stroke="#111827" stroke-width="2.5"/>
  <line x1="238" y1="103" x2="272" y2="103" stroke="#111827" stroke-width="2.5"/>
  <line x1="255" y1="103" x2="255" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="232" y="102" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">C1</text>

  <!-- Right branch L1 -->
  <line x1="465" y1="45" x2="465" y2="72" stroke="#111827" stroke-width="2"/>
  <path d="M 465 72 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="465" y1="124" x2="465" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="448" y="103" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">L1</text>
</svg>

2) Determinate le funzioni di trasferimento $\{F_1(s)\text{ e }F_2(s)\}$ dei sistemi continui $\{S_1\text{ e }S_2\}$. Collegarle secondo lo schema a blocchi a seguire e determinare: le funzioni di trasferimento $\{G_1(s)\text{ e }G_2(s)\}$ e la risposta del sistema (evoluzione forzata) quando $\{u(t) = 1\text{ e }d(t) = \delta(t)\}$.

$$S_1: \left\{\ A_1 = [-2] \quad B_1 = [1/3] \quad C_1 = [3] \quad D_1 = [1]\ \right\}$$

$$S_2: \left\{\ A_2 = \begin{bmatrix} 0 & 1 \\ -9 & -6 \end{bmatrix} \quad B_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 2 & 1 \end{bmatrix}\ \right\}$$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 165" width="600" height="165" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-0429b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>

  <line x1="55" y1="65" x2="104" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>
  <text x="64" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">u(s)</text>
  <text x="95" y="54" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>
  <text x="94" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#111827">-</text>

  <circle cx="112" cy="65" r="5" fill="#111827"/>
  <line x1="117" y1="65" x2="156" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>

  <rect x="160" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="202" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₁(s)</text>

  <line x1="244" y1="65" x2="294" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>
  <text x="284" y="84" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>

  <circle cx="302" cy="65" r="5" fill="#111827"/>
  <line x1="302" y1="26" x2="302" y2="57" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>
  <text x="314" y="34" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="start">d(s)</text>

  <line x1="307" y1="65" x2="348" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>

  <rect x="352" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="394" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₂(s)</text>

  <line x1="436" y1="65" x2="545" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>
  <text x="515" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">y(s)</text>

  <circle cx="495" cy="65" r="3" fill="#111827"/>
  <polyline points="495,65 495,126 112,126 112,73" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429b)"/>
</svg>

3) Dato il **sistema discreto** a seguire calcolare la matrice delle funzioni di trasferimento, studiare la stabilità e determinare l'evoluzione forzata $y(t)$ quando $\{u(t) = \delta(t)\}$.

$$A = \begin{bmatrix} -1/2 & 0 & 0 & 0 \\ 0 & 1/2 & 0 & 0 \\ 0 & 0 & -1 & 1 \\ 0 & 0 & 0 & -1 \end{bmatrix} \qquad B = \begin{bmatrix} 1 \\ 1 \\ 0 \\ 1 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}$$

### Pagina 4 — Test B - Risposte (Modulo in bianco)

**TEST B- RISPOSTE**

1) **RAPPRESENTAZIONE PARAMETRICA**

$$A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \qquad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \qquad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \qquad D = \begin{bmatrix} \quad \end{bmatrix}$$

**FUNZIONE DI TRASFERIMENTO**

$F(s) =$

**STUDIO DELLA STABILITA' Al VARIARE DI R2**

| Asintotica Stab. | Semplice Stab. | Debole Inst. | Forte Inst. |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

2) **FUNZIONI DI TRASFERIMENTO**

| F1(s) | F2(s) | G1(s) | G2(s) |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**RISPOSTA CON $\{u(t)=1\text{ e }d(t)=\delta(t)\}$**

$y(t) =$

3) **FUNZIONE DI TRASFERIMENTO**

$M(s) =$

**STUDIARE LA STABILITA'**

| $\lambda_1$ | | $\lambda_2$ | | $\lambda_3$ | | $\lambda_3$ *(sic)* | | $S$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**EVOLUZIONE FORMZATA** *(sic nel testo originale)*

$y_F(t) =$

---

## Test C (Pagine 5–6)

### Pagina 5 — Test C

**Test C del 29.04.2019**

1) Dato il sistema a seguire dove $\{u(t) = I(t)\text{ e }y(t) = V_{R2}(t)\}$, determinare la rappresentazione in forma di stato parametrica assumendo $\{x_1(t) = V_c(t)\text{ e }x_2(t) = I_L(t)\}$. Successivamente sostituire i valori numerici dei componenti $\{R_1 = 1\ \text{k}\Omega,\ L = 1\ \text{mH},\ C = 1\ \mu\text{F}\}$ calcolare la funzione di trasferimento e studiare la stabilità del sistema al variare di $R_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 175" width="560" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <line x1="90" y1="45" x2="150" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 150 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="175" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R1</text>
  <line x1="200" y1="45" x2="310" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 310 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="335" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R2</text>
  <line x1="360" y1="45" x2="465" y2="45" stroke="#111827" stroke-width="2"/>

  <line x1="90" y1="150" x2="465" y2="150" stroke="#111827" stroke-width="2"/>

  <line x1="90" y1="45" x2="90" y2="75" stroke="#111827" stroke-width="2"/>
  <text x="98" y="71" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827">+</text>
  <circle cx="90" cy="95" r="20" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <path d="M 78 95 q 6 -10 12 0 t 12 0" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="90" y1="115" x2="90" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="58" y="76" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827" text-anchor="end">I(t)</text>

  <circle cx="255" cy="45" r="3.5" fill="#111827"/>
  <circle cx="255" cy="150" r="3.5" fill="#111827"/>
  <line x1="255" y1="45" x2="255" y2="72" stroke="#111827" stroke-width="2"/>
  <path d="M 255 72 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="255" y1="124" x2="255" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="236" y="103" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">L1</text>

  <line x1="465" y1="45" x2="465" y2="92" stroke="#111827" stroke-width="2"/>
  <line x1="448" y1="92" x2="482" y2="92" stroke="#111827" stroke-width="2.5"/>
  <line x1="448" y1="103" x2="482" y2="103" stroke="#111827" stroke-width="2.5"/>
  <line x1="465" y1="103" x2="465" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="442" y="102" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">C1</text>
</svg>

2) Determinate le funzioni di trasferimento $\{F_1(s)\text{ e }F_2(s)\}$ dei sistemi continui $\{S_1\text{ e }S_2\}$. Collegarle secondo lo schema a blocchi a seguire e determinare: le funzioni di trasferimento $\{G_1(s)\text{ e }G_2(s)\}$ e la risposta del sistema (evoluzione forzata) quando $\{u(t) = 1\text{ e }d(t) = \delta(t)\}$.

$$S_1: \left\{\ A_1 = [-3] \quad B_1 = [1/2] \quad C_1 = [2] \quad D_1 = [1]\ \right\}$$

$$S_2: \left\{\ A_2 = \begin{bmatrix} 0 & -16 \\ 1 & -8 \end{bmatrix} \quad B_2 = \begin{bmatrix} 3 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 0 & 1 \end{bmatrix}\ \right\}$$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 165" width="600" height="165" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-0429c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>

  <line x1="55" y1="65" x2="104" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>
  <text x="64" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">u(s)</text>
  <text x="95" y="54" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>
  <text x="94" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#111827">-</text>

  <circle cx="112" cy="65" r="5" fill="#111827"/>
  <line x1="117" y1="65" x2="156" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>

  <rect x="160" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="202" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₁(s)</text>

  <line x1="244" y1="65" x2="294" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>
  <text x="284" y="84" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>

  <circle cx="302" cy="65" r="5" fill="#111827"/>
  <line x1="302" y1="26" x2="302" y2="57" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>
  <text x="314" y="34" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="start">d(s)</text>

  <line x1="307" y1="65" x2="348" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>

  <rect x="352" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="394" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₂(s)</text>

  <line x1="436" y1="65" x2="545" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>
  <text x="515" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">y(s)</text>

  <circle cx="495" cy="65" r="3" fill="#111827"/>
  <polyline points="495,65 495,126 112,126 112,73" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429c)"/>
</svg>

3) Dato il **sistema discreto $\{S\}$** a seguire calcolare la matrice delle funzioni di trasferimento, studiare la stabilità e determinare l'evoluzione forzata $y(t)$ quando $\{u(t) = \delta(t)\}$.

$$A = \begin{bmatrix} -1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix} \qquad B = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 1 \end{bmatrix} \qquad C = \begin{bmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 0 & 1 \end{bmatrix}$$

### Pagina 6 — Test C - Risposte (Modulo in bianco)

**TEST C- RISPOSTE**

1) **RAPPRESENTAZIONE PARAMETRICA**

$$A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \qquad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \qquad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \qquad D = \begin{bmatrix} \quad \end{bmatrix}$$

**FUNZIONE DI TRASFERIMENTO**

$F(s) =$

**STUDIO DELLA STABILITA' Al VARIARE DI R2**

| Asintotica Stab. | Semplice Stab. | Debole Inst. | Forte Inst. |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

2) **FUNZIONI DI TRASFERIMENTO**

| F1(s) | F2(s) | G1(s) | G2(s) |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**RISPOSTA CON $\{u(t)=1\text{ e }d(t)=\delta(t)\}$**

$y(t) =$

3) **FUNZIONE DI TRASFERIMENTO**

$M(s) =$

**STUDIARE LA STABILITA'**

| $\lambda_1$ | | $\lambda_2$ | | $\lambda_3$ | | $\lambda_3$ *(sic)* | | $S$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**EVOLUZIONE FORMZATA** *(sic nel testo originale)*

$y_F(t) =$

---

## Test D (Pagine 7–8)

### Pagina 7 — Test D

**Test D del 29.04.2019**

4) Dato il sistema a seguire dove $\{u(t) = V(t)\text{ e }y(t) = V_{R2}(t)\}$, determinare la rappresentazione in forma di stato parametrica assumendo $\{x_1(t) = I_L(t)\text{ e }x_2(t) = V_c(t)\}$. Successivamente sostituire i valori numerici dei componenti $\{R_1 = 1\ \text{k}\Omega,\ L = 1\ \text{mH},\ C = 1\ \mu\text{F}\}$ calcolare la funzione di trasferimento e studiare la stabilità del sistema al variare di $R_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 175" width="560" height="175" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <line x1="90" y1="45" x2="150" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 150 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="175" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R1</text>
  <line x1="200" y1="45" x2="310" y2="45" stroke="#111827" stroke-width="2"/>
  <path d="M 310 45 l 5 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 5 -8" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="335" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="middle">R2</text>
  <line x1="360" y1="45" x2="465" y2="45" stroke="#111827" stroke-width="2"/>

  <line x1="90" y1="150" x2="465" y2="150" stroke="#111827" stroke-width="2"/>

  <line x1="90" y1="45" x2="90" y2="75" stroke="#111827" stroke-width="2"/>
  <text x="98" y="71" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827">+</text>
  <circle cx="90" cy="95" r="20" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <path d="M 78 95 q 6 -10 12 0 t 12 0" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="90" y1="115" x2="90" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="58" y="76" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827" text-anchor="end">V(t)</text>

  <circle cx="255" cy="45" r="3.5" fill="#111827"/>
  <circle cx="255" cy="150" r="3.5" fill="#111827"/>
  <line x1="255" y1="45" x2="255" y2="92" stroke="#111827" stroke-width="2"/>
  <line x1="238" y1="92" x2="272" y2="92" stroke="#111827" stroke-width="2.5"/>
  <line x1="238" y1="103" x2="272" y2="103" stroke="#111827" stroke-width="2.5"/>
  <line x1="255" y1="103" x2="255" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="232" y="102" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">C1</text>

  <line x1="465" y1="45" x2="465" y2="72" stroke="#111827" stroke-width="2"/>
  <path d="M 465 72 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13 a 7,7 0 0,1 0,13" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="465" y1="124" x2="465" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="448" y="103" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#111827" text-anchor="end">L1</text>
</svg>

5) Determinate le funzioni di trasferimento $\{F_1(s)\text{ e }F_2(s)\}$ dei sistemi continui $\{S_1\text{ e }S_2\}$. Collegarle secondo lo schema a blocchi a seguire e determinare: le funzioni di trasferimento $\{G_1(s)\text{ e }G_2(s)\}$ e la risposta del sistema (evoluzione forzata) quando $\{u(t) = 1\text{ e }d(t) = \delta(t)\}$.

$$S_1: \left\{\ A_1 = [-1] \quad B_1 = [1] \quad C_1 = [1] \quad D_1 = [1]\ \right\}$$

$$S_2: \left\{\ A_2 = \begin{bmatrix} 0 & 1 \\ -4 & -4 \end{bmatrix} \quad B_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 1 & 1 \end{bmatrix}\ \right\}$$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 165" width="600" height="165" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-0429d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>

  <line x1="55" y1="65" x2="104" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>
  <text x="64" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">u(s)</text>
  <text x="95" y="54" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>
  <text x="94" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#111827">-</text>

  <circle cx="112" cy="65" r="5" fill="#111827"/>
  <line x1="117" y1="65" x2="156" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>

  <rect x="160" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="202" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₁(s)</text>

  <line x1="244" y1="65" x2="294" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>
  <text x="284" y="84" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="#111827">+</text>

  <circle cx="302" cy="65" r="5" fill="#111827"/>
  <line x1="302" y1="26" x2="302" y2="57" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>
  <text x="314" y="34" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="start">d(s)</text>

  <line x1="307" y1="65" x2="348" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>

  <rect x="352" y="47" width="84" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="394" y="70" font-family="system-ui, sans-serif" font-size="16" fill="#111827" text-anchor="middle">F₂(s)</text>

  <line x1="436" y1="65" x2="545" y2="65" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>
  <text x="515" y="54" font-family="system-ui, sans-serif" font-size="16" font-style="italic" fill="#111827" text-anchor="middle">y(s)</text>

  <circle cx="495" cy="65" r="3" fill="#111827"/>
  <polyline points="495,65 495,126 112,126 112,73" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-0429d)"/>
</svg>

6) Dato il **sistema discreto $\{S\}$** a seguire calcolare la matrice delle funzioni di trasferimento, studiare la stabilità e determinare l'evoluzione forzata $y(t)$ quando $\{u_1(t) = u_2(t) = \delta(t)\}$.

$$A = \begin{bmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & -1/3 & 0 \\ 0 & 0 & 0 & 1/3 \end{bmatrix} \qquad B = \begin{bmatrix} 1 & 0 \\ 1 & 0 \\ 0 & 1 \\ 0 & 1 \end{bmatrix} \qquad C = \begin{bmatrix} 1 & 0 & 1 & 1 \end{bmatrix}$$

### Pagina 8 — Test D - Risposte (Modulo in bianco)

**TEST D- RISPOSTE**

1) **RAPPRESENTAZIONE PARAMETRICA**

$$A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \qquad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \qquad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \qquad D = \begin{bmatrix} \quad \end{bmatrix}$$

**FUNZIONE DI TRASFERIMENTO**

$F(s) =$

**STUDIO DELLA STABILITA' Al VARIARE DI R2**

| Asintotica Stab. | Semplice Stab. | Debole Inst. | Forte Inst. |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

2) **FUNZIONI DI TRASFERIMENTO**

| F1(s) | F2(s) | G1(s) | G2(s) |
| :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**RISPOSTA CON $\{u(t)=1\text{ e }d(t)=\delta(t)\}$**

$Y(t) =$

3) **FUNZIONE DI TRASFERIMENTO**

$M(s) =$

**STUDIARE LA STABILITA'**

| $\lambda_1$ | | $\lambda_2$ | | $\lambda_3$ | | $\lambda_3$ *(sic)* | | $S$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; | &nbsp; |

**EVOLUZIONE FORMZATA** *(sic nel testo originale)*

$y_F(t) =$
