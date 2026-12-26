# Prova in Itinere di Automatica — Teoria dei Sistemi (20/01/2025)

- **Data:** 2025-01-20
- **Tipo:** `Prova in itinere`
- **Corso:** Automatica — Teoria dei Sistemi (TdS) — Canali A\_L / M\_Z (A.A. 2024–2025)
- **Fonte originale:** [2025-01-20 Itinere TdS.pdf](../../archive/raw_sources/02_banca_prove/00%20Prove%20di%20riferimento/2025-01-20%20Itinere%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su entrambe le pagine ad alta risoluzione dell'originale.

---

Il valore delle costanti "$a$" e "$b$", per lo svolgimento degli esercizi successivi è dato da:
- **$a$:** $1 + \text{resto intero della divisione tra il penultimo numero di matricola e } 4$
- **$b$:** $1 + \text{resto intero della divisione tra l'ultimo numero di matricola e } 4$

Esempio: $1 + \text{resto intero di } (6/4) = 1 + 2 = 3$

- Tempo: 180 minuti. È vietato uscire dall'aula prima di aver consegnato. È vietato l'utilizzo di libri o appunti, esclusi i grafici e le tabelle consegnate dal docente. I cellulari vanno tenuti spenti.

---

## Esercizio 1 (Punti 8)

Si consideri il seguente sistema dinamico descritto dalle seguenti matrici:

| Parametro | $A$ | $B$ | $C$ |
| :---: | :--- | :--- | :--- |
| $a = 1$ | $\begin{bmatrix} 0 & 2 \\ -5/2 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ 1/2 \end{bmatrix}$ | $\begin{bmatrix} 2 & 0 \end{bmatrix}$ |
| $a = 2$ | $\begin{bmatrix} 0 & -1 \\ 5 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ -1 \end{bmatrix}$ | $\begin{bmatrix} 2 & 0 \end{bmatrix}$ |
| $a = 3$ | $\begin{bmatrix} 0 & -1 \\ 5 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ | $\begin{bmatrix} -2 & 0 \end{bmatrix}$ |
| $a = 4$ | $\begin{bmatrix} 0 & 1 \\ -5 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ -1 \end{bmatrix}$ | $\begin{bmatrix} -2 & 0 \end{bmatrix}$ |

Determinare: **1.** stabilità, **2.** funzione di trasferimento, **3.** evoluzione libera dello stato a partire da condizioni iniziali unitarie, **4.** risposta all'impulso.

---

## Esercizio 2 (Punti 8)

Tracciare su carta semilogaritmica, i diagrammi di Bode relativi alla Funzione di Trasferimento corrispondente al valore del parametro "$a$" già calcolato:

- **$a = 1 \to$** $G_1(s) = 1000\,\dfrac{s - 1}{s(s + 10)}$
- **$a = 2 \to$** $G_2(s) = \dfrac{s + 10}{s(s - 1)}$
- **$a = 3 \to$** $G_3(s) = 200\,\dfrac{s - 2}{s(s + 20)}$
- **$a = 4 \to$** $G_4(s) = \dfrac{s + 1}{s(s - 5)}$

---

## Esercizio 3 (Punti 7)

Dato il sistema dinamico descritto dalle matrici di stato $A, B, C$ indicate, determinarne: **1.** controllabilità, **2.** stabilizzabilità **3.** eventualmente indicarne la relativa forma canonica di Kalman.

| Parametro | $A$ | $B$ | $C$ |
| :---: | :--- | :--- | :--- |
| $a = 1$ | $\begin{bmatrix} 0 & 1 & -1 \\ 1 & 0 & -1 \\ 0 & 0 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$ | $\begin{bmatrix} 1 & 1 & 1 \end{bmatrix}$ |
| $a = 2$ | $\begin{bmatrix} 0 & -1 & 1 \\ -1 & 0 & -1 \\ 0 & 0 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ -1 \\ 0 \end{bmatrix}$ | $\begin{bmatrix} 1 & -1 & 1 \end{bmatrix}$ |
| $a = 3$ | $\begin{bmatrix} 0 & -1 & -1 \\ -1 & 0 & 1 \\ 0 & 0 & -2 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$ | $\begin{bmatrix} -1 & 1 & 1 \end{bmatrix}$ |
| $a = 4$ | $\begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & -1 \end{bmatrix}$ | $\begin{bmatrix} 0 \\ -1 \\ 0 \end{bmatrix}$ | $\begin{bmatrix} -1 & -1 & -1 \end{bmatrix}$ |

---

## Esercizio 4 (Punti 5)

Ridurre in **Forma Minima** lo Schema a Blocchi corrispondente al valore del parametro "$a$" già calcolato:

### Caso $a = 1,\, a = 3$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 280" width="680" height="280" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2025-01-20-1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input u(t) -->
  <line x1="25" y1="115" x2="72" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <text x="32" y="105" font-family="sans-serif" font-size="16" fill="#111827">u(t)</text>
  <text x="61" y="109" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 1 -->
  <circle cx="88" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="78" y1="105" x2="98" y2="125" stroke="#111827" stroke-width="1.2"/>
  <line x1="78" y1="125" x2="98" y2="105" stroke="#111827" stroke-width="1.2"/>
  <line x1="102" y1="115" x2="146" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <text x="135" y="109" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 2 -->
  <circle cx="162" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="152" y1="105" x2="172" y2="125" stroke="#111827" stroke-width="1.2"/>
  <line x1="152" y1="125" x2="172" y2="105" stroke="#111827" stroke-width="1.2"/>
  <line x1="176" y1="115" x2="212" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>

  <!-- Block F -->
  <rect x="214" y="95" width="54" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="241" y="121" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">F</text>
  <line x1="268" y1="115" x2="314" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <text x="303" y="109" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 3 -->
  <circle cx="330" cy="115" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="320" y1="105" x2="340" y2="125" stroke="#111827" stroke-width="1.2"/>
  <line x1="320" y1="125" x2="340" y2="105" stroke="#111827" stroke-width="1.2"/>
  <line x1="344" y1="115" x2="380" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>

  <!-- Block B -->
  <rect x="382" y="95" width="54" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="409" y="121" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">B</text>
  <line x1="436" y1="115" x2="508" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <circle cx="472" cy="115" r="3" fill="#111827"/>

  <!-- Block C -->
  <rect x="510" y="95" width="54" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="537" y="121" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">C</text>
  <line x1="564" y1="115" x2="640" y2="115" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <circle cx="595" cy="115" r="3" fill="#111827"/>
  <circle cx="615" cy="115" r="3" fill="#111827"/>
  <text x="646" y="120" font-family="sans-serif" font-size="16" fill="#111827">y(t)</text>

  <!-- Upper feedback A (from between B and C to Sum 1) -->
  <polyline points="472,115 472,42 270,42" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <rect x="214" y="22" width="54" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="241" y="48" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">A</text>
  <polyline points="214,42 88,42 88,99" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <text x="97" y="92" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Lower feedback D (from y(t) to Sum 3) -->
  <polyline points="595,115 595,180 438,180" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <rect x="382" y="160" width="54" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="409" y="186" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">D</text>
  <polyline points="382,180 330,180 330,131" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <text x="315" y="148" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Lower feedback E (from y(t) to Sum 2) -->
  <polyline points="615,115 615,242 438,242" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <rect x="382" y="222" width="54" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="409" y="248" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">E</text>
  <polyline points="382,242 162,242 162,131" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-1)"/>
  <text x="145" y="148" font-family="sans-serif" font-size="14" fill="#111827">+</text>
</svg>

### Caso $a = 2,\, a = 4$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 280" width="700" height="280" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2025-01-20-2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input u(t) -->
  <line x1="25" y1="120" x2="66" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="30" y="110" font-family="sans-serif" font-size="16" fill="#111827">u(t)</text>
  <text x="56" y="114" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 1 -->
  <circle cx="82" cy="120" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="72" y1="110" x2="92" y2="130" stroke="#111827" stroke-width="1.2"/>
  <line x1="72" y1="130" x2="92" y2="110" stroke="#111827" stroke-width="1.2"/>
  <line x1="96" y1="120" x2="134" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="124" y="114" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 2 -->
  <circle cx="150" cy="120" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="140" y1="110" x2="160" y2="130" stroke="#111827" stroke-width="1.2"/>
  <line x1="140" y1="130" x2="160" y2="110" stroke="#111827" stroke-width="1.2"/>
  <line x1="164" y1="120" x2="194" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>

  <!-- Block F -->
  <rect x="196" y="100" width="52" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="222" y="126" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">F</text>
  <line x1="248" y1="120" x2="294" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="283" y="114" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 3 -->
  <circle cx="310" cy="120" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="300" y1="110" x2="320" y2="130" stroke="#111827" stroke-width="1.2"/>
  <line x1="300" y1="130" x2="320" y2="110" stroke="#111827" stroke-width="1.2"/>
  <line x1="324" y1="120" x2="394" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <circle cx="348" cy="120" r="3" fill="#111827"/>
  <circle cx="370" cy="120" r="3" fill="#111827"/>

  <!-- Block B -->
  <rect x="396" y="100" width="52" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="422" y="126" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">B</text>
  <line x1="448" y1="120" x2="482" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>

  <!-- Block C -->
  <rect x="484" y="100" width="52" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="510" y="126" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">C</text>
  <line x1="536" y1="120" x2="570" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="558" y="114" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Sum 4 -->
  <circle cx="586" cy="120" r="14" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <line x1="576" y1="110" x2="596" y2="130" stroke="#111827" stroke-width="1.2"/>
  <line x1="576" y1="130" x2="596" y2="110" stroke="#111827" stroke-width="1.2"/>
  <line x1="600" y1="120" x2="658" y2="120" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <circle cx="614" cy="120" r="3" fill="#111827"/>
  <circle cx="634" cy="120" r="3" fill="#111827"/>
  <text x="664" y="125" font-family="sans-serif" font-size="16" fill="#111827">y(t)</text>

  <!-- Upper feedback A (from between Sum 3 and B to Sum 1) -->
  <polyline points="348,120 348,42 250,42" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <rect x="196" y="22" width="52" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="222" y="48" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">A</text>
  <polyline points="196,42 82,42 82,104" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="92" y="96" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Unit bypass above B and C (from between Sum 3 and B to Sum 4) -->
  <polyline points="370,120 370,74 586,74 586,104" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="596" y="96" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Lower feedback D (from after Sum 4 to Sum 3) -->
  <polyline points="614,120 614,182 450,182" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <rect x="396" y="162" width="52" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="422" y="188" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">D</text>
  <polyline points="396,182 310,182 310,136" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="295" y="152" font-family="sans-serif" font-size="14" fill="#111827">+</text>

  <!-- Lower feedback E (from after Sum 4 to Sum 2) -->
  <polyline points="634,120 634,244 450,244" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <rect x="396" y="224" width="52" height="40" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="422" y="250" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#111827">E</text>
  <polyline points="396,244 150,244 150,136" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-01-20-2)"/>
  <text x="135" y="152" font-family="sans-serif" font-size="16" fill="#111827">−</text>
</svg>

---

## Esercizio 5 (Punti 2)

Quali sono state le principali attività svolte durante l'esperimento in laboratorio e come hanno contribuito alla comprensione pratica dei concetti teorici studiati?
