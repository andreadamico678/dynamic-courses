# Compito di Automatica — Ingegneria Informatica A-L e M-Z (03/09/2021)

- **Data:** 2021-09-03
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2021-09-03 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2021-09-03%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Compito di Automatica - Ingegneria Informatica - A-L e M-Z - 03/09/2021**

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

Si consideri il del sistema dinamico rappresentato in Figura, costituito da una rete elettrica lineare. In essa agisce un generatore di corrente $I$ che verrà assunto come ingresso $u(t)$ del sistema. Assumendo come uscita $y(t)$ la tensione ai capi della capacità, determinare la rappresentazione di stato in forma parametrica, congruente con le seguenti variabili di stato: $x_1(t) = I_L$ e $x_2(t) = V_c$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 155" width="380" height="155" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <!-- Top and bottom rails -->
  <line x1="60" y1="30" x2="290" y2="30" stroke="#111827" stroke-width="2"/>
  <line x1="60" y1="125" x2="290" y2="125" stroke="#111827" stroke-width="2"/>
  <!-- Current source I on left -->
  <line x1="60" y1="30" x2="60" y2="57" stroke="#111827" stroke-width="2"/>
  <circle cx="60" cy="77" r="20" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="56" y1="88" x2="56" y2="66" stroke="#111827" stroke-width="1.6"/>
  <polygon points="56,64 52,71 60,71" fill="#111827"/>
  <path d="M 60,77 Q 63,70 66,77 T 72,77" fill="none" stroke="#111827" stroke-width="1.5"/>
  <line x1="60" y1="97" x2="60" y2="125" stroke="#111827" stroke-width="2"/>
  <text x="86" y="83" font-family="sans-serif" font-size="14" fill="#111827">I</text>
  <!-- Junction nodes -->
  <circle cx="140" cy="30" r="3.5" fill="#111827"/>
  <circle cx="140" cy="125" r="3.5" fill="#111827"/>
  <circle cx="220" cy="30" r="3.5" fill="#111827"/>
  <circle cx="220" cy="125" r="3.5" fill="#111827"/>
  <!-- Resistor R branch -->
  <line x1="140" y1="30" x2="140" y2="55" stroke="#111827" stroke-width="2"/>
  <polyline points="140,55 147,59 133,66 147,73 133,80 147,87 133,94 140,98" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="140" y1="98" x2="140" y2="125" stroke="#111827" stroke-width="2"/>
  <text x="155" y="82" font-family="sans-serif" font-size="14" fill="#111827">R</text>
  <!-- Inductor L branch -->
  <line x1="220" y1="30" x2="220" y2="54" stroke="#111827" stroke-width="2"/>
  <path d="M 220,54 A 6,6 0 0,1 220,66 A 6,6 0 0,1 220,78 A 6,6 0 0,1 220,90 A 6,6 0 0,1 220,102" fill="none" stroke="#111827" stroke-width="2"/>
  <line x1="220" y1="102" x2="220" y2="125" stroke="#111827" stroke-width="2"/>
  <text x="234" y="82" font-family="sans-serif" font-size="14" fill="#111827">L</text>
  <!-- Capacitor C branch -->
  <line x1="290" y1="30" x2="290" y2="72" stroke="#111827" stroke-width="2"/>
  <line x1="274" y1="72" x2="306" y2="72" stroke="#111827" stroke-width="2"/>
  <line x1="274" y1="83" x2="306" y2="83" stroke="#111827" stroke-width="2"/>
  <line x1="290" y1="83" x2="290" y2="125" stroke="#111827" stroke-width="2"/>
  <text x="314" y="82" font-family="sans-serif" font-size="14" fill="#111827">C</text>
</svg>

### Esercizio 2-TS

Dato il sistema dinamico di cui al precedente punto 1-TS. Assegnati i seguenti valori dei parametri:
$C = 1\,\mu\text{F}$, $L = 1\,\text{mH}$, $R = 1\,\text{k}\Omega$,

- calcolare la funzione di trasferimento.
- Calcolare la risposta del sistema quando viene applicato un gradino unitario e lo stato iniziale è $x(0) = [0, 0]^T$.

### Esercizio 3-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$
A = \begin{bmatrix} 0 & 0 & -b \\ 1 & 0 & -(a + b) \\ 0 & 1 & -(1 + a) \end{bmatrix} \quad B = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} \quad C = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} \qquad (1)
$$

I coefficienti $a$ e $b$ che appaiono nelle matrici hanno il seguente significato: $a$ e $b$ sono rispettivamente l'ultimo ed il penultimo numero di matricola, con le seguenti eccezioni: se $b > 0$ ed $a = 0$ allora si ponga $a = 1$, se $a > 0$ e $b = 0$ allora si ponga $b = 1$, se $a = b = 0$ allora si ponga $a = 1$ e $b = 2$

- Analizzare la Controllabilità.
- Progettare, se esistono le condizioni, un regolatore lineare sullo stato in modo da allocare gli autovalori arbitrariamente, nella posizione che il candidato ritiene più opportuna.
