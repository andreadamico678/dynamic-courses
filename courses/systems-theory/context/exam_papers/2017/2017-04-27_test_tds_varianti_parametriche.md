# Test TdS — Varianti Parametriche A, B, C, D (27/04/2017)

- **Data:** 2017-04-27
- **Tipo:** `Test (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2017-04-27 Test TdS - varianti parametriche.pdf](../../archive/raw_sources/02_banca_prove/04%20Test%20storici%202016-2019/2017-04-27%20Test%20TdS%20-%20varianti%20parametriche.pdf)
- **Verifica visiva:** Verificato visivamente su 8 pagine ad alta risoluzione dell'originale.

---

## Pagina 1 — Test A

*Cognome e Nome* — *Matricola*

**Test A del 27.04.2017**

### 1) Dato il sistema a seguire dove $y(t) = V_r(t)$ ed $u(t) = v(t)$, determinare la rappresentazione in forma di stato parametrica, e successivamente sostituire i valori numerici dei componenti.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 205" width="500" height="205" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Left DC source 1 V -->
  <polyline points="110,85 110,45 190,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="110,120 110,165 385,165" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="94" y1="85" x2="126" y2="85" stroke="#111827" stroke-width="1.8"/>
  <line x1="102" y1="93" x2="118" y2="93" stroke="#111827" stroke-width="1.8"/>
  <line x1="94" y1="101" x2="126" y2="101" stroke="#111827" stroke-width="1.8"/>
  <line x1="102" y1="109" x2="118" y2="109" stroke="#111827" stroke-width="1.8"/>
  <line x1="110" y1="109" x2="110" y2="120" stroke="#111827" stroke-width="1.6"/>
  <text x="135" y="102" font-family="sans-serif" font-size="13" fill="#64748b">1 V</text>

  <!-- Parallel L (1 mH) and C (1 uF) -->
  <circle cx="190" cy="45" r="3.5" fill="#111827"/>
  <polyline points="190,45 190,26 226,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <path d="M 226,26 Q 232,14 238,26 Q 244,14 250,26 Q 256,14 262,26 Q 268,14 274,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="250" y="14" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 mH</text>
  <polyline points="274,26 308,26 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>

  <polyline points="190,45 190,72 243,72" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="243" y1="56" x2="243" y2="88" stroke="#111827" stroke-width="2"/>
  <line x1="255" y1="56" x2="255" y2="88" stroke="#111827" stroke-width="2"/>
  <text x="249" y="50" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 uF</text>
  <polyline points="255,72 308,72 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <circle cx="308" cy="45" r="3.5" fill="#111827"/>

  <!-- Right branch R (1 k Ohm) -->
  <polyline points="308,45 385,45 385,82" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="385,82 378,86 392,93 378,100 392,107 378,114 392,121 385,125" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="385" y1="125" x2="385" y2="165" stroke="#111827" stroke-width="1.6"/>
  <text x="404" y="108" font-family="sans-serif" font-size="12" fill="#64748b">1 k Ohm</text>
</svg>

### 2) Dato il sistema a seguire determinare la risposta al gradino $u(t) = 1$ e tracciarne l'andamento qualitativo.

$$
A = \begin{bmatrix} 0 & 1 \\ -1 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & -1 \end{bmatrix}, \quad D = \begin{bmatrix} 1 \end{bmatrix}, \quad x(0) = \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

### 3) Dato il seguente schema a blocchi, terminare la funzione di trasferimento globale e studiare la stabilità interna del sistema globale al variare del parametro $\alpha$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 130" width="460" height="130" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-27a" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <text x="24" y="64" font-family="serif" font-weight="bold" font-size="15" fill="#111827">U</text>
  <line x1="18" y1="70" x2="58" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <circle cx="60" cy="70" r="3" fill="#111827"/>
  <!-- Top branch Sigma1 -> Sigma2 -->
  <polyline points="60,70 60,32 108,32" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <rect x="110" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="152" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">1</tspan></text>
  <line x1="194" y1="32" x2="220" y2="32" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <rect x="222" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="264" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">2</tspan></text>
  <polyline points="306,32 365,32 365,64" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <text x="348" y="64" font-family="serif" font-size="14" fill="#111827">+</text>
  <!-- Bottom branch Sigma3 -->
  <polyline points="60,70 60,104 176,104" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <rect x="178" y="88" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="220" y="109" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">3</tspan></text>
  <polyline points="262,104 365,104 365,76" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <text x="348" y="88" font-family="serif" font-size="14" fill="#111827">+</text>
  <!-- Output Y -->
  <circle cx="365" cy="70" r="3.5" fill="#111827"/>
  <line x1="368" y1="70" x2="418" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27a)"/>
  <text x="385" y="63" font-family="serif" font-weight="bold" font-size="15" fill="#111827">Y</text>
</svg>

$$
\begin{aligned}
\Sigma_1:\quad & A_1 = \begin{bmatrix} 0 & 1 \\ 0 & -\alpha \end{bmatrix}, \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix} \\
\Sigma_2:\quad & A_2 = \begin{bmatrix} -1 \end{bmatrix}, \quad B_2 = \begin{bmatrix} 1 \end{bmatrix}, \quad C_2 = \begin{bmatrix} 1 \end{bmatrix} \\
\Sigma_3:\quad & A_3 = \begin{bmatrix} -2 & 0 \\ 0 & 0 \end{bmatrix}, \quad B_3 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad C_3 = \begin{bmatrix} 1 & 1 \end{bmatrix}
\end{aligned}
$$

---

## Pagina 2 — Test A (RISPOSTE)

*Cognome e Nome* — *Matricola*

**RISPOSTE**

### 1)

RAPPRESENTAZIONE PARAMETRICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

RAPPRESENTAZIONE NUMERICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

### 2)

RISPOSTA DEL SISTEMA

$y(t) =$

GRAFICO QUALITATIVO DELL'ANDAMENTO *(spazio bianco)*

### 3)

FUNZIONE DI TRASFERIMENTO

$F(s) =$

STUDIO DELLA STABILITÀ INTERNA

| AUTOVALORE | COMPORTAMENTO |
| :--- | :--- |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |

| SISTEMA | QUANDO $\alpha$ ? |
| :--- | :--- |
| Asint. Stabile | &nbsp; |
| Sempl. Stabile | &nbsp; |
| Debol. Instabile | &nbsp; |
| Fort. Instabile | &nbsp; |

---

## Pagina 3 — Test B

*Cognome e Nome* — *Matricola*

**Test B del 27.04.2017**

### 1) Dato il sistema a seguire dove $y(t) = V_r(t)$ ed $u(t) = v(t)$, determinare la rappresentazione in forma di stato parametrica, e successivamente sostituire i valori numerici dei componenti.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 205" width="500" height="205" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Left DC source 1 V -->
  <polyline points="110,85 110,45 190,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="110,120 110,165 385,165" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="94" y1="85" x2="126" y2="85" stroke="#111827" stroke-width="1.8"/>
  <line x1="102" y1="93" x2="118" y2="93" stroke="#111827" stroke-width="1.8"/>
  <line x1="94" y1="101" x2="126" y2="101" stroke="#111827" stroke-width="1.8"/>
  <line x1="102" y1="109" x2="118" y2="109" stroke="#111827" stroke-width="1.8"/>
  <line x1="110" y1="109" x2="110" y2="120" stroke="#111827" stroke-width="1.6"/>
  <text x="135" y="102" font-family="sans-serif" font-size="13" fill="#64748b">1 V</text>

  <!-- Parallel R (1 k Ohm) and C (1 uF) -->
  <circle cx="190" cy="45" r="3.5" fill="#111827"/>
  <polyline points="190,45 190,26 228,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="228,26 232,19 239,33 246,19 253,33 260,19 267,33 271,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="250" y="14" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 k Ohm</text>
  <polyline points="271,26 308,26 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>

  <polyline points="190,45 190,72 243,72" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="243" y1="56" x2="243" y2="88" stroke="#111827" stroke-width="2"/>
  <line x1="255" y1="56" x2="255" y2="88" stroke="#111827" stroke-width="2"/>
  <text x="249" y="50" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 uF</text>
  <polyline points="255,72 308,72 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <circle cx="308" cy="45" r="3.5" fill="#111827"/>

  <!-- Right branch L (1 mH) -->
  <polyline points="308,45 385,45 385,82" fill="none" stroke="#111827" stroke-width="1.6"/>
  <path d="M 385,82 Q 397,88 385,94 Q 397,100 385,106 Q 397,112 385,118 Q 397,124 385,130" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="385" y1="130" x2="385" y2="165" stroke="#111827" stroke-width="1.6"/>
  <text x="404" y="108" font-family="sans-serif" font-size="12" fill="#64748b">1 mH</text>
</svg>

### 2) Dato il sistema a seguire determinare la risposta al gradino $u(t) = 1$ e tracciarne l'andamento qualitativo.

$$
A = \begin{bmatrix} 0 & -1 \\ 1 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 0 \end{bmatrix}, \quad x(0) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}
$$

### 3) Dato il seguente schema a blocchi, terminare la funzione di trasferimento globale e studiare la stabilità interna del sistema globale al variare del parametro $\alpha$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 130" width="460" height="130" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-27b" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <text x="24" y="64" font-family="serif" font-weight="bold" font-size="15" fill="#111827">U</text>
  <line x1="18" y1="70" x2="58" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <circle cx="60" cy="70" r="3" fill="#111827"/>
  <polyline points="60,70 60,32 108,32" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <rect x="110" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="152" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">1</tspan></text>
  <line x1="194" y1="32" x2="220" y2="32" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <rect x="222" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="264" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">2</tspan></text>
  <polyline points="306,32 365,32 365,64" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <text x="348" y="64" font-family="serif" font-size="14" fill="#111827">+</text>
  <polyline points="60,70 60,104 176,104" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <rect x="178" y="88" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="220" y="109" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">3</tspan></text>
  <polyline points="262,104 365,104 365,76" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <text x="348" y="88" font-family="serif" font-size="14" fill="#111827">+</text>
  <circle cx="365" cy="70" r="3.5" fill="#111827"/>
  <line x1="368" y1="70" x2="418" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27b)"/>
  <text x="385" y="63" font-family="serif" font-weight="bold" font-size="15" fill="#111827">Y</text>
</svg>

$$
\begin{aligned}
\Sigma_1:\quad & A_1 = \begin{bmatrix} 0 & 1 \\ -1 & -\alpha \end{bmatrix}, \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad C_1 = \begin{bmatrix} 2 & 1 \end{bmatrix} \\
\Sigma_2:\quad & A_2 = \begin{bmatrix} -2 \end{bmatrix}, \quad B_2 = \begin{bmatrix} 1 \end{bmatrix}, \quad C_2 = \begin{bmatrix} 1 \end{bmatrix} \\
\Sigma_3:\quad & A_3 = \begin{bmatrix} -1 & 0 \\ 0 & 0 \end{bmatrix}, \quad B_3 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad C_3 = \begin{bmatrix} 1 & 1 \end{bmatrix}
\end{aligned}
$$

---

## Pagina 4 — Test B (RISPOSTE)

*Cognome e Nome* — *Matricola*

**RISPOSTE**

### 1)

RAPPRESENTAZIONE PARAMETRICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

RAPPRESENTAZIONE NUMERICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

### 2)

RISPOSTA DEL SISTEMA

$y(t) =$

GRAFICO QUALITATIVO DELL'ANDAMENTO *(spazio bianco)*

### 3)

FUNZIONE DI TRASFERIMENTO

$F(s) =$

STUDIO DELLA STABILITÀ INTERNA

| AUTOVALORE | COMPORTAMENTO |
| :--- | :--- |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |

| SISTEMA | QUANDO $\alpha$ ? |
| :--- | :--- |
| Asint. Stabile | &nbsp; |
| Sempl. Stabile | &nbsp; |
| Debol. Instabile | &nbsp; |
| Fort. Instabile | &nbsp; |

---

## Pagina 5 — Test C

*Cognome e Nome* — *Matricola*

**Test C del 27.04.2017**

### 1) Dato il sistema a seguire dove $y(t) = V_r(t)$ ed $u(t) = i(t)$, determinare la rappresentazione in forma di stato parametrica, e successivamente sostituire i valori numerici dei componenti.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 205" width="500" height="205" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-isrc" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
      <polygon points="0 0, 6 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <!-- Left current source 1 A -->
  <polyline points="110,82 110,45 190,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="110,122 110,165 385,165" fill="none" stroke="#111827" stroke-width="1.6"/>
  <circle cx="110" cy="102" r="20" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="110" y1="116" x2="110" y2="88" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-isrc)"/>
  <text x="136" y="106" font-family="sans-serif" font-size="13" fill="#64748b">1 A</text>

  <!-- Parallel R (1 k Ohm) and L (1 mH) -->
  <circle cx="190" cy="45" r="3.5" fill="#111827"/>
  <polyline points="190,45 190,26 228,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="228,26 232,19 239,33 246,19 253,33 260,19 267,33 271,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="250" y="14" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 k Ohm</text>
  <polyline points="271,26 308,26 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>

  <polyline points="190,45 190,72 226,72" fill="none" stroke="#111827" stroke-width="1.6"/>
  <path d="M 226,72 Q 232,60 238,72 Q 244,60 250,72 Q 256,60 262,72 Q 268,60 274,72" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="250" y="57" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 mH</text>
  <polyline points="274,72 308,72 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <circle cx="308" cy="45" r="3.5" fill="#111827"/>

  <!-- Right branch C (1 uF) -->
  <polyline points="308,45 385,45 385,98" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="369" y1="98" x2="401" y2="98" stroke="#111827" stroke-width="2"/>
  <line x1="369" y1="110" x2="401" y2="110" stroke="#111827" stroke-width="2"/>
  <line x1="385" y1="110" x2="385" y2="165" stroke="#111827" stroke-width="1.6"/>
  <text x="406" y="108" font-family="sans-serif" font-size="12" fill="#64748b">1 uF</text>
</svg>

### 2) Dato il sistema a seguire determinare la risposta ad un gradino di ampiezza unitaria ($A = 1$) e durata finita $T = 1\text{ s}$ e tracciarne l'andamento qualitativo.

$$
A = \begin{bmatrix} -1 & 0 \\ 0 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} -1 & 0 \end{bmatrix}, \quad D = \begin{bmatrix} 1 \end{bmatrix}, \quad x(0) = \begin{bmatrix} 1 \\ 1 \end{bmatrix}
$$

### 3) Dato il seguente schema a blocchi, terminare la funzione di trasferimento globale e studiare la stabilità interna del sistema del sistema globale al variare del parametro $\alpha$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 130" width="460" height="130" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-27c" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <text x="24" y="64" font-family="serif" font-weight="bold" font-size="15" fill="#111827">U</text>
  <line x1="18" y1="70" x2="58" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <circle cx="60" cy="70" r="3" fill="#111827"/>
  <polyline points="60,70 60,32 108,32" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <rect x="110" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="152" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">1</tspan></text>
  <line x1="194" y1="32" x2="220" y2="32" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <rect x="222" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="264" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">2</tspan></text>
  <polyline points="306,32 365,32 365,64" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <text x="348" y="64" font-family="serif" font-size="14" fill="#111827">+</text>
  <polyline points="60,70 60,104 176,104" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <rect x="178" y="88" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="220" y="109" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">3</tspan></text>
  <polyline points="262,104 365,104 365,76" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <text x="348" y="88" font-family="serif" font-size="14" fill="#111827">+</text>
  <circle cx="365" cy="70" r="3.5" fill="#111827"/>
  <line x1="368" y1="70" x2="418" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27c)"/>
  <text x="385" y="63" font-family="serif" font-weight="bold" font-size="15" fill="#111827">Y</text>
</svg>

$$
\begin{aligned}
\Sigma_1:\quad & A_1 = \begin{bmatrix} -\alpha & 1 \\ 0 & -\alpha \end{bmatrix}, \quad B_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad C_1 = \begin{bmatrix} 1 & 1 \end{bmatrix} \\
\Sigma_2:\quad & A_2 = \begin{bmatrix} -(\alpha + 1) \end{bmatrix}, \quad B_2 = \begin{bmatrix} 1 \end{bmatrix}, \quad C_2 = \begin{bmatrix} 1 \end{bmatrix} \\
\Sigma_3:\quad & A_3 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \quad B_3 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad C_3 = \begin{bmatrix} -1 & 1 \end{bmatrix}
\end{aligned}
$$

---

## Pagina 6 — Test C (RISPOSTE)

*Cognome e Nome* — *Matricola*

**RISPOSTE**

### 1)

RAPPRESENTAZIONE PARAMETRICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

RAPPRESENTAZIONE NUMERICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

### 2)

RISPOSTA DEL SISTEMA

$y(t) =$

GRAFICO QUALITATIVO DELL'ANDAMENTO *(spazio bianco)*

### 3)

FUNZIONE DI TRASFERIMENTO

$F(s) =$

STUDIO DELLA STABILITÀ INTERNA

| AUTOVALORE | COMPORTAMENTO |
| :--- | :--- |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |

| SISTEMA | QUANDO $\alpha$ ? |
| :--- | :--- |
| Asint. Stabile | &nbsp; |
| Sempl. Stabile | &nbsp; |
| Debol. Instabile | &nbsp; |
| Fort. Instabile | &nbsp; |

---

## Pagina 7 — Test D

*Cognome e Nome* — *Matricola*

**Test D del 27.04.2017**

### 1) Dato il sistema a seguire dove $y(t) = V_r(t)$ ed $u(t) = v(t)$, determinare la rappresentazione in forma di stato parametrica, e successivamente sostituire i valori numerici dei componenti.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 205" width="500" height="205" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Left DC source (valore [ILLEGGIBILE]) -->
  <polyline points="110,85 110,45 190,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="110,120 110,165 385,165" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="94" y1="85" x2="126" y2="85" stroke="#111827" stroke-width="1.8"/>
  <line x1="102" y1="93" x2="118" y2="93" stroke="#111827" stroke-width="1.8"/>
  <line x1="94" y1="101" x2="126" y2="101" stroke="#111827" stroke-width="1.8"/>
  <line x1="102" y1="109" x2="118" y2="109" stroke="#111827" stroke-width="1.8"/>
  <line x1="110" y1="109" x2="110" y2="120" stroke="#111827" stroke-width="1.6"/>
  <text x="135" y="102" font-family="sans-serif" font-size="11" fill="#dc2626">[ILLEGGIBILE]</text>

  <!-- Parallel R (1 k Ohm) and L (1 mH) -->
  <circle cx="190" cy="45" r="3.5" fill="#111827"/>
  <polyline points="190,45 190,26 228,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <polyline points="228,26 232,19 239,33 246,19 253,33 260,19 267,33 271,26" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="250" y="14" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 k Ohm</text>
  <polyline points="271,26 308,26 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>

  <polyline points="190,45 190,72 226,72" fill="none" stroke="#111827" stroke-width="1.6"/>
  <path d="M 226,72 Q 232,60 238,72 Q 244,60 250,72 Q 256,60 262,72 Q 268,60 274,72" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="250" y="57" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">1 mH</text>
  <polyline points="274,72 308,72 308,45" fill="none" stroke="#111827" stroke-width="1.6"/>
  <circle cx="308" cy="45" r="3.5" fill="#111827"/>

  <!-- Right branch C (1 uF) -->
  <polyline points="308,45 385,45 385,98" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="369" y1="98" x2="401" y2="98" stroke="#111827" stroke-width="2"/>
  <line x1="369" y1="110" x2="401" y2="110" stroke="#111827" stroke-width="2"/>
  <line x1="385" y1="110" x2="385" y2="165" stroke="#111827" stroke-width="1.6"/>
  <text x="406" y="108" font-family="sans-serif" font-size="12" fill="#64748b">1 uF</text>
</svg>

*(Nota visiva: l'etichetta numerica accanto al generatore di tensione continuo a sinistra risulta troncata/svanita nella scansione originale ed è indicata come `[ILLEGGIBILE]`.)*

### 2) Dato il sistema a seguire determinare la risposta al gradino $u(t) = 1$ e tracciarne l'andamento qualitativo.

$$
A = \begin{bmatrix} 0 & -1 \\ 1 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & -1 \end{bmatrix}, \quad D = \begin{bmatrix} 1 \end{bmatrix}, \quad x(0) = \begin{bmatrix} 1 \\ 1 \end{bmatrix}
$$

### 3) Dato il seguente schema a blocchi, terminare la funzione di trasferimento globale e studiare la stabilità interna del sistema globale al variare del parametro $\alpha$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 130" width="460" height="130" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-27d" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <text x="24" y="64" font-family="serif" font-weight="bold" font-size="15" fill="#111827">U</text>
  <line x1="18" y1="70" x2="58" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <circle cx="60" cy="70" r="3" fill="#111827"/>
  <polyline points="60,70 60,32 108,32" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <rect x="110" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="152" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">1</tspan></text>
  <line x1="194" y1="32" x2="220" y2="32" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <rect x="222" y="16" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="264" y="37" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">2</tspan></text>
  <polyline points="306,32 365,32 365,64" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <text x="348" y="64" font-family="serif" font-size="14" fill="#111827">+</text>
  <polyline points="60,70 60,104 176,104" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <rect x="178" y="88" width="84" height="32" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="220" y="109" text-anchor="middle" font-family="serif" font-size="14" fill="#111827">Σ<tspan dy="3" font-size="10">3</tspan></text>
  <polyline points="262,104 365,104 365,76" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <text x="348" y="88" font-family="serif" font-size="14" fill="#111827">+</text>
  <circle cx="365" cy="70" r="3.5" fill="#111827"/>
  <line x1="368" y1="70" x2="418" y2="70" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-27d)"/>
  <text x="385" y="63" font-family="serif" font-weight="bold" font-size="15" fill="#111827">Y</text>
</svg>

$$
\begin{aligned}
\Sigma_1:\quad & A_1 = \begin{bmatrix} -\alpha \end{bmatrix}, \quad B_1 = \begin{bmatrix} 1/2 \end{bmatrix}, \quad C_1 = \begin{bmatrix} 2 \end{bmatrix} \\
\Sigma_2:\quad & A_2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \quad B_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad C_2 = \begin{bmatrix} \alpha & 1 \end{bmatrix} \\
\Sigma_3:\quad & A_3 = \begin{bmatrix} -1 & 1 \\ 0 & -1 \end{bmatrix}, \quad B_3 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad C_3 = \begin{bmatrix} 1 & 0 \end{bmatrix}
\end{aligned}
$$

---

## Pagina 8 — Test D (RISPOSTE)

*Cognome e Nome* — *Matricola*

**RISPOSTE**

### 1)

RAPPRESENTAZIONE PARAMETRICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

RAPPRESENTAZIONE NUMERICA

$$
A = \begin{bmatrix} \quad & \quad \\ \quad & \quad \end{bmatrix} \quad B = \begin{bmatrix} \quad \\ \quad \end{bmatrix} \quad C = \begin{bmatrix} \quad & \quad \end{bmatrix} \quad D = \begin{bmatrix} \quad \end{bmatrix}
$$

### 2)

RISPOSTA DEL SISTEMA

$y(t) =$

GRAFICO QUALITATIVO DELL'ANDAMENTO *(spazio bianco)*

### 3)

FUNZIONE DI TRASFERIMENTO

$F(s) =$

STUDIO DELLA STABILITÀ INTERNA

| AUTOVALORE | COMPORTAMENTO |
| :--- | :--- |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |
| &nbsp; | &nbsp; |

| SISTEMA | QUANDO $\alpha$ ? |
| :--- | :--- |
| Asint. Stabile | &nbsp; |
| Sempl. Stabile | &nbsp; |
| Debol. Instabile | &nbsp; |
| Fort. Instabile | &nbsp; |
