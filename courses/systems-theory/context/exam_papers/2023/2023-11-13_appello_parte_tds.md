# Compito di Automatica — Teoria dei Sistemi (13/11/2023)

- **Data:** 2023-11-13
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2023-11-13 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2023-11-13%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ingegneria Informatica - A-L e M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \_\_\_\_$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \_\_\_\_$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di Controlli Automatici o solo quelli di Teoria dei Sistemi.

---

## Esercizio 1-TS

Si consideri il del sistema dinamico rappresentato in Figura, costituito da una rete elettrica lineare. In essa agisce un generatore di corrente $I$ che verrà assunto come ingresso $u(t)$ del sistema. Assumendo come uscita $y(t)$ la tensione sulla resistenza, determinare la rappresentazione di stato in forma parametrica, congruente con le seguenti variabili di stato: $x_1(t) = I_L$ e $x_2(t) = V_c$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 190" width="520" height="190" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="90" y1="35" x2="430" y2="35"/>
    <line x1="90" y1="155" x2="430" y2="155"/>
    <!-- Current source I -->
    <line x1="90" y1="35" x2="90" y2="73"/>
    <circle cx="90" cy="95" r="22" fill="#ffffff"/>
    <line x1="90" y1="112" x2="90" y2="78"/>
    <polyline points="84,86 90,78 96,86"/>
    <path d="M 76 95 Q 83 86 90 95 T 104 95"/>
    <line x1="90" y1="117" x2="90" y2="155"/>
    <!-- Resistor R -->
    <line x1="205" y1="35" x2="205" y2="68"/>
    <polyline points="205,68 214,73 196,82 214,91 196,100 214,109 196,118 205,123"/>
    <line x1="205" y1="123" x2="205" y2="155"/>
    <!-- Inductor L -->
    <line x1="320" y1="35" x2="320" y2="68"/>
    <path d="M 320 68 C 306 70, 306 81, 320 83 C 306 85, 306 96, 320 98 C 306 100, 306 111, 320 113 C 306 115, 306 126, 320 128"/>
    <line x1="320" y1="128" x2="320" y2="155"/>
    <!-- Capacitor C -->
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

Dato il sistema dinamico di cui al precedente punto 1-TS. Assegnati i seguenti valori dei parametri:
$C = 1\,\mu\text{F}$, $L = 1\text{ mH}$, $R = 1\text{ k}\Omega$,

- calcolare la funzione di trasferimento.
- Calcolare la risposta del sistema quando viene applicato un impulso a partire dallo stato iniziale $x(0) = [0, 0]^T$.

---

## Esercizio 3-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 0 & -b \\ 1 & 0 & -(a + b) \\ 0 & 1 & -(1 + a) \end{bmatrix} \quad B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}$$

I coefficienti $a$ e $b$ che appaiono nelle matrici hanno il seguente significato: $a$ e $b$ sono rispettivamente l'ultimo ed il penultimo numero di matricola, con le seguenti eccezioni: se $b > 0$ ed $a = 0$ allora si ponga $a = 1$, se $a > 0$ e $b = 0$ allora si ponga $b = 1$, se $a = b = 0$ allora si ponga $a = 1$ e $b = 2$

- Analizzare la Raggiungibilità e la Osservabilità.
- Progettare, se esistono le condizioni, un controllore lineare sullo stato che fissi due poli del sistema a ciclo chiuso in $-a \pm jb$.
