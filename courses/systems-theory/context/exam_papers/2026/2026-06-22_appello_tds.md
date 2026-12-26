# Appello Automatica — Teoria dei Sistemi (22/06/2026 — data da chat)

- **Data:** 2026-06-22 *(anno e data da provenienza chat / nome file originale, non stampati sul foglio)*
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2026-06-22 Appello - parte TdS - data da chat.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2026-06-22%20Appello%20-%20parte%20TdS%20-%20data%20da%20chat.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

**Opzione di consegna:**
- Esecuzione solo parte TdS: consegna entro 1.5 ore
- Esecuzione solo parte CA: consegna entro 1.5 ore
- Esecuzione compito intero: consegna entro 3 ore

**Avvertenze:** È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alla traduzione delle specifiche di controllo. I telefoni cellulari vanno tenuti rigorosamente spenti.

---

## Esercizio 1-TS

Nel modello in Figura, le due masse $m_1$ ed $m_2$ si muovono su un piano orizzontale, collegate da elementi elastici e smorzatori. Il sistema è soggetto ad una forza esterna $F(t)$. Determinarne una rappresentazione di stato, considerando come uscita la posizione della massa $m_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 180" width="600" height="180" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-2026-06-22" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Left wall & floor -->
  <line x1="60" y1="35" x2="60" y2="140" stroke="#111827" stroke-width="2.2"/>
  <line x1="40" y1="140" x2="540" y2="140" stroke="#111827" stroke-width="2.2"/>
  <!-- Floor hatch lines -->
  <line x1="70" y1="140" x2="58" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="110" y1="140" x2="98" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="150" y1="140" x2="138" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="190" y1="140" x2="178" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="230" y1="140" x2="218" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="270" y1="140" x2="258" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="310" y1="140" x2="298" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="350" y1="140" x2="338" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="390" y1="140" x2="378" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="430" y1="140" x2="418" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="470" y1="140" x2="458" y2="154" stroke="#111827" stroke-width="1.3"/>
  <line x1="510" y1="140" x2="498" y2="154" stroke="#111827" stroke-width="1.3"/>

  <!-- Spring K1 -->
  <polyline points="60,82 78,82 84,72 92,92 100,72 108,92 116,72 122,82 145,82" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="102" y="62" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">K<tspan dy="3" font-size="11">1</tspan></text>

  <!-- Mass M1 -->
  <rect x="145" y="55" width="95" height="72" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="192" y="97" text-anchor="middle" font-family="serif" font-size="20" font-style="italic" fill="#111827">M<tspan dy="4" font-size="13">1</tspan></text>
  <circle cx="170" cy="133" r="6" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
  <circle cx="215" cy="133" r="6" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>

  <!-- Spring K2 (upper between M1 and M2) -->
  <polyline points="240,68 272,68 278,58 286,78 294,58 302,78 310,58 316,68 355,68" fill="none" stroke="#111827" stroke-width="1.6"/>
  <text x="296" y="47" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">K<tspan dy="3" font-size="11">2</tspan></text>

  <!-- Damper B2 (lower between M1 and M2) -->
  <line x1="240" y1="112" x2="282" y2="112" stroke="#111827" stroke-width="1.6"/>
  <polyline points="282,102 308,102 308,122 282,122" fill="none" stroke="#111827" stroke-width="1.6"/>
  <line x1="295" y1="106" x2="295" y2="118" stroke="#111827" stroke-width="1.6"/>
  <line x1="308" y1="112" x2="355" y2="112" stroke="#111827" stroke-width="1.6"/>
  <text x="326" y="98" text-anchor="middle" font-family="serif" font-size="16" font-style="italic" fill="#111827">B<tspan dy="3" font-size="11">2</tspan></text>

  <!-- Mass M2 -->
  <rect x="355" y="55" width="95" height="72" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="402" y="97" text-anchor="middle" font-family="serif" font-size="20" font-style="italic" fill="#111827">M<tspan dy="4" font-size="13">2</tspan></text>
  <circle cx="380" cy="133" r="6" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
  <circle cx="425" cy="133" r="6" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>

  <!-- External force F -->
  <line x1="450" y1="88" x2="515" y2="88" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-2026-06-22)"/>
  <text x="488" y="76" text-anchor="middle" font-family="serif" font-size="18" font-style="italic" fill="#111827">F</text>
</svg>

---

## Esercizio 2-TS

*(Nota: nella scansione originale l'intestazione `Esercizio 2-TS` è stampata subito sopra la figura del sistema meccanico dell'Esercizio 1-TS.)*

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, secondo il parametro:

- **$a$ pari** $\to$ $A = \begin{bmatrix} 0 & 0 & -6 \\ 1 & 0 & 5 \\ 0 & 1 & -2 \end{bmatrix}$; $B = \begin{bmatrix} -3 & 2 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$
- **$a$ dispari** $\to$ $A = \begin{bmatrix} 0 & 0 & 6 \\ 1 & 0 & 7 \\ 0 & 1 & 0 \end{bmatrix}$; $B = \begin{bmatrix} 1 & 2 & 0 \end{bmatrix}^T$; $C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$

Richieste:
- Analizzare raggiungibilità, osservabilità, stabilizzabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- determinare la risposta all'impulso (nel dominio del tempo);
- se possibile, progettare un regolatore lineare sullo stato tale da allocare tutti gli autovalori in $\lambda = -1$.
