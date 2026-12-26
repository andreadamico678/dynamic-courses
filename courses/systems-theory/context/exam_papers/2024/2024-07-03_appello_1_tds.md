# I Appello Automatica — Teoria dei Sistemi (03/07/2024)

- **Data:** 2024-07-03
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-07-03 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2024-07-03%20Appello%20-%20parte%20TdS.jpg)
- **Modulo gemello (CA):** [2024-07-03_appello_1_ca.md](../../archive/controlli_automatici/2024-07-03_appello_1_ca.md)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ing. Inf. A-L – M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da due masse $m_1$ ed $m_2$ che si muovono su un piano orizzontale, collegate da componenti le cui costanti sono indicate. Il sistema è anche soggetto ad una forza esterna $F(t)$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa $m_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 215" width="460" height="215" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arrow-20240703" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <!-- Wall and floor -->
  <rect x="28" y="34" width="18" height="158" fill="#4b5563" stroke="#111827" stroke-width="1.5"/>
  <rect x="28" y="175" width="404" height="17" fill="#4b5563" stroke="#111827" stroke-width="1.5"/>
  <!-- Damper B1 (upper parallel branch) -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="46" y1="84" x2="72" y2="84"/>
    <polyline points="86,70 72,70 72,98 86,98"/>
    <line x1="82" y1="76" x2="82" y2="92"/>
    <line x1="82" y1="84" x2="124" y2="84"/>
  </g>
  <text x="80" y="60" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="14">B1</text>
  <!-- Spring k1 (lower parallel branch) -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="46" y1="132" x2="58" y2="132"/>
    <polyline points="58,132 62,120 70,144 78,120 86,144 94,120 102,144 106,132"/>
    <line x1="106" y1="132" x2="124" y2="132"/>
  </g>
  <text x="82" y="160" text-anchor="middle" fill="#111827" font-family="serif" font-size="14" font-style="italic">k₁</text>
  <!-- Mass m1 + wheels -->
  <rect x="124" y="68" width="84" height="90" fill="#d1d5db" stroke="#111827" stroke-width="2"/>
  <circle cx="140" cy="166" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="192" cy="166" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="140" cy="166" r="2" fill="#111827"/>
  <circle cx="192" cy="166" r="2" fill="#111827"/>
  <text x="166" y="118" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">m₁</text>
  <!-- Spring k2 -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="208" y1="118" x2="222" y2="118"/>
    <polyline points="222,118 226,106 234,130 242,106 250,130 258,106 266,130 270,118"/>
    <line x1="270" y1="118" x2="284" y2="118"/>
  </g>
  <text x="246" y="152" text-anchor="middle" fill="#111827" font-family="serif" font-size="14" font-style="italic">k₂</text>
  <!-- Mass m2 + wheels -->
  <rect x="284" y="68" width="84" height="90" fill="#d1d5db" stroke="#111827" stroke-width="2"/>
  <circle cx="300" cy="166" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="352" cy="166" r="8" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="300" cy="166" r="2" fill="#111827"/>
  <circle cx="352" cy="166" r="2" fill="#111827"/>
  <text x="326" y="118" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">m₂</text>
  <!-- Force F(t) on m1 -->
  <line x1="208" y1="54" x2="264" y2="54" stroke="#111827" stroke-width="2.2" marker-end="url(#arrow-20240703)"/>
  <text x="236" y="75" text-anchor="middle" fill="#111827" font-family="sans-serif" font-size="15" font-weight="bold">F(t)</text>
  <!-- Coordinates x1 and x2 -->
  <line x1="166" y1="44" x2="166" y2="68" stroke="#111827" stroke-width="1.5"/>
  <line x1="166" y1="44" x2="212" y2="44" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-20240703)"/>
  <text x="197" y="34" fill="#111827" font-family="sans-serif" font-size="16">x1</text>
  <line x1="326" y1="44" x2="326" y2="68" stroke="#111827" stroke-width="1.5"/>
  <line x1="326" y1="44" x2="388" y2="44" stroke="#111827" stroke-width="1.8" marker-end="url(#arrow-20240703)"/>
  <text x="366" y="34" fill="#111827" font-family="sans-serif" font-size="16">x2</text>
</svg>

---

## Esercizio 2-TS *(dicitura letterale sulla foto: "da sistemare i valori delle mtrici")*

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -ab & -(a+b+ab) & -(1+a+b) \end{bmatrix}; \quad B = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} 2a & 2b & 1 \end{bmatrix}$$

*(Nota di trasparenza: nella precedente trascrizione archiviata `../../archive/exam_papers_old_combined_md/2024-07-03_appello_1_automatica.md` era riportata la forma trasposta con gli stessi autovalori $-1, -a, -b$. Qui si riportano esattamente le matrici stampate sulla foto originale.)*

- Analizzare stabilita', raggiungibilita' e osservabilita';
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, mediante retroazione dello stato, progettare una legge di controllo in modo da posizionare i poli dominanti del sistema a ciclo chiuso in $-a \pm ib$;
- determinare la risposta impulsiva (nel dominio del tempo) del sistema controllato.
