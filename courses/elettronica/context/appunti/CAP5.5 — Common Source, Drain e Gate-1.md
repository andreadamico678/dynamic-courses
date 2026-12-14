# CAP 5.5 — Common Source, Common Drain e Common Gate

*(Nota: la pagina 1 del PDF originale è una pagina di separazione vuota.)*

---

## 1. Analisi a Piccolo Segnale del Common Source (CS)

Riprendendo il circuito del transistor polarizzato a 4 resistori, studiamo come ricavare alcuni parametri fondamentali.

**Premessa:** Il condensatore $C_S$ serve per avere il collegamento del source a massa (capacità di bypass / *control source*).

### Circuito Completo (Polarizzazione a 4 Resistori)
- **Alimentazione:** $V_{DD}$ collegata al nodo superiore comune a $R_2$ e $R_D$.
- **Rete di Gate ($G$):** Generatore di segnale $v_i$ (con terminale inferiore a massa) in serie a $R_i$ e al condensatore di accoppiamento $C_G$, collegato al nodo $G$. Al nodo $G$ sono connessi $R_2$ (verso $V_{DD}$) e $R_1$ (verso massa).
- **Transistor MOSFET:** Gate ($G$) al partitore $R_1, R_2$; Drain ($D$) collegato a $V_{DD}$ tramite $R_D$; Source ($S$) collegato a massa tramite il parallelo di $R_S$ e $C_S$.
- **Rete di Uscita ($D$):** Dal nodo $D$ parte il condensatore di accoppiamento $C_D$ verso il carico $R_L$ (collegato a massa), ai capi del quale si preleva $v_o$.

Studiamo il **modello a piccolo segnale a centro banda**, il che vuol dire **cortocircuitare i condensatori** ($C_G, C_D, C_S \to \text{c.c.}$) e spegnere i generatori di tensione costante ($V_{DD} \to \text{c.c.}$ a massa).

### Modello a Piccolo Segnale a Centro Banda (Circuito Spezzettato)
Ai fini di uno studio semplificato, spezzettiamo il circuito:
- **Sezione di Ingresso:** Generatore $v_i$ (verso massa) in serie a $R_i$ fino al nodo $G$. Tra $G$ e massa sono in parallelo $R_1$ e $R_2$. La tensione ai capi di $R_1 \parallel R_2$ è $v_{GS}$ (con il $+$ su $G$ e il $-$ a massa, poiché $S$ è a massa tramite $C_S$ cortocircuitato).
- **Sezione di Uscita:** Nodo $S$ a massa. Tra $D$ e massa ($S$) sono collegati in parallelo:
  - Generatore controllato di corrente $g_m v_{GS}$ (freccia verso il basso, da $D$ a $S$).
  - Generatore controllato di corrente effetto body $g_{mb} v_{SB}$ (freccia verso l'alto, da $S$ a $D$).
  - Resistenza di uscita del MOSFET $r_o$.
  - Resistenza di drain $R_D$.
  - Resistenza di carico $R_L$.
  La tensione sul nodo $D$ rispetto a massa è $v_o$.

*Il modello di piccolo segnale del generatore di tensione costante è un cortocircuito (c.c.).*

### Alcune Considerazioni
1. $R_1 \parallel R_2$
2. $r_o \parallel R_D \parallel R_L$ con $r_o \gg R_D, R_L$
3. $v_{SB} = 0$ sia che:
   - $B \equiv S$ (Bulk connesso al source)
   - $B \equiv \emptyset$ (Bulk connesso al potenziale più basso)

### Circuito Semplificato e Calcolo del Guadagno
Ridisegnando il circuito dopo le considerazioni fatte:
- **Ingresso (Partitore di tensione):** $v_i$ in serie a $R_i$, chiuso su $R_1 \parallel R_2$ verso massa. La tensione ai capi di $R_1 \parallel R_2$ è $v_{GS}$:
  $$v_{GS} = \frac{R_1 \parallel R_2}{R_1 \parallel R_2 + R_i} \, v_i$$
- **Uscita:** Generatore di corrente $g_m v_{GS}$ (freccia verso il basso) in parallelo a $(r_o \parallel R_D \parallel R_L)$ verso massa. Tensione di uscita $v_o$ sul nodo superiore.

*(Ripasso convenzione dei segni su un resistore $R$ verso massa con tensione $v_o$ sul nodo superiore: se la corrente $i_o$ entra nel nodo superiore, $v_o = R \, i_o$; se la corrente $i_o$ esce dal nodo superiore, $v_o = -R \, i_o$.)*

Pertanto:
$$v_o = -g_m v_{GS} (r_o \parallel R_D \parallel R_L) = -g_m \frac{R_1 \parallel R_2}{R_1 \parallel R_2 + R_i} (r_o \parallel R_D \parallel R_L) \, v_i$$

- Se $R_i \simeq 1\,\text{k}\Omega$ e $R_1, R_2 \simeq 100\,\text{k}\Omega \implies \frac{R_1 \parallel R_2}{R_1 \parallel R_2 + R_i} \simeq 1$.
- Se $r_o \gg R_D, R_L \implies r_o \parallel R_D \parallel R_L \simeq R_D \parallel R_L$.

Allora:
$$v_o = -g_m (R_D \parallel R_L) \, v_i$$

*Ricorda: nei paralleli, vincono le resistenze più piccole.*

---

## 2. Resistenza di Ingresso ($R_{IN}$) e di Uscita ($R_{OUT}$) del Common Source

Oltre al guadagno, bisogna valutare anche la resistenza in ingresso e quella in uscita:
- La **resistenza in ingresso $R_{IN}$** si ricava staccando il generatore equivalente di Thevenin in ingresso ($v_i$ e $R_i$), guardando dentro il circuito a valle di $R_i$ (prima di $C_G$).
- La **resistenza in uscita $R_{OUT}$** si ricava staccando il carico ($R_L$), guardando dentro il circuito a monte di $R_L$ (dopo $C_D$).

Per valutare la resistenza equivalente si spengono i generatori indipendenti, per poi inserire un **generatore di test** ($V_T$, con corrente uscente $i_T$).

**NOTA:** Essendo i generatori indipendenti staccati/spenti, $v_{GS} = 0$, quindi il generatore di corrente controllato $g_m v_{GS}$ sarà a sua volta nullo, staccato, cioè un circuito aperto (c.a.).

### Calcolo di $R_{IN}$ (Common Source)
- **Circuito di test:** Generatore $V_T$ (polo $+$ in alto, $-$ a massa) collegato al nodo $G$ con corrente $i_T$ uscente dal $+$ verso $G$. Tra $G$ e massa vi è $R_1 \parallel R_2$. L'uscita è staccata/indipendente ($g_m v_{GS}$ è un c.a.).
- **Risultato:**
  $$\frac{V_T}{i_T} = R_{IN} = R_1 \parallel R_2$$
  *(Nota: negli appunti è scritto $\frac{i_T}{V_T} = R_{IN}$, refuso grafico per $\frac{V_T}{i_T} = R_{IN}$.)*

### Calcolo di $R_{OUT}$ (Common Source)
- **Circuito di test:** In ingresso $v_i$ è cortocircuitato a massa (c.c.), quindi $R_i$ è in parallelo a $R_1 \parallel R_2$ verso massa, e $v_{GS} = 0$. In uscita, $g_m v_{GS} = 0$ (c.a.); tra $D$ e massa resta $r_o \parallel R_D$. Si applica $V_T$ tra $D$ e massa con corrente $i_T$ entrante in $D$.
- **Risultato:**
  $$R_{OUT} = R_D \parallel r_o \simeq R_D \quad (\text{poiché } r_o \gg R_D)$$

### Quarto Parametro: Banda Passante
Manca il IV parametro, la **banda passante**, indicata dalla minima frequenza di utilizzo (determinata dai condensatori esterni) e dalla massima frequenza di utilizzo (determinata dai condensatori interni al MOSFET).

---

## 3. Le Tre Configurazioni Fondamentali

La configurazione vista è detta **Common Source (CS)** poiché il source è in comune tra l'ingresso e l'uscita. Mettendo uno degli altri terminali in comune si possono ottenere altre configurazioni:
- **Common Source:** IN su Gate, OUT su Drain, Source comune (a massa).
- **Common Drain (CD):** IN su Gate, OUT su Source, Drain comune (a massa AC / $V_{DD}$).
- **Common Gate (CG):** IN su Source, OUT su Drain, Gate comune (a massa AC).

Con la polarizzazione a 4 resistenze si ha:
- **Common Drain:** Come il CS, ma l'uscita (tramite $C_S$) è prelevata sul Source (ai capi di $R_L$ in parallelo a $R_S$).
  - **NOTA:** In questo circuito $R_D$ e $C_D$ si tolgono e si connette direttamente il Drain a $V_{DD}$. La ragione dietro la rimozione di $R_D$ e $C_D$ è dovuta alla loro assenza nelle equazioni della corrente: sono irrilevanti. $R_D$, al massimo, spunta solo per la verifica di $V_{DS} > V_{DS,sat}$, ma ad ogni modo è buono non avere nessun tipo di resistenza così da non avere nessuna caduta di tensione.
- **Common Gate:** Il Gate è collegato a massa tramite un condensatore $C_G$ (in parallelo a $R_1$). L'ingresso ($v_i$ in serie a $R_i$ e $C_S$) entra nel Source. L'uscita (tramite $C_D$) è prelevata dal Drain verso $R_L$.

---

## 4. Analisi del Common Drain (CD)

### Circuito a Piccolo Segnale (Centro Banda)
- **Ingresso:** $v_i$ in serie a $R_i$ fino al nodo $G$. Tra $G$ e massa vi è $R_1 \parallel R_2$. La tensione sul nodo $G$ è $v_G$.
- **Uscita:** Il nodo $D$ è a massa. Il generatore di corrente $g_m v_{GS}$ ha la freccia diretta da $D$ (massa) verso $S$ (oppure da $S$ verso $D$ se orientato verso il basso, con $v_{GS} = v_G - v_S$). Tra $S$ e massa sono in parallelo $r_o$, $R_S$, $R_L$. La tensione sul nodo $S$ è $v_o = v_S$.

Col generatore pilotato di corrente si genera una corrente il cui valore dipende dalla differenza tra ingresso e uscita: si ottiene un piccolo circuito retroazionale.

### Calcolo del Guadagno (CD)
Dal partitore di tensione in ingresso:
$$v_G = \frac{R_1 \parallel R_2}{R_1 \parallel R_2 + R_i} \, v_i$$

Per il nodo di uscita ($v_S = v_o$, $v_{GS} = v_G - v_S = v_G - v_o$):
$$v_o = g_m v_{GS} (r_o \parallel R_S \parallel R_L) = g_m (v_G - v_o)(r_o \parallel R_S \parallel R_L)$$
$$v_o = v_G \, g_m (r_o \parallel R_S \parallel R_L) - v_o \, g_m (r_o \parallel R_S \parallel R_L)$$
Ponendo $R^* = r_o \parallel R_S \parallel R_L$:
$$v_o \left[ 1 + g_m R^* \right] = v_G \, g_m R^* \implies v_o = \frac{g_m R^*}{1 + g_m R^*} \, v_G$$
Sostituendo $v_G$:
$$v_o = \frac{g_m R^*}{1 + g_m R^*} \cdot \frac{R_1 \parallel R_2}{R_1 \parallel R_2 + R_i} \, v_i \quad \text{(Guadagno)}$$

Se facciamo le seguenti considerazioni:
- $R_i \ll R_1 \parallel R_2$
- $g_m R^* \gg 1$ *(perché $g_m R^*$ è un guadagno)*

Allora:
$$v_o \simeq v_i \implies A_v \simeq 1$$

### Calcolo di $R_{IN}$ e $R_{OUT}$ (CD)
- **$R_{IN}$:** Applicando $V_T$ al nodo $G$ (con corrente $i_T$), si vede solo $R_1 \parallel R_2$ verso massa:
  $$R_{IN} = R_1 \parallel R_2$$
- **$R_{OUT}$:** Spegnendo $v_i$ (c.c. a massa), si ha $v_G = 0$. Il generatore pilotato vale $g_m (v_G - v_S) = -g_m v_S$ (con $v_S = V_T$).
  **NOTA (Discorso transconduttore):** Il generatore si comporta come un transconduttore, cioè come una resistenza di valore $\frac{1}{g_m}$ che tira una corrente proporzionale alla tensione ai capi ($i = \frac{V_A - V_B}{R}$).
  Pertanto, al nodo $S$ verso massa si vedono in parallelo $\frac{1}{g_m}$, $r_o$ e $R_S$ (ricordando che $R_L$ è staccato):
  $$R_{OUT} = r_o \parallel R_S \parallel \frac{1}{g_m} \simeq \frac{1}{g_m}$$
  Oppure algebricamente:
  $$R_{OUT} = \frac{1}{\frac{1}{r_o \parallel R_S} + g_m} = \frac{r_o \parallel R_S}{1 + g_m (r_o \parallel R_S)} \simeq \frac{r_o \parallel R_S}{g_m (r_o \parallel R_S)} = \frac{1}{g_m}$$
  poiché $g_m (r_o \parallel R_S) > g_m (R_S \parallel r_o \parallel R_L) \gg 1 \implies (R_S \parallel r_o \parallel R_L) \gg \frac{1}{g_m}$.

### Considerazione Qualitativa: Il Buffer di Tensione
Supponiamo di attribuire i seguenti valori:
- $R_1 \parallel R_2 \approx 10\,\text{k}\Omega - 100\,\text{k}\Omega$ (**Alto**)
- $\frac{1}{g_m} \approx \frac{1}{2\,\text{mS}} = 500\,\Omega$ (**Basso**)

Collegando direttamente un circuito il cui equivalente di Thevenin ha un'alta impedenza ($R_i$ alta) con un carico a bassa impedenza ($R_L$ bassa), si ha una forte attenuazione ($v_o = \frac{R_{IN}}{R_{IN} + R_i} v_i \ll 1$, perdita significativa).
Per evitare ciò si mette il **Common Drain** in mezzo:
- $v_x = \frac{R_{IN}}{R_i + R_{IN}} v_i = \frac{100\,\text{k}\Omega}{110\,\text{k}\Omega} v_i = 0.9 \, v_i$
- $v_o = \frac{R_L}{R_L + R_{OUT}} v_x = \frac{1\,\text{k}\Omega}{1.1\,\text{k}\Omega} v_x = 0.9 \, v_x$
Perdita meno significativa! Così facendo si disaccoppiano le due connessioni che altrimenti altererebbero l'uscita. Tale componente è detto **buffer (di tensione)**.

Idealmente un buffer di tensione ha:
- **Resistenza in entrata** molto grande ($R_{IN} = \infty$)
- **Resistenza in uscita** molto piccola, nulla ($R_{OUT} = 0$)

---

## 5. Analisi del Common Gate (CG)

### Circuito a Piccolo Segnale (Centro Banda)
È possibile tralasciare $g_{mb}$ e $r_o$.
Poiché $v_G = 0$ (il gate è a massa), possiamo girare il generatore di corrente ponendo la corrente positiva: $g_m (v_G - v_S) = -g_m v_S$ diventa un generatore $g_m v_S$ diretto da $S$ verso $D$.
- **Ingresso:** $v_i$ in serie a $R_i$ fino al nodo $S$. Tra $S$ e massa vi è $R_S$ (tensione $v_S$ con $+$ su $S$ e $-$ a massa).
- **Uscita:** Generatore $g_m v_S$ da $S$ a $D$. Tra $D$ e massa vi è $R_D \parallel R_L$, ai capi del quale si preleva $v_o$.

$$v_o = g_m v_S (R_D \parallel R_L)$$

### Calcolo della Resistenza Equivalente sul Source e Guadagno in Tensione
Utilizzando un generatore di corrente/tensione di test $V_T$ sul nodo $S$ (con $R_D \parallel R_L$ trascurabili ai fini della corrente del generatore controllato, che dipende solo da $v_S = V_T$):
$$R_{EQ} = \frac{V_T}{i_T} = \frac{1}{g_m}$$
*(Discorso transconduttore: il generatore $g_m v_S$ è interscambiabile con una resistenza $\frac{1}{g_m}$ tra $S$ e massa.)*

Quindi al nodo $S$ si ha il partitore tra $R_i$ e $(R_S \parallel \frac{1}{g_m})$:
$$v_S = \frac{R_S \parallel \frac{1}{g_m}}{R_i + R_S \parallel \frac{1}{g_m}} \, v_i \implies v_o = g_m (R_D \parallel R_L) \frac{R_S \parallel \frac{1}{g_m}}{R_i + R_S \parallel \frac{1}{g_m}} \, v_i$$

### Pilotaggio con Equivalente di Norton (Buffer di Corrente)
Così facendo non risultano ancora ben chiare le potenzialità del circuito; per tale ragione lo si pilota con l'**equivalente di Norton** (dove $R_i$ è alto):
- **Rete equivalente in ingresso:** Generatore di corrente $i_i$ (freccia verso l'alto) in parallelo a $R_i \parallel R_S$ e a $R_{EQ} = \frac{1}{g_m}$. La corrente che entra nel source (cioè in $\frac{1}{g_m}$) è $i_S$.
- **Rete equivalente in uscita:** Generatore di corrente $i_S$ (ovvero $g_m v_S$) in parallelo a $R_D$ e $R_L$. La corrente che scorre in $R_L$ è $i_o$.

**Ingresso (partitore di corrente):**
$$i_S = \frac{R_S \parallel R_i}{\frac{1}{g_m} + R_S \parallel R_i} \, i_i = \frac{g_m (R_S \parallel R_i)}{1 + g_m (R_S \parallel R_i)} \, i_i \simeq i_i \quad (\text{poiché } g_m (R_S \parallel R_i) \gg 1)$$

**Uscita:**
$$v_o = i_S (R_D \parallel R_L) \simeq (R_D \parallel R_L) \, i_i$$
$$i_o = \frac{R_D}{R_D + R_L} \, i_S \simeq \frac{R_D}{R_D + R_L} \, i_i$$
E se $\frac{R_D}{R_D + R_L} \simeq 1 \implies i_o \simeq i_i$.

Se è equivalente di Norton, $R_i$ è grande e pertanto $g_m (R_i \parallel R_S)$ è un guadagno.
**Questo circuito è un ottimo buffer di corrente:**
- $R_i$ (piccola/alta rispetto a $1/g_m$), $R_{IN} = \frac{1}{g_m}$ (piccolissima) $\implies$ tutta la corrente entra nel buffer.
- $R_D$ (grandissima), $R_L$ (grande ma $< R_D$) $\implies$ tutta la corrente va sul carico.

### Calcolo di $R_{IN}$ e $R_{OUT}$ (CG)
- **$R_{IN}$:**
  $$R_{IN} = R_S \parallel \frac{1}{g_m} \simeq \frac{1}{g_m}$$
- **$R_{OUT}$:** Annullando $i_i$ (o $v_i$), $v_S = 0 \implies g_m v_S = 0$ (il generatore pilotato è un c.a.):
  $$R_{OUT} = R_D \quad (\text{o } R_D \parallel r_o \simeq R_D)$$

---

## 6. Risposta in Frequenza: Banda Passante ($f_L$ e $f_H$)

Fino ad ora abbiamo visto nei nostri tre circuiti 3 condensatori esterni ($C_G, C_D, C_S$) che hanno una funzione di trasferimento con degli zeri nell'origine, dati da un condensatore in serie al generatore di segnale.

### Grafico della Risposta in Frequenza (Common Source)
- **Asse orizzontale:** Frequenza ($f$, in scala logaritmica).
- **Asse verticale:** Modulo del guadagno $A_v$ (in dB).
- **Andamento:**
  - A basse frequenze ($f < f_L$) il guadagno cresce fino a raggiungere il valore di centro banda $A_{CB} = g_m (R_D \parallel R_L)$.
  - La retta costante orizzontale è la **zona di centro banda**, nonché il modello con cui abbiamo studiato i circuiti precedenti dove avevamo cortocircuitato i condensatori.
  - Avere uno zero nell'origine significa avere guadagno zero a frequenza zero; essendo in scala logaritmica, questo guadagno nullo equivale a tendere a $-\infty$ dB per $f \to 0$.
  - Ad alte frequenze ($f > f_H$), a causa delle capacità parassite interne del MOSFET, il guadagno scende.
  - **$f_L$ (frequenza di taglio inferiore):** frequenza minima oltre la quale si ha l'amplificazione, definita come la frequenza in cui il guadagno è inferiore di **3 dB** rispetto al guadagno di centro banda $A_{CB}$.
  - **$f_H$ (frequenza di taglio superiore):** frequenza superiore in cui il guadagno è pari al guadagno massimo meno **3 dB**.

### Funzione di Trasferimento Totale
La funzione di trasferimento totale del circuito può essere vista come il prodotto (o somma in dB) di 3 parti:
$$F_{TOT}(s) = F_L(s) \cdot A_{CB} \cdot F_H(s)$$
dove:
- $|F_L(j\omega)| \simeq 1$ per $\omega > \omega_L$
- $|F_H(j\omega)| \simeq 1$ per $\omega < \omega_H$

*(Negli appunti è scritto $F_{TOT}(s) = F_L(s) + A_{CB} + F_H(s)$ intendendo la somma in scala logaritmica / dB.)*

### Filtro Passa-Alto Elementare ($F_L(s)$)
Circuito RC serie con uscita su $R$:
$$\frac{v_o}{v_S} = \frac{R}{R + \frac{1}{sC}} = \frac{sCR}{1 + sCR}$$
Con $\tau = RC$ e $\omega_L = \frac{1}{RC}$:
$$F_L(s) = \frac{s/\omega_L}{1 + s/\omega_L}$$
Unendo i comportamenti dei poli e degli zeri (salita e discesa), ad un certo punto ci si assesta in $\omega_L$, dove avviene il trasferimento massimo del segnale nella zona di centro banda.

### Filtro Passa-Basso Elementare ($F_H(s)$)
Nei transistor ci sono anche le **capacità parassite**; tra queste e le capacità inserite gli ordini di grandezza sono svariati, e le capacità parassite agiscono ad alte frequenze:
$$F_H(s) = \frac{\frac{1}{sC'}}{R' + \frac{1}{sC'}} = \frac{1}{1 + sC'R'} = \frac{1}{1 + s/\omega_H}$$

---

## 7. Stima della Frequenza di Taglio Inferiore ($f_L$) — Metodo delle Costanti di Tempo di Cortocircuito

Prendendo il contributo $F_L(s)$:
$$F_L(s) = \frac{s^m + b_{m-1} s^{m-1} + \dots + b_1 s}{s^n + a_{n-1} s^{n-1} + \dots + a_0}$$

Affinché $F_L(s) \to 1$ alle alte frequenze (centro banda), devono essere verificate tre condizioni:
1. La FdT deve avere lo stesso grado al numeratore e al denominatore ($m = n$).
2. I coefficienti di $s^m$ devono essere uguali.
3. Siamo interessati a rintracciare l'ultimo polo (quello a frequenza più alta tra i poli di bassa frequenza).

Scrivendo il denominatore in forma fattorizzata:
$$D(s) = (s + p_1)(s + p_2)\dots(s + p_n) = s^n + a_{n-1} s^{n-1} + \dots + a_0$$
dove:
$$a_{n-1} = \sum_{i=1}^n p_i = \sum_{i=1}^n \frac{1}{C_i R_i^\circ}$$
- $C_i$ è l'$i$-esimo condensatore del circuito.
- $R_i^\circ$ è la resistenza che vede il condensatore $C_i$ quando tutti gli altri condensatori sono **cortocircuitati** (valutati a centro banda).

Se $p_1$ è il polo a frequenza più grande ($p_1 \gg p_2, \dots, p_n$), possiamo dire che:
$$a_{n-1} \simeq p_1 = 2\pi f_L \implies f_L = \frac{1}{2\pi} \sum_{i=1}^n \frac{1}{C_i R_i^\circ}$$
In pratica stiamo facendo una **sovrastima** di $f_L$ (che garantisce che oltre quella frequenza il circuito lavori sicuramente in centro banda).

### Calcolo di $f_L$ per il Common Source
Condensatori esterni: $C_G$, $C_D$, $C_S$.
1. **Calcolo $R_G^\circ$ (per $C_G$):** $C_D$ e $C_S$ cortocircuitati. Il generatore di test $V_T$ al posto di $C_G$ vede $R_i$ verso massa da un lato e $R_1 \parallel R_2$ verso massa dall'altro:
   $$R_G^\circ = R_i + R_1 \parallel R_2$$
2. **Calcolo $R_D^\circ$ (per $C_D$):** $C_G$ e $C_S$ cortocircuitati, $v_i = 0 \implies v_{GS} = 0 \implies g_m v_{GS} = 0$ (c.a.). $V_T$ al posto di $C_D$ vede $R_L$ da un lato e $R_D \parallel r_o$ dall'altro:
   $$R_D^\circ = R_L + (R_D \parallel r_o) \simeq R_L + R_D \quad (\text{se } R_D \ll r_o)$$
3. **Calcolo $R_S^\circ$ (per $C_S$):** $C_G$ e $C_D$ cortocircuitati, $v_i = 0 \implies v_G = 0$. Trascurando $r_o$ perché grande, per il discorso del transconduttore il generatore $g_m (v_G - v_S) = -g_m v_S$ equivale a una resistenza $\frac{1}{g_m}$ verso massa:
   $$R_S^\circ = R_S \parallel \frac{1}{g_m} \simeq \frac{1}{g_m}$$

Pertanto:
$$f_L = \frac{1}{2\pi} \left[ \frac{1}{C_G (R_1 \parallel R_2 + R_i)} + \frac{1}{C_D (R_L + R_D)} + \frac{g_m}{C_S} \right]$$
*(Esempio numerico negli appunti: con $C_G = 1\,\mu\text{F}$, $R_1 \parallel R_2 \approx (30 \parallel 66)\,\text{k}\Omega$, termine di $C_D \approx 0$, $g_m / C_S = 2\,\text{mS} / 10\,\mu\text{F} = 200\,\text{rad/s} \implies f_L \approx \frac{245\,\text{rad/s}}{2\pi} \simeq 40\,\text{Hz}$. Nel grafico `.AC DEC 100 1 100k`, il guadagno sale fino a $26\,\text{dB}$ con frequenza di taglio a $40\,\text{Hz}$.)*

### Calcolo di $f_L$ per il Common Drain
Condensatori esterni: $C_G$, $C_S$.
1. **Calcolo $R_G^\circ$:**
   $$R_G^\circ = R_1 \parallel R_2 + R_i$$
2. **Calcolo $R_S^\circ$:** $C_G$ cortocircuitato, $v_i = 0 \implies v_G = 0$. Il generatore $g_m(v_G - v_S) = -g_m v_S$ equivale a $\frac{1}{g_m}$ verso massa. $V_T$ al posto di $C_S$ vede $R_L$ da un lato e $R_S \parallel \frac{1}{g_m}$ dall'altro:
   $$R_S^\circ = R_L + \left( R_S \parallel \frac{1}{g_m} \right) \simeq R_L + \frac{1}{g_m} \simeq R_L \quad (\text{poiché } R_L \gg R_S \gg \frac{1}{g_m})$$

### Calcolo di $f_L$ per il Common Gate
Condensatori esterni: $C_G$, $C_D$, $C_S$.
1. **Calcolo $R_G^\circ$:** $C_S, C_D$ cortocircuitati. $V_T$ al posto di $C_G$ vede:
   $$R_G^\circ = R_1 \parallel R_2$$
2. **Calcolo $R_D^\circ$:** $v_G = 0$ e $v_S = 0$ (messi a massa), quindi $g_m(v_G - v_S) = 0$ (c.a.) e $r_o$ è in parallelo a $R_D$:
   $$R_D^\circ = R_D + R_L$$
3. **Calcolo $R_S^\circ$:** $R_L$ e $R_D$ sono trascurabili per il generatore pilotato; per il discorso del transconduttore si vede $\frac{1}{g_m}$ in parallelo a $R_S$:
   $$R_S^\circ = R_i + \left( R_S \parallel \frac{1}{g_m} \right)$$

---

## 8. Stima della Frequenza di Taglio Superiore ($f_H$) — Metodo delle Costanti di Tempo a Circuito Aperto

Discorso duale a $f_L$: vogliamo stimare $f_H$ in modo tale che $|F_H(j\omega)| \simeq 1$ per $\omega \ll \omega_H$.
$$F_H(s) = \frac{b_m s^m + b_{m-1} s^{m-1} + \dots + 1}{a_n s^n + a_{n-1} s^{n-1} + \dots + a_1 s + 1} \quad \text{con } n \gg m$$
Scrivendo il denominatore:
$$D(s) = \left(\frac{s}{p_1} + 1\right)\left(\frac{s}{p_2} + 1\right)\dots\left(\frac{s}{p_n} + 1\right) \implies a_1 = \frac{1}{p_1} + \frac{1}{p_2} + \dots + \frac{1}{p_n}$$
Se $\exists \, p_1 \ll p_2, \dots, p_n \implies \frac{1}{p_1} \gg \frac{1}{p_2}, \dots, \frac{1}{p_n} \implies a_1 \simeq \frac{1}{p_1} \implies p_1 \simeq \frac{1}{a_1}$.

Per il teorema delle costanti di tempo a circuito aperto:
$$a_1 = \sum_{i=1}^n R_i^\infty C_i$$
dove:
- $C_i$ è l'$i$-esimo condensatore parassita del circuito.
- $R_i^\infty$ è la resistenza che vede il condensatore $C_i$ quando tutti gli altri condensatori parassiti sono a **circuito aperto (c.a.)** (e i condensatori esterni di accoppiamento/bypass sono cortocircuitati, valutati a centro banda).

Pertanto:
$$f_H = \frac{1}{2\pi} \frac{1}{\sum_{i=1}^n R_i^\infty C_i}$$
*(Nota: questa formula fornisce una **sottostima** di $f_H$, garantendo che fino a quella frequenza il circuito lavori sicuramente in centro banda.)*

### Calcolo di $f_H$ per il Common Source
Capacità parassite del MOSFET: $C_{gs}$, $C_{gd}$, $C_{db}$. ($C_{sb}$ non si considera perché nel CS il source è connesso a massa, quindi $C_{sb}$ è cortocircuitata a massa).
1. **Calcolo $R_{gs}^\infty$ (per $C_{gs}$):** $C_{gd}$ e $C_{db}$ aperti. $V_T$ tra $G$ e massa vede $R_i \parallel R_1 \parallel R_2$:
   $$R_{gs}^\infty = R_i \parallel R_1 \parallel R_2 \simeq R_i$$
2. **Calcolo $R_{db}^\infty$ (per $C_{db}$):** $C_{gs}$ e $C_{gd}$ aperti. $v_{gs} = 0 \implies g_m v_{gs} = 0$ (c.a.). $V_T$ tra $D$ e massa vede:
   $$R_{db}^\infty = r_o \parallel R_L \parallel R_D \simeq R_D \parallel R_L \quad (\text{poiché } r_o \gg R_D \parallel R_L)$$
3. **Calcolo $R_{gd}^\infty$ (per $C_{gd}$):** $C_{gs}$ e $C_{db}$ aperti. Sia $R_A = R_i \parallel R_1 \parallel R_2$ e $R_B = r_o \parallel R_L \parallel R_D$.
   Applicando $V_T$ tra $D$ ($+$) e $G$ ($-$) con corrente $i_T$ uscente dal $+$ verso $D$:
   - $v_{gs} = -i_T R_A$
   - $i_{R_B} = \frac{v_{R_B}}{R_B} = \frac{V_T + v_{gs}}{R_B} = \frac{V_T - i_T R_A}{R_B}$
   - $i_T = g_m v_{gs} + i_{R_B} = -g_m i_T R_A + \frac{V_T - i_T R_A}{R_B}$
   - $i_T (R_B + g_m R_A R_B + R_A) = V_T$
   Quindi:
   $$R_{gd}^\infty = R_A + R_B + g_m R_A R_B = R_i + (R_L \parallel R_D) + g_m R_i (R_L \parallel R_D)$$
   *(dove $g_m (R_L \parallel R_D)$ è il guadagno).*

Pertanto:
$$f_H = \frac{1}{2\pi} \frac{1}{C_{gs} R_i + C_{db} (R_D \parallel R_L) + C_{gd} \left[ R_i + R_L \parallel R_D + g_m R_i (R_L \parallel R_D) \right]}$$

### Teorema di Miller ed Effetto Miller
Il **Teorema di Miller** afferma che, data una rete in cui si identificano due nodi $A$ e $B$ tra i quali è collegata un'ammettenza $Y$ e si conosce il guadagno $K = \frac{v_B}{v_A}$, possiamo ridurre la rete ad una equivalente in cui l'ammettenza viene divisa tra i due nodi verso massa:
- Sul nodo $A$ verso massa: $Y(1 - K)$
- Sul nodo $B$ verso massa: $Y\left(1 - \frac{1}{K}\right)$

Applicandolo a $C_{gd}$ nel Common Source, dove $K = \frac{v_o}{v_G} = -g_m R_B = -g_m (R_D \parallel R_L)$:
- In ingresso ($C_1$): $C_{gs} + C_{gd}(1 + g_m R_B)$, con $R_1^\infty = R_i$.
- In uscita ($C_2$): $C_{db} + C_{gd}\left(1 + \frac{1}{g_m R_B}\right)$, con $R_2^\infty = R_B = R_L \parallel R_D$.

$$f_H = \frac{1}{2\pi} \frac{1}{R_i \left[ C_{gs} + C_{gd}(1 + g_m (R_L \parallel R_D)) \right] + (R_L \parallel R_D) \left[ C_{db} + C_{gd}\left(1 + \frac{1}{g_m (R_L \parallel R_D)}\right) \right]}$$

Questo fenomeno prende il nome di **effetto Miller**: quando si ha una capacità connessa a cavallo tra due nodi con guadagno invertente, è come se questa capacità fosse riportata al nodo d'ingresso moltiplicata per il guadagno $(1 + |K|)$. Se il guadagno è particolarmente alto, $C_{gd}$ può diventare il contributo dominante, superando pure $C_{gs}$.

### Calcolo di $f_H$ per il Common Drain
Nel Common Drain:
- $C_{gd}$ è tra $G$ e $D$ (massa AC), quindi è in parallelo a $R_1 \parallel R_2$ verso massa.
- $C_{sb}$ è tra $S$ e massa, in parallelo a $R_S \parallel R_L$.
- $C_{gs}$ è a cavallo tra $G$ e $S$.

1. **Calcolo $R_{gd}^\infty$:**
   $$R_{gd}^\infty = R_i \parallel R_1 \parallel R_2 \simeq R_i$$
2. **Calcolo $R_{sb}^\infty$:** Per il discorso del transconduttore ($v_G = 0 \implies$ resistenza $\frac{1}{g_m}$ verso massa):
   $$R_{sb}^\infty = \frac{1}{g_m} \parallel R_S \parallel R_L \simeq \frac{1}{g_m}$$
3. **Calcolo $R_{gs}^\infty$:** Con $R_A = R_i \parallel R_1 \parallel R_2 \approx R_i$ e $R_B = R_S \parallel R_L$, applicando $V_T$ tra $G$ ($+$) e $S$ ($-$):
   - $i_T + i_{R_B} = g_m V_T$, dove $i_{R_B} = \frac{i_T R_A - V_T}{R_B}$
   - $i_T \left(1 + \frac{R_A}{R_B}\right) = V_T \left(g_m + \frac{1}{R_B}\right)$
   $$R_{gs}^\infty = \frac{1 + \frac{R_A}{R_B}}{g_m + \frac{1}{R_B}} = \frac{R_A + R_B}{1 + g_m R_B} = \frac{R_i + R_S \parallel R_L}{1 + g_m (R_S \parallel R_L)} \simeq \frac{R_S \parallel R_L}{g_m (R_S \parallel R_L)} = \frac{1}{g_m}$$

Pertanto:
$$f_H = \frac{1}{2\pi} \frac{1}{C_{gd} R_i + \frac{1}{g_m} (C_{sb} + C_{gs})}$$
A differenza del Common Source, qui non abbiamo resistenze grandi moltiplicate per il guadagno (niente effetto Miller su $C_{gs}$ perché il guadagno è $\simeq +1$): pertanto **il Common Drain è molto più veloce**.

### Calcolo di $f_H$ per il Common Gate
Nel Common Gate (trascurando $r_o$):
- In ingresso (tra $S$ e massa): $C_1 = C_{sb} + C_{gs}$ in parallelo a $R_i \parallel R_S$.
- In uscita (tra $D$ e massa): $C_2 = C_{db} + C_{gd}$ in parallelo a $R_D \parallel R_L$.

1. **Calcolo $R_1^\infty$ (per $C_1$):** Per il discorso del transconduttore:
   $$R_1^\infty = R_i \parallel R_S \parallel \frac{1}{g_m} \simeq \frac{1}{g_m}$$
2. **Calcolo $R_2^\infty$ (per $C_2$):** $v_S = 0 \implies g_m v_S = 0$ (c.a.):
   $$R_2^\infty = R_D \parallel R_L$$

Pertanto:
$$f_H = \frac{1}{2\pi} \frac{1}{C_1 \frac{1}{g_m} + C_2 (R_D \parallel R_L)}$$
dove $C_2 (R_D \parallel R_L)$ è il **contributo dominante** (poiché $\frac{1}{g_m} \ll R_D \parallel R_L$).
