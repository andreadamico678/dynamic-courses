# CAP 10 — Amplificatori Operazionali (Op-Amp)

> **Nota:** Documento trascritto dagli appunti del corso (slide + annotazioni).

---

## 1. Introduction to Operational Amplifiers

*(Pagina 1: copertina / pagina vuota)*

### Pagina 2 — Introduzione e Amplificatore Differenziale

- **L'amplificatore operazionale**, o **op-amp**, è un blocco fondamentale nella progettazione di circuiti analogici.
- Il nome deriva dal loro utilizzo in specifiche funzioni o operazioni dei circuiti elettronici, come la scala, la somma e l'integrazione, nei computer analogici.
- Gli op-amp iniziali erano costruiti da componenti discreti (valvole e poi transistor, e resistenze), e il loro costo era proibitivamente elevato (decine di dollari).
- Negli anni '60, è stato prodotto il primo amplificatore operazionale su circuito integrato (IC): il **$\mu\text{A709}$** era composto da un numero relativamente grande di transistor e resistenze tutti sullo stesso chip di silicio.
- Nonostante avesse caratteristiche scadenti e un prezzo elevato, la sua comparsa segnò una nuova era nella progettazione di circuiti elettronici.
- Una delle ragioni della popolarità dell'op-amp è la sua versatilità (si può fare praticamente qualsiasi cosa con gli op-amp!).

#### The Differential Amplifier

- **L'amplificatore differenziale** ha due ingressi, ai quali sono collegati i segnali di ingresso $v_+$ e $v_-$, e un singolo output $v_o$:

$$v_o = A (v_+ - v_-) = A v_{id}$$

- Tutti sono riferiti al terminale comune (a massa o a GND) tra le due alimentazioni $V_{CC}$ e $V_{EE}$.
- L'amplificatore è spesso rappresentato senza mostrare le alimentazioni o la connessione a massa.

**Annotazioni:**
- Circuito estremamente versatile con caratteristiche molto simili a quelle ideali dal punto di vista del funzionamento.
- Terminale non invertente ($+$) e invertente ($-$); alimentato da una tensione positiva e negativa.
- Legame funzionale che lega uscita e ingresso: ingresso dato dalla differenza, non dal valore assoluto.
- Uscita $v_o$ data dall'amplificazione $A$ per la differenza $v_+ - v_-$.

**Descrizione Circuiti (Pagina 2):**
1. **Circuito completo con alimentazioni:**
   - Triangolo op-amp con ingresso non invertente ($+$) collegato al generatore $v_+$ (riferito a massa) e ingresso invertente ($-$) collegato al generatore $v_-$ (riferito a massa).
   - Alimentazione superiore collegata al nodo positivo di $V_{CC}$ (il cui negativo va a massa); alimentazione inferiore collegata al nodo negativo di $V_{EE}$ (il cui positivo va a massa).
   - Uscita $v_o$ misurata tra il terminale di uscita dell'op-amp e il terminale comune (massa).
2. **Simbolo semplificato:**
   - Triangolo op-amp con $v_{id}$ applicata tra il morsetto $+$ (superiore) e $-$ (inferiore), senza mostrare $V_{CC}$ e $V_{EE}$. Uscita $v_o$ riferita a massa.

---

### Pagina 3 — Caratteristica di Trasferimento in Tensione (VTC) e Amplificazione

#### Differential amplifier: voltage transfer characteristic (VTC)

- La tensione totale in ingresso, $v_{ID}$, e la tensione totale in uscita, $v_O$, sono la somma di una componente in corrente continua (dc) e di una componente a segnale piccolo (small-signal):

$$v_{ID} = V_{ID} + v_{id}$$
$$v_O = V_O + v_o$$

- Il guadagno di tensione $A$ è definito dalla pendenza della caratteristica di trasferimento in tensione (VTC) dell'amplificatore, valutata per una data tensione di polarizzazione in corrente continua (dc), $V_{ID}$:

$$A = \left. \frac{\partial v_O}{\partial v_{ID}} \right|_{v_{ID} = V_{ID}}$$

- Pertanto:

$$v_o = A v_{id}$$

**Annotazioni:**
- Idealmente la rappresentazione in grafico è una retta che passa per l'origine.
- Nella realtà avviene una saturazione: con una pendenza che definisce il guadagno $A$ e una tensione massima ($+10\text{ V}$) e minima ($-10\text{ V}$): $-10\text{ V} < v_O < +10\text{ V}$.
- In questa situazione il guadagno $A$ è la pendenza intesa come derivata dell'uscita rispetto all'ingresso (guadagno di piccolo segnale).
- La tensione in uscita la facciamo lavorare in $0$, quindi l'uscita avrà una componente di piccolo segnale centrata attorno al punto di lavoro.

**Descrizione Grafico VTC (Pagina 3, in alto):**
- **Assi:** Asse orizzontale $v_{ID}\text{ (V)}$ da $-2.5$ a $+2.5\text{ V}$ (tacche ogni $0.5\text{ V}$); asse verticale $v_O\text{ (V)}$ da $-10$ a $+10\text{ V}$ (tacche ogni $2\text{ V}$).
- **Curva:** Funzione lineare a tratti (sigmoide idealizzata). Per $v_{ID} < -1.5\text{ V}$ satura a $-V_{EE} = -10\text{ V}$; per $v_{ID} > +1.5\text{ V}$ satura a $+V_{CC} = +10\text{ V}$; nella regione centrale tra $-1.5\text{ V}$ e $+1.5\text{ V}$ è una retta passante per l'origine con pendenza $A \approx 10 / 1.5 \approx 6.67$.

#### Differential amplifier: signal amplification

- Per fornire un'amplificazione lineare del segnale $v_{id}$, il segnale di ingresso totale deve essere polarizzato dalla tensione in corrente continua $V_{ID}$ nella regione centrale ad alta pendenza della caratteristica.
- Valore amplificazione = pendenza.

**Descrizione Grafico Amplificazione (Pagina 3, in basso):**
- Stessa VTC con saturazione a $+V_{CC} = +10\text{ V}$ e $-V_{EE} = -10\text{ V}$.
- Un segnale sinusoidale di ingresso $v_{id}(t)$ è centrato attorno a una tensione di polarizzazione $V_{ID}$ (es. $V_{ID} \approx 0.75\text{ V}$), producendo in uscita una sinusoide amplificata $v_o(t)$ centrata attorno a $V_O \approx +5\text{ V}$ che oscilla linearmente senza raggiungere la saturazione.

---

### Pagina 4 — Distorsione e Modello dell'Amplificatore Differenziale

#### Differential amplifier: distortion

- Se il segnale in ingresso è troppo grande, la forma d'onda in uscita sarà significativamente distorta.
- Una misura della distorsione in un segnale è data dalla sua **Distorsione Armonica Totale** (Total Harmonic Distortion, **THD**).

**Descrizione Grafico Distorsione (Pagina 4, in alto):**
- **Assi:** Asse orizzontale Time da $0\text{ s}$ a $3.0\text{ ms}$ (tacche ogni $0.5\text{ ms}$); asse verticale tensione da $-12\text{ V}$ a $+12\text{ V}$ (tacche ogni $4\text{ V}$).
- **Curve:**
  - Due sinusoidi di ingresso ($v_{ID1}$ piccola e $v_{ID2}$ più ampia) centrate attorno a $0\text{ V}$.
  - $v_{O1}$ (corrispondente a $v_{ID1}$): sinusoide non distorta che oscilla entro i limiti di alimentazione.
  - $v_{O2}$ (corrispondente a $v_{ID2}$): sinusoide di ampiezza maggiore che raggiunge la saturazione superiore (tosata/clippata a circa $+8\text{ V}$ / $+10\text{ V}$) e inferiore, mostrando distorsione.
- **Annotazioni:** Due sinusoidi centrate dove il punto di polarizzazione è quasi zero: una tensione di ingresso piccola e una più alta. Punto di saturazione raggiunto (non oltre i $10\text{ V}$). A seconda di dove centriamo il punto di lavoro osserveremo saturazione sopra o sotto.

#### Differential amplifier: model

- A fini di analisi del segnale, l'amplificatore differenziale può essere rappresentato dalla sua resistenza in ingresso $R_{id}$, resistenza in uscita $R_o$ e dalla fonte di tensione controllata $A v_{id}$.
- I terminali $v_+$ e $v_-$ sono quindi indicati come l'ingresso non invertente e l'ingresso invertente, rispettivamente.

**Descrizione Circuito Modello (Pagina 4, in basso):**
- **Netlist / Topologia:**
  - Ingresso non invertente $v_+$ (corrente entrante $i_+$) e ingresso invertente $v_-$ (corrente entrante $i_-$).
  - Tra i nodi interni $+$ e $-$ è collegato il resistore di ingresso $R_{id}$; la tensione ai suoi capi è $v_{id} = v_+ - v_-$.
  - Stadio di uscita: generatore di tensione controllato $A v_{id}$ (polo $+$ verso l'uscita, polo $-$ a massa) in serie con il resistore di uscita $R_o$, collegato al morsetto di uscita $v_o$.
- **Annotazioni:** Circuito identificato con un set minimo di elementi. Resistenza in ingresso $R_{id}$ può tendere a infinito; modellino di Thévenin in uscita, $R_o$ può tendere a zero.

---

### Pagina 5 — Modello con Sorgente/Carico e Op-Amp Ideale

#### Differential amplifier: model (con sorgente e carico)

- In una tipica applicazione, l'amplificatore è alimentato da una sorgente di segnale con una tensione equivalente di Thévenin $v_i$ e una resistenza $R_I$, ed è collegato a un carico rappresentato dalla resistenza $R_L$.

**Descrizione Circuito (Pagina 5, in alto):**
- Generatore $v_i$ (polo $-$ a massa) in serie con $R_I$ collegato al morsetto $+$ dell'op-amp; morsetto $-$ collegato a massa.
- All'interno dell'op-amp: $R_{id}$ tra $+$ e $-$; generatore controllato $A v_{id}$ (riferito a massa) in serie con $R_o$ verso il morsetto di uscita $v_o$.
- Carico $R_L$ collegato tra $v_o$ e massa.

**Formule (partitori di tensione):**
$$v_{id} = \frac{R_{id}}{R_I + R_{id}} v_i$$
$$v_o = A v_{id} \frac{R_L}{R_L + R_o}$$

#### The ideal operational amplifier

- L'amplificatore operazionale ideale è un caso speciale dell'amplificatore differenziale, in cui $A$ (guadagno in tensione) è infinito, $R_{id}$ (resistenza in ingresso) è infinita e $R_o$ (resistenza in uscita) è zero, di conseguenza:

$$v_o = A v_{id}$$

**Annotazioni:** Configurazione estremamente versatile, guadagno infinito, resistenza di ingresso infinita. Nonostante tutto ciò, la relazione $v_o = A v_{id}$ rimane valida.

---

### Pagina 6 — Assunzioni per l'Op-Amp Ideale

#### Assumptions for ideal op-amp

1. **Assunzione 1 (Cortocircuito virtuale):**
   - In presenza di un feedback negativo, la tensione in uscita sarà finita (ovvero, $|v_o| < \infty$).
   - Se $A$ è infinito, allora la tensione in ingresso $v_{id}$ sarà zero:
     $$v_{id} = \lim_{A \to \infty} \frac{v_o}{A} = 0 \quad \text{oppure} \quad v_+ = v_-$$
   - Questa condizione è l'**Assunzione 1** per l'analisi dei circuiti con amplificatori operazionali ideali ed è anche chiamata **"cortocircuito virtuale"** (virtual short-circuit).
   - **Annotazioni:** Circuito usato in retroazione negativa per rendere $v_o$ finita. Equipotenzialità dei nodi ($v_+ = v_-$), nessun passaggio di corrente tra essi.

2. **Assunzione 2 (Correnti di ingresso nulle):**
   - Un valore infinito per la resistenza in ingresso $R_{id}$ forza le due correnti in ingresso, $i_+$ e $i_-$, a essere zero, e ciò costituirà l'**Assunzione 2** per l'analisi dei circuiti con amplificatori operazionali ideali.
   - È importante notare che l'Assunzione 2 è verificata anche quando $R_{id}$ è finita, grazie al cortocircuito virtuale (cioè, $v_{id} = 0$).
   - **Annotazioni:** Una volta garantito che l'uscita è finita: $v_+ = v_-$ e non entra corrente nei due terminali ($i_+ = i_- = 0$). Condizione essenziale per lavoro e analisi.

---

### Pagina 7 — Caratteristiche dell'Op-Amp Ideale

#### Characteristics of the ideal op-amp

- Guadagno in anello aperto infinito ($A \to \infty$)
- Impedenza in ingresso infinita ($R_{id} \to \infty$)
- Impedenza in uscita nulla ($R_o = 0$)
- Banda passante infinita

**Descrizione Circuito (Pagina 7):**
- **Netlist / Topologia:**
  - Ingresso invertente (morsetto 1, $-$) collegato al generatore $v_1$ (riferito a massa), corrente entrante $i_1 = 0$.
  - Ingresso non invertente (morsetto 2, $+$) collegato al generatore $v_2$ (riferito a massa), corrente entrante $i_2 = 0$.
  - All'interno: nessuna resistenza tra i morsetti $+$ e $-$ (circuito aperto ideale); generatore di tensione controllato $A(v_2 - v_1)$ (riferito a massa) collegato **direttamente** al terminale di uscita 3 ($v_o$), senza resistenza serie di uscita.
- **Annotazioni:** Zero impedenza in uscita, generatore direttamente collegato all'uscita.

---

## 2. Operational Amplifier Circuits

### Pagina 8 — Configurazione Invertente (The Inverting Configuration)

- Un circuito amplificatore invertente è costruito collegando il terminale di ingresso positivo ($+$) dell'amplificatore operazionale a terra (massa) e connettendo le resistenze $R_1$ e $R_2$, chiamate **rete di retroazione**, tra l'ingresso invertente ($-$) e la sorgente del segnale ($v_i$) e il nodo di uscita ($v_o$) dell'amplificatore.

**Descrizione Circuito (Pagina 8):**
- **Topologia / Netlist:**
  - Generatore di tensione $v_i$ tra nodo `in` e massa.
  - Resistore $R_1$ collegato tra `in` e il nodo invertente `v-` (corrente $i_1$ da `in` verso `v-`).
  - Resistore di retroazione $R_2$ collegato tra `v-` e il nodo di uscita `vo` (corrente $i_2$ da `v-` verso `vo`).
  - Ingresso non invertente (`v+`) collegato direttamente a massa.
  - Corrente entrante nel morsetto $-$: $i_- = 0$.

#### The inverting configuration: voltage gain

- Considerando che $v_- = v_+ = 0$ (Assunzione 1), le correnti attraverso i resistori sono:
  $$i_1 = \frac{v_i - v_-}{R_1} = \frac{v_i}{R_1}, \qquad i_2 = \frac{v_- - v_o}{R_2} = -\frac{v_o}{R_2}$$
- Considerando che $i_- = 0$ (Assunzione 2), la LKC al nodo invertente impone:
  $$i_1 = i_2 + i_- = i_2$$
- Sostituendo $i_1$ e $i_2$, il guadagno di tensione $A_v = v_o / v_i$ risulta:
  $$A_v = -\frac{R_2}{R_1}$$

**Annotazioni:**
- Prima configurazione: configurazione invertente.
- Assegnati i versi delle correnti, si scrive la legge di Ohm e la LKC sul nodo invertente: $i_1 = i_2 + i_-$, con $i_- = 0 \implies i_1 = i_2$.
- Abbiamo ottenuto un amplificatore nuovo, a guadagno finito e controllato (molto preciso) perché controllato da elementi passivi.

---

### Pagina 9 — Configurazione Invertente: Resistenza di Ingresso

#### The inverting configuration: input resistance

- La resistenza di input $R_{in}$ è definita come la resistenza equivalente misurata dal generatore di tensione in ingresso. Per la legge di Ohm:
  $$R_{in} = \frac{v_i}{i_1}$$
- Poiché $i_1 = v_i / R_1$, si ottiene:
  $$R_{in} = R_1$$

**Descrizione Circuito (Pagina 9):**
- Stesso circuito invertente di Pagina 8, con l'indicazione di $R_{in}$ vista a valle del generatore $v_i$ verso $R_1$ (e quindi verso la massa virtuale al nodo $-$).
- **Annotazioni:** Conviene valutarla con un generatore di tensione.

---

### Pagina 10 — Configurazione Invertente: Resistenza di Uscita

#### The inverting configuration: output resistance

- Per trovare la resistenza di uscita $R_{out}$, nullifichiamo tutti i generatori indipendenti ($v_i = 0$, cortocircuito a massa) e colleghiamo un generatore di corrente di test $i_x$ al nodo di uscita, misurando la tensione $v_x$:
  $$R_{out} = \frac{v_x}{i_x}$$
- Siccome $v_- = 0$ (Assunzione 1):
  $$i_1 = \frac{v_- - 0}{R_1} = 0$$
- Siccome $i_- = 0$ (Assunzione 2), abbiamo:
  $$i_2 = i_1 + i_- = 0$$
- Scrivendo la legge di Ohm per $R_2$:
  $$v_x - v_- = R_2 i_2 = 0 \implies v_x = 0$$
- La resistenza in uscita è quindi:
  $$R_{out} = 0$$

**Descrizione Circuito (Pagina 10):**
- Stesso circuito invertente, ma con l'ingresso di $R_1$ collegato a massa ($v_i = 0$) e un generatore di corrente di test $i_x$ (con tensione ai capi $v_x$, $+$ in alto, $-$ a massa) applicato al nodo di uscita.
- **Annotazioni:** Conviene valutarla con un generatore di corrente. Applicando un generatore di corrente si deve annullare quello in ingresso e continueranno a valere le assunzioni 1 e 2 ($v_+ = v_- = 0$).

---

### Pagina 11 — Amplificatore di Transresistenza (Convertitore I-V)

#### The trans-resistance amplifier: I/V converter

- Nell'amplificatore invertente, la sorgente di tensione in ingresso inietta una corrente nel nodo di somma attraverso la resistenza $R_1$.
- Se invece la corrente viene iniettata direttamente da una sorgente di corrente $i_i$, si forma un **amplificatore di transresistenza**, anche chiamato **convertitore corrente-tensione (I-V)**.
- Il guadagno di transresistenza, $A_{tr} = v_o / i_i$, ha unità di resistenza ($\Omega$) ed è pari a $-R_2$.
- Entrambe le resistenze in ingresso, $R_{in}$, e in uscita, $R_{out}$, sono nulle.

**Formule:**
$$i_2 = i_i, \qquad \frac{v_- - v_o}{R_2} = i_2 = i_i, \qquad v_- = 0 \implies v_o = -R_2 i_i$$
$$A_{tr} = -R_2, \qquad R_{in} = 0, \qquad R_{out} = 0$$

**Descrizione Circuito (Pagina 11):**
- **Netlist / Topologia:**
  - Generatore di corrente $i_i$ collegato tra massa e il nodo invertente `v-` (freccia entrante in `v-`).
  - Resistore di retroazione $R_2$ tra `v-` e uscita `vo` (corrente $i_2$ da `v-` verso `vo`).
  - Ingresso non invertente (`v+`) a massa.

**Annotazioni:** Utile per trasformare corrente in tensione (es. leggere da una memoria flash). A differenza del circuito precedente, il generatore di corrente sostituisce il blocco principale ($v_i$ e $R_1$).

---

### Pagina 12 — Configurazione Non Invertente (The Non-Inverting Configuration)

#### The non-inverting configuration

- L'amplificatore operazionale può anche essere utilizzato per costruire un amplificatore non invertente.
- Il segnale in ingresso $v_i$ viene applicato al terminale positivo ($+$, non invertente).
- Una porzione del segnale in uscita viene retroalimentata al terminale negativo ($-$, retroazione negativa) tramite il partitore resistivo $R_1, R_2$.

**Descrizione Circuito (Pagina 12):**
- **Topologia / Netlist:**
  - Generatore $v_i$ collegato tra massa e l'ingresso non invertente (`v+`).
  - Resistore $R_1$ collegato tra massa e l'ingresso invertente (`v-`), con corrente $i_1$ da `v-` verso massa.
  - Resistore di retroazione $R_2$ collegato tra l'uscita `vo` e `v-`, con corrente $i_2$ da `vo` verso `v-`.

#### The non-inverting configuration: voltage gain

- Considerando che $v_- = v_+ = v_i$ (Assunzione 1), le correnti attraverso i resistori sono:
  $$i_1 = \frac{v_i}{R_1}, \qquad i_2 = \frac{v_o - v_i}{R_2}$$
- Considerando che $i_- = 0$ (Assunzione 2), la LKC impone $i_1 = i_2$.
- Il guadagno di tensione $A_v = v_o / v_i$ risulta:
  $$A_v = 1 + \frac{R_2}{R_1}$$
- **Annotazioni:** Non può essere un'attenuazione perché $A_v \ge 1$ (maggiore di 1).

#### The non-inverting configuration: input and output resistances

- Usando l'Assunzione 2 ($i_+ = 0$), la resistenza in ingresso dell'amplificatore non invertente è:
  $$R_{in} = \infty$$
- La resistenza in uscita è valutata annullando $v_i$ (cortocircuito a massa sul morsetto $+$) e applicando un generatore di test $i_x$ in uscita (stessa topologia della configurazione invertente):
  $$R_{out} = 0$$

---

### Pagina 13 — Inseguitore di Tensione (Voltage Follower) e Tabella Riassuntiva

#### The voltage follower (Unity-gain buffer)

- Un caso speciale dell'amplificatore non invertente è il **buffer a guadagno unitario**, o **"voltage follower"**, in cui il valore di $R_1$ è infinito ($R_1 = \infty$, circuito aperto) e quello di $R_2$ è zero ($R_2 = 0$, cortocircuito):
  $$A_v = 1 + \frac{R_2}{R_1} = 1, \qquad R_{in} = \infty, \qquad R_{out} = 0$$

**Descrizione Circuito (Pagina 13, in alto):**
- Da amplificatore non invertente con $R_1$ (a massa) e $R_2$ (in retroazione), rimuovendo $R_1$ ($R_1 = \infty$) e cortocircuitando $R_2$ ($R_2 = 0$), si ottiene un op-amp con $v_i$ applicato al morsetto $+$ e l'uscita $v_o$ collegata direttamente al morsetto $-$ (retroazione unitaria).
- **Annotazioni:** Buffer di tensione, circuito di disaccoppiamento. Senza buffer, con sorgente $v_i$ di resistenza interna $R_i$ alta e carico $R_L$ basso, si avrebbe partizione $v_o = \frac{R_L}{R_L + R_i} v_i$ (forte attenuazione). Interponendo il buffer ($R_{in} = \infty, R_{out} = 0$), si disaccoppia la sorgente dal carico trasferendo integralmente $v_i$ su $R_L$.

#### Summary of the Ideal Inverting and Noninverting Amplifiers

| Grandezza | Inverting amplifier | Non inverting amplifier |
|---|---|---|
| Voltage gain $A_v$ | $-\dfrac{R_2}{R_1}$ | $1 + \dfrac{R_2}{R_1}$ |
| Input resistance $R_{in}$ | $R_1$ | $\infty$ |
| Output resistance $R_{out}$ | $0$ | $0$ |

---

### Pagina 14 — Amplificatore Sommatore (The Summing Amplifier)

- **L'amplificatore sommatore** è basato su una configurazione invertente.
- La tensione in uscita somma le repliche scalate delle due (o più) tensioni in ingresso, e i fattori di scala possono essere regolati indipendentemente.
- Il nodo di ingresso invertente è noto come il **nodo sommatore**.
- Un numero qualsiasi di ingressi può essere collegato al nodo sommatore.
- Usando il principio di sovrapposizione, è facile dimostrare che:
  $$v_o = -\left( \frac{R_3}{R_1} v_1 + \frac{R_3}{R_2} v_2 \right)$$

**Descrizione Circuito (Pagina 14):**
- **Topologia / Netlist:**
  - Generatore $v_1$ (riferito a massa) in serie con $R_1$ collegato al nodo invertente `v-` (corrente $i_1$ verso `v-`).
  - Generatore $v_2$ (riferito a massa) in serie con $R_2$ collegato al nodo invertente `v-` (corrente $i_2$ verso `v-`).
  - Resistore di retroazione $R_3$ collegato tra `v-` e uscita `vo` (corrente $i_3$ da `v-` verso `vo`).
  - Morsetto $+$ a massa ($v_- = v_+ = 0$, $i_- = 0$).

**Derivazione per sovrapposizione degli effetti (annotazioni):**
- Con $v_2 = 0$: $i_1 = \frac{v_1}{R_1}$, $i_2 = 0$, $i_3 = i_1 = -\frac{v_{o1}}{R_3} \implies v_{o1} = -\frac{R_3}{R_1} v_1$.
- Con $v_1 = 0$: $v_{o2} = -\frac{R_3}{R_2} v_2$.
- Totale: $v_o = v_{o1} + v_{o2} = -\left( \frac{R_3}{R_1} v_1 + \frac{R_3}{R_2} v_2 \right)$.

---

### Pagina 15 — Convertitore Digitale-Analogico (DAC) a Resistori Pesati

#### The summing amplifier: Digital-to-Analog Converter (DAC) Circuits

- Uno dei più semplici circuiti convertitori dal digitale all'analogico è il **DAC a resistori pesati** (resistor weighted DAC).
- L'uscita è (a meno del segno invertente):
  $$v_o = \left( b_1 2^{-1} + b_2 2^{-2} + \dots + b_n 2^{-n} \right) V_{\text{REF}} \quad \text{per } b_i \in \{0, 1\}$$
  dove $b_1$ è il **MSB** (Most Significant Bit) e $b_n$ è il **LSB** (Least Significant Bit).
- È veramente difficile mantenere un accurato rapporto (rateo) di resistenze in un largo range di valori di resistenze (problema di *spread* nei circuiti integrati).

**Descrizione Circuito (Pagina 15):**
- **Topologia / Netlist:**
  - Op-amp in configurazione invertente con morsetto $+$ a massa e resistore di retroazione $R$ tra `v-` e `vo`.
  - $n$ rami collegati al nodo sommatore `v-`, ciascuno con un resistore di valore $2^k R$ ($2R$ per $b_1$, $4R$ per $b_2$, ..., $2^n R$ per $b_n$).
  - Ogni ramo termina su un commutatore digitale $b_k$: posizione `0` collegata a massa, posizione `1` collegata al riferimento di tensione $V_{\text{REF}}$.

**Annotazioni:**
- Per $n$ bit: $(b_n + b_{n-1} 2 + \dots + b_1 2^{n-1}) \frac{V_{\text{REF}}}{2^n} = (b_1 2^{-1} + b_2 2^{-2} + \dots + b_n 2^{-n}) V_{\text{REF}}$, con $V_{\max} \approx V_{\text{REF}}$.
- Problema: difficilmente si riesce a generare un elevato numero di bit (problema di spread, difficile usare resistenze piccole insieme a resistenze molto grandi).

---

### Pagina 16 — DAC a Scala R-2R (R-2R Ladder DAC)

- La **scala R-2R** evita il problema di una vasta gamma di valori di resistenza ed è ben adatta alla realizzazione su circuito integrato (usa solo due tipi di resistenze: $R$ e $2R$).
- Formando successivi equivalenti di Thévenin procedendo da sinistra a destra in ogni nodo della scala, possiamo mostrare che il contributo di ogni bit viene ridotto di un fattore $2$ passando dal bit più significativo (MSB) al bit meno significativo (LSB).

**Descrizione Circuito (Pagina 16):**
- **Topologia / Netlist:**
  - Op-amp in configurazione invertente con morsetto $+$ a massa e resistore di retroazione $R$ tra `v-` e `vo`.
  - Rete a scala R-2R collegata a `v-`:
    - Partendo da sinistra (LSB $b_n$): un resistore $2R$ verso massa, e al primo nodo un resistore verticale $2R$ collegato al commutatore $b_n$ (tra massa e $V_{\text{REF}}$).
    - Tra i nodi successivi della scala orizzontale sono collegati resistori serie di valore $R$, e da ogni nodo scende un resistore $2R$ verso il rispettivo commutatore $b_k$ ($b_n, \dots, b_2, b_1$).
    - L'ultimo nodo a destra ($b_1$) è collegato direttamente al nodo invertente `v-` dell'op-amp.

**Annotazioni (Analisi per riduzione Thévenin):**
- Solo due tipi di resistenze usate ($R$ e $2R$).
- Per $b_1$: con gli altri bit a massa, la rete a sinistra di `v-` presenta resistenza equivalente $2R$ verso massa, quindi $v_o = -\frac{R}{2R} b_1 V_{\text{REF}} = -\frac{b_1}{2} V_{\text{REF}}$.

---

### Pagina 17 — Riduzione Thévenin della Scala R-2R

- Applicando l'equivalente di Thévenin passo dopo passo da sinistra a destra:
  - Per il bit $b_2$ (con $b_1 = 0$): il ramo $b_2 V_R$ attraverso $2R$ in parallelo con $2R$ verso massa dà una tensione a vuoto di Thévenin $V_{\text{th}} = \frac{b_2 V_R}{2}$ e una resistenza equivalente di Thévenin $R_{\text{th}} = 2R \parallel 2R = R$.
  - Questa $R_{\text{th}} = R$ si somma in serie alla resistenza $R$ della scala formando $2R$ verso il nodo successivo, portando a un'uscita:
    $$v_{o2} = -\frac{R}{2R} \cdot \frac{b_2 V_R}{2} = -\frac{b_2 V_R}{4}$$
- **Annotazioni:** Spread enorme evitabile, solo due resistenze ($R$ e $2R$) bastano.

---

### Pagina 18 — Amplificatore Differenziale (The Difference Amplifier)

- L'amplificatore operazionale può essere utilizzato in una configurazione di **amplificatore differenziale**, che amplifica la differenza tra due segnali di ingresso $v_{i1}$ e $v_{i2}$.
- Si basa su una combinazione delle due configurazioni invertente e non invertente.
- Può essere analizzato utilizzando il principio di sovrapposizione degli effetti.

**Descrizione Circuito (Pagina 18):**
- **Topologia / Netlist:**
  - Ingresso $v_{i1}$ collegato tramite $R_1$ al nodo invertente `v-`.
  - Resistore di retroazione $R_2$ collegato tra `v-` e uscita `vo`.
  - Ingresso $v_{i2}$ collegato tramite $R_3$ al nodo non invertente `v+`.
  - Resistore $R_4$ collegato tra `v+` e massa.

**Analisi per sovrapposizione — Passo 1: Applichiamo $v_{i1}$ ($v_{i2} = 0$):**
- Non scorre corrente nel terminale positivo ($i_+ = 0$), quindi $R_3$ e $R_4$ sono collegati a massa e $v_+ = 0$.
- Se $v_+ = 0$, il circuito si trasforma in un amplificatore invertente:
  $$v_- = v_+ = 0, \qquad i_{R1} = \frac{v_{i1} - v_-}{R_1} = \frac{v_{i1}}{R_1}, \qquad i_{R2} = \frac{v_- - v_{o1}}{R_2} = -\frac{v_{o1}}{R_2}$$
  $$i_{R1} = i_{R2} \implies v_{o1} = -\frac{R_2}{R_1} v_{i1}$$

---

### Pagina 19 — Amplificatore Differenziale: Passo 2 e Risultato Finale

**Analisi per sovrapposizione — Passo 2: Applichiamo $v_{i2}$ ($v_{i1} = 0$):**
- Circuito dato dalla combinazione di due oggetti noti:
  1. Un partitore di tensione, dato dalle resistenze $R_3$ e $R_4$ collegate al nodo positivo:
     $$v_+ = \frac{R_4}{R_3 + R_4} v_{i2}$$
  2. Un amplificatore in configurazione non invertente (con $R_1$ a massa):
     $$v_- = v_+, \qquad i_{R1} = \frac{v_+}{R_1}, \qquad i_{R2} = \frac{v_{o2} - v_+}{R_2}$$
     $$i_{R1} = i_{R2} \implies v_{o2} = \left( 1 + \frac{R_2}{R_1} \right) v_+ = \left( 1 + \frac{R_2}{R_1} \right) \frac{R_4}{R_3 + R_4} v_{i2}$$
- Dividendo numeratore e denominatore di $\frac{R_4}{R_3 + R_4}$ per $R_3$:
  $$v_{o2} = \frac{1 + \frac{R_2}{R_1}}{1 + \frac{R_4}{R_3}} \cdot \frac{R_4}{R_3} v_{i2}$$
- **Condizione di bilanciamento:** Eguagliando i rapporti $\frac{R_4}{R_3} = \frac{R_2}{R_1}$ (mnemonicamente: $R_1$ sta a $R_3$ come $R_2$ sta a $R_4$), si semplifica $1 + \frac{R_2}{R_1}$ con $1 + \frac{R_4}{R_3}$ e si ottiene:
  $$v_{o2} = \frac{R_2}{R_1} v_{i2}$$
- **Risultato totale ($v_o = v_{o1} + v_{o2}$):**
  $$v_o = -\frac{R_2}{R_1} (v_{i1} - v_{i2}) = \frac{R_2}{R_1} (v_{i2} - v_{i1})$$

---

### Pagina 20 — Configurazione Invertente con Impedenze Generiche e Integratore di Miller

#### The inverting configuration with general impedances

- Considerando la configurazione invertente in retroazione chiusa con le impedenze $Z_1(s)$ e $Z_2(s)$ che sostituiscono i resistori $R_1$ e $R_2$:
  $$\frac{V_o(s)}{V_i(s)} = -\frac{Z_2(s)}{Z_1(s)}$$
- Sostituendo $s$ con $j\omega$ si ottiene la funzione di trasferimento per le frequenze fisiche $\omega$, cioè la magnitudine di trasmissione e la fase per un segnale in ingresso sinusoidale di frequenza $\omega$.
- **Ripasso impedenze:** Condensatore $Z_C = \frac{1}{sC}$, Induttore $Z_L = sL$.

#### The Miller integrator

- Posizionando un condensatore $C$ nel percorso di retroazione (al posto di $Z_2$) e una resistenza $R$ in ingresso (al posto di $Z_1$), otteniamo un circuito che realizza l'operazione matematica di integrazione.
- Il circuito è conosciuto come **integratore di Miller** e la sua funzione di trasferimento è:
  $$\frac{V_o(s)}{V_i(s)} = -\frac{1}{sRC}$$
  dove $1/s$ è il blocco per l'integrazione.

**Descrizione Circuito Integratore di Miller (Pagina 20, in basso):**
- **Topologia / Netlist:**
  - Ingresso $v_i$ collegato tramite resistore $R$ al nodo invertente `v-`.
  - Condensatore $C$ collegato in retroazione tra `v-` e uscita `vo`.
  - Morsetto $+$ collegato a massa.

---

### Pagina 21 — Integratore nel Dominio del Tempo

#### The integrator: time-domain analysis

- Considerando che $v_- = v_+ = 0$ (Assunzione 1) e che $i_- = i_+ = 0$ (Assunzione 2), abbiamo:
  $$\frac{v_i - 0}{R} = i_R = i_C = C \frac{dv_c}{dt} = C \frac{d(0 - v_o)}{dt} = -C \frac{dv_o}{dt}$$
- Integrando da entrambi i lati tra $0$ e $t$:
  $$-\frac{1}{RC} \int_0^t v_i(\tau)\, d\tau = \int_0^t \frac{dv_o(\tau)}{d\tau}\, d\tau = v_o(t) - v_o(0)$$
  $$v_o(t) = -\frac{1}{RC} \int_0^t v_i(\tau)\, d\tau + v_o(0)$$
  dove $v_o(0) = -V_C(0)$ è la condizione iniziale dell'integrazione e $RC$ è la costante di tempo di integrazione.
- Nota che c'è un segno negativo associato alla tensione in uscita, e quindi questo circuito è un **integratore invertente**.

---

### Pagina 22 — Integratore nel Dominio della Frequenza e Integratore Smorzato (Introduzione)

#### The integrator: frequency-domain analysis

- Sostituendo $Z_1(s) = R$ e $Z_2(s) = \frac{1}{sC}$:
  $$\left. \frac{V_o(s)}{V_i(s)} \right|_{s=j\omega} = -\frac{1}{j\omega RC}$$
- Il modulo del diagramma di Bode ha pendenza **$-20\text{ dB/decade}$** (o $-6\text{ dB/ottava}$).
- La frequenza $\omega_{\text{int}} = \omega_T = \frac{1}{RC}$ è la frequenza dell'integratore (frequenza di transizione a guadagno unitario, $0\text{ dB}$) ed è l'inversa della costante di tempo.
- La fase è costante a $-\frac{\pi}{2}$ ($-90^\circ$, a meno del segno invertente).

**Descrizione Grafico Bode Modulo (Pagina 22, in alto):**
- **Assi:** Asse orizzontale $\omega\text{ (log)}$; asse verticale modulo in $\text{dB}$.
- **Curva:** Retta decrescente con pendenza $-20\text{ dB/dec}$ che interseca l'asse $0\text{ dB}$ alla frequenza $\omega = \frac{1}{RC}$. Per $\omega \to 0$, il guadagno tende a $+\infty\text{ dB}$.

#### Dumped integrator (Problema in DC)

- A $\omega = 0$ (DC), la magnitudine della funzione di trasferimento dell'integratore è infinita: l'op-amp sta operando senza retroazione negativa poiché il condensatore è un circuito aperto.
- L'effetto pratico è la **saturazione dell'uscita** dovuta a un segnale di ingresso in corrente continua (DC) anche molto piccolo.
- Per evitare la saturazione e garantire un corretto funzionamento, è necessario un altro feedback che può essere:
  1. **Globale** (circuito integratore di Miller inserito all'interno di un altro anello di retroazione).
  2. **Locale** (una resistenza $R_F$ in parallelo al condensatore $C$).

---

### Pagina 23 — Integratore Smorzato (Dumped Integrator): Analisi Quantitativa

- Il circuito integratore smorzato risolve il problema in DC collegando una resistenza $R_F$ in parallelo al condensatore $C$.
- A DC ($\omega = 0$), il guadagno sarà $-\frac{R_F}{R}$ (cioè a DC l'integratore è un semplice amplificatore invertente).
- Sfortunatamente, l'integrazione non è più ideale, e più basso è il valore di $R_F$, meno ideale diventa il circuito.

**Funzione di trasferimento:**
$$Z_2(s) = \frac{\frac{1}{sC} \cdot R_F}{\frac{1}{sC} + R_F} = \frac{R_F}{1 + s C R_F}$$
$$\frac{V_o(s)}{V_i(s)} = -\frac{R_F / R}{1 + s R_F C}$$

**Descrizione Grafico Bode Modulo (Pagina 23):**
- **Assi:** $\omega\text{ (log)}$ vs modulo in $\text{dB}$.
- **Curva:**
  - Piatto (pendenza $0\text{ dB/dec}$) in bassa frequenza a livello $20\log_{10}(R_F/R)$ fino al polo $\omega_p = \frac{1}{R_F C}$.
  - Oltre $\omega_p$, scende con pendenza $-20\text{ dB/dec}$, attraversando $0\text{ dB}$ a $\omega_T = \frac{1}{RC}$ (se $R_F \gg R$).
- **Condizione di buona approssimazione:**
  - Affinché il diagramma di Bode del circuito smorzato sia approssimabile a quello dell'integratore ideale nell'intorno di $\omega_T = \frac{1}{RC}$, occorre un guadagno DC alto ($R_F \gg R$).
  - Imponendo $\left| \frac{V_o}{V_i}(j\omega_T) \right| = 1$:
    $$\frac{R_F / R}{\sqrt{1 + (\omega_T R_F C)^2}} = 1$$
  - Se $\frac{\omega_T}{\omega_p} = \frac{R_F}{R} \gg 1$ (es. almeno un fattore $10$, una decade tra $\omega_p$ e $\omega_T$), l'$1$ sotto radice è trascurabile e si ritrova $\omega_T = \frac{1}{RC}$.

---

### Pagina 24 — Fase dell'Integratore Smorzato e Derivatore (The Differentiator)

**Annotazioni sulla fase dell'integratore smorzato (Pagina 24, in alto):**
- **ATTENZIONE:** La fase scende una decade prima del polo ($0.1 \omega_p$), passando da $0^\circ$ a $-45^\circ$ in $\omega_p$ e arrivando a $-90^\circ$ a $10 \omega_p$.
- Se $\frac{R_F}{R} = 10$ ($20\text{ dB}$), a $\omega_T = 10\omega_p$ non abbiamo fase $-90^\circ$ esatta, ma circa $-84^\circ$; perciò è meglio avere due ordini di grandezza per il guadagno ($R_F \ge 100 R$).

**Descrizione Grafico Fase (Pagina 24, in alto):**
- **Assi:** $\omega\text{ (log)}$ con tacche $0.1\omega_p$, $\omega_p$, $10\omega_p$; asse verticale fase da $0^\circ$ a $-90^\circ$ (tacche a $-45^\circ$ e $-90^\circ$).
- **Curva:** Asintoto spezzato da $0^\circ$ a $0.1\omega_p$, poi retta decrescente ($-45^\circ/\text{dec}$) fino a $-90^\circ$ a $10\omega_p$, poi piatta a $-90^\circ$.

#### The differentiator (Il Derivatore)

- Scambiare la posizione del condensatore $C$ e della resistenza $R$ nel circuito dell'integratore porta al circuito che svolge la funzione matematica di **differenziazione**.
- **Nota:** Sembra perfetto, ma per un problema di stabilità interna (amplifica il rumore ad alta frequenza) è un circuito critico, molto instabile.

**Descrizione Circuito Derivatore (Pagina 24, in basso):**
- **Topologia / Netlist:**
  - Ingresso $v_i$ collegato tramite condensatore $C$ al nodo invertente `v-` (corrente $i_C$).
  - Resistore di retroazione $R$ collegato tra `v-` e uscita `vo` (corrente $i_R$).
  - Morsetto $+$ collegato a massa.

**Analisi:**
- Nel dominio di Laplace:
  $$\frac{V_o(s)}{V_i(s)} = -sRC$$
- Nel dominio del tempo (con $v_- = v_+ = 0$ e $i_- = i_+ = 0$):
  $$i_C = C \frac{dv_C}{dt} = C \frac{dv_i}{dt} = i_R = \frac{0 - v_o}{R} = -\frac{v_o}{R} \implies v_o(t) = -RC \frac{dv_i(t)}{dt}$$

**Descrizione Grafico Bode Modulo (Pagina 24, in basso a destra):**
- **Assi:** $\omega\text{ (log)}$ vs modulo in $\text{dB}$.
- **Curva:** Retta crescente con pendenza **$+20\text{ dB/dec}$** che interseca $0\text{ dB}$ alla frequenza $\omega = \frac{1}{RC}$.

---

## 3. Non-Ideal Operational Amplifiers

### Pagina 25 — Limitazioni degli Op-Amp Reali e Retroazione Negativa

#### Limitations of non-ideal op-amps

Gli amplificatori operazionali reali non possiedono nessuna delle caratteristiche di quelli ideali. Infatti, presentano ulteriori limitazioni:
1. Guadagno in ciclo aperto finito ($A < \infty$)
2. Resistenza di ingresso finita ($R_{id} < \infty$)
3. Resistenza di uscita non nulla ($R_o > 0$)
4. Tensione di offset ($V_{OS}$)
5. Gamma limitata di tensione in uscita (saturazione)
6. Capacità di corrente in uscita limitata
7. Reiezione della modalità comune finita (CMRR)
8. Reiezione della tensione di alimentazione finita (PSRR)
9. Banda passante limitata
10. Velocità di variazione limitata (Slew Rate)

- Scegliere un amplificatore operazionale richiede la comprensione delle sue limitazioni.
- L'effetto di ciascuna delle caratteristiche non ideali può essere considerato indipendentemente, assumendo che le altre siano ideali.

#### Review of negative feedback in electronic systems

- I sistemi di retroazione sono descritti da un diagramma a blocchi composto da:
  - Un amplificatore con funzione di trasferimento $A(s)$, chiamato **amplificatore ad anello aperto**.
  - Una **rete di retroazione** con funzione di trasferimento $\beta(s)$.
  - Un **blocco sommatore** all'ingresso che calcola $v_d = v_i - v_f$ (dove $v_f = \beta v_o$).

---

### Pagina 26 — Guadagno ad Anello Chiuso ed Errore di Guadagno

#### Closed-loop gain & Loop gain

Dalle equazioni del diagramma a blocchi:
$$v_d = v_i - v_f, \qquad v_o = A v_d, \qquad v_f = \beta v_o$$
Eliminando $v_d$ e $v_f$:
$$v_o = A(v_i - \beta v_o) \implies v_o(1 + \beta A) = A v_i$$
$$A_v = \frac{v_o}{v_i} = \frac{A}{1 + \beta A} = \frac{1}{\beta} \left( \frac{\beta A}{1 + \beta A} \right) = A_v^{\text{ideal}} \left( \frac{T}{1 + T} \right)$$
- Il prodotto $T = \beta A$ definisce il **guadagno d'anello** (loop gain, $T > 0$ per la retroazione negativa).
- Questa affermazione vale per tutti i tipi di amplificatori a retroazione.

#### Gain error and fractional gain error

- **Errore di guadagno (GE):** differenza tra il guadagno ideale e il guadagno effettivo:
  $$\text{GE} = A_v^{\text{ideal}} - A_v = \frac{A_v^{\text{ideal}}}{1 + T}$$
- **Errore frazionario di guadagno (FGE):** espresso come errore frazionario o percentuale:
  $$\text{FGE} = \frac{\text{GE}}{A_v^{\text{ideal}}} = \frac{1}{1 + T} \approx \frac{1}{T}$$
- **Teoria dell'errore (annotazioni):** $\frac{T}{1+T} = \frac{1}{1 + 1/T} = \frac{1}{1 + \varepsilon} \approx 1 - \varepsilon$.

---

### Pagina 27 — Guadagno ad Anello Aperto Finito: Amplificatore Non Invertente

#### Finite open-loop gain: non-inverting amplifier

- L'uscita è retroazionata all'ingresso invertente tramite il partitore $R_1, R_2$:
  $$v_- = \beta v_o, \qquad \beta = \frac{R_1}{R_1 + R_2}$$
- L'uscita dipende dalla differenza di tensione $v_{id} = v_+ - v_-$:
  $$v_o = A(v_+ - v_-) = A(v_i - \beta v_o) \implies v_o = \frac{A}{1 + \beta A} v_i = \frac{\beta A}{1 + \beta A} \cdot \frac{1}{\beta} v_i$$
- Qui $\frac{1}{\beta} = 1 + \frac{R_2}{R_1} = A_v^{\text{ideal}}$ è il guadagno ideale, mentre $\frac{\beta A}{1 + \beta A}$ rappresenta il fattore di errore.
- $\text{GE} = A_v - A_{v,\text{ideale}} = \frac{1}{\beta}\left(\frac{\beta A}{1+\beta A} - 1\right) = -\frac{1}{\beta}\frac{1}{1+\beta A}$, $\text{FGE} = \frac{1}{1 + \beta A}$.

---

### Pagina 28 — Guadagno Finito: Differenza di Ingresso e Amplificatore Invertente

- Per l'amplificatore non invertente con $A$ finito:
  $$A_v = \frac{v_o}{v_i} = \frac{A}{1 + \beta A} = A_v^{\text{ideal}} \frac{T}{1 + T}, \qquad A_v^{\text{ideal}} = \frac{1}{\beta} = 1 + \frac{R_2}{R_1}$$
  La differenza di ingresso risulta:
  $$v_{id} = \frac{v_o}{A} = \frac{v_i}{1 + T}$$

#### Finite open-loop gain: inverting amplifier

- Per l'amplificatore invertente ($v_+ = 0$, quindi $v_o = A(0 - v_-) \implies v_- = -\frac{v_o}{A}$):
  $$\frac{v_i - v_-}{R_1} = i_1 = i_2 = \frac{v_- - v_o}{R_2}$$
- Sostituendo $v_- = -\frac{v_o}{A}$:
  $$\frac{v_i + \frac{v_o}{A}}{R_1} = \frac{-\frac{v_o}{A} - v_o}{R_2} \implies \frac{R_2}{R_1} v_i = -v_o \left( 1 + \frac{1}{A} + \frac{1}{A} \frac{R_2}{R_1} \right) = -v_o \left( 1 + \frac{1}{A \beta} \right)$$
  dove $\beta = \frac{R_1}{R_1 + R_2}$.
- Risolvendo per $A_v = v_o / v_i$:
  $$A_v = \frac{v_o}{v_i} = -\frac{R_2}{R_1} \frac{\left(\frac{R_1}{R_1 + R_2}\right) A}{1 + \left(\frac{R_1}{R_1 + R_2}\right) A} = A_v^{\text{ideal}} \frac{\beta A}{1 + \beta A} = A_v^{\text{ideal}} \frac{T}{1 + T}$$

---

### Pagina 29 — Resistenza di Uscita Non Nulla (Non-Zero Output Resistance)

- La resistenza in uscita $R_{out}$ è indipendente dalla configurazione (invertente o non invertente): si annullano i generatori indipendenti ($v_i = 0$) e si applica un generatore di test $v_x$ (che eroga corrente $i_x$) all'uscita.
- **Descrizione Circuito (Pagina 29):**
  - Morsetto $+$ a massa; tra $+$ e $-$ è presente $v_{id} = -v_1$ (con $i_- = 0$).
  - Al nodo `v-` (qui chiamato $v_1$) sono collegati $R_1$ verso massa e $R_2$ verso il nodo di uscita `vx`.
  - Stadio di uscita interno dell'op-amp: generatore controllato $A v_{id}$ in serie con $R_o$ verso `vx`.
- La corrente totale $i_x$ è:
  $$i_x = i_o + i_2, \qquad i_o = \frac{v_x - A v_{id}}{R_o}, \qquad i_2 = \frac{v_x}{R_1 + R_2}$$
- Poiché $v_{id} = -v_1$ e $v_1 = \frac{R_1}{R_1 + R_2} v_x = \beta v_x$:
  $$i_o = \frac{v_x + A v_1}{R_o} = \frac{v_x + \beta A v_x}{R_o} = \frac{1 + \beta A}{R_o} v_x$$
- Sommando i contributi:
  $$\frac{1}{R_{out}} = \frac{i_x}{v_x} = \frac{1 + \beta A}{R_o} + \frac{1}{R_1 + R_2}$$

**Annotazioni:** $R_1$ e $R_2$ li scegliamo noi (tipicamente non inferiori a $100\,\Omega$), quindi il termine $\frac{R_o}{1 + \beta A}$ è molto più piccolo e domina il parallelo: la retroazione abbatte $R_o$ di un fattore $1 + \beta A$, avvicinando l'op-amp all'idealità.

---

### Pagina 30 — Resistenza di Uscita Approssimata e Resistenza di Ingresso (Invertente)

#### Non-zero output resistance (riepilogo)
$$R_{out} = \frac{R_o}{1 + \beta A} \parallel (R_1 + R_2) = \frac{R_o}{1 + T} \parallel (R_1 + R_2) \approx \frac{R_o}{1 + T}$$

#### Input resistance: inverting amplifier

- La resistenza in ingresso è dipendente dalla configurazione.
- Nella configurazione invertente (con guadagno finito $A$ e resistenza di ingresso finita $R_{id}$):
  $$R_{in} = R_1 + \left( \frac{R_2}{1 + A} \parallel R_{id} \right) \approx R_1$$

**Descrizione Circuito (Pagina 30, in basso):**
- Generatore di test $v_x$ applicato all'ingresso di $R_1$ (corrente $i_x = i_1$).
- Nodo `v1` (morsetto $-$) collegato a $R_{id}$ verso massa (morsetto $+$ è a massa, quindi $v_{id} = -v_1$ e $i_{id} = v_1 / R_{id}$).
- Resistore di retroazione $R_2$ tra `v1` e `vo` (dove $v_o = -A v_1$).
- **Annotazioni:** Aumentando il guadagno $A$, aumenta il feedback, la tensione $v_1$ diventa molto vicina a $0$ (massa virtuale), e il nodo `v1` assorbe tutta la corrente comportandosi come se fosse a massa, per cui $R_{in} \approx R_1$.

---

### Pagina 31 — Resistenza di Ingresso (Non Invertente), Tabella Riassuntiva e Sorgenti di Errore DC

#### Input resistance: non-inverting amplifier

- Nella configurazione non invertente:
  $$R_{in} = \left[ R_{id} + (R_1 \parallel R_2) \right] (1 + \beta A) \approx R_{id} (1 + \beta A) = R_{id}(1 + T)$$
  dove:
  $$\beta = \frac{R_{id} \parallel R_1}{(R_{id} \parallel R_1) + R_2} \approx \frac{R_1}{R_1 + R_2}$$
- **Annotazioni:** Per trovare $\beta$ bisogna cortocircuitare $v_x$; $\beta$ è ottenibile considerando $R_1$ e $R_2$. La retroazione moltiplica $R_{id}$ per $(1 + T)$ e abbatte $R_o$ per $(1 + T)$, portando le caratteristiche vicino all'idealità.

#### Summary of non-ideal inverting and non-inverting amplifiers

| Grandezza | Inverting amplifier | Non inverting amplifier |
|---|---|---|
| $A_v$ | $-\dfrac{R_2}{R_1}\left(\dfrac{T}{1+T}\right) \approx -\dfrac{R_2}{R_1}$ | $\left(1 + \dfrac{R_2}{R_1}\right)\left(\dfrac{T}{1+T}\right) \approx 1 + \dfrac{R_2}{R_1}$ |
| $R_{in}$ | $R_1 + \left(\dfrac{R_2}{1+A} \parallel R_{id}\right) \approx R_1$ | $R_{id}(1 + T)$ |
| $R_{out}$ | $\dfrac{R_o}{1+T}$ | $\dfrac{R_o}{1+T}$ |
| $\text{FGE}$ | $\dfrac{1}{1+T}$ | $\dfrac{1}{1+T}$ |

#### DC error sources

Una classe importante di sorgenti di errore deriva dalla necessità di polarizzare i circuiti interni che costituiscono l'amplificatore operazionale e dalle discrepanze tra coppie di dispositivi in questi circuiti. Queste sorgenti di errore in corrente continua (DC) includono:
- La tensione di offset in ingresso, $V_{OS}$
- Le correnti di polarizzazione in ingresso, $I_{B1}$ e $I_{B2}$
- La corrente di offset in ingresso, $I_{OS}$

---

### Pagina 32 — Tensione di Offset in Ingresso ($V_{OS}$)

#### DC error sources: input-offset voltage

- Quando entrambi gli ingressi dell'amplificatore sono a zero ($v_+ = v_- = 0$), l'uscita non sarà uguale a zero.
- Sembrerebbe che sia stata applicata una piccola tensione continua equivalente all'ingresso di un amplificatore privo di offset:
  $$V_{OS} = \left. \frac{V_O}{A} \right|_{v_+ = v_- = 0}$$
- L'espressione della tensione in uscita dell'amplificatore operazionale, includendo gli effetti di questa tensione di offset, è:
  $$v_o = A (v_{id} \pm V_{OS}) = A (v_+ - v_- \pm V_{OS})$$

**Annotazioni & Esempio:**
- Per caratteristiche costruttive, l'op-amp non è mai perfettamente bilanciato: cortocircuitando gli ingressi si registra $\Delta V_o = A V_{OS}$.
- $V_{OS}$ è un parametro statistico a media nulla ma a varianza non nulla.
- Per calcolare l'effetto di $V_{OS}$ in un circuito (es. amplificatore invertente/non invertente), sfruttiamo la sovrapposizione: annulliamo i generatori esterni ($v_i = 0$) e inseriamo il generatore $V_{OS}$ in serie al terminale positivo (conviene metterlo lì perché non altera la rete di retroazione), ottenendo:
  $$V_o = V_{OS} \left( 1 + \frac{R_2}{R_1} \right)$$

---

### Pagina 33 — Caratteristiche e Misura di $V_{OS}$

- La tensione di offset deriva principalmente dalle discrepanze nei transistor nello stadio di ingresso dell'amplificatore operazionale.
- Varia casualmente, quindi il segno effettivo non è noto, e viene specificata solo la magnitudine (l'ampiezza) studiata nel *worst-case scenario*.
- I valori tipici della tensione di offset sono circa $10\text{ mV}$, ma gli amplificatori operazionali internamente tarati (*trimmed*) hanno $V_{OS} < 0.25\text{ mV}$.
- **Annotazioni:**
  - Prima configurazione (*voltage follower*): per tester molto sensibili, perché in uscita si hanno valori molto piccoli ($V_o = V_{OS}$).
  - Seconda configurazione (*non-inverting*): per tester poco sensibili, perché l'uscita viene amplificata ($V_o = V_{OS}(1 + R_2/R_1)$).

---

### Pagina 34 — Misura di $V_{OS}$ (Schemi)

- La tensione di offset $V_{OS}$ viene misurata utilizzando una configurazione di *voltage follower* o un amplificatore non invertente.
- La tensione di offset può essere modellata da una sorgente di tensione $V_{OS}$ all'ingresso di un amplificatore ideale.

**Descrizione Circuiti (Pagina 34):**
1. **Voltage follower:** Morsetto $+$ collegato a massa tramite il generatore interno $V_{OS}$; morsetto $-$ collegato direttamente all'uscita $V_o$. Risulta $V_o = V_{OS}$.
2. **Non-inverting:** Morsetto $+$ collegato a massa tramite $V_{OS}$; morsetto $-$ collegato al partitore $R_1$ (a massa) e $R_2$ (all'uscita $V_o$). Risulta $V_o = V_{OS}\left(1 + \frac{R_2}{R_1}\right)$.

---

### Pagina 35 — Segnali Differenziali e di Modo Comune

#### Differential and Common-Mode Signals

- Gli amplificatori differenziali sono, in generale, pilotati da due segnali generici $v_1$ e $v_2$ e, poiché l'amplificatore è lineare, possiamo utilizzare il principio di sovrapposizione per studiarli.
- Tuttavia, a causa della natura intrinseca di un amplificatore differenziale, una scelta migliore è utilizzare una combinazione lineare appropriata di $v_1$ e $v_2$ e adottare il principio di sovrapposizione su questa nuova coppia di segnali:
  - **Segnale di ingresso differenziale:**
    $$v_{id} = v_2 - v_1$$
  - **Segnale di ingresso in modo comune:**
    $$v_{icm} = \frac{1}{2}(v_1 + v_2)$$

**Annotazioni:**
- Noi vogliamo lavorare con i segnali differenziali e per tale ragione vogliamo $A_d$ (o $A$) il più grande possibile e $A_{cm}$ il più basso possibile.

---

### Pagina 36 — Guadagno Differenziale, di Modo Comune e CMRR

- I segnali in ingresso, $v_1$ e $v_2$, possono essere espressi in termini delle loro componenti differenziali e in modo comune:
  $$v_1 = v_{icm} - \frac{1}{2} v_{id}, \qquad v_2 = v_{icm} + \frac{1}{2} v_{id}$$
- Il principio di sovrapposizione può essere applicato sui due nuovi segnali $v_{id}$ e $v_{icm}$.

#### Differential and Common-Mode gain

- In un amplificatore differenziale reale, la tensione in uscita risponde anche ai segnali di ingresso in modo comune.
- Il segnale di ingresso in modalità differenziale viene amplificato dal **guadagno differenziale**, $A$ (o $A_d$).
- Il segnale di ingresso in modalità comune viene amplificato dal **guadagno di modo comune**, $A_{cm}$.
- La tensione in uscita complessiva è quindi:
  $$v_o = A v_{id} + A_{cm} v_{icm} = A(v_2 - v_1) + A_{cm} \frac{v_1 + v_2}{2}$$
- **CMRR (Common-Mode Rejection Ratio):** rapporto tra i due guadagni:
  $$\text{CMRR} = \frac{A_d}{A_{cm}}$$

---

### Pagina 37 — CMRR e Risposta in Frequenza dell'Op-Amp

#### Common-mode rejection ratio (CMRR)

- Un amplificatore ideale amplificherebbe il segnale di ingresso in modalità differenziale e rifiuterebbe totalmente il segnale di ingresso in modalità comune.
- Il **rapporto di reiezione in modalità comune (CMRR)** è definito da:
  $$\text{CMRR} = \left| \frac{A}{A_{cm}} \right|$$
- Spesso espresso in decibel (dB):
  $$\text{CMRR}_{\text{dB}} = 20 \log_{10} \left| \frac{A}{A_{cm}} \right|$$
- Più alto è il CMRR, migliore è la capacità dell'amplificatore di respingere i segnali di ingresso in modalità comune.
- L'uscita può essere espressa in termini di CMRR:
  $$v_o = A \left( v_{id} + \frac{v_{icm}}{\text{CMRR}} \right)$$

#### Frequency response and bandwidth of an op-amp

- Gli amplificatori operazionali sono realizzati con dispositivi reali che presentano capacità interne che agiscono per limitare le loro larghezze di banda.
- La maggior parte degli amplificatori operazionali a uso generale sono amplificatori passa-basso con un alto guadagno in corrente continua e una **risposta in frequenza a un solo polo**:
  $$A(s) = \frac{A_o}{1 + \frac{s}{\omega_B}}$$
  dove $A_o$ è il guadagno a ciclo aperto in corrente continua (DC), $\omega_B$ è la larghezza di banda a ciclo aperto (frequenza di taglio a $-3\text{ dB}$), e $\omega_T$ è la **frequenza di guadagno unitario** (pulsazione di transizione).

**Descrizione Grafico Bode Modulo ad Anello Aperto (Pagina 37, in basso):**
- **Assi:** Asse orizzontale $\omega$ in scala logaritmica ($10^3, 10^4, 10^5, 10^6, 10^7\text{ rad/s}$); asse verticale $|A|_{\text{dB}}$ da $0$ a $80\text{ dB}$ (tacche ogni $20\text{ dB}$).
- **Curva:** Piatta a $80\text{ dB}$ ($20\log_{10}|A_o|$) fino a $\omega_B = 10^3\text{ rad/s}$ (con $-3\text{ dB}$ a $\omega_B$), poi scende con pendenza $-20\text{ dB/decade}$ per $4$ decadi fino a raggiungere $0\text{ dB}$ a $\omega_T = 10^7\text{ rad/s}$.

---

### Pagina 38 — Prodotto Banda-Guadagno (GBW)

- La frequenza $\omega_T$ può essere trovata eguagliando il modulo della funzione di trasferimento a $1$:
  $$1 = |A(j\omega_T)| = \frac{A_o}{\sqrt{1 + \left(\frac{\omega_T}{\omega_B}\right)^2}} \approx \frac{A_o}{\frac{\omega_T}{\omega_B}} \quad \left(\text{poiché } \frac{\omega_T}{\omega_B} \gg 1\right)$$
  da cui:
  $$\omega_T = A_o \omega_B = \text{GBW}$$
- $\text{GBW}$ definisce il **prodotto guadagno-larghezza di banda** (*Gain-Bandwidth Product*) dell'amplificatore operazionale, una figura di merito utilizzata per confrontare gli amplificatori.
- Il prodotto del modulo del guadagno dell'amplificatore e della frequenza ha un valore costante pari alla frequenza di guadagno unitario $\omega_T$.
- Questa è una proprietà generale degli amplificatori a un solo polo.

---

### Pagina 39 — Risposta in Frequenza ad Anello Chiuso

- Includendo la risposta in frequenza a un solo polo dell'amplificatore operazionale nell'espressione a ciclo chiuso, si ottiene una nuova risposta a un solo polo per l'amplificatore a ciclo chiuso $A_v(s)$:
  $$A_v(s) = \frac{A(s)}{1 + \beta A(s)} = \frac{\frac{A_o}{1 + \frac{s}{\omega_B}}}{1 + \frac{\beta A_o}{1 + \frac{s}{\omega_B}}} = \frac{A_o}{1 + \beta A_o + \frac{s}{\omega_B}} = \frac{\frac{A_o}{1 + \beta A_o}}{1 + \frac{s}{(1 + \beta A_o)\omega_B}} = \frac{A_v(0)}{1 + \frac{s}{\omega_H}}$$
- L'amplificatore a ciclo chiuso ha anch'esso una risposta a singolo polo, con guadagno DC e larghezza di banda dati da:
  $$A_v(0) = \frac{A_o}{1 + \beta A_o} \approx \frac{1}{\beta}, \qquad \omega_H = (1 + \beta A_o)\omega_B \approx \beta \omega_T$$
- Il prodotto guadagno-larghezza di banda dell'amplificatore a ciclo chiuso è costante e uguale a quello ad anello aperto:
  $$A_v(0)\, \omega_H = A_o \omega_B = \omega_T$$

---

### Pagina 40 — Diagrammi di Bode ad Anello Chiuso e Slew Rate (Introduzione)

#### Confronto Bode Anello Aperto vs Anello Chiuso

- La larghezza di banda in circuito chiuso dipende da $\beta$ e dalla frequenza di transizione dell'amplificatore: $\omega_H \approx \beta \omega_T$.
- La frequenza di transizione della configurazione in circuito chiuso è la stessa dell'amplificatore in circuito aperto ($A_v(0)\omega_H = A_o\omega_B = \omega_T$).

**Descrizione Grafici Bode (Pagina 40, in alto):**
- **Grafico principale:** Confronto tra $|A(j\omega)|_{\text{dB}}$ (anello aperto: $80\text{ dB}$ fino a $\omega_B = 10^3$, poi $-20\text{ dB/dec}$ fino a $\omega_T = 10^7$) e $|A_v(j\omega)|_{\text{dB}}$ (anello chiuso: piatto a $1/\beta \approx 35\text{ dB}$ dove $|A\beta| > 1$, fino a $\omega_H \approx 1.8 \times 10^5\text{ rad/s}$ dove $|A\beta| = 1$, poi segue la curva ad anello aperto con pendenza $-20\text{ dB/dec}$ fino a $\omega_T$).
- **Casi particolari (annotazioni):**
  - $\beta = 0.1$ ($1/\beta = 10 = 20\text{ dB}$): banda $\omega_H = 0.1 \omega_T$.
  - **Buffer ($\beta = 1$, $1/\beta = 1 = 0\text{ dB}$):** la banda ad anello chiuso raggiunge il massimo possibile, $\omega_H = \omega_T$.

#### Large-signal limitations: slew rate

- Un amplificatore operazionale reale non può rispondere istantaneamente ai cambiamenti nel segnale in ingresso a causa delle capacità interne e solo una quantità finita di corrente è disponibile per caricarle.
- Il **tasso di variazione (SR)**, o **slew rate**, definisce la massima velocità di cambiamento di tensione all'uscita dell'amplificatore operazionale:
  $$\text{SR} = \left. \frac{dv_O}{dt} \right|_{\max}$$
- I valori tipici dello slew rate per gli amplificatori operazionali ad uso generale si collocano nell'intervallo $0.1\text{–}10\text{ V/}\mu\text{s}$.
- Per una data frequenza, lo slew rate limita l'ampiezza massima di un segnale che può essere amplificato senza distorsioni.

---

### Pagina 41 — Slew Rate: Slewing, Distorsione Sinusoidale e Banda a Piena Potenza

#### Slewing

- Se il segnale in ingresso richiede una risposta in uscita più veloce rispetto al valore specificato dello slew rate ($\text{SR}$), l'amplificatore operazionale non sarà in grado di rispettarlo e la sua uscita cambierà al massimo tasso possibile, pari al suo $\text{SR}$.
- L'amplificatore viene quindi definito **"slewing"**, e la sua uscita è limitata dal tasso di variazione (slew rate).
- **Descrizione Grafico Gradino (Pagina 41, in alto a sinistra):** Un *voltage follower* ($v_i$ su $+$, $v_o$ su $-$) riceve un gradino ideale di ampiezza $V$ a $t = 0$. L'uscita $v_o(t)$ non sale istantaneamente, ma con una rampa lineare di pendenza $\text{slope} = \text{SR}$ fino a raggiungere $V$.

#### Distorsione su segnale sinusoidale

- La limitazione dello slew rate può causare distorsioni non lineari a un segnale sinusoidale in ingresso.
- Per un segnale di uscita sinusoidale $v_O(t) = V_M \sin(\omega t)$, il tasso massimo di variazione è:
  $$\left. \frac{dv_O}{dt} \right|_{\max} = \left. V_M \omega \cos(\omega t) \right|_{\max} = V_M \omega$$
- Se $V_M \omega > \text{SR}$, la forma d'onda in uscita sarà distorta (tende a diventare un'onda triangolare).

**Descrizione Grafico Distorsione Slew Rate (Pagina 41, in alto a destra):**
- **Assi:** Tempo da $0\text{ s}$ a $600\,\mu\text{s}$ (tacche ogni $200\,\mu\text{s}$); tensione da $-15\text{ V}$ a $+15\text{ V}$.
- **Curve:** Una sinusoide di ingresso pura (*Sine wave input*) confrontata con l'uscita distorta (*Slew rate limited output*) che presenta fronti di salita e discesa lineari (triangolari) limitati dalla pendenza $\text{SR}$ e ampiezza ridotta.

#### Large-signal limitations: full-power bandwidth

- La **larghezza di banda a piena potenza**, $f_M$, è la frequenza massima alla quale un segnale a piena scala ($V_O^{\max}$) può essere sviluppato senza distorsione da slew rate:
  $$f_M = \frac{\text{SR}}{2\pi V_O^{\max}}$$
- L'uscita di sinusoidi con ampiezze $V_O$ inferiori a $V_O^{\max}$ mostreranno distorsioni dovute alla velocità di salita a frequenze superiori a:
  $$\omega > \frac{V_O^{\max}}{V_O} \omega_M$$
