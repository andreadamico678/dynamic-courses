# Compito di Automatica — Teoria dei Sistemi (23/06/2023)

- **Data:** 2023-06-23
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2023-06-23 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2023-06-23%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Canali:** Ingegneria Informatica - A-L e M-Z

Il valore delle costanti $a, b$ è il seguente:
- $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \_\_\_\_$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
- $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \_\_\_\_$

**Tempo assegnato:** 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di un solo modulo. Gli studenti del corso di Ingegneria dell'Automazione (9 CFU) sono esentati dallo svolgimento degli esercizi: 3-TS e 3-CA.

---

## Esercizio 1-TS

Si consideri il del sistema dinamico rappresentato in Figura, costituito da una rete elettrica lineare. Assumendo come ingresso $u(t)$ la tensione indicata in Figura come $v(t)$ e come uscita $y(t)$ la corrente che circola sulla resistenza, determinare una rappresentazione di stato in forma parametrica.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 230" width="540" height="230" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <g stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="90" y1="68" x2="90" y2="92"/>
    <polygon points="90,94 82,112 87,112 87,178 93,178 93,112 98,112" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
    <line x1="90" y1="178" x2="90" y2="195"/>
    <line x1="90" y1="68" x2="170" y2="68"/>
    <line x1="170" y1="38" x2="170" y2="98"/>
    <line x1="170" y1="38" x2="205" y2="38"/>
    <line x1="205" y1="24" x2="205" y2="52"/>
    <line x1="215" y1="24" x2="215" y2="52"/>
    <line x1="215" y1="38" x2="250" y2="38"/>
    <line x1="170" y1="98" x2="205" y2="98"/>
    <line x1="205" y1="84" x2="205" y2="112"/>
    <line x1="215" y1="84" x2="215" y2="112"/>
    <line x1="215" y1="98" x2="250" y2="98"/>
    <line x1="250" y1="38" x2="250" y2="98"/>
    <line x1="250" y1="68" x2="275" y2="68"/>
    <path d="M 275 68 C 277 54, 289 54, 291 68 C 293 54, 305 54, 307 68 C 309 54, 321 54, 323 68 C 325 54, 337 54, 339 68"/>
    <line x1="339" y1="68" x2="365" y2="68"/>
    <path d="M 365 68 C 367 54, 379 54, 381 68 C 383 54, 395 54, 397 68 C 399 54, 411 54, 413 68 C 415 54, 427 54, 429 68"/>
    <line x1="429" y1="68" x2="465" y2="68"/>
    <line x1="465" y1="68" x2="465" y2="105"/>
    <polyline points="465,105 474,110 456,119 474,128 456,137 474,146 456,155 465,160"/>
    <line x1="465" y1="160" x2="465" y2="195"/>
    <line x1="90" y1="195" x2="465" y2="195"/>
  </g>
  <g fill="#111827">
    <circle cx="90" cy="68" r="3.5"/>
    <circle cx="170" cy="68" r="3.5"/>
    <circle cx="250" cy="68" r="3.5"/>
  </g>
  <g fill="#111827" font-family="sans-serif" font-size="15">
    <text x="108" y="140">v(t)</text>
    <text x="202" y="18">C1</text>
    <text x="202" y="80">C2</text>
    <text x="298" y="48">L1</text>
    <text x="388" y="48">L2</text>
    <text x="480" y="138">R</text>
  </g>
</svg>

---

## Esercizio 2-TS

Dato il sistema dinamico di cui al precedente punto 1-TS. Assegnati i seguenti valori dei parametri:
$C_1 = C_2 = 0.5\,\mu\text{F}$, $L_1 = L_2 = 0.5\text{ mH}$, $R = 1\text{ k}\Omega$,

- calcolare la funzione di trasferimento.
- Calcolare la risposta del sistema quando viene applicato un gradino unitario e lo stato iniziale è $x(0) = [0, 0]^T$.

---

## Esercizio 3-TS

Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -b & -(a + b) & -(1 + a) \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \quad C = \begin{bmatrix} 1 & a & b \end{bmatrix}$$

I coefficienti $a$ e $b$ che appaiono nelle matrici hanno il seguente significato: $a$ e $b$ sono rispettivamente l'ultimo ed il penultimo numero di matricola, con le seguenti eccezioni: se $b > 0$ ed $a = 0$ allora si ponga $a = 1$, se $a > 0$ e $b = 0$ allora si ponga $b = 1$, se $a = b = 0$ allora si ponga $a = 1$ e $b = 3$

- Analizzare la stabilità, la raggiungibilità e l'osservabilità.
- Progettare, se esistono le condizioni, un osservatore asintotico dello stato in modo da allocare gli autovalori arbitrariamente, nella posizione che il candidato ritiene più opportuna.
