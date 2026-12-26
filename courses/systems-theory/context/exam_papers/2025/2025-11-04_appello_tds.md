# Appello Automatica — Teoria dei Sistemi (04/11/2025)

- **Data:** 2025-11-04
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2025-11-04 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2025-11-04%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il sistema dinamico mostrato in figura. Si tratta di un circuito elettrico RLC parallelo alimentato da un generatore ideale di corrente $i(t)$. Scrivere il modello in forma di stato considerando come uscita la tensione $v(t)$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 210" width="560" height="210" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2025-11-04" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Top and bottom rails -->
  <polyline points="90,45 470,45 470,175 90,175 90,45" fill="none" stroke="#111827" stroke-width="1.8"/>

  <!-- Current source i(t) -->
  <circle cx="90" cy="110" r="20" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <line x1="90" y1="124" x2="90" y2="96" stroke="#111827" stroke-width="1.6" marker-end="url(#arrow-2025-11-04)"/>
  <text x="58" y="115" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">i(t)</text>

  <!-- Voltage label v(t) -->
  <text x="165" y="64" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#111827">+</text>
  <line x1="165" y1="95" x2="165" y2="72" stroke="#111827" stroke-width="1.4" marker-end="url(#arrow-2025-11-04)"/>
  <text x="165" y="114" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">v(t)</text>
  <line x1="165" y1="124" x2="165" y2="152" stroke="#111827" stroke-width="1.4" marker-end="url(#arrow-2025-11-04)"/>
  <text x="165" y="168" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#111827">−</text>

  <!-- Branch R -->
  <line x1="260" y1="45" x2="260" y2="85" stroke="#111827" stroke-width="1.8"/>
  <polyline points="260,85 268,90 252,98 268,106 252,114 268,122 252,130 260,135" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="260" y1="135" x2="260" y2="175" stroke="#111827" stroke-width="1.8"/>
  <text x="242" y="116" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">R</text>
  <line x1="252" y1="54" x2="252" y2="78" stroke="#111827" stroke-width="1.4" marker-end="url(#arrow-2025-11-04)"/>
  <text x="244" y="70" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#111827">i<tspan dy="3" font-size="11">R</tspan><tspan dy="-3">(t)</tspan></text>

  <!-- Branch L -->
  <line x1="365" y1="45" x2="365" y2="84" stroke="#111827" stroke-width="1.8"/>
  <path d="M 365,84 C 377,84 377,97 365,97 C 377,97 377,110 365,110 C 377,110 377,123 365,123 C 377,123 377,136 365,136" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="365" y1="136" x2="365" y2="175" stroke="#111827" stroke-width="1.8"/>
  <text x="348" y="116" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">L</text>
  <line x1="357" y1="54" x2="357" y2="78" stroke="#111827" stroke-width="1.4" marker-end="url(#arrow-2025-11-04)"/>
  <text x="349" y="70" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#111827">i<tspan dy="3" font-size="11">L</tspan><tspan dy="-3">(t)</tspan></text>

  <!-- Branch C -->
  <line x1="470" y1="45" x2="470" y2="103" stroke="#111827" stroke-width="1.8"/>
  <line x1="454" y1="103" x2="486" y2="103" stroke="#111827" stroke-width="2.2"/>
  <line x1="454" y1="115" x2="486" y2="115" stroke="#111827" stroke-width="2.2"/>
  <line x1="470" y1="115" x2="470" y2="175" stroke="#111827" stroke-width="1.8"/>
  <text x="444" y="116" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">C</text>
  <line x1="462" y1="54" x2="462" y2="78" stroke="#111827" stroke-width="1.4" marker-end="url(#arrow-2025-11-04)"/>
  <text x="454" y="70" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#111827">i<tspan dy="3" font-size="11">C</tspan><tspan dy="-3">(t)</tspan></text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -3 \end{bmatrix}; \quad B = \begin{bmatrix} 1 & q & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} 1 & q & 1 \end{bmatrix}$$

- Analizzare la raggiungibilità e osservabilità al variare del parametro $q$,
- Posto $q = b$, determinare la risposta all'impulso.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Scelto un valore del parametro $q$ per cui il sistema risulta controllabile, progettare un controllore che mediante retroazione dello stato pone due poli dominanti in $-a \pm ib$ ed il terzo polo in $-5a$.
