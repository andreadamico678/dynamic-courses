# Appello Automatica — Teoria dei Sistemi (26/09/2025)

- **Data:** 2025-09-26
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2025-09-26 Appello - parte TdS.jpg](../../archive/raw_sources/02_banca_prove/02%20Appelli%202024-2026/2025-09-26%20Appello%20-%20parte%20TdS.jpg)
- **Verifica visiva:** Verificato visivamente su pagina ad alta risoluzione dell'originale.

---

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli (TdS e Controlli), 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo.

---

## Esercizio 1-TS

Si consideri il sistema dinamico mostrato in figura consistente in una massa $M$ che si muove in un piano verticale soggetta alla forza peso e ad una forza esterna $f(t)$, oltre che a delle forze resistenti dovute ad una molla e ad uno smorzatore di costanti rispettivamente $K$ e $B$. Scrivere il modello in forma di stato del sistema considerando come ingresso la forza $f(t)$ e come uscita la posizione verticale della massa.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 250" width="340" height="250" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Ceiling -->
  <line x1="85" y1="35" x2="255" y2="35" stroke="#111827" stroke-width="2.4"/>
  <line x1="95" y1="35" x2="108" y2="20" stroke="#111827" stroke-width="1.4"/>
  <line x1="125" y1="35" x2="138" y2="20" stroke="#111827" stroke-width="1.4"/>
  <line x1="155" y1="35" x2="168" y2="20" stroke="#111827" stroke-width="1.4"/>
  <line x1="185" y1="35" x2="198" y2="20" stroke="#111827" stroke-width="1.4"/>
  <line x1="215" y1="35" x2="228" y2="20" stroke="#111827" stroke-width="1.4"/>
  <line x1="245" y1="35" x2="258" y2="20" stroke="#111827" stroke-width="1.4"/>

  <!-- Damper B (left) -->
  <line x1="130" y1="35" x2="130" y2="62" stroke="#111827" stroke-width="1.8"/>
  <polyline points="118,98 118,62 142,62 142,98" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="122" y1="84" x2="138" y2="84" stroke="#111827" stroke-width="1.8"/>
  <line x1="130" y1="84" x2="130" y2="128" stroke="#111827" stroke-width="1.8"/>
  <text x="104" y="85" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#111827">B</text>

  <!-- Spring K (right) -->
  <polyline points="210,35 210,60 201,66 219,74 201,82 219,90 201,98 210,104 210,128" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="234" y="85" text-anchor="start" font-family="serif" font-size="16" font-style="italic" fill="#111827">K</text>

  <!-- Mass M -->
  <rect x="95" y="128" width="150" height="54" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="170" y="162" text-anchor="middle" font-family="serif" font-size="22" font-style="italic" fill="#111827">M</text>

  <!-- Force f(t) -->
  <polygon points="164,182 176,182 176,214 184,214 170,234 156,214 164,214" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
  <text x="192" y="226" font-family="serif" font-size="16" font-style="italic" fill="#111827">f(t)</text>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -3 \end{bmatrix}; \quad B = \begin{bmatrix} 2 & 1 & 1 \end{bmatrix}^T; \quad C = \begin{bmatrix} 1 & 2 & 1 \end{bmatrix}$$

- Analizzare stabilità, raggiungibilità e osservabilità,
- determinare la risposta all'impulso.

---

## Esercizio 3-TS

Dato il sistema dinamico di cui al punto 2-TS:
- Progettare un osservatore asintotico dello stato.
