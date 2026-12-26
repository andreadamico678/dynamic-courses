# II Appello Automatica — Teoria dei Sistemi (24/07/2024)

- **Data:** 2024-07-24
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-07-24 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2024-07-24%20Appello%20-%20parte%20TdS.jpg)
- **Modulo gemello (CA):** [2024-07-24_appello_2_ca.md](../../archive/controlli_automatici/2024-07-24_appello_2_ca.md)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ing. Inf. A-L – M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da componenti le cui costanti sono indicate. Il sistema è anche soggetto ad una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la velocità della massa $m_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 200" width="460" height="200" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-20240724" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Wall and floor -->
  <rect x="28" y="32" width="18" height="145" fill="#4b5563" stroke="#111827" stroke-width="1.5"/>
  <rect x="28" y="160" width="404" height="17" fill="#4b5563" stroke="#111827" stroke-width="1.5"/>
  <!-- Damper B1 -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="46" y1="108" x2="72" y2="108"/>
    <polyline points="86,94 72,94 72,122 86,122"/>
    <line x1="82" y1="100" x2="82" y2="116"/>
    <line x1="82" y1="108" x2="122" y2="108"/>
  </g>
  <text x="80" y="84" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="14">B1</text>
  <!-- Mass m1 + wheels -->
  <rect x="122" y="68" width="84" height="76" fill="#d1d5db" stroke="#111827" stroke-width="2"/>
  <circle cx="138" cy="152" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="190" cy="152" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="138" cy="152" r="2" fill="#111827"/>
  <circle cx="190" cy="152" r="2" fill="#111827"/>
  <text x="164" y="112" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">m₁</text>
  <!-- Spring k2 -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="206" y1="108" x2="220" y2="108"/>
    <polyline points="220,108 224,96 232,120 240,96 248,120 256,96 264,120 268,108"/>
    <line x1="268" y1="108" x2="282" y2="108"/>
  </g>
  <text x="244" y="140" text-anchor="middle" fill="#111827" font-family="serif" font-size="14" font-style="italic">k₂</text>
  <!-- Mass m2 + wheels -->
  <rect x="282" y="68" width="84" height="76" fill="#d1d5db" stroke="#111827" stroke-width="2"/>
  <circle cx="298" cy="152" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="350" cy="152" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="298" cy="152" r="2" fill="#111827"/>
  <circle cx="350" cy="152" r="2" fill="#111827"/>
  <text x="324" y="112" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">m₂</text>
  <!-- Force F(t) on m1 -->
  <line x1="206" y1="54" x2="262" y2="54" stroke="#111827" stroke-width="2.2" marker-end="url(#arrow-20240724)"/>
  <text x="234" y="75" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="15" font-weight="bold">F(t)</text>
  <!-- Coordinates x1 and x2 -->
  <line x1="164" y1="44" x2="164" y2="68" stroke="#111827" stroke-width="1.5"/>
  <line x1="164" y1="44" x2="210" y2="44" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-20240724)"/>
  <text x="195" y="34" fill="#111827" font-family="sans-serif" font-size="16">x1</text>
  <line x1="324" y1="44" x2="324" y2="68" stroke="#111827" stroke-width="1.5"/>
  <line x1="324" y1="44" x2="386" y2="44" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-20240724)"/>
  <text x="364" y="34" fill="#111827" font-family="sans-serif" font-size="16">x2</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -(a+b+ab) \\ 0 & 1 & -(1+a+b) \end{bmatrix}; \quad B = \begin{bmatrix} 2a & 2b & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$

- Analizzare stabilita', raggiungibilita' e osservabilita';
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, progettare un osservatore asintotico
- determinare la risposta al gradino (nel dominio del tempo) del sistema controllato.
