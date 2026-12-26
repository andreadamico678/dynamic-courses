# Compito di Automatica — Ingegneria Informatica A-L e M-Z (17/09/2021)

- **Data:** 2021-09-17
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2021-09-17 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2021-09-17%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Compito di Automatica - Ingegneria Informatica - A-L e M-Z - 17/09/2021**

- **Regola parametri matricola (intestazione):**
  Il valore delle costanti $a, b$ è il seguente:
  - $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
  - $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$

Avvertenza. La parte del compito che si riferisce alla Teoria dei Sistemi deve essere affrontata solo dagli studenti che **non** hanno superato le relative prove in itinere.
La parte di Controlli Automatici deve essere svolta da tutti i partecipanti all'appello. E' possibile utilizzare tool software (es. Matlab, programcc etc) ma tutti i passaggi devono essere motivati.
Temp assegnato: 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di Controlli Automatici.

---

## Esercizi di Teoria dei Sistemi

### Esercizio 1-TS

Si consideri il del sistema dinamico rappresentato in Figura, costituito da una rete elettrica lineare. Assumendo come ingresso $u(t)$ la tensione indicata in Figura come $v(t)$ e come uscita $y(t)$ la tensione $V_R$ ai capi della resistenza, determinare una rappresentazione di stato in forma parametrica.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 190" width="420" height="190" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Outer top & bottom rails -->
  <line x1="40" y1="60" x2="85" y2="60" stroke="#111827" stroke-width="2"/>
  <line x1="40" y1="150" x2="360" y2="150" stroke="#111827" stroke-width="2"/>
  <!-- Voltage source v(t) on left -->
  <line x1="40" y1="60" x2="40" y2="85" stroke="#111827" stroke-width="2"/>
  <circle cx="40" cy="105" r="20" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="40" y1="118" x2="40" y2="92" stroke="#111827" stroke-width="1.8"/>
  <polygon points="40,90 35,99 45,99" fill="#111827"/>
  <line x1="40" y1="125" x2="40" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="66" y="110" font-family="sans-serif" font-size="14" fill="#111827">v(t)</text>
  <!-- Bottom-left reference dot -->
  <circle cx="40" cy="150" r="4" fill="#111827"/>
  <!-- Parallel branch C1 / C2 -->
  <circle cx="85" cy="60" r="3.5" fill="#111827"/>
  <circle cx="155" cy="60" r="3.5" fill="#111827"/>
  <!-- Upper branch C1 -->
  <line x1="85" y1="60" x2="85" y2="35" stroke="#111827" stroke-width="2"/>
  <line x1="85" y1="35" x2="115" y2="35" stroke="#111827" stroke-width="2"/>
  <line x1="115" y1="22" x2="115" y2="48" stroke="#111827" stroke-width="2"/>
  <line x1="125" y1="22" x2="125" y2="48" stroke="#111827" stroke-width="2"/>
  <line x1="125" y1="35" x2="155" y2="35" stroke="#111827" stroke-width="2"/>
  <line x1="155" y1="35" x2="155" y2="60" stroke="#111827" stroke-width="2"/>
  <text x="120" y="17" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#111827">C1</text>
  <!-- Lower branch C2 -->
  <line x1="85" y1="60" x2="85" y2="85" stroke="#111827" stroke-width="2"/>
  <line x1="85" y1="85" x2="115" y2="85" stroke="#111827" stroke-width="2"/>
  <line x1="115" y1="72" x2="115" y2="98" stroke="#111827" stroke-width="2"/>
  <line x1="125" y1="72" x2="125" y2="98" stroke="#111827" stroke-width="2"/>
  <line x1="125" y1="85" x2="155" y2="85" stroke="#111827" stroke-width="2"/>
  <line x1="155" y1="85" x2="155" y2="60" stroke="#111827" stroke-width="2"/>
  <text x="120" y="70" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#111827">C2</text>
  <!-- Series inductors L1 and L2 -->
  <line x1="155" y1="60" x2="180" y2="60" stroke="#111827" stroke-width="2"/>
  <path d="M 180,60 A 7,7 0 0,1 194,60 A 7,7 0 0,1 208,60 A 7,7 0 0,1 222,60 A 7,7 0 0,1 236,60" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="208" y="42" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#111827">L1</text>
  <line x1="236" y1="60" x2="266" y2="60" stroke="#111827" stroke-width="2"/>
  <path d="M 266,60 A 7,7 0 0,1 280,60 A 7,7 0 0,1 294,60 A 7,7 0 0,1 308,60 A 7,7 0 0,1 322,60" fill="none" stroke="#111827" stroke-width="2"/>
  <text x="294" y="42" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#111827">L2</text>
  <line x1="322" y1="60" x2="360" y2="60" stroke="#111827" stroke-width="2"/>
  <!-- Resistor R on right -->
  <line x1="360" y1="60" x2="360" y2="82" stroke="#111827" stroke-width="2"/>
  <polyline points="360,82 367,86 353,93 367,100 353,107 367,114 353,121 360,125" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="360" y1="125" x2="360" y2="150" stroke="#111827" stroke-width="2"/>
  <text x="376" y="109" font-family="sans-serif" font-size="14" fill="#111827">R</text>
</svg>

### Esercizio 2-TS

Dato il sistema dinamico di cui al precedente punto 1-TS. Assegnati i seguenti valori dei parametri:
$C_1 = C_2 = 0.5\,\mu\text{F}$, $L_1 = L_2 = 0.5\,\text{mH}$, $R = 1\,\text{k}\Omega$,

- calcolare la funzione di trasferimento.
- Calcolare la risposta del sistema quando viene applicato un gradino unitario e lo stato iniziale è $x(0) = [0, 0]^T$.

### Esercizio 3-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$
A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -b & -(a + b) & -(1 + a) \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 1 & a & b \end{bmatrix} \qquad (1)
$$

I coefficienti $a$ e $b$ che appaiono nelle matrici hanno il seguente significato: $a$ e $b$ sono rispettivamente l'ultimo ed il penultimo numero di matricola, con le seguenti eccezioni: se $b > 0$ ed $a = 0$ allora si ponga $a = 1$, se $a > 0$ e $b = 0$ allora si ponga $b = 1$, se $a = b = 0$ allora si ponga $a = 1$ e $b = 3$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.
- Progettare, se esistono le condizioni, un regolatore lineare sullo stato in modo da allocare gli autovalori arbitrariamente, nella posizione che il candidato ritiene più opportuna.
