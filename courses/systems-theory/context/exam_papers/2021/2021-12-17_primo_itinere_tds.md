# I Prova in itinere — Automatica - Teoria dei Sistemi (17/12/2021)

- **Data:** 2021-12-17
- **Tipo:** `Prova in itinere`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2021-12-17 Primo itinere TdS.pdf](../../archive/raw_sources/02_banca_prove/01%20Altre%20prove%20in%20itinere/2021-12-17%20Primo%20itinere%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**I Prova in itinere Automatica - Teoria dei Sistemi – Ing. Informatica A-L / M-Z - 17/12/2021**

- **Regola parametri matricola (intestazione):**
  Il valore delle costanti $a, b$ è il seguente:
  - $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
  - $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$

---

### Esercizio 1: (Punti 6)

**Si consideri il sistema dinamico descritto dalle equazioni**

$$
\begin{cases}
\dot{x}_1(t) = x_2(t) \\
\dot{x}_2(t) = -(ab)x_1(t) - (a+b)x_2(t)) + u(t) \\
y(t) = x_1(t) + x_2(t)
\end{cases}
$$

- Determinare l'evoluzione libera del sistema a partire dalla condizione iniziale $x(0) = [b \;\; b]^T$
- Calcolare la funzione di trasferimento.

### Esercizio 2: (Punti 3)

Ridurre in forma minima uno dei seguenti schemi a blocchi, scelti dal docente:

**Schema 1:**

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" width="640" height="220" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20211217a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input I -->
  <line x1="25" y1="95" x2="72" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <text x="28" y="114" font-family="sans-serif" font-size="14" fill="#111827">I</text>
  <!-- Sum 1 -->
  <circle cx="88" cy="95" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="64" y="88" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="96" y="122" font-family="sans-serif" font-size="16" fill="#111827">-</text>
  <!-- Sum 1 -> Sum 2 -->
  <line x1="102" y1="95" x2="128" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <!-- Sum 2 -->
  <circle cx="144" cy="95" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="122" y="88" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="153" y="122" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <!-- Sum 2 -> A -->
  <line x1="158" y1="95" x2="195" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <!-- Block A -->
  <rect x="197" y="79" width="54" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="224" y="100" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">A</text>
  <!-- A -> B -->
  <line x1="251" y1="95" x2="285" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <!-- Block B -->
  <rect x="287" y="79" width="54" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="314" y="100" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">B</text>
  <!-- B -> take-off dot -> D -->
  <line x1="341" y1="95" x2="395" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <circle cx="368" cy="95" r="3.5" fill="#111827"/>
  <!-- Block D -->
  <rect x="397" y="79" width="54" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="424" y="100" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">D</text>
  <!-- D -> Sum 3 -->
  <line x1="451" y1="95" x2="492" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <!-- Sum 3 -->
  <circle cx="508" cy="95" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="484" y="114" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="515" y="77" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <!-- Sum 3 -> U -->
  <line x1="522" y1="95" x2="590" y2="95" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <circle cx="556" cy="95" r="3.5" fill="#111827"/>
  <text x="582" y="115" font-family="sans-serif" font-size="14" fill="#111827">U</text>
  <!-- Upper feedforward branch C -->
  <polyline points="368,95 368,36 395,36" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <rect x="397" y="20" width="54" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="424" y="41" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">C</text>
  <polyline points="451,36 508,36 508,79" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <!-- Inner feedback branch E (from dot 368 to Sum 2) -->
  <polyline points="368,95 368,144 253,144" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <rect x="197" y="128" width="54" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="224" y="149" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">E</text>
  <polyline points="197,144 144,144 144,111" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <!-- Outer feedback branch F (from dot 556 to Sum 1) -->
  <polyline points="556,95 556,192 253,192" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
  <rect x="197" y="176" width="54" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="224" y="197" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">F</text>
  <polyline points="197,192 88,192 88,111" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217a)"/>
</svg>

**Schema 2 (tratto dallo schema manoscritto):**

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 245" width="680" height="245" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow20211217b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input U -->
  <line x1="20" y1="115" x2="54" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <text x="24" y="102" font-family="sans-serif" font-size="14" fill="#111827">U</text>
  <!-- Sum 1 -->
  <circle cx="70" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="48" y="106" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="54" y="142" font-family="sans-serif" font-size="16" fill="#111827">-</text>
  <!-- Sum 1 -> A -->
  <line x1="84" y1="115" x2="112" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Block A -->
  <rect x="114" y="99" width="44" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="136" y="120" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">A</text>
  <!-- A -> Sum 2 -->
  <line x1="158" y1="115" x2="188" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <circle cx="173" cy="115" r="3.5" fill="#111827"/>
  <!-- Sum 2 -->
  <circle cx="204" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="182" y="106" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="188" y="142" font-family="sans-serif" font-size="16" fill="#111827">-</text>
  <!-- Sum 2 -> Sum 3 -->
  <line x1="218" y1="115" x2="246" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Sum 3 -->
  <circle cx="262" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="240" y="106" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="270" y="96" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <!-- Sum 3 -> B -->
  <line x1="276" y1="115" x2="306" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Block B -->
  <rect x="308" y="99" width="44" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="330" y="120" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">B</text>
  <!-- B -> C -->
  <line x1="352" y1="115" x2="394" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <circle cx="373" cy="115" r="3.5" fill="#111827"/>
  <!-- Block C -->
  <rect x="396" y="99" width="44" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="418" y="120" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">C</text>
  <!-- C -> D -->
  <line x1="440" y1="115" x2="482" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <circle cx="461" cy="115" r="3.5" fill="#111827"/>
  <!-- Block D -->
  <rect x="484" y="99" width="44" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="506" y="120" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">D</text>
  <!-- D -> Sum 4 -->
  <line x1="528" y1="115" x2="558" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Sum 4 -->
  <circle cx="574" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="550" y="106" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <text x="582" y="96" font-family="sans-serif" font-size="14" fill="#111827">+</text>
  <!-- Sum 4 -> Y -->
  <line x1="588" y1="115" x2="646" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <circle cx="614" cy="115" r="3.5" fill="#111827"/>
  <text x="638" y="102" font-family="sans-serif" font-size="14" fill="#111827">Y</text>
  <!-- Outer upper feedforward branch: from between A and Sum 2 (173) over top to Sum 4 top (574) -->
  <polyline points="173,115 173,26 574,26 574,99" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Inner upper feedback branch: from between C and D (461) back to Sum 3 top (262) -->
  <polyline points="461,115 461,54 262,54 262,99" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Lower loop E: from between B and C (373) through E to Sum 2 bottom (204) -->
  <polyline points="373,115 373,168 334,168" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <rect x="288" y="152" width="44" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="310" y="173" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">E</text>
  <polyline points="288,168 204,168 204,131" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <!-- Outer feedback F: from output dot (614) through F to Sum 1 bottom (70) -->
  <polyline points="614,115 614,215 244,215" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
  <rect x="198" y="199" width="44" height="32" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="220" y="220" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#111827">F</text>
  <polyline points="198,215 70,215 70,131" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arrow20211217b)"/>
</svg>

### Esercizio 3: (Punti 6)

Tracciare, tramite l'ausilio della carta semilogaritmica, i diagrammi di Bode della seguente funzione di trasferimento:

$$
F(s) = \frac{(s + a)}{s(s^2 + a s + b)}
$$
