# Raccolta di Test e Appelli TdS — Giugno a Ottobre 2020

- **Data:** 2020-06-16 – 2020-10-29 *(raccolta di test e appelli da giugno a ottobre 2020)*
- **Tipo:** `Raccolta (Test/Appelli 2020)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2020 Raccolta di test TdS - giugno a ottobre.pdf](../../archive/raw_sources/02_banca_prove/05%20Altre%20provenienze%20e%20frammenti/2020%20Raccolta%20di%20test%20TdS%20-%20giugno%20a%20ottobre.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale (17 pagine).

---

## APPELLO 16 GIUGNO 2020 *(Pagina 1)*

### ESERCIZIO 1

$$
A = \begin{bmatrix} 0 & 2 & 0 \\ 1 & 1 & 0 \\ 1 & 0 & -2 \end{bmatrix} \quad B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}
$$

### ESERCIZIO 2

$$
A = \begin{bmatrix} 0 & 1 & 0 \\ 2 & 1 & 1 \\ 0 & 0 & -1 \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \quad C = \begin{bmatrix} 1 & 1 & 0 \end{bmatrix}
$$

### ESERCIZIO 3

$$
A = \begin{bmatrix} -2 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & 3 \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}
$$

### ESERCIZIO 4

$$
A = \begin{bmatrix} -4 & 1 & 1 \\ 0 & -2 & 0 \\ 0 & 0 & 1 \end{bmatrix} \quad B = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 1 & 1 \end{bmatrix}
$$

### ESERCIZIO 5

$$
A = \begin{bmatrix} -2 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 1 & -3 \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 1 & 1 & 0 \end{bmatrix}
$$

### ESERCIZIO 6

$$
A = \begin{bmatrix} -1 & 0 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & -3 \end{bmatrix} \quad B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}
$$

---

## APPELLO 23 GIUGNO 2020 *(Pagine 2–6)*

*(Schema a blocchi in cascata per gli Esercizi 1–9:)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 75" width="360" height="75" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow2020c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="72" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020c1)"/>
  <text x="35" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <rect x="75" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="107" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <line x1="140" y1="40" x2="192" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020c1)"/>
  <rect x="195" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="227" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <line x1="260" y1="40" x2="318" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020c1)"/>
  <text x="302" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

*(Consegna comune per tutti gli esercizi 1–9:)*
STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN CASCATA
- PROGETTARE IL REGOLATORE

### ESERCIZIO 1

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ 2 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [0] \quad B_2 = [1/2] \quad C_2 = [4] \quad D_2 = 1
$$

### ESERCIZIO 2

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -2 & 0 \\ 0 & 1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 2 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [0] \quad B_2 = [4] \quad C_2 = [1/2] \quad D_2 = 1
$$

### ESERCIZIO 3

$$
\Sigma_1: \quad A_1 = [0] \quad B_1 = [1] \quad C_1 = 2 \quad D_1 = 1
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} 0 & 2 \\ 1 & -1 \end{bmatrix} \quad B_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

### ESERCIZIO 4

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 1 & 0 \\ 0 & -2 \end{bmatrix} \quad B_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [0] \quad B_2 = [2] \quad C_2 = [1] \quad D_2 = 1
$$

### ESERCIZIO 5

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ 0 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [0] \quad B_2 = [1/2] \quad C_2 = [2] \quad D_2 = 1
$$

### ESERCIZIO 6

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -2 & 1 \\ 0 & -2 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 2 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-4] \quad B_2 = [1] \quad C_2 = [-2] \quad D_2 = 1
$$

### ESERCIZIO 7

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ -4 & -4 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 4 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-4] \quad B_2 = [1/2] \quad C_2 = [-4] \quad D_2 = 1
$$

### ESERCIZIO 8

$$
\Sigma_1: \quad A_1 = [-4] \quad B_1 = [-2] \quad C_1 = [1] \quad D_1 = 1
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} -2 & 1 \\ 0 & -2 \end{bmatrix} \quad B_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \quad C_2 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

### ESERCIZIO 9

$$
\Sigma_1: \quad A_1 = [-4] \quad B_1 = [-4] \quad C_1 = [1/2] \quad D_1 = 1
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} 0 & -4 \\ 1 & -4 \end{bmatrix} \quad B_2 = \begin{bmatrix} 4 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

#### POMERIGGIO

*(Schema a blocchi in parallelo per gli Esercizi 10–13:)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 135" width="320" height="135" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow2020p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input U -->
  <line x1="20" y1="68" x2="75" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020p1)"/>
  <text x="30" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <circle cx="78" cy="68" r="3" fill="#111827"/>
  <!-- Top branch Sigma_1 -->
  <polyline points="78,68 78,28 118,28" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020p1)"/>
  <rect x="120" y="10" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="32" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <polyline points="180,28 242,28 242,61" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020p1)"/>
  <!-- Bottom branch Sigma_2 -->
  <polyline points="78,68 78,108 118,108" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020p1)"/>
  <rect x="120" y="90" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <polyline points="180,108 242,108 242,75" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020p1)"/>
  <!-- Summing dot -->
  <circle cx="242" cy="68" r="4" fill="#111827"/>
  <text x="226" y="59" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <text x="226" y="84" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <!-- Output Y -->
  <line x1="246" y1="68" x2="296" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow2020p1)"/>
  <text x="266" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

*(Consegna comune per gli esercizi 10–13 — nota: nel PDF è stampato "CASCATA" nonostante lo schema in parallelo:)*
STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN CASCATA
- PROGETTARE IL REGOLATORE

### ESERCIZIO 10

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ 0 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [0] \quad B_2 = [1/2] \quad C_2 = [2]
$$

### ESERCIZIO 11

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 0 \\ 0 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & -1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [0] \quad B_2 = [1/2] \quad C_2 = [2]
$$

### ESERCIZIO 12

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -1 & 1 \\ 0 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-1] \quad B_2 = [2] \quad C_2 = [1/2]
$$

### ESERCIZIO 13

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -2 & 1 \\ 0 & -2 \end{bmatrix} \quad B_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-2] \quad B_2 = [1/2] \quad C_2 = [2]
$$

---

## TEST - 1° LUGLIO 2020 *(Pagine 7–8)*

### MATTINA

$$
A = \begin{bmatrix} 1 & 0 & 0 \\ 1 & -1 & 1 \\ 1 & 0 & -1 \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 1 & 1 & 1 \end{bmatrix}
$$

- STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- PROGETTARE IL REGOLATORE

### POMERIGGIO

$$
A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & -2 \end{bmatrix} \quad B = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}
$$

- STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- PROGETTARE IL REGOLATORE

---

## TEST - 7° LUGLIO 2020 *(Pagina 9)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 135" width="320" height="135" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200707" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="20" y1="68" x2="75" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200707)"/>
  <text x="30" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <circle cx="78" cy="68" r="3" fill="#111827"/>
  <polyline points="78,68 78,28 118,28" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200707)"/>
  <rect x="120" y="10" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="32" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <polyline points="180,28 242,28 242,61" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200707)"/>
  <polyline points="78,68 78,108 118,108" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200707)"/>
  <rect x="120" y="90" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <polyline points="180,108 242,108 242,75" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200707)"/>
  <circle cx="242" cy="68" r="4" fill="#111827"/>
  <text x="226" y="59" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <text x="226" y="84" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <line x1="246" y1="68" x2="296" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200707)"/>
  <text x="266" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -2 & 1 \\ 0 & -2 \end{bmatrix} \quad B_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-2] \quad B_2 = [1/2] \quad C_2 = [2]
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN PARALLELO
- PROGETTARE IL REGOLATORE

---

## TEST - 14° LUGLIO 2020 *(Pagina 10)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 135" width="320" height="135" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200714" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="20" y1="68" x2="75" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200714)"/>
  <text x="30" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <circle cx="78" cy="68" r="3" fill="#111827"/>
  <polyline points="78,68 78,28 118,28" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200714)"/>
  <rect x="120" y="10" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="32" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <polyline points="180,28 242,28 242,61" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200714)"/>
  <polyline points="78,68 78,108 118,108" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200714)"/>
  <rect x="120" y="90" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <polyline points="180,108 242,108 242,75" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200714)"/>
  <circle cx="242" cy="68" r="4" fill="#111827"/>
  <text x="226" y="59" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <text x="226" y="84" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <line x1="246" y1="68" x2="296" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200714)"/>
  <text x="266" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ -4 & -4 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 2 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} 0 & -4 \\ 1 & -4 \end{bmatrix} \quad B_2 = \begin{bmatrix} 2 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN PARALLELO
- PROGETTARE IL REGOLATORE

---

## TEST - 21 LUGLIO 2020 *(Pagina 11)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 75" width="360" height="75" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200721" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="72" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200721)"/>
  <text x="35" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <rect x="75" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="107" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <line x1="140" y1="40" x2="192" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200721)"/>
  <rect x="195" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="227" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <line x1="260" y1="40" x2="318" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200721)"/>
  <text x="302" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & -1 \\ 1 & -2 \end{bmatrix} \quad B_1 = \begin{bmatrix} 3 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} 0 & 1 \\ -9 & -6 \end{bmatrix} \quad B_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 1 & 1 \end{bmatrix}
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN CASCATA
- PROGETTARE IL REGOLATORE

---

## TEST - 28 LUGLIO 2020 *(Pagine 12–13)*

### MATTINA

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 75" width="360" height="75" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200728m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="72" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728m)"/>
  <text x="35" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <rect x="75" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="107" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <line x1="140" y1="40" x2="192" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728m)"/>
  <rect x="195" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="227" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <line x1="260" y1="40" x2="318" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728m)"/>
  <text x="302" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -1 & 1 \\ 0 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} -2 & 1 \\ 0 & -2 \end{bmatrix} \quad B_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \quad C_2 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

$$
\Sigma_3: \quad A_3 = [-2] \quad B_3 = [1/2] \quad C_3 = [2]
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN CASCATA
- PROGETTARE IL REGOLATORE

### POMERIGGIO

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 135" width="320" height="135" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200728p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="20" y1="68" x2="75" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728p)"/>
  <text x="30" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <circle cx="78" cy="68" r="3" fill="#111827"/>
  <polyline points="78,68 78,28 118,28" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728p)"/>
  <rect x="120" y="10" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="32" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <polyline points="180,28 242,28 242,61" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728p)"/>
  <polyline points="78,68 78,108 118,108" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728p)"/>
  <rect x="120" y="90" width="60" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <polyline points="180,108 242,108 242,75" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728p)"/>
  <circle cx="242" cy="68" r="4" fill="#111827"/>
  <text x="226" y="59" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <text x="226" y="84" font-family="sans-serif" font-size="13" fill="#111827">+</text>
  <line x1="246" y1="68" x2="296" y2="68" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200728p)"/>
  <text x="266" y="56" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -1 & 1 \\ 0 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} -2 & 1 \\ 0 & -2 \end{bmatrix} \quad B_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \quad C_2 = \begin{bmatrix} 1 & 0 \end{bmatrix}
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA'
- DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$
- DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL COLLEGAMENTO IN PARALLELO
- PROGETTARE IL REGOLATORE

---

## APPELLO 02 SETTEMBRE 2020 *(Pagina 14)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 190" width="540" height="190" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200902" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input u(s) -->
  <line x1="25" y1="62" x2="72" y2="62" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <text x="32" y="48" font-family="serif" font-style="italic" font-size="16" fill="#111827">u(s)</text>
  <text x="64" y="48" font-family="sans-serif" font-size="15" fill="#111827">+</text>
  <text x="63" y="88" font-family="sans-serif" font-size="16" fill="#111827">-</text>
  <!-- First summing dot -->
  <circle cx="80" cy="62" r="5" fill="#111827"/>
  <!-- -> F1(s) -->
  <line x1="85" y1="62" x2="128" y2="62" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <rect x="130" y="44" width="70" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="165" y="67" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₁(s)</text>
  <!-- F1(s) -> second summing dot -->
  <line x1="200" y1="62" x2="255" y2="62" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <text x="242" y="80" font-family="sans-serif" font-size="15" fill="#111827">+</text>
  <circle cx="263" cy="62" r="5" fill="#111827"/>
  <!-- Disturbance d1(s) -->
  <line x1="263" y1="20" x2="263" y2="54" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <text x="272" y="34" font-family="serif" font-style="italic" font-size="16" fill="#111827">d₁(s)</text>
  <!-- second dot -> F2(s) -->
  <line x1="268" y1="62" x2="328" y2="62" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <rect x="330" y="44" width="70" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="365" y="67" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">F₂(s)</text>
  <!-- F2(s) -> y(s) -->
  <line x1="400" y1="62" x2="500" y2="62" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <text x="466" y="48" font-family="serif" font-style="italic" font-size="16" fill="#111827">y(s)</text>
  <!-- Feedback loop with d2(s) -->
  <polyline points="455,62 455,140 342,140" fill="none" stroke="#111827" stroke-width="2"/>
  <circle cx="337" cy="140" r="5" fill="#111827"/>
  <line x1="337" y1="180" x2="337" y2="148" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
  <text x="346" y="174" font-family="serif" font-style="italic" font-size="16" fill="#111827">d₂(s)</text>
  <polyline points="332,140 80,140 80,70" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200902)"/>
</svg>

DATO IL SISTEMA DOVE

$$
F_1(s) = \frac{s+1}{(s+3)}, \qquad F_2(s) = \frac{2*(s+3)}{(s-1)(s+1)}
$$

- CALCOLARE LE TRE FUNZIONI DI TRASFERIMENTO A CATENA CHIUSA
- CALCOLARE LA RISPOSTA DEL SISTEMA QUANDO $\{u(t) = 1,\; d_1(t) = 0;\; d_2(t) = \delta(t)\}$
- FARE UNA REALIZZAZIONE DEL SISTEMA $\{F_a(s) = F_1(s) * F_2(s)\}$ E PROGETTARE IL REGOLATORE

---

## APPELLO 16 SETTEMBRE 2020 *(Pagina 15)*

*(Nota: nello schema del PDF originale il secondo blocco in catena diretta è stampato nuovamente come $\Sigma_1(s)$ anziché $\Sigma_2(s)$.)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 165" width="540" height="165" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20200916" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input u(s) -->
  <line x1="25" y1="52" x2="108" y2="52" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <text x="32" y="38" font-family="serif" font-style="italic" font-size="16" fill="#111827">u(s)</text>
  <!-- Block 1: Sigma_1(s) -->
  <rect x="110" y="34" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="148" y="57" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">Σ₁(s)</text>
  <!-- -> summing dot d1(s) -->
  <line x1="186" y1="52" x2="232" y2="52" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <text x="218" y="70" font-family="sans-serif" font-size="15" fill="#111827">+</text>
  <circle cx="240" cy="52" r="5" fill="#111827"/>
  <line x1="240" y1="14" x2="240" y2="44" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <text x="249" y="28" font-family="serif" font-style="italic" font-size="16" fill="#111827">d₁(s)</text>
  <!-- -> Block 2: Sigma_1(s) (as printed) -->
  <line x1="245" y1="52" x2="288" y2="52" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <rect x="290" y="34" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="328" y="57" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">Σ₁(s)</text>
  <!-- -> output summing dot -> y(s) -->
  <line x1="366" y1="52" x2="432" y2="52" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <text x="415" y="70" font-family="sans-serif" font-size="15" fill="#111827">+</text>
  <circle cx="440" cy="52" r="5" fill="#111827"/>
  <line x1="445" y1="52" x2="505" y2="52" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <text x="466" y="38" font-family="serif" font-style="italic" font-size="16" fill="#111827">y(s)</text>
  <!-- Feedforward branch Sigma_3(s) -->
  <polyline points="72,52 72,126 202,126" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
  <rect x="204" y="108" width="76" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="242" y="131" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">Σ₃(s)</text>
  <polyline points="280,126 440,126 440,60" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20200916)"/>
</svg>

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA' DEI SISTEMI $\{\Sigma_1, \Sigma_2, \Sigma_3\}$

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ -1 & -2 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = \begin{bmatrix} 0 & -4 \\ 1 & -4 \end{bmatrix} \quad B_2 = \begin{bmatrix} 2 \\ 1 \end{bmatrix} \quad C_2 = \begin{bmatrix} 0 & 1 \end{bmatrix}
$$

$$
\Sigma_3: \quad A_3 = [0] \quad B_3 = [1/2] \quad C_3 = [2]
$$

- CALCOLARE LE FUNZIONI DI TRASFERIMENTO $\{F_1(s), F_2(s), F_3(s)\}$
- CALCOLARE LA RISPOSTA DEL SISTEMA QUANDO $\{u(t) = 1;\; d_1(t) = \delta(t)\}$

---

## APPELLO 29 OTTOBRE 2020 *(Pagine 16–17)*

### ESERCIZIO 1 *(Pagina 16)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 75" width="360" height="75" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20201029a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="72" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20201029a)"/>
  <text x="35" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <rect x="75" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="107" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <line x1="140" y1="40" x2="192" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20201029a)"/>
  <rect x="195" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="227" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <line x1="260" y1="40" x2="318" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20201029a)"/>
  <text x="302" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} 0 & 1 \\ 2 & -1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-1] \quad B_2 = [1/2] \quad C_2 = [4]
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA' E CALCOLARE LA FUNZIONE DI TRASFERIMENTO DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$ E DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL LORO COLLEGAMENTO IN CASCATA.
- PROGETTARE IL REGOLATORE PER IL SISTEMA $\{\Sigma_{12}$

### ESERCIZIO 2 *(Pagina 17)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 75" width="360" height="75" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20201029b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <line x1="25" y1="40" x2="72" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20201029b)"/>
  <text x="35" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">U</text>
  <rect x="75" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="107" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₁</text>
  <line x1="140" y1="40" x2="192" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20201029b)"/>
  <rect x="195" y="22" width="65" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="227" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">Σ₂</text>
  <line x1="260" y1="40" x2="318" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arrow20201029b)"/>
  <text x="302" y="28" font-family="sans-serif" font-weight="bold" font-size="14" fill="#111827">Y</text>
</svg>

$$
\Sigma_1: \quad A_1 = \begin{bmatrix} -2 & 0 \\ 0 & 1 \end{bmatrix} \quad B_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix}
$$

$$
\Sigma_2: \quad A_2 = [-1/2] \quad B_2 = [1] \quad C_2 = [1]
$$

STUDIARE STABILITA', RAGGIUGIBILITA', OSSERVABILITA' E CALCOLARE LA FUNZIONE DI TRASFERIMENTO DEI SISTEMI $\{\Sigma_1\text{ e }\Sigma_2\}$ E DEL SISTEMI $\{\Sigma_{12}\}$ OTTENUTO DAL LORO COLLEGAMENTO IN CASCATA.
- PROGETTARE IL REGOLATORE PER IL SISTEMA $\{\Sigma_{12}$
