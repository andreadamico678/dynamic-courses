# III Appello Automatica — Teoria dei Sistemi (11/09/2024)

- **Data:** 2024-09-11
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-09-11_appello_3_automatica.md](../../archive/exam_papers_old_combined_md/2024-09-11_appello_3_automatica.md) *(nessun PDF/scan originale disponibile in archive/raw_sources/)*
- **Modulo gemello (CA):** [2024-09-11_appello_3_ca.md](../../archive/controlli_automatici/2024-09-11_appello_3_ca.md)
- **Verifica visiva:** Non applicabile — nessun PDF/scan originale presente in archive/raw_sources/; derivato da archive/exam_papers_old_combined_md/2024-09-11_appello_3_automatica.md con conversione TikZ -> SVG.

---

**Canali:** Ing. Inf. A-L / M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in Figura, costituito da una massa $M$ che si muove su un piano verticale, soggetta all'azione resistente di uno smorzatore di costante $B$ e di una molla di costante elastica $K$. Il sistema è anche soggetto ad una forza esterna $f(t)$.  
Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la posizione della massa.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 280" width="340" height="280" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <pattern id="hatch-20240911" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#6b7280" stroke-width="1.5"/>
    </pattern>
  </defs>
  <!-- Ceiling -->
  <rect x="45" y="18" width="250" height="18" fill="url(#hatch-20240911)"/>
  <line x1="45" y1="36" x2="295" y2="36" stroke="#111827" stroke-width="2.5"/>
  <!-- Left branch: Damper B -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="110" y1="36" x2="110" y2="78"/>
    <rect x="88" y="78" width="44" height="46" fill="#ffffff"/>
    <line x1="88" y1="101" x2="132" y2="101"/>
    <line x1="110" y1="101" x2="110" y2="162"/>
  </g>
  <text x="76" y="106" text-anchor="end" fill="#111827" font-family="serif" font-size="16" font-style="italic">B</text>
  <!-- Right branch: Spring K -->
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="230" y1="36" x2="230" y2="72"/>
    <polyline points="230,72 242,78 218,90 242,102 218,114 242,126 218,138 230,144"/>
    <line x1="230" y1="144" x2="230" y2="162"/>
  </g>
  <text x="252" y="112" fill="#111827" font-family="serif" font-size="16" font-style="italic">K</text>
  <!-- Mass M -->
  <rect x="65" y="162" width="210" height="54" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="170" y="195" text-anchor="middle" fill="#111827" font-family="serif" font-size="18" font-style="italic">M</text>
  <!-- External force f(t) downward double arrow -->
  <g stroke="#111827" stroke-width="1.8" fill="none">
    <line x1="167" y1="216" x2="167" y2="246"/>
    <line x1="173" y1="216" x2="173" y2="246"/>
    <polyline points="161,242 170,255 179,242" stroke-width="2"/>
  </g>
  <text x="170" y="272" text-anchor="middle" fill="#111827" font-family="serif" font-size="15" font-style="italic">f(t)</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -(a+b+ab) \\ 0 & 1 & -(1+a+b) \end{bmatrix}; \quad B = \begin{bmatrix} 2a \\ 2b \\ 1 \end{bmatrix}; \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- se possibile, progettare un controllore asintotico sullo stato che ponga i poli dominanti a $-a \pm ib$;
- determinare la risposta al gradino (nel dominio del tempo) del sistema controllato.
