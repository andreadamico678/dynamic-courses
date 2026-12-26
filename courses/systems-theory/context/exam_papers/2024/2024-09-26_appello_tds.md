# Appello Automatica — Teoria dei Sistemi (26/09/2024)

- **Data:** 2024-09-26
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2024-09-26 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2024-09-26%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ing. Inf. A-L – M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il modello del sistema dinamico rappresentato in figura, costituito da un circuito elettrico RLC parallelo, alimentato da un generatore di corrente $I$. Determinare una rappresentazione in forma di stato di tale sistema, considerando come uscita la corrente sulla resistenza.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 190" width="520" height="190" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Top and bottom rails -->
    <line x1="90" y1="35" x2="430" y2="35"/>
    <line x1="90" y1="155" x2="430" y2="155"/>
    <!-- Branch 1: Current source I -->
    <line x1="90" y1="35" x2="90" y2="73"/>
    <circle cx="90" cy="95" r="22" fill="#ffffff"/>
    <line x1="90" y1="112" x2="90" y2="78"/>
    <polyline points="84,86 90,78 96,86"/>
    <path d="M 76 95 Q 83 86 90 95 T 104 95"/>
    <line x1="90" y1="117" x2="90" y2="155"/>
    <!-- Branch 2: Resistor R -->
    <line x1="205" y1="35" x2="205" y2="68"/>
    <polyline points="205,68 214,73 196,82 214,91 196,100 214,109 196,118 205,123"/>
    <line x1="205" y1="123" x2="205" y2="155"/>
    <!-- Branch 3: Inductor L -->
    <line x1="320" y1="35" x2="320" y2="68"/>
    <path d="M 320 68 C 306 70, 306 81, 320 83 C 306 85, 306 96, 320 98 C 306 100, 306 111, 320 113 C 306 115, 306 126, 320 128"/>
    <line x1="320" y1="128" x2="320" y2="155"/>
    <!-- Branch 4: Capacitor C -->
    <line x1="430" y1="35" x2="430" y2="88"/>
    <line x1="412" y1="88" x2="448" y2="88"/>
    <line x1="412" y1="102" x2="448" y2="102"/>
    <line x1="430" y1="102" x2="430" y2="155"/>
  </g>
  <g fill="#111827">
    <circle cx="205" cy="35" r="3.5"/>
    <circle cx="205" cy="155" r="3.5"/>
    <circle cx="320" cy="35" r="3.5"/>
    <circle cx="320" cy="155" r="3.5"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="16">
    <text x="122" y="101">I</text>
    <text x="222" y="101">R</text>
    <text x="334" y="101">L</text>
    <text x="456" y="101">C</text>
  </g>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -ab \\ 1 & 0 & -a \\ 0 & 1 & -b \end{bmatrix}; \quad B = \begin{bmatrix} a & b & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$

- Analizzare stabilita', raggiungibilita' e osservabilita';
- Calcolare la funzione di trasferimento.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Progettare un osservatore asintotico dello stato.
- determinare la risposta all'impulso (nel dominio del tempo) del sistema controllato.
