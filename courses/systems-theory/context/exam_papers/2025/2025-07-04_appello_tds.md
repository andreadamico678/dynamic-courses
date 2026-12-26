# I Appello Automatica — Teoria dei Sistemi (04/07/2025)

- **Data:** 2025-07-04
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2025-07-04 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2025-07-04%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

**Opzioni di consegna:**
- Esecuzione solo parte TdS
- Esecuzione solo parte CA
- Esecuzione intero compito

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da componenti le cui costanti sono indicate. Il sistema è anche soggetto ad una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la velocità della massa $m_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 220" width="560" height="220" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2025-07-04" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- L-shaped wall and floor -->
  <polygon points="35,60 55,60 55,175 495,175 495,195 35,195" fill="#4b5563" stroke="#111827" stroke-width="1.5"/>

  <!-- Damper B1 -->
  <line x1="55" y1="118" x2="98" y2="118" stroke="#111827" stroke-width="2"/>
  <polyline points="90,104 114,104 114,132 90,132" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="98" y1="110" x2="98" y2="126" stroke="#111827" stroke-width="2"/>
  <line x1="114" y1="118" x2="155" y2="118" stroke="#111827" stroke-width="2"/>
  <text x="95" y="92" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">B1</text>

  <!-- Mass m1 -->
  <rect x="155" y="75" width="95" height="82" fill="#d1d5db" stroke="#111827" stroke-width="1.8"/>
  <text x="202" y="122" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">m<tspan dy="3" font-size="11">1</tspan></text>
  <circle cx="178" cy="166" r="8" fill="#9ca3af" stroke="#111827" stroke-width="1.5"/>
  <circle cx="228" cy="166" r="8" fill="#9ca3af" stroke="#111827" stroke-width="1.5"/>

  <!-- Coordinate x1 -->
  <line x1="202" y1="75" x2="202" y2="30" stroke="#111827" stroke-width="1.4"/>
  <line x1="202" y1="45" x2="262" y2="45" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-07-04)"/>
  <text x="235" y="37" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#111827">x1</text>

  <!-- Force F(t) -->
  <line x1="250" y1="90" x2="302" y2="90" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-2025-07-04)"/>
  <text x="282" y="80" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#111827">F(t)</text>

  <!-- Spring k2 -->
  <polyline points="250,122 268,122 273,108 281,136 289,108 297,136 305,108 313,136 318,122 335,122" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="292" y="156" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#111827">k<tspan dy="3" font-size="11">2</tspan></text>

  <!-- Mass m2 -->
  <rect x="335" y="75" width="95" height="82" fill="#d1d5db" stroke="#111827" stroke-width="1.8"/>
  <text x="382" y="122" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">m<tspan dy="3" font-size="11">2</tspan></text>
  <circle cx="358" cy="166" r="8" fill="#9ca3af" stroke="#111827" stroke-width="1.5"/>
  <circle cx="408" cy="166" r="8" fill="#9ca3af" stroke="#111827" stroke-width="1.5"/>

  <!-- Coordinate x2 -->
  <line x1="382" y1="75" x2="382" y2="30" stroke="#111827" stroke-width="1.4"/>
  <line x1="382" y1="45" x2="442" y2="45" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-07-04)"/>
  <text x="415" y="37" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#111827">x2</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -a^2b \\ 1 & 0 & -(2ab + a^2) \\ 0 & 1 & -(2a + b) \end{bmatrix}; \quad B = \begin{bmatrix} b & 1 & 0 \end{bmatrix}^T; \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, progettare un osservatore asintotico del sistema stesso;
- determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
