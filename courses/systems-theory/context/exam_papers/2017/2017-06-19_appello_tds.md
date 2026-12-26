# Appello I TdS — Modulo TdS da Prova Mista (19/06/2017)

- **Data:** 2017-06-19
- **Tipo:** `Frammento (Modulo TdS da prova mista)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2017-06-19 Appello misto con quesiti TdS.pdf](../../archive/raw_sources/02_banca_prove/05%20Altre%20provenienze%20e%20frammenti/2017-06-19%20Appello%20misto%20con%20quesiti%20TdS.pdf)
- **Modulo gemello (CA):** [2017_06_19_appello_ca.md](../../archive/controlli_automatici/2017_06_19_appello_ca.md)
- **Verifica visiva:** Verificato visivamente su 1 pagina ad alta risoluzione dell'originale (Quesiti 1 e 2 — modulo TdS; Quesiti 3 e 4 di Controlli Automatici omessi e archiviati nel modulo gemello).

---

## Pagina 1 — Modulo Teoria dei Sistemi (Quesiti 1–2)

**Prova scritta di Automatica I Appello - 19/06/2017 – DURATA 3 ORE**

- **Nome e cognome dello studente:** `____________________`
- **Matricola:** `____________________`

- Chi ha superato le prove in itinere di Teoria dei Sistemi e non ha affrontato la I di Controlli o ha ivi cumulato un punteggio insufficiente, svolga solo gli esercizi 3) e 4).
- Chi deve sostenere l'esame completo, svolga tutti gli esercizi.

*(Di seguito sono riportati esclusivamente i quesiti 1 e 2 relativi al modulo di Teoria dei Sistemi.)*

### 1) Per il sistema lineare tempo-continuo con matrici di stato:

$$
A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 3 & -2 \\ 0 & 2 & 3 \end{bmatrix}; \quad B = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}; \quad C = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}; \quad D = 0
$$

calcolare la funzione di trasferimento, poli e zeri e discutere la stabilità del sistema.

### 2) Calcolare la risposta al gradino unitario per il sistema in figura:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 165" width="640" height="165" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-0619a" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#111827"/>
    </marker>
  </defs>
  <!-- R(s) -> G0(s) -> Sum1 -> G1(s) -> Sum2 -> G2(s) -> Y(s) -->
  <text x="24" y="47" font-family="serif" font-size="16" fill="#111827">R(s)</text>
  <line x1="60" y1="42" x2="88" y2="42" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <rect x="90" y="24" width="68" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="124" y="47" text-anchor="middle" font-family="serif" font-size="15" fill="#111827">G<tspan dy="3" font-size="10">0</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="158" y1="42" x2="188" y2="42" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <text x="176" y="34" font-family="serif" font-size="14" fill="#111827">+</text>
  <circle cx="200" cy="42" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>

  <line x1="210" y1="42" x2="258" y2="42" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <rect x="260" y="24" width="68" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="294" y="47" text-anchor="middle" font-family="serif" font-size="15" fill="#111827">G<tspan dy="3" font-size="10">1</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="328" y1="42" x2="358" y2="42" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <text x="346" y="34" font-family="serif" font-size="14" fill="#111827">+</text>
  <circle cx="370" cy="42" r="10" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>

  <line x1="380" y1="42" x2="428" y2="42" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <rect x="430" y="24" width="68" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="464" y="47" text-anchor="middle" font-family="serif" font-size="15" fill="#111827">G<tspan dy="3" font-size="10">2</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="498" y1="42" x2="575" y2="42" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <text x="582" y="47" font-family="serif" font-size="16" fill="#111827">Y(s)</text>

  <!-- Feedback G3(s) -> Sum2 (-) and Sum1 (-) -->
  <circle cx="536" cy="42" r="3" fill="#111827"/>
  <polyline points="536,42 536,120 450,120" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <rect x="378" y="102" width="70" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6"/>
  <text x="413" y="125" text-anchor="middle" font-family="serif" font-size="15" fill="#111827">G<tspan dy="3" font-size="10">3</tspan><tspan dy="-3">(s)</tspan></text>
  <line x1="378" y1="120" x2="200" y2="120" stroke="#111827" stroke-width="1.6"/>
  <circle cx="318" cy="120" r="3" fill="#111827"/>
  <polyline points="318,120 318,84 370,84 370,54" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <text x="352" y="70" font-family="serif" font-size="15" fill="#111827">-</text>
  <line x1="200" y1="120" x2="200" y2="54" stroke="#111827" stroke-width="1.6" marker-end="url(#arr-0619a)"/>
  <text x="182" y="70" font-family="serif" font-size="15" fill="#111827">-</text>
</svg>

con $G_0(s) = \frac{1}{s + 5}$, $\quad G_1(s) = 2$, $\quad G_2(s) = \frac{1}{s + 1}$, $\quad$ e $\quad G_3(s) = \frac{1}{s + 2}$.
