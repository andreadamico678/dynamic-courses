# Document 1: Tabella Essenziale delle Trasformate di Laplace

TABELLA ESSENZIALE DELLE TRASFORMATE DI LAPLACE

| $f(t)$                              | $F(s)$                                                |                |
| :---------------------------------- | :---------------------------------------------------- | :------------- |
| $f(t) = 1$                          | $F(s) = \frac{1}{s}$                                  | $(s > 0)$      |
| $f(t) = e^{\alpha t}$               | $F(s) = \frac{1}{s - \alpha}$                         | $(s > \alpha)$ |
| $f(t) = \sin \omega t$              | $F(s) = \frac{\omega}{s^2 + \omega^2}$                | $(s > 0)$      |
| $f(t) = \cos \omega t$              | $F(s) = \frac{s}{s^2 + \omega^2}$                     | $(s > 0)$      |
| $f(t) = \sinh \omega t$             | $F(s) = \frac{\omega}{s^2 - \omega^2}$                | $(s > \omega)$ |
| $f(t) = \cosh \omega t$             | $F(s) = \frac{s}{s^2 - \omega^2}$                     | $(s > \omega)$ |
| $f(t) = e^{\alpha t} \sin \omega t$ | $F(s) = \frac{\omega}{(s - \alpha)^2 + \omega^2}$     | $(s > \alpha)$ |
| $f(t) = e^{\alpha t} \cos \omega t$ | $F(s) = \frac{s - \alpha}{(s - \alpha)^2 + \omega^2}$ | $(s > \alpha)$ |
| $f(t) = t^n$                        | $F(s) = \frac{n!}{s^{n+1}}$                           | $(s > 0)$      |
| $f(t) = t^n e^{\alpha t}$           | $F(s) = \frac{n!}{(s - \alpha)^{n+1}}$                | $(s > \alpha)$ |
| $f(t) = t \sin \omega t$            | $F(s) = \frac{2s\omega}{(s^2 + \omega^2)^2}$          | $(s > 0)$      |
| $f(t) = t \cos \omega t$            | $F(s) = \frac{s^2 - \omega^2}{(s^2 + \omega^2)^2}$    | $(s > 0)$      |

---

# Document 2: Tabella delle antitrasformate di Laplace di alcune funzioni notevoli

Tabella delle antitrasformate di Laplace di alcune funzioni notevoli.

| N°  |              $F(s)$               |                 $f(t)$                 | N°  |                         $F(s)$                         |                                                              $f(t)$                                                               |
| :-: | :-------------------------------: | :------------------------------------: | :-: | :----------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------: |
|  1  |                $1$                |     $\delta(t)$ (Impulso di Dirac)     | 11  |              $\frac{a}{(s+a)\cdot(s+b)}$               |                                           $\frac{a}{a-b}e^{-at} + \frac{b}{b-a}e^{-bt}$                                           |
|  2  |           $\frac{1}{s}$           |         $1$ (gradino unitario)         | 12  |           $\frac{1}{s\cdot(s+a)\cdot(s+b)}$            |                         $\frac{1}{a\cdot b}\left(1 - \frac{b}{b-a}e^{-at} + \frac{a}{b-a}e^{-bt}\right)$                          |
|  3  |          $\frac{k}{s^2}$          |    $k\cdot t$ (rampa + coeff. ang.)    | 13  |            $\frac{\omega}{s^2 + \omega^2}$             |                                                    $\text{sen}\,\omega\cdot t$                                                    |
|  4  |          $\frac{1}{s^n}$          |       $\frac{1}{(n-1)!}t^{n-1}$        | 14  |         $\frac{2\omega t}{(s^2 + \omega^2)^2}$         |                                                     $t\,\text{sen}\,\omega t$                                                     |
|  5  |          $\frac{1}{s+a}$          |        $e^{-at}$ (esponenziale)        | 15  |      $\frac{s^2 - \omega^2}{(s^2 + \omega^2)^2}$       |                                                          $t\cos\omega t$                                                          |
|  6  |        $\frac{1}{(s+a)^2}$        |              $t e^{-at}$               | 16  |               $\frac{s}{s^2 + \omega^2}$               |                                                        $\cos\omega\cdot t$                                                        |
|  7  |        $\frac{1}{(s+a)^n}$        | $\frac{1}{(n-1)!}t^{n-1}\cdot e^{-at}$ | 17  |       $\frac{\omega^2}{s\cdot(s^2 + \omega^2)}$        |                                                      $1 - \cos\omega\cdot t$                                                      |
|  8  |      $\frac{1}{s\cdot(s+a)}$      |     $\frac{1}{a}\cdot(1-e^{-at})$      | 18  |          $\frac{\omega}{(s+a)^2 + \omega^2}$           |                                              $e^{-at}\cdot\text{sen}\,\omega\cdot t$                                              |
|  9  | $\frac{1}{s\cdot(\tau\cdot s+1)}$ |  $\left(1-e^{-\frac{t}{\tau}}\right)$  | 19  |            $\frac{s+a}{(s+a)^2 + \omega^2}$            |                                                  $e^{-at}\cdot\cos\omega\cdot t$                                                  |
| 10  |    $\frac{1}{(s+a)\cdot(s+b)}$    | $\frac{1}{b-a}\cdot(e^{-at}-e^{-bt})$  | 20  | $\frac{\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2}$ | $\frac{\omega_n}{\sqrt{1-\xi^2}}e^{-\xi\omega_n t}\cdot\sin\left(\omega_n t\cdot\sqrt{1-\xi^2}\right)$<br>(oscillatorio smorzato) |

---

# Document 3: La Trasformata di Laplace

## La Trasformata di Laplace

### Introduzione

Per descrivere l’evoluzione di un sistema in regime transitorio, ossia durante il passaggio delle uscite da un regime stazionario ad un altro, è necessario ricorrere ad un modello più generale rispetto al modello statico, detto modello matematico dinamico. Tale modello è costituito da una o più equazioni differenziali che legano non solo le variabili incognite di uscita (effetti) con quelle note di ingresso (cause), ma anche le loro derivate rispetto al tempo.

Ad esempio un sistema S.I.S.O. lineare tempo-invariante con ingresso $x$ e uscita $y$ può essere descritto nella forma:

$$a_n \frac{\text{d}^n y(t)}{\text{d}t^n} + a_{n-1} \frac{\text{d}^{n-1} y(t)}{\text{d}t^{n-1}} + \dots + a_1 \frac{\text{d}y(t)}{\text{d}t} + a_0 y(t) = b_m \frac{\text{d}^m x(t)}{\text{d}t^m} + b_{m-1} \frac{\text{d}^{m-1} x(t)}{\text{d}t^{m-1}} + \dots + b_1 \frac{\text{d}x(t)}{\text{d}t} + b_0 x(t)$$

o, con notazione più compatta

$$\sum_{i=0}^n a_i \text{D}^i y(t) = \sum_{i=0}^m b_i \text{D}^i x(t)$$

È quindi indispensabile conoscere le proprietà ed i procedimenti di soluzione delle equazioni differenziali (lineari a coefficienti costanti) al fine di determinare l’uscita $y(t)$ di un sistema dinamico in risposta ad un dato segnale di ingresso $x(t)$.

Oltre ai metodi classici derivati dall'analisi matematica, per risolvere una equazione differenziale lineare a coefficienti costanti, quale quella descritta precedentemente, si può utilizzare l’operatore di Trasformazione secondo Laplace.

Si tratta di un procedimento che presenta numerosi vantaggi rispetto alle tecniche classiche dell’analisi. In particolare, esso trasforma equazioni integro-differenziali in equazioni algebriche, di più semplice risoluzione.

La trasformata di Laplace è una trasformazione funzionale. Tale trasformazione stabilisce una corrispondenza biunivoca tra funzioni oggetto (funzioni del tempo) e funzioni immagine:

$$f(t): [0, +\infty[\to \mathbb{C} \quad \implies \quad F(s): \mathbb{C}\to\mathbb{C}$$

così da associare a funzioni del tempo $f(t)$, in generale a valori complessi, funzioni complesse $F(s)$ della variabile complessa $s$.

In tal modo ad un problema “oggetto” definito nel dominio del tempo, spesso di difficile soluzione, viene associato un problema “immagine”, definito nel dominio della variabile complessa $s$, più semplice da risolvere.

Dalla soluzione immagine si può quindi ricavare la soluzione oggetto con l'operazione di anti-trasformazione o trasformazione inversa.

---

Vale il seguente schema a blocchi:

```
+--------------------+               +--------------------+
|  PROBLEMA OGGETTO  | ------------> |    SOLUZIONE       |
|                    |               |    DEL PROBLEMA    |
+--------------------+               |      OGGETTO       |
          |                          +--------------------+
          | trasformazione                     ^
          | funzionale                         | trasformazione
          | \mathcal{L}                        | inversa \mathcal{L}^{-1}
          v                                    |
+--------------------+               +--------------------+
|  PROBLEMA IMMAGINE | ------------> |    SOLUZIONE       |
|                    |               |    DEL PROBLEMA    |
+--------------------+               |      IMMAGINE      |
                                     +--------------------+
```

---

### Definizione

Si consideri ora la generica funzione $f(t)$:

- definita per $t\in[0, +\infty[$
- generalmente continua in $[0, +\infty[$
- assolutamente integrabile in ogni intervallo $[0, T]$:
  $$\int_0^T |f(t)|\text{d}t < +\infty \quad \forall T > 0$$

Sia inoltre $s = \sigma + j\omega$ una variabile complessa e si consideri il seguente integrale di Laplace:

$$\int_0^{+\infty} e^{-st} f(t)\text{d}t = \lim_{T\to +\infty} \int_0^T e^{-st} f(t)\text{d}t$$

Questo integrale può convergere o divergere.
Possono verificarsi i seguenti casi:
a. l’integrale converge $\forall s\in\mathbb{C}$
b. l’integrale converge $\forall s\in A$, con $A\subset\mathbb{C}$
c. l’integrale non converge in alcun punto $s\in\mathbb{C}$

Nei primi due casi possiamo definire una nuova funzione:
$$F: A\subset\mathbb{C}\to\mathbb{C}$$
che $\forall s\in A$ è definita come:
$$F(s) = \int_0^{+\infty} e^{-st} f(t)\text{d}t \in\mathbb{C}$$

La funzione $F$ si dice **trasformata di Laplace** della funzione $f(t)$.
Tale trasformata si indica anche con:
$$F(s) = \mathcal{L}\{f(t)\}$$

---

### Condizioni sufficienti per l’esistenza della Trasformata di Laplace

Le condizioni sufficienti per l'esistenza della trasformata di Laplace $F(s)$ sono elencate di seguito e sono soddisfatte da quasi tutte le funzioni $f(t)$ che vengono analizzate nella pratica di Teoria dei Sistemi e di Controlli Automatici.

**Funzione “causale”**:
$$f(t) = \begin{cases} \text{qualsiasi} & \text{per } 0 \le t < +\infty \\ 0 & \text{per } t < 0 \end{cases}$$

È molto facile verificare che somme e prodotti di segnali causali sono ancora dei segnali causali.
Tale condizione è necessaria per la biunivocità della trasformazione, cioè perché si possa ricavare $f(t)$ con l'operazione inversa:
$$f(t) = \mathcal{L}^{-1}\{F(s)\}$$
Essa può essere facilmente ottenuta con un'opportuna scelta dell'origine dell'asse dei tempi, ossia effettuando eventualmente una traslazione dell'asse verticale.

**Funzione Regolare, o continua a tratti**:
Un segnale causale si dice “regolare” se, preso un qualsiasi intervallo limitato della retta reale, in esso il segnale presenta un numero finito di discontinuità di $1^\circ$ specie, ossia un numero finito di punti in ciascuno dei quali esistono finiti il limite sinistro e il limite destro di $f$ ma sono diversi;
$$\forall [0, T] \quad f(t) \text{ ha un numero finito di discontinuità di prima specie}$$

**Funzione limitata al finito**:
$$\exists M\in\mathbb{R}^+ \text{ tale che } \forall t_0\in\mathbb{R}^+: \quad |f(t)| < M \quad \text{con } 0 \le t \le t_0$$

**Funzione di ordine esponenziale all'infinito**:
$$\exists M\in\mathbb{R}^+ \quad \exists \sigma\in\mathbb{R} \quad \exists t_0\in\mathbb{R}^+ \quad \text{tale che} \quad |f(t)| < M \cdot e^{\sigma t} \quad \text{con } t \ge t_0 \text{ e } t_0 \text{ finito}$$

Per i segnali causali di ordine esponenziale, si può definire un “ordine” specifico: si tratta dell’estremo inferiore dei valori reali $\sigma$ che soddisfano la condizione prima scritta per questo tipo di segnali. Si è soliti indicare tale ordine con il simbolo $\sigma_f$.

**N.B.** Quando consideriamo una qualsiasi funzione reale $f(x)$ e diciamo che si tratta di un segnale $f(t)$, in definitiva intendiamo dire che consideriamo quella funzione che è nulla prima di 0 e che coincide con $f(x)$ per $x>0$.

Questo comporta una conseguenza importante: consideriamo ad esempio la funzione $\cos(t)$, che in $t=0$ vale 1; questa funzione, considerata nel campo reale, ossia per $t$ che va da $-\infty$ a $+\infty$, è continua in $t=0$; al contrario, il corrispondente segnale, in $t=0^-$ vale 0 mentre in $t=0^+$ vale 1, per cui presenta in $t=0$ una discontinuità. Diverso è il caso, per esempio, del segnale $\sin(t)$, il quale, invece, vale comunque 0 in $t=0$ per cui è continuo in tale punto.

---

### Teorema del Dominio di Convergenza

Si è visto che l’integrale di Laplace ha un dominio di convergenza $A$, in cui esso converge e in cui la trasformata di Laplace è quindi definita.

Si può dimostrare che la trasformata di Laplace $F(s)$ esiste per tutti i valori di $s$ tali che:
$$\text{Re}\{s\} > \sigma_c$$
ovvero il dominio di convergenza $A$ è dato da un semipiano che coincide con la parte del piano complesso posta alla destra della retta verticale individuata da $\sigma_c$, detta **ascissa di convergenza**.

Evidentemente nel caso particolare $\sigma_c = -\infty$ si ha $A \equiv \mathbb{C}$ e la Trasformata di Laplace $F(s)$ è definita in tutto il piano complesso, mentre per $\sigma_c = +\infty$ si ha $A \equiv \emptyset$ e la trasformata di Laplace $F(s)$ non è definita.

Nel seguito ignoriamo il problema dell’individuazione dell’ascissa di convergenza degli integrali di Laplace considerati, dando per scontato che essi vengono analizzati sempre all’interno del rispettivo dominio di definizione.

---

### SEGNALI CANONICI

Tipicamente in Teoria dei Sistemi nei Controlli Automatici per testare un sistema dinamico si utilizzano dei segnali detti **canonici** o di saggio, utilizzati come funzioni elementari in combinazione delle quali è scomposto il generico ingresso.

Infatti, assumendo che il sistema sia lineare, il **Principio di Sovrapposizione degli Effetti** permette di studiare separatamente l’effetto di tali segnali. Inoltre l’ipotesi di linearità assegna che l’uscita del sistema si componga unicamente dei modi elementari e dei modi dell’ingresso, come si vedrà nell’analisi di stabilità dei sistemi lineari stazionari, pertanto le caratteristiche dinamiche dell’uscita di un sistema sono analoghe in corrispondenza di diversi ingressi, a meno dei modi introdotti da questi ultimi.

I segnali canonici sono elencati di seguito.

**Gradino, o Scalino Unitario, o Segnale di Haevyside.**
Il più comune segnale canonico è il gradino o scalino unitario, che modella la brusca variazione di un segnale, dovuta ad esempio alla chiusura di un interruttore o all’accensione di un motore elettrico.
Esso è dunque un segnale discontinuo.
$$1(t) = \begin{cases} 0 & \text{se } t < 0 \\ 1 & \text{se } t \ge 0 \end{cases}$$
_(Placeholder: Grafico cartesiano di una funzione a gradino unitario che vale 0 per t < 0 e 1 per t >= 0)_

**Rampa Unitaria**
Un ulteriore segnale canonico piuttosto comune è la funzione rampa unitaria, che modella l’aumento costante di un segnale. Un esempio tipico si ha negli altoforni per la lavorazione dei metalli, in cui la temperatura aumenta in modo simile all’andamento di una rampa.
$$r(t) = \begin{cases} 0 & \text{se } t < 0 \\ t & \text{se } t \ge 0 \end{cases}$$
_(Placeholder: Grafico cartesiano di una funzione rampa lineare crescente per t >= 0 e nulla per t < 0)_

**Parabola Unitaria**
Un altro segnale di saggio è la funzione rampa parabolica unitaria, che modella l’aumento continuo di un segnale.
$$p(t) = \begin{cases} 0 & \text{se } t < 0 \\ \frac{t^2}{2} & \text{se } t \ge 0 \end{cases}$$
_(Placeholder: Grafico cartesiano di una parabola crescente per t >= 0 e nulla per t < 0)_

**Funzione sinusoidale**
Un ulteriore segnale di saggio è la funzione sinusoidale, che modella l’oscillazione continua di un segnale ed è comunemente usata per testare la risposta di reti elettriche e sistemi di controllo audio e video al variare della frequenza ed ampiezza dei segnali in ingresso:
$$x(t) = \begin{cases} 0 & \text{se } t < 0 \\ \sin\omega t & \text{se } t \ge 0 \end{cases} = \sin\omega t \cdot 1(t)$$
_(Placeholder: Grafico di un'onda sinusoidale che parte dall'origine per t >= 0)_

**Funzione cosinusoidale**
Di analogo uso è la funzione cosinusoidale.
$$x(t) = \begin{cases} 0 & \text{se } t < 0 \\ \cos\omega t & \text{se } t \ge 0 \end{cases} = \cos\omega t \cdot 1(t)$$
_(Placeholder: Grafico di un'onda cosinusoidale che parte da 1 per t = 0)_

**Funzione impulso di ampiezza finita**
Importante è poi la funzione impulso di ampiezza finita, $p_\Delta(t)$, data dalla combinazione di due gradini, che sottende un’area unitaria:
$$p_\Delta(t) = \begin{cases} 0 & \text{se } t < 0; t > \Delta \\ \frac{1}{\Delta} & \text{se } 0 \le t \le \Delta \end{cases}$$
Si osservi che qualsiasi sia la durata $\Delta$ della funzione impulso di ampiezza finita essa ha sempre area unitaria, ossia vale la relazione:
$$\int_{-\infty}^{+\infty} p_\Delta(t)\text{d}t = 1$$
_(Placeholder: Grafico di un impulso rettangolare di altezza 1/Delta e base Delta)_

---

### Impulso di Dirac

Il segnale Impulso di Dirac è un segnale ideale che approssima un impulso di area unitaria e si estingue in un tempo infinitesimo. Esso modella fenomeni istantanei come fulmini o urti improvvisi.
$$\delta(t) = \lim_{\Delta\to 0} p_\Delta(t)$$
_(Placeholder: Grafico dell'impulso di Dirac rappresentato da una freccia verticale all'istante t=0)_

Valgono le seguenti proprietà, alcune delle quali sono “intuitive”:

1. $\int_{-\infty}^{+\infty} \delta(t)\text{d}t = 1$
2. $\int_{-\infty}^{+\infty} f(t)\cdot\delta(t)\text{d}t = f(0)$
3. $\delta(t) = \frac{\text{d}1(t)}{\text{d}t}$; \quad $3'. \, 1(t) = \int_0^t \delta(\tau)\text{d}\tau$
4. $1(t) = \frac{\text{d}r(t)}{\text{d}t}$; \quad $4'. \, r(t) = \int_0^t 1(\tau)\text{d}\tau$
5. $r(t) = \frac{\text{d}p(t)}{\text{d}t}$; \quad $5'. \, p(t) = \int_0^t r(\tau)\text{d}\tau$
6. $\int_\alpha^\beta f(t)\delta(t-a)\text{d}t = \begin{cases} f(a) & \text{se } a\in[\alpha, \beta] \\ 0 & \text{se } a\notin[\alpha, \beta] \end{cases}$

In particolare, osservando la proprietà 3, è evidente che in essa l’operatore di derivata indica la derivata generalizzata, poiché l’impulso di Dirac è discontinuo tra $0^-$ e $0^+$ e in 0 esso assume valore infinito.
Quindi l’impulso di Dirac è in realtà una distribuzione, non una funzione vera e propria.

---

### TRASFORMATE NOTEVOLI

Riportiamo di seguito le trasformate di funzioni notevoli. Esse si possono ricavare applicando la definizione di integrale di Laplace, come è indicato nel caso del gradino unitario.

**Trasformata della funzione gradino unitario**
$$f(t) = 1(t) = \begin{cases} 1 & \text{per } t \ge 0 \\ 0 & \text{per } t < 0 \end{cases} \quad \to \quad F(s) = \frac{1}{s}$$
Infatti dalla definizione di trasformata si ha:
$$F(s) = \mathcal{L}\{1(s)\} = \int_0^{+\infty} e^{-st}\text{d}t = \lim_{T\to +\infty} \int_0^T e^{-st}\text{d}t = \lim_{T\to +\infty} \left[-\frac{1}{s}e^{-st}\right]_0^T = \lim_{T\to +\infty} \left[-\frac{1}{s}(e^{-sT}-1)\right] = \frac{1}{s} - \frac{1}{s}\lim_{T\to +\infty} e^{-sT}$$
e poiché $\lim_{T\to +\infty} e^{-sT} = 0 \quad \text{se Re}\{s\} > 0$
risulta:
$$F(s) = \frac{1}{s} \quad \text{con } \sigma_c = 0$$

**Trasformata dell’Impulso di Dirac**
$$f(t) = \delta(t) \quad \to \quad F(s) = 1$$
Infatti dalla definizione di trasformata e applicando la proprietà 2, si ha:
$$F(s) = \Delta(s) = \int_0^{+\infty} \delta(t)e^{-st}\text{d}t = \int_{-\infty}^{+\infty} \delta(t)e^{-st}\text{d}t = \left[e^{-st}\right]_{t=0} = 1$$

**Trasformata della funzione rampa unitaria**
$$f(t) = r(t) = t\,1(t) \quad \to \quad F(s) = \frac{1}{s^2}$$

**Trasformata della funzione rampa parabolica**
$$f(t) = p(t) = 1/2\, t^2 \, 1(t) \quad \to \quad F(s) = \frac{1}{s^3}$$

---

**Trasformata della funzione esponenziale ($a\in\mathbb{C}$)**
$$f(t) = e^{-at} 1(t) \quad \to \quad F(s) = \frac{1}{s + a}$$
Infatti dalla definizione di trasformata si ha:
$$F(s) = \int_0^{+\infty} e^{-at}\cdot 1(t) e^{-st}\text{d}t = \lim_{T\to +\infty} \int_0^T e^{-(s+a)t}\text{d}t = \lim_{T\to +\infty} \left[-\frac{1}{s+a}e^{-(s+a)t}\right]_0^T = \lim_{T\to +\infty} \left[-\frac{1}{s+a}(e^{-(s+a)T}-1)\right] = \frac{1}{s+a} - \frac{1}{s+a}\lim_{T\to +\infty} e^{-(s+a)T}$$
e poiché $\lim_{T\to +\infty} e^{-(s+a)T} = 0 \quad \text{se Re}\{s\} > -\text{Re}\{a\}$
risulta:
$$F(s) = \frac{1}{s+a} \quad \text{con } \sigma_c = -\text{Re}\{a\}$$

**Trasformata delle funzioni sinusoidali**
$$\begin{aligned} f(t) &= [\sin(\omega t)] 1(t) \quad \to \quad F(s) = \frac{\omega}{s^2 + \omega^2} \\ f(t) &= [\cos(\omega t)] 1(t) \quad \to \quad F(s) = \frac{s}{s^2 + \omega^2} \end{aligned}$$
Per la trasformazione si sfruttano le formule di Eulero, rappresentando le funzioni sinusoidali come somme di esponenziali complessi. Infatti per le formule di Eulero si ha:
$$\sin\omega t = \frac{e^{j\omega t} - e^{-j\omega t}}{2j}, \quad \cos\omega t = \frac{e^{j\omega t} + e^{-j\omega t}}{2}$$
quindi
$$\mathcal{L}\{\sin(\omega t)\} = \frac{1}{2j}\mathcal{L}\{e^{j\omega t}\} - \frac{1}{2j}\mathcal{L}\{e^{-j\omega t}\} = \frac{1}{2j}\frac{1}{s-j\omega} - \frac{1}{2j}\frac{1}{s+j\omega} = \frac{1}{2j}\frac{s+j\omega - s + j\omega}{s^2+\omega^2} = \frac{1}{2j}\frac{2j\omega}{s^2+\omega^2} = \frac{\omega}{s^2+\omega^2}$$

---

Analogamente si ha:
$$\mathcal{L}\{\cos(\omega t)\} = \frac{1}{2}\mathcal{L}\{e^{j\omega t}\} + \frac{1}{2}\mathcal{L}\{e^{-j\omega t}\} = \frac{1}{2}\frac{1}{s-j\omega} + \frac{1}{2}\frac{1}{s+j\omega} = \frac{1}{2}\frac{s+j\omega + s - j\omega}{s^2+\omega^2} = \frac{1}{2}\frac{2s}{s^2+\omega^2} = \frac{s}{s^2+\omega^2}$$

---

### PROPRIETÀ E REGOLE DI TRASFORMAZIONE

Per la Trasformata di Laplace possiamo formulare le seguenti proprietà:

**Coniugazione**
Vale la seguente relazione:
$$F(s^*) = F^*(s)$$
dove il simbolo $*$ indica l'operazione di coniugazione di numeri complessi: si ricordi che $F(s)$ è una funzione a valori complessi.

**Proprietà di linearità**
La combinazione lineare tramite i coefficienti complessi $a$ e $b$ di due funzioni $f_1(t)$ ed $f_2(t)$, aventi trasformate $F_1(s)$ ed $F_2(s)$, ha come trasformata la stessa combinazione lineare delle funzioni $F_1(s)$ ed $F_2(s)$:
$$f(t) = a\,f_1(t) + b\,f_2(t) \quad \to \quad F(s) = a\,F_1(s) + b\,F_2(s)$$
Infatti l’integrale è un operatore lineare.

**Teorema della traslazione nel tempo**
Data una funzione $f(t)$ con trasformata $F(s)$, la funzione $f(t)$ ritardata nel tempo di $\tau$ secondi ha la seguente trasformata:
$$g(t) = f(t - \tau) \quad \to \quad G(s) = e^{-\tau s} F(s)$$
quindi l’operatore $e^{-\tau s}$ modella un ritardo puro nel dominio della frequenza complessa $s$.
_(Placeholder: Grafici a blocchi temporali che mostrano la funzione f(t) traslata di t_0)_

Esempio: Si abbia una funzione a gradino unitario che inizia all'istante $t = t_0$; dato che la trasformata del gradino unitario (non traslato) è pari ad $1/s$, quella a gradino traslato è pari a:
$$\frac{e^{-t_0 s}}{s}$$

Questo ultimo teorema è utile per ricavare le espressioni della trasformata di alcune funzioni particolari, prendiamo ad esempio in considerazione la seguente funzione $f(t)$ di tipo impulsivo.
La funzione impulsiva $f(t)$ può essere scritta:
$$f(t) = u(t) - u(t - t_0)$$
La trasformata di Laplace della funzione impulsiva è data da:
$$\mathcal{L}[f(t)] = \mathcal{L}[u(t)] - \mathcal{L}[u(t - t_0)] = \frac{1}{s} - \frac{1}{s}e^{-t_0 s} = \frac{1 - e^{-st}}{s}$$
_(Placeholder: Grafici di un impulso rettangolare delimitato tra 0 e t_0 e delle funzioni gradino componenti)_

---

**Teorema della traslazione complessa**
Data una funzione $f(t)$ con trasformata $F(s)$ e considerato $a\in\mathbb{C}$, si ha:
$$g(t) = e^{-at} f(t) \quad \to \quad G(s) = F(s+a)$$
Si noti che la trasformata notevole della funzione esponenziale vista nel paragrafo precedente è un caso particolare di questo teorema, quando si considera $f(t)=1(t)$.
Altri casi particolari sono i seguenti:
$$\begin{aligned} g(t) = e^{-at} \sin(\omega t) &\quad \to \quad G(s) = \frac{\omega}{(s+a)^2 + \omega^2} \\ g(t) = e^{-at} \cos(\omega t) &\quad \to \quad G(s) = \frac{(s+a)}{(s+a)^2 + \omega^2} \end{aligned}$$

**Teorema del cambiamento di scala**
Data una funzione $f(t)$ con trasformata $F(s)$, la funzione da essa ottenuta cambiando la scala dei tempi di una quantità $a\in\mathbb{C}$ ha la seguente trasformata:
$$g(t) = f(t/a) \quad \to \quad G(s) = a\,F(a\cdot s)$$

**Teorema della moltiplicazione per $t^n$**
$$g(t) = t\,f(t) \quad \to \quad G(s) = -\frac{\text{d}F(s)}{\text{d}s}$$
$$\dots$$
$$g(t) = t^n f(t) \quad \to \quad G(s) = (-1)^n \frac{\text{d}^{(n)}[F(s)]}{\text{d}s^n}$$

Casi particolari:
I) Trasformata della potenza: $g(t) = t^n 1(t)$
$$G(s) = \frac{n!}{s^{n+1}}$$
Per esempio:
rampa $g(t) = t\,1(t) = r(t)$:
$$G(s) = \frac{1}{s^2}$$
parabola $g(t) = t^2 1(t) = 2\,p(t)$:
$$G(s) = \frac{2}{s^3}$$

---

II) $g(t) = t^n (e^{-at})$:
$$G(s) = \frac{n!}{(s+a)^{n+1}}$$

**Teorema della trasformata della derivata**
Sia $f(t)$ una funzione definita e derivabile per $t\ge 0$; se esiste la trasformata $F(s)$ di $f(t)$, allora esiste la trasformata della sua derivata prima, che vale:
$$\mathcal{L}\{f^{(1)}(t)\} = sF(s) - f(0)$$
Generalizzando per le derivate successive, con un procedimento di iterazione si ottiene:
$$\begin{aligned} \mathcal{L}\{f^{(2)}(t)\} &= s^2 F(s) - s\,f(0) - f^{(1)}(0) \\ \mathcal{L}\{f^{(3)}(t)\} &= s^3 F(s) - s^2 f(0) - s\,f^{(1)}(0) - f^{(2)}(0) \\ \mathcal{L}\{f^{(n)}(t)\} &= s^n F(s) - s^{n-1} f(0) - s^{n-2} f^{(1)}(0) - \dots - s \, f^{(n-2)}(0) - f^{(n-1)}(0) \end{aligned}$$
Per esempio:
$$\delta(t) = \frac{\text{d}1(t)}{\text{d}t} \quad \to \quad \mathcal{L}\{\delta(t)\} = s\cdot\frac{1}{s} - 0 = 1$$
Si nota che la condizione iniziale si calcola sempre come $f(0^-)$, anche se la $f(t)$ è discontinua in 0, come nel caso del gradino. Infatti le condizioni iniziali sono considerate sempre prima dell’applicazione dell’ingresso.

**Teorema della trasformata dell'integrale**
Se $f(t)$ ha trasformata $F(s)$, allora vale la regola:
$$i(t) = \int_0^t f(\tau)\text{d}\tau \quad \to \quad I(s) = \frac{F(s)}{s}$$
Per esempio:
$$r(t) = \int_0^t 1(\tau)\text{d}\tau \quad \to \quad \mathcal{L}\{r(t)\} = \frac{1}{s}\cdot\frac{1}{s} = \frac{1}{s^2}$$
$$p(t) = \int_0^t r(\tau)\text{d}\tau \quad \to \quad \mathcal{L}\{p(t)\} = \frac{1}{s}\cdot\frac{1}{s^2} = \frac{1}{s^3}$$

---

**Teorema della funzione periodica**
Sia $f(t)$ una funzione periodica di periodo $T$ a valori in $\mathbb{C}$.
Si consideri la funzione $f_T(t)$, ottenuta restringendo il dominio di definizione di $f(t)$ all'intervallo $[0, T]$:
$$f_T(t): [0, T]\to\mathbb{C}$$
Pertanto vale la seguente espressione:
$$f(t) = \sum_{k=0}^\infty f_T(t - kT) = f_T(t) + f_T(t-T) + f_T(t-2T) + \dots$$
Si ipotizzi che $f_T(t)$ sia trasformabile con trasformata $F_T(s)$. Allora si ha:
$$f(t) \quad \to \quad F(s) = F_T(s)\cdot(1 + e^{-Ts} + e^{-2Ts} + \dots) = F_T(s)\cdot\sum_{n=0}^{+\infty}(e^{-Ts})^n = \frac{F_T(s)}{1 - e^{-Ts}}$$
dove si è applicata la nota regola delle serie secondo cui:
$$\sum_{n=0}^{+\infty}(x)^n = \frac{1}{1-x}$$

**Prodotto di convoluzione**
Date due funzioni $f_1(t)$ ed $f_2(t)$, il prodotto di convoluzione tra loro è definito come segue, dove il simbolo $*$ indica il prodotto di convoluzione:
$$f(t) = f_1(t) * f_2(t) = \int_0^{+\infty} f_1(\tau) f_2(t - \tau)\text{d}\tau$$
Se $f_1(t)$ e $f_2(t)$ hanno trasformate $F_1(s)$ ed $F_2(s)$, vale la seguente regola:
$$f(t) \quad \to \quad F(s) = F_1(s) F_2(s)$$

---

### IMPULSI DI ORDINE SUPERIORE

Analogamente all’impulso di Dirac, si possono definire impulsi di ordine superiore, dove $\delta(t)$ è l’impulso di ordine uno.
In generale, l’impulso di ordine $n$-esimo vale:
$$\delta_n(t) = \frac{\text{d}\delta_{n-1}(t)}{\text{d}t} = \frac{\text{d}^{n-1}\delta_1(t)}{\text{d}t^{n-1}} = \frac{\text{d}^{n-1}\delta(t)}{\text{d}t^{n-1}} = \frac{\text{d}^n 1(t)}{\text{d}t^n}$$
e ha trasformata (che si ottiene facilmente applicando la proprietà di trasformazione della derivata di una funzione):
$$\mathcal{L}\{\delta_n(t)\} = \Delta_n(s) = s^{n-1}$$
Grazie agli impulsi è quindi possibile anti-trasformare i polinomi in $s$.

---

### TEOREMI DEL VALORE FINALE E DEL VALORE INIZIALE

**Teorema del valore finale**
Se $f(t)$ è trasformabile secondo Laplace con trasformata $F(s)$ ed è derivabile, e se esiste il limite per $t\to +\infty$ di $f(t)$, allora vale la seguente relazione:
$$\lim_{t\to +\infty} f(t) = \lim_{s\to 0} s\cdot F(s)$$
**NB:** Il teorema è applicabile solo se la $F(s)$ ha solo:

- poli con parte reale negativa, e
- poli nulli, cioè in $s=0$

**Teorema del valore iniziale**
Nell'ipotesi che esistano i seguenti limiti:
$$\lim_{t\to 0} f(t), \quad \lim_{s\to \infty} s\,F(s)$$
allora vale la seguente relazione:
$$\lim_{t\to 0} f(t) = \lim_{s\to \infty} s\,F(s)$$

**Esempio**
Sia data la funzione nel campo complesso:
$$F(s) = \frac{s}{s^2 + \omega^2}$$
Applichiamo il Teorema del Valore Iniziale:
$$f(0) = \lim_{s\to\infty} s\,F(s) = \lim_{s\to\infty} \frac{s^2}{s^2+\omega^2} = 1$$
Il teorema ci permette di calcolare il valore iniziale della derivata prima.
$$\mathcal{L}[\dot{f}(t)] = sF(s) - f(0) = s\frac{s}{s^2+\omega^2} - 1 = \frac{-\omega^2}{s^2+\omega^2}$$
da cui
$$\dot{f}(0) = \lim_{s\to\infty} s\mathcal{L}[\dot{f}(t)] = \lim_{s\to\infty} s\frac{-\omega^2}{s^2+\omega^2} = 0$$
Questi risultati sono perfettamente coerenti con il fatto (noto) che:
$$F(s) = \frac{s}{s^2+\omega^2} = \mathcal{L}[\cos(\omega t)]$$

---

### Esempi di Trasformate di Laplace di Segnali di Interesse in Automatica

**Treno di Impulsi**
Calcolare la trasformata di Laplace del seguente segnale:
_(Placeholder: Grafico di un treno di impulsi rettangolari periodico di periodo T=4 alternati tra ampiezza +1 e -1)_

La funzione $f(t)$ è periodica di periodo $T=4$. Quindi
$$F(s) = \frac{F_T(s)}{1 - e^{-Ts}} = \frac{F_4(s)}{1 - e^{-4s}}$$
dove
$$f_4(t): [0, T]\to\mathbb{R}$$
è la funzione seguente:
$$f_4(t) = 1(t) - 2\cdot 1(t-1) + 1(t-4)$$
_(Placeholder: Grafico del periodo base f_4(t) tra 0 e 4)_
con
$$F_4(s) = \frac{1}{s} - 2\frac{1}{s}e^{-s} + \frac{1}{s}e^{-4s} = \frac{1 - 2e^{-s} + e^{-4s}}{s}$$
da cui
$$F(s) = \frac{F_4(s)}{1 - e^{-4s}} = \frac{1 - 2e^{-s} + e^{-4s}}{s(1 - e^{-4s})}$$

---

**Dente di Sega**
Calcolare la trasformata di Laplace del seguente segnale a dente di sega:
_(Placeholder: Grafico di un segnale a dente di sega periodico di periodo T=1)_
_(Placeholder: Grafico del periodo base f_T(t) tra 0 e 1)_

La funzione $f(t)$ è periodica di periodo $T=1$. Quindi
$$F(s) = \frac{F_T(s)}{1 - e^{-Ts}} = \frac{F_1(s)}{1 - e^{-s}}$$
dove
$$f_1(t): [0, T]\to\mathbb{R}$$
è la funzione seguente:
$$f_1(t) = r(t) - r(t-1) - 1(t-1)$$
con
$$F_1(s) = \frac{1}{s^2} - \frac{1}{s^2}e^{-s} - \frac{1}{s}e^{-s} = \frac{1 - e^{-s} - se^{-s}}{s^2}$$
da cui
$$F(s) = \frac{F_1(s)}{1 - e^{-s}} = \frac{1 - e^{-s} - se^{-s}}{s^2(1 - e^{-s})}$$

---

**Raddrizzatore a singola Semionda**
Calcolare la trasformata di Laplace del seguente segnale ottenuto da un raddrizzatore a singola semionda:
_(Placeholder: Grafico di un segnale sinusoidale raddrizzato a singola semionda di periodo T)_
_(Placeholder: Grafico del periodo base f_T(t) tra 0 e T/2)_

La funzione $f(t)$ è periodica di periodo $T$. Quindi
$$F(s) = \frac{F_T(s)}{1 - e^{-Ts}}$$
dove
$$f_T(t): [0, T]\to\mathbb{R}$$
è la funzione seguente:
$$f_T(t) = \sin\omega t \cdot 1(t) + \sin\omega\left(t - \frac{T}{2}\right)\cdot 1\left(t - \frac{T}{2}\right), \quad \text{con } \omega = \frac{2\pi}{T}$$
e
$$F_T(s) = \frac{\omega}{s^2+\omega^2} + \frac{\omega}{s^2+\omega^2}e^{-\frac{T}{2}s} = \frac{\omega}{s^2+\omega^2}\left(1 + e^{-\frac{T}{2}s}\right)$$
da cui
$$F(s) = \frac{F_T(s)}{1 - e^{-Ts}} = \frac{\omega}{s^2+\omega^2}\frac{1 + e^{-\frac{T}{2}s}}{1 - e^{-Ts}}$$

---

**Raddrizzatore a Doppia Semionda**
Calcolare la trasformata di Laplace del seguente segnale ottenuto da un raddrizzatore a doppia semionda:
_(Placeholder: Grafico di un segnale sinusoidale raddrizzato a doppia semionda di periodo T)_
_(Placeholder: Grafico del periodo base f_T(t) tra 0 e T)_

La funzione $f(t)$ è periodica di periodo $T$. Quindi
$$F(s) = \frac{F_T(s)}{1 - e^{-Ts}}$$
dove
$$f_T(t): [0, T]\to\mathbb{R}$$
è la funzione seguente:
$$f_T(t) = \sin\omega' t \cdot 1(t) + \sin\omega'(t - T)\cdot 1(t - T), \quad \text{con } \omega' = \frac{2\pi}{2T} = \frac{\pi}{T}$$
e
$$F_T(s) = \frac{\omega'}{s^2+\omega'^2} + \frac{\omega'}{s^2+\omega'^2}e^{-Ts} = \frac{\omega'}{s^2+\omega'^2}(1 + e^{-Ts})$$
da cui
$$F(s) = \frac{F_T(s)}{1 - e^{-Ts}} = \frac{\omega'}{s^2+\omega'^2}\frac{1 + e^{-Ts}}{1 - e^{-Ts}}$$

---

## APPENDICI

### Appendix A: TABLE OF GENERAL PROPERTIES OF LAPLACE TRANSFORMS

$$F(s) = \int_0^{+\infty} e^{-st} F(t)\text{d}t$$

|         |                                                                                              $f(s)$                                                                                              |                                            $F(t)$                                             |
| :-----: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------: |
| **1.**  |                                                                                      $a f_1(s) + b f_2(s)$                                                                                       |                                     $a F_1(t) + b F_2(t)$                                     |
| **2.**  |                                                                                             $f(s/a)$                                                                                             |                                           $a F(at)$                                           |
| **3.**  |                                                                                             $f(s-a)$                                                                                             |                                         $e^{at} F(t)$                                         |
| **4.**  |                                                                                          $e^{-as} f(s)$                                                                                          |               $u(t-a) = \begin{cases} F(t-a) & t > a \\ 0 & t < a \end{cases}$                |
| **5.**  |                                                                                         $s f(s) - F(0)$                                                                                          |                                            $F'(t)$                                            |
| **6.**  |                                                                                   $s^2 f(s) - s F(0) - F'(0)$                                                                                    |                                           $F''(t)$                                            |
| **7.**  |                                                                 $s^n f(s) - s^{n-1} F(0) - s^{n-2} F'(0) - \dots - F^{(n-1)}(0)$                                                                 |                                         $F^{(n)}(t)$                                          |
| **8.**  |                                                                                             $f'(s)$                                                                                              |                                           $-t F(t)$                                           |
| **9.**  |                                                                                             $f''(s)$                                                                                             |                                          $t^2 F(t)$                                           |
| **10.** |                                                                                           $f^{(n)}(s)$                                                                                           |                                       $(-1)^n t^n F(t)$                                       |
| **11.** |                                                                                         $\frac{f(s)}{s}$                                                                                         |                                   $\int_0^t F(u)\text{d}u$                                    |
| **12.** |                                                                                        $\frac{f(s)}{s^n}$                                                                                        | $\int_0^t \dots \int_0^t F(u)\text{d}u^n = \int_0^t \frac{(t-u)^{n-1}}{(n-1)!} F(u)\text{d}u$ |
| **13.** |                                                                                           $f(s) g(s)$                                                                                            |                                $\int_0^t F(u) G(t-u)\text{d}u$                                |
| **14.** |                                                                                  $\int_s^\infty f(u)\text{d}u$                                                                                   |                                       $\frac{F(t)}{t}$                                        |
| **15.** |                                                                      $\frac{1}{1 - e^{-sT}} \int_0^T e^{-su} F(u)\text{d}u$                                                                      |                                        $F(t) = F(t+T)$                                        |
| **16.** |                                                                                  $\frac{f(\sqrt{s})}{\sqrt{s}}$                                                                                  |               $\frac{1}{\sqrt{\pi t}} \int_0^\infty e^{-u^2/4t} F(u)\text{d}u$                |
| **17.** |                                                                                       $\frac{1}{s} f(1/s)$                                                                                       |                         $\int_0^\infty J_0(2\sqrt{ut}) F(u)\text{d}u$                         |
| **18.** |                                                                                    $\frac{1}{s^{n+1}} f(1/s)$                                                                                    |                $t^{n/2} \int_0^\infty u^{-n/2} J_n(2\sqrt{ut}) F(u)\text{d}u$                 |
| **19.** |                                                                                   $\frac{f(s + 1/s)}{s^2 + 1}$                                                                                   |                       $\int_0^\infty J_0(2\sqrt{u(t-u)}) F(u)\text{d}u$                       |
| **20.** |                                                             $\frac{1}{2\sqrt{\pi}} \int_0^\infty u^{-3/2} e^{-s^2/4u} f(u)\text{d}u$                                                             |                                           $F(t^2)$                                            |
| **21.** |                                                                                    $\frac{f(\ln s)}{s\ln s}$                                                                                     |                     $\int_0^\infty t^u \frac{F(u)}{\Gamma(u+1)}\text{d}u$                     |
| **22.** | $\frac{P(s)}{Q(s)}$<br>$P(s) = \text{polynomial of degree less than } n$,<br>$Q(s) = (s-\alpha_1)(s-\alpha_2)\dots(s-\alpha_n)$<br>where $\alpha_1, \alpha_2, \dots, \alpha_n$ are all distinct. |                $\sum_{k=1}^n \frac{P(\alpha_k)}{Q'(\alpha_k)} e^{\alpha_k t}$                 |

---

### Appendix B: TABLE OF SPECIAL LAPLACE TRANSFORMS

|          |                                                  $f(s)$                                                  |                                                                                                          $F(t)$                                                                                                          |
| :------: | :------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|  **1.**  |                                              $\frac{1}{s}$                                               |                                                                                                           $1$                                                                                                            |
|  **2.**  |                                             $\frac{1}{s^2}$                                              |                                                                                                           $t$                                                                                                            |
|  **3.**  |                                 $\frac{1}{s^n} \quad n = 1, 2, 3, \dots$                                 |                                                                                          $\frac{t^{n-1}}{(n-1)!}, \quad 0! = 1$                                                                                          |
|  **4.**  |                                       $\frac{1}{s^n} \quad n > 0$                                        |                                                                                               $\frac{t^{n-1}}{\Gamma(n)}$                                                                                                |
|  **5.**  |                                            $\frac{1}{s - a}$                                             |                                                                                                         $e^{at}$                                                                                                         |
|  **6.**  |                              $\frac{1}{(s - a)^n} \quad n = 1, 2, 3, \dots$                              |                                                                                      $\frac{t^{n-1} e^{at}}{(n-1)!}, \quad 0! = 1$                                                                                       |
|  **7.**  |                                    $\frac{1}{(s - a)^n} \quad n > 0$                                     |                                                                                            $\frac{t^{n-1} e^{at}}{\Gamma(n)}$                                                                                            |
|  **8.**  |                                          $\frac{1}{s^2 + a^2}$                                           |                                                                                                   $\frac{\sin at}{a}$                                                                                                    |
|  **9.**  |                                          $\frac{s}{s^2 + a^2}$                                           |                                                                                                        $\cos at$                                                                                                         |
| **10.**  |                                       $\frac{1}{(s - b)^2 + a^2}$                                        |                                                                                                $\frac{e^{bt} \sin at}{a}$                                                                                                |
| **11.**  |                                     $\frac{s - b}{(s - b)^2 + a^2}$                                      |                                                                                                     $e^{bt} \cos at$                                                                                                     |
| **12.**  |                                          $\frac{1}{s^2 - a^2}$                                           |                                                                                                   $\frac{\sinh at}{a}$                                                                                                   |
| **13.**  |                                          $\frac{s}{s^2 - a^2}$                                           |                                                                                                        $\cosh at$                                                                                                        |
| **14.**  |                                       $\frac{1}{(s - b)^2 - a^2}$                                        |                                                                                               $\frac{e^{bt} \sinh at}{a}$                                                                                                |
| **15.**  |                                     $\frac{s - b}{(s - b)^2 - a^2}$                                      |                                                                                                    $e^{bt} \cosh at$                                                                                                     |
| **16.**  |                                $\frac{1}{(s - a)(s - b)} \quad a \neq b$                                 |                                                                                             $\frac{e^{bt} - e^{at}}{b - a}$                                                                                              |
| **17.**  |                                $\frac{s}{(s - a)(s - b)} \quad a \neq b$                                 |                                                                                           $\frac{b e^{bt} - a e^{at}}{b - a}$                                                                                            |
| **18.**  |                                        $\frac{1}{(s^2 + a^2)^2}$                                         |                                                                                           $\frac{\sin at - at \cos at}{2a^3}$                                                                                            |
| **19.**  |                                        $\frac{s}{(s^2 + a^2)^2}$                                         |                                                                                                  $\frac{t \sin at}{2a}$                                                                                                  |
| **20.**  |                                       $\frac{s^2}{(s^2 + a^2)^2}$                                        |                                                                                            $\frac{\sin at + at \cos at}{2a}$                                                                                             |
| **21.**  |                                       $\frac{s^3}{(s^2 + a^2)^2}$                                        |                                                                                            $\cos at - \frac{1}{2}at \sin at$                                                                                             |
| **22.**  |                                    $\frac{s^2 - a^2}{(s^2 + a^2)^2}$                                     |                                                                                                       $t \cos at$                                                                                                        |
| **23.**  |                                        $\frac{1}{(s^2 - a^2)^2}$                                         |                                                                                          $\frac{at \cosh at - \sinh at}{2a^3}$                                                                                           |
| **24.**  |                                        $\frac{s}{(s^2 - a^2)^2}$                                         |                                                                                                 $\frac{t \sinh at}{2a}$                                                                                                  |
| **25.**  |                                       $\frac{s^2}{(s^2 - a^2)^2}$                                        |                                                                                           $\frac{\sinh at + at \cosh at}{2a}$                                                                                            |
| **26.**  |                                       $\frac{s^3}{(s^2 - a^2)^2}$                                        |                                                                                           $\cosh at + \frac{1}{2}at \sinh at$                                                                                            |
| **27.**  |                                    $\frac{s^2 + a^2}{(s^2 - a^2)^2}$                                     |                                                                                                       $t \cosh at$                                                                                                       |
| **28.**  |                                        $\frac{1}{(s^2 + a^2)^3}$                                         |                                                                                     $\frac{(3 - a^2t^2)\sin at - 3at \cos at}{8a^5}$                                                                                     |
| **29.**  |                                        $\frac{s}{(s^2 + a^2)^3}$                                         |                                                                                         $\frac{t \sin at - at^2 \cos at}{8a^3}$                                                                                          |
| **30.**  |                                       $\frac{s^2}{(s^2 + a^2)^3}$                                        |                                                                                     $\frac{(1 + a^2t^2)\sin at - at \cos at}{8a^3}$                                                                                      |
| **31.**  |                                       $\frac{s^3}{(s^2 + a^2)^3}$                                        |                                                                                          $\frac{3t \sin at + at^2 \cos at}{8a}$                                                                                          |
| **32.**  |                                       $\frac{s^4}{(s^2 + a^2)^3}$                                        |                                                                                      $\frac{(3 - a^2t^2)\sin at + 5at \cos at}{8a}$                                                                                      |
| **33.**  |                                       $\frac{s^5}{(s^2 + a^2)^3}$                                        |                                                                                      $\frac{(8 - a^2t^2)\cos at - 7at \sin at}{8}$                                                                                       |
| **34.**  |                                    $\frac{3s^2 - a^2}{(s^2 + a^2)^3}$                                    |                                                                                                 $\frac{t^2 \sin at}{2a}$                                                                                                 |
| **35.**  |                                   $\frac{s^3 - 3a^2s}{(s^2 + a^2)^3}$                                    |                                                                                                 $\frac{1}{2}t^2 \cos at$                                                                                                 |
| **36.**  |                               $\frac{s^4 - 6a^2s^2 + a^4}{(s^2 + a^2)^4}$                                |                                                                                                 $\frac{1}{6}t^3 \cos at$                                                                                                 |
| **37.**  |                                    $\frac{s^3 - a^2s}{(s^2 + a^2)^4}$                                    |                                                                                                $\frac{t^3 \sin at}{24a}$                                                                                                 |
| **38.**  |                                        $\frac{1}{(s^2 - a^2)^3}$                                         |                                                                                    $\frac{(3 + a^2t^2)\sinh at - 3at \cosh at}{8a^5}$                                                                                    |
| **39.**  |                                        $\frac{s}{(s^2 - a^2)^3}$                                         |                                                                                        $\frac{at^2 \cosh at - t \sinh at}{8a^3}$                                                                                         |
| **40.**  |                                       $\frac{s^2}{(s^2 - a^2)^3}$                                        |                                                                                    $\frac{at \cosh at + (a^2t^2 - 1)\sinh at}{8a^3}$                                                                                     |
| **41.**  |                                       $\frac{s^3}{(s^2 - a^2)^3}$                                        |                                                                                         $\frac{3t \sinh at + at^2 \cosh at}{8a}$                                                                                         |
| **42.**  |                                       $\frac{s^4}{(s^2 - a^2)^3}$                                        |                                                                                     $\frac{(3 + a^2t^2)\sinh at + 5at \cosh at}{8a}$                                                                                     |
| **43.**  |                                       $\frac{s^5}{(s^2 - a^2)^3}$                                        |                                                                                     $\frac{(8 + a^2t^2)\cosh at + 7at \sinh at}{8}$                                                                                      |
| **44.**  |                                    $\frac{3s^2 + a^2}{(s^2 - a^2)^3}$                                    |                                                                                                $\frac{t^2 \sinh at}{2a}$                                                                                                 |
| **45.**  |                                   $\frac{s^3 + 3a^2s}{(s^2 - a^2)^3}$                                    |                                                                                                $\frac{1}{2}t^2 \cosh at$                                                                                                 |
| **46.**  |                               $\frac{s^4 + 6a^2s^2 + a^4}{(s^2 - a^2)^4}$                                |                                                                                                $\frac{1}{6}t^3 \cosh at$                                                                                                 |
| **47.**  |                                    $\frac{s^3 + a^2s}{(s^2 - a^2)^4}$                                    |                                                                                                $\frac{t^3 \sinh at}{24a}$                                                                                                |
| **48.**  |                                          $\frac{1}{s^3 + a^3}$                                           |                                                     $\frac{e^{at/2}}{3a^2} \left\{\sqrt{3}\sin\frac{\sqrt{3}at}{2} - \cos\frac{\sqrt{3}at}{2} + e^{-3at/2}\right\}$                                                      |
| **49.**  |                                          $\frac{s}{s^3 + a^3}$                                           |                                                      $\frac{e^{at/2}}{3a} \left\{\cos\frac{\sqrt{3}at}{2} + \sqrt{3}\sin\frac{\sqrt{3}at}{2} - e^{-3at/2}\right\}$                                                       |
| **50.**  |                                         $\frac{s^2}{s^3 + a^3}$                                          |                                                                          $\frac{1}{3} \left(e^{-at} + 2e^{at/2}\cos\frac{\sqrt{3}at}{2}\right)$                                                                          |
| **51.**  |                                          $\frac{1}{s^3 - a^3}$                                           |                                                     $\frac{e^{-at/2}}{3a^2} \left\{e^{3at/2} - \cos\frac{\sqrt{3}at}{2} - \sqrt{3}\sin\frac{\sqrt{3}at}{2}\right\}$                                                      |
| **52.**  |                                          $\frac{s}{s^3 - a^3}$                                           |                                                      $\frac{e^{-at/2}}{3a} \left\{\sqrt{3}\sin\frac{\sqrt{3}at}{2} - \cos\frac{\sqrt{3}at}{2} + e^{3at/2}\right\}$                                                       |
| **53.**  |                                         $\frac{s^2}{s^3 - a^3}$                                          |                                                                          $\frac{1}{3} \left(e^{at} + 2e^{-at/2}\cos\frac{\sqrt{3}at}{2}\right)$                                                                          |
| **54.**  |                                          $\frac{1}{s^4 + 4a^4}$                                          |                                                                                  $\frac{1}{4a^3}(\sin at \cosh at - \cos at \sinh at)$                                                                                   |
| **55.**  |                                          $\frac{s}{s^4 + 4a^4}$                                          |                                                                                             $\frac{\sin at \sinh at}{2a^2}$                                                                                              |
| **56.**  |                                         $\frac{s^2}{s^4 + 4a^4}$                                         |                                                                                   $\frac{1}{2a}(\sin at \cosh at + \cos at \sinh at)$                                                                                    |
| **57.**  |                                         $\frac{s^3}{s^4 + 4a^4}$                                         |                                                                                                    $\cos at \cosh at$                                                                                                    |
| **58.**  |                                          $\frac{1}{s^4 - a^4}$                                           |                                                                                           $\frac{1}{2a^3}(\sinh at - \sin at)$                                                                                           |
| **59.**  |                                          $\frac{s}{s^4 - a^4}$                                           |                                                                                           $\frac{1}{2a^2}(\cosh at - \cos at)$                                                                                           |
| **60.**  |                                         $\frac{s^2}{s^4 - a^4}$                                          |                                                                                            $\frac{1}{2a}(\sinh at + \sin at)$                                                                                            |
| **61.**  |                                         $\frac{s^3}{s^4 - a^4}$                                          |                                                                                            $\frac{1}{2}(\cosh at + \cos at)$                                                                                             |
| **62.**  |                                   $\frac{1}{\sqrt{s+a} + \sqrt{s+b}}$                                    |                                                                                     $\frac{e^{-bt} - e^{-at}}{2(b-a)\sqrt{\pi t^3}}$                                                                                     |
| **63.**  |                                         $\frac{1}{s\sqrt{s+a}}$                                          |                                                                                          $\frac{\text{erf}\sqrt{at}}{\sqrt{a}}$                                                                                          |
| **64.**  |                                        $\frac{1}{\sqrt{s}(s-a)}$                                         |                                                                                       $\frac{e^{at}\text{erf}\sqrt{at}}{\sqrt{a}}$                                                                                       |
| **65.**  |                                         $\frac{1}{\sqrt{s-a}+b}$                                         |                                                                    $e^{at}\left\{\frac{1}{\sqrt{\pi t}} - b\,e^{b^2t}\text{erfc}(b\sqrt{t})\right\}$                                                                     |
| **66.**  |                                        $\frac{1}{\sqrt{s^2+a^2}}$                                        |                                                                                                        $J_0(at)$                                                                                                         |
| **67.**  |                                        $\frac{1}{\sqrt{s^2-a^2}}$                                        |                                                                                                        $I_0(at)$                                                                                                         |
| **68.**  |                        $\frac{(\sqrt{s^2+a^2}-s)^n}{\sqrt{s^2+a^2}} \quad n > -1$                        |                                                                                                      $a^n J_n(at)$                                                                                                       |
| **69.**  |                       $\frac{(s - \sqrt{s^2-a^2})^n}{\sqrt{s^2-a^2}} \quad n > -1$                       |                                                                                                      $a^n I_n(at)$                                                                                                       |
| **70.**  |                             $\frac{e^{b(s-\sqrt{s^2+a^2})}}{\sqrt{s^2+a^2}}$                             |                                                                                                  $J_0(a\sqrt{t(t+2b)})$                                                                                                  |
| **71.**  |                              $\frac{e^{-b\sqrt{s^2+a^2}}}{\sqrt{s^2+a^2}}$                               |                                                                          $\begin{cases} J_0(a\sqrt{t^2-b^2}) & t > b \\ 0 & t < b \end{cases}$                                                                           |
| **72.**  |                                       $\frac{1}{(s^2+a^2)^{3/2}}$                                        |                                                                                                  $\frac{t J_1(at)}{a}$                                                                                                   |
| **73.**  |                                       $\frac{s}{(s^2+a^2)^{3/2}}$                                        |                                                                                                       $t J_0(at)$                                                                                                        |
| **74.**  |                                      $\frac{s^2}{(s^2+a^2)^{3/2}}$                                       |                                                                                                  $J_0(at) - at J_1(at)$                                                                                                  |
| **75.**  |                                       $\frac{1}{(s^2-a^2)^{3/2}}$                                        |                                                                                                  $\frac{t I_1(at)}{a}$                                                                                                   |
| **76.**  |                                       $\frac{s}{(s^2-a^2)^{3/2}}$                                        |                                                                                                       $t I_0(at)$                                                                                                        |
| **77.**  |                                      $\frac{s^2}{(s^2-a^2)^{3/2}}$                                       |                                                                                                  $I_0(at) + at I_1(at)$                                                                                                  |
| **78.**  |                            $\frac{1}{s(e^s-1)} = \frac{e^{-s}}{s(1-e^{-s})}$                             |                                                                                $F(t) = n, \quad n \le t < n+1, \quad n = 0, 1, 2, \dots$                                                                                 |
| **79.**  |                            $\frac{1}{s(e^s-r)} = \frac{e^{-s}}{s(1-re^{-s})}$                            |                                                                  $F(t) = \sum_{k=1}^{[t]} r^k \quad \text{where } [t] = \text{greatest integer} \le t$                                                                   |
| **80.**  |                         $\frac{e^s-1}{s(e^s-r)} = \frac{1-e^{-s}}{s(1-re^{-s})}$                         |                                                                               $F(t) = r^n, \quad n \le t < n+1, \quad n = 0, 1, 2, \dots$                                                                                |
| **81.**  |                                       $\frac{e^{-a/s}}{\sqrt{s}}$                                        |                                                                                          $\frac{\cos 2\sqrt{at}}{\sqrt{\pi t}}$                                                                                          |
| **82.**  |                                        $\frac{e^{-a/s}}{s^{3/2}}$                                        |                                                                                          $\frac{\sin 2\sqrt{at}}{\sqrt{\pi a}}$                                                                                          |
| **83.**  |                                 $\frac{e^{-a/s}}{s^{n+1}} \quad n > -1$                                  |                                                                                     $\left(\frac{t}{a}\right)^{n/2} J_n(2\sqrt{at})$                                                                                     |
| **84.**  |                                    $\frac{e^{-a\sqrt{s}}}{\sqrt{s}}$                                     |                                                                                            $\frac{e^{-a^2/4t}}{\sqrt{\pi t}}$                                                                                            |
| **85.**  |                                        $\frac{e^{-a\sqrt{s}}}{s}$                                        |                                                                                         $\frac{a}{2\sqrt{\pi t^3}} e^{-a^2/4t}$                                                                                          |
| **86.**  |                                      $\frac{1 - e^{-a\sqrt{s}}}{s}$                                      |                                                                                       $\text{erf}\left(\frac{a}{2\sqrt{t}}\right)$                                                                                       |
| **87.**  |                                        $\frac{e^{-a\sqrt{s}}}{s}$                                        |                                                                                      $\text{erfc}\left(\frac{a}{2\sqrt{t}}\right)$                                                                                       |
| **88.**  |                              $\frac{e^{-a\sqrt{s}}}{\sqrt{s}(\sqrt{s}+b)}$                               |                                                                          $e^{b(bt+a)} \text{erfc}\left(b\sqrt{t} + \frac{a}{2\sqrt{t}}\right)$                                                                           |
| **89.**  |                              $\frac{e^{-a/\sqrt{s}}}{s^{n+1}} \quad n > -1$                              |                                                              $\frac{1}{\sqrt{\pi t}\,a^{2n+1}} \int_0^\infty u^n e^{-u^2/4a^2} J_{2n}(2\sqrt{u})\text{d}u$                                                               |
| **90.**  |                                    $\ln\left(\frac{s+a}{s+b}\right)$                                     |                                                                                              $\frac{e^{-bt} - e^{-at}}{t}$                                                                                               |
| **91.**  |                                     $\frac{\ln[(s^2+a^2)/a^2]}{2s}$                                      |                                                                                                     $\text{Ci}(at)$                                                                                                      |
| **92.**  |                                         $\frac{\ln[(s+a)/a]}{s}$                                         |                                                                                                     $\text{Ei}(at)$                                                                                                      |
| **93.**  |           $-\frac{(\gamma + \ln s)}{s} \quad \gamma = \text{Euler's constant} = .5772156\dots$           |                                                                                                         $\ln t$                                                                                                          |
| **94.**  |                                $\ln\left(\frac{s^2+a^2}{s^2+b^2}\right)$                                 |                                                                                             $\frac{2(\cos at - \cos bt)}{t}$                                                                                             |
| **95.**  | $\frac{\pi^2}{6s} + \frac{(\gamma + \ln s)^2}{s} \quad \gamma = \text{Euler's constant} = .5772156\dots$ |                                                                                                        $\ln^2 t$                                                                                                         |
| **96.**  |                                            $\frac{\ln s}{s}$                                             |                                                                        $-(\ln t + \gamma) \quad \gamma = \text{Euler's constant} = .5772156\dots$                                                                        |
| **97.**  |                                           $\frac{\ln^2 s}{s}$                                            |                                                              $(\ln t + \gamma)^2 - \frac{1}{4}\pi^2 \quad \gamma = \text{Euler's constant} = .5772156\dots$                                                              |
| **98.**  |                      $\frac{\Gamma'(n+1) - \Gamma(n+1)\ln s}{s^{n+1}} \quad n > -1$                      |                                                                                                       $t^n \ln t$                                                                                                        |
| **99.**  |                                             $\tan^{-1}(a/s)$                                             |                                                                                                   $\frac{\sin at}{t}$                                                                                                    |
| **100.** |                                        $\frac{\tan^{-1}(a/s)}{s}$                                        |                                                                                                     $\text{Si}(at)$                                                                                                      |
| **101.** |                            $\frac{e^{a/s}}{\sqrt{s}}\text{erfc}(\sqrt{a/s})$                             |                                                                                          $\frac{e^{-2\sqrt{at}}}{\sqrt{\pi t}}$                                                                                          |
| **102.** |                                      $e^{s^2/a^2}\text{erfc}(s/2a)$                                      |                                                                                           $\frac{2a}{\sqrt{\pi}} e^{-a^2t^2}$                                                                                            |
| **103.** |                                $\frac{e^{s^2/4a^2}}{s}\text{erfc}(s/2a)$                                 |                                                                                                     $\text{erf}(at)$                                                                                                     |
| **104.** |                              $\frac{e^{as}\text{erfc}\sqrt{as}}{\sqrt{s}}$                               |                                                                                               $\frac{1}{\sqrt{\pi}(t+a)}$                                                                                                |
| **105.** |                                          $e^{as}\text{Ei}(as)$                                           |                                                                                                     $\frac{1}{t+a}$                                                                                                      |
| **106.** | $\frac{1}{a}\left[\cos as \left\{\frac{\pi}{2} - \text{Si}(as)\right\} - \sin as\,\text{Ci}(as)\right]$  |                                                                                                  $\frac{1}{t^2 + a^2}$                                                                                                   |
| **107.** |             $\sin as \left\{\frac{\pi}{2} - \text{Si}(as)\right\} + \cos as\,\text{Ci}(as)$              |                                                                                                  $\frac{t}{t^2 + a^2}$                                                                                                   |
| **108.** |        $\frac{\cos as \left\{\frac{\pi}{2} - \text{Si}(as)\right\} - \sin as\,\text{Ci}(as)}{s}$         |                                                                                                     $\tan^{-1}(t/a)$                                                                                                     |
| **109.** |        $\frac{\sin as \left\{\frac{\pi}{2} - \text{Si}(as)\right\} + \cos as\,\text{Ci}(as)}{s}$         |                                                                                     $\frac{1}{2}\ln\left(\frac{t^2+a^2}{a^2}\right)$                                                                                     |
| **110.** |                     $\left[\frac{\pi}{2} - \text{Si}(as)\right]^2 + \text{Ci}^2(as)$                     |                                                                                     $\frac{1}{t}\ln\left(\frac{t^2+a^2}{a^2}\right)$                                                                                     |
| **111.** |                                                   $0$                                                    |                                                                                                          $N(t)$                                                                                                          |
| **112.** |                                                   $1$                                                    |                                                                                                       $\delta(t)$                                                                                                        |
| **113.** |                                                $e^{-as}$                                                 |                                                                                                      $\delta(t-a)$                                                                                                       |
| **114.** |                                           $\frac{e^{-as}}{s}$                                            |                                                                                                         $u(t-a)$                                                                                                         |
| **115.** |                                       $\frac{\sinh sx}{s\sinh sa}$                                       |                                                         $\frac{x}{a} + \frac{2}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{n}\sin\frac{n\pi x}{a}\cos\frac{n\pi t}{a}$                                                         |
| **116.** |                                       $\frac{\sinh sx}{s\cosh sa}$                                       |                                                        $\frac{4}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{2n-1}\sin\frac{(2n-1)\pi x}{2a}\sin\frac{(2n-1)\pi t}{2a}$                                                         |
| **117.** |                                       $\frac{\cosh sx}{s\sinh sa}$                                       |                                                         $\frac{t}{a} + \frac{2}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{n}\cos\frac{n\pi x}{a}\sin\frac{n\pi t}{a}$                                                         |
| **118.** |                                       $\frac{\cosh sx}{s\cosh sa}$                                       |                                                      $1 + \frac{4}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{2n-1}\cos\frac{(2n-1)\pi x}{2a}\cos\frac{(2n-1)\pi t}{2a}$                                                       |
| **119.** |                                      $\frac{\sinh sx}{s^2\sinh sa}$                                      |                                                      $\frac{xt}{a} + \frac{2a}{\pi^2} \sum_{n=1}^\infty \frac{(-1)^n}{n^2}\sin\frac{n\pi x}{a}\sin\frac{n\pi t}{a}$                                                      |
| **120.** |                                      $\frac{\sinh sx}{s^2\cosh sa}$                                      |                                                  $xt + \frac{8a}{\pi^2} \sum_{n=1}^\infty \frac{(-1)^n}{(2n-1)^2}\sin\frac{(2n-1)\pi x}{2a}\cos\frac{(2n-1)\pi t}{2a}$                                                   |
| **121.** |                                      $\frac{\cosh sx}{s^2\sinh sa}$                                      |                                            $\frac{t^2}{2a} + \frac{2a}{\pi^2} \sum_{n=1}^\infty \frac{(-1)^n}{n^2}\cos\frac{n\pi x}{a}\left(1 - \cos\frac{n\pi t}{a}\right)$                                             |
| **122.** |                                      $\frac{\cosh sx}{s^2\cosh sa}$                                      |                                                  $tt + \frac{8a}{\pi^2} \sum_{n=1}^\infty \frac{(-1)^n}{(2n-1)^2}\cos\frac{(2n-1)\pi x}{2a}\sin\frac{(2n-1)\pi t}{2a}$                                                   |
| **123.** |                                      $\frac{\cosh sx}{s^3\cosh sa}$                                      |                                    $\frac{1}{2}(t^2 + x^2 - a^2) - \frac{16a^2}{\pi^3} \sum_{n=1}^\infty \frac{(-1)^n}{(2n-1)^3}\cos\frac{(2n-1)\pi x}{2a}\cos\frac{(2n-1)\pi t}{2a}$                                    |
| **124.** |                                $\frac{\sinh x\sqrt{s}}{\sinh a\sqrt{s}}$                                 |                                                                  $\frac{2\pi}{a^2} \sum_{n=1}^\infty (-1)^n n e^{-n^2\pi^2 t/a^2}\sin\frac{n\pi x}{a}$                                                                   |
| **125.** |                                $\frac{\cosh x\sqrt{s}}{\cosh a\sqrt{s}}$                                 |                                                          $\frac{\pi}{a^2} \sum_{n=1}^\infty (-1)^{n-1}(2n-1)e^{-(2n-1)^2\pi^2t/4a^2}\cos\frac{(2n-1)\pi x}{2a}$                                                          |
| **126.** |                            $\frac{\sinh x\sqrt{s}}{\sqrt{s}\cosh a\sqrt{s}}$                             |                                                               $\frac{2}{a} \sum_{n=1}^\infty (-1)^{n-1}e^{-(2n-1)^2\pi^2t/4a^2}\sin\frac{(2n-1)\pi x}{2a}$                                                               |
| **127.** |                            $\frac{\cosh x\sqrt{s}}{\sqrt{s}\sinh a\sqrt{s}}$                             |                                                               $\frac{1}{a} + \frac{2}{a} \sum_{n=1}^\infty (-1)^n e^{-n^2\pi^2 t/a^2}\cos\frac{n\pi x}{a}$                                                               |
| **128.** |                                $\frac{\sinh x\sqrt{s}}{s\sinh a\sqrt{s}}$                                |                                                         $\frac{x}{a} + \frac{2}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{n} e^{n^2\pi^2 t/a^2}\sin\frac{n\pi x}{a}$                                                          |
| **129.** |                                $\frac{\cosh x\sqrt{s}}{s\cosh a\sqrt{s}}$                                |                                                       $1 + \frac{4}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{2n-1} e^{-(2n-1)^2\pi^2t/4a^2}\cos\frac{(2n-1)\pi x}{2a}$                                                       |
| **130.** |                               $\frac{\sinh x\sqrt{s}}{s^2\sinh a\sqrt{s}}$                               |                                                  $\frac{xt}{a} + \frac{2a^2}{\pi^3} \sum_{n=1}^\infty \frac{(-1)^n}{n^3}(1 - e^{-n^2\pi^2 t/a^2})\sin\frac{n\pi x}{a}$                                                   |
| **131.** |                               $\frac{\cosh x\sqrt{s}}{s^2\cosh a\sqrt{s}}$                               |                                     $\frac{1}{2}(x^2 - a^2) + t - \frac{16a^2}{\pi^3} \sum_{n=1}^\infty \frac{(-1)^n}{(2n-1)^3} e^{-(2n-1)^2\pi^2 t/4a^2}\cos\frac{(2n-1)\pi x}{2a}$                                     |
| **132.** |                               $\frac{J_0(ix\sqrt{s})}{s J_0(ia\sqrt{s})}$                                |                $1 - 2 \sum_{n=1}^\infty \frac{e^{-\lambda_n^2 t/a^2} J_0(\lambda_n x / a)}{\lambda_n J_1(\lambda_n)}$<br>where $\lambda_1, \lambda_2, \dots$ are the positive roots of $J_0(\lambda) = 0$                |
| **133.** |                              $\frac{J_0(ix\sqrt{s})}{s^2 J_0(ia\sqrt{s})}$                               | $\frac{1}{4}(x^2 - a^2) + t + 2a^2 \sum_{n=1}^\infty \frac{e^{-\lambda_n^2 t/a^2} J_0(\lambda_n x / a)}{\lambda_n^3 J_1(\lambda_n)}$<br>where $\lambda_1, \lambda_2, \dots$ are the positive roots of $J_0(\lambda) = 0$ |
| **134.** |                              $\frac{1}{as^2}\tanh\left(\frac{as}{2}\right)$                              |                                                           Triangular wave function<br>_(Placeholder: Grafico di un'onda triangolare periodica di periodo 2a)_                                                            |
| **135.** |                               $\frac{1}{s}\tanh\left(\frac{as}{2}\right)$                                |                                                             Square wave function<br>_(Placeholder: Grafico di un'onda quadra periodica di ampiezza +1 e -1)_                                                             |
| **136.** |                        $\frac{\pi a}{a^2s^2+\pi^2}\coth\left(\frac{as}{2}\right)$                        |                                                      Rectified sine wave function<br>_(Placeholder: Grafico di un'onda sinusoidale raddrizzata a doppia semionda)_                                                       |
| **137.** |                               $\frac{\pi a}{(a^2s^2+\pi^2)(1 - e^{-as})}$                                |                                                   Half rectified sine wave function<br>_(Placeholder: Grafico di un'onda sinusoidale raddrizzata a singola semionda)_                                                    |
| **138.** |                             $\frac{1}{as^2} \frac{e^{-as}}{s(1 - e^{-as})}$                              |                                                                      Saw tooth wave function<br>_(Placeholder: Grafico di un'onda a dente di sega)_                                                                      |
| **139.** |                                           $\frac{e^{-as}}{s}$                                            |                                                                Heaviside's unit function $U(t-a)$<br>_(Placeholder: Grafico di un gradino traslato in a)_                                                                |
| **140.** |                                 $\frac{e^{-as}(1 - e^{-\epsilon s})}{s}$                                 |                                                                 Pulse function<br>_(Placeholder: Grafico di un impulso rettangolare di durata epsilon)_                                                                  |
| **141.** |                                        $\frac{1}{s(1 - e^{-as})}$                                        |                                                                      Step function<br>_(Placeholder: Grafico di una funzione a scalini periodica)_                                                                       |
| **142.** |                                $\frac{e^{-s} + e^{-2s}}{s(1 - e^{-s})^2}$                                |                                              $F'(t) = n^2, \quad n \le t < n+1, \quad n = 0, 1, 2, \dots$<br>_(Placeholder: Grafico di una funzione a gradini parabolici)_                                               |
| **143.** |                                   $\frac{1 - e^{-s}}{s(1 - re^{-s})}$                                    |                                              $F'(t) = r^n, \quad n \le t < n+1, \quad n = 0, 1, 2, \dots$<br>_(Placeholder: Grafico di una funzione a scalini geometrica)_                                               |
| **144.** |                               $\frac{\pi a (1 + e^{-as})}{a^2s^2 + \pi^2}$                               |                                        $F(t) = \begin{cases} \sin(\pi t/a) & 0 \le t \le a \\ 0 & t > a \end{cases}$<br>_(Placeholder: Grafico di un singolo arco di sinusoide)_                                         |

---

# Document 3 (Slides): La trasformata di Laplace (Carlo Famoso)

- Slide 1: **La trasformata di Laplace (Automatica - Teoria dei Sistemi)** - Carlo Famoso, DIEEI - Università di Catania, Anno Accademico 2025/2026.
- Slide 2: **Outline** - 1. La trasformata di Laplace, 2. Proprietà della Trasformata (Funzioni di ordine esponenziale), 3. Calcolo di alcune trasformate, 4. Altre proprietà, 5. Tabella delle trasformate, 6. Esercizi.
- Slide 3: Ritratto di **Pierre-Simon Laplace**, 1749-1827.
- Slide 4: **Definizione**: $f(t) \to \hat{f}(s) = \mathcal{L}\{f(t)\}(s) = \int_{0^-}^{+\infty} f(t)e^{-st}\text{d}t$. Utilità: Equazioni differenziali $\implies$ Equazioni algebriche. Analogia con il logaritmo.
- Slide 5: **Uso della trasformata di Laplace per risolvere ODE** - _(Placeholder: Schema a blocchi che mostra il percorso da Equazione Differenziale a Equazione Algebrica tramite Trasformata di Laplace, risoluzione con tecniche algebriche, e ritorno alla Risposta nel tempo tramite Anti-Trasformata)_
- Slide 6: **Proprietà della Trasformata (Tabella 1)** - Linearità, Cambio di scala, Traslazione in $s$, Traslazione in $t$.
- Slide 7-8: Dimostrazioni delle proprietà di linearità, cambio di scala e traslazione.
- Slide 9-11: **Funzioni di ordine esponenziale** e funzioni generalmente continue. Definizione di crescite limitate da $Me^{Nt}$.
- Slide 12: Teorema del limite per $s\to\infty$ della trasformata.
- Slide 13-14: **Calcolo della crescita polinomiale ed esponenziale** - Tabella 2 con funzioni Heaviside, $t$, $t^k$, $a^{bt}$.
- Slide 15-18: Derivazioni dettagliate delle trasformate per $u(t)$, $t$, $t^k$ e $a^{bt}$.
- Slide 19-21: **Trasformazione della derivata prima e $k$-esima**.
- Slide 22: **Trasformazione dell'integrale**.
- Slide 23-24: **Teoremi del valore iniziale e finale**.
- Slide 25: **Moltiplicazione per $t^n$ e divisione per $t$**.
- Slide 26: **Funzioni periodiche e convoluzione**.
- Slide 27-28: **Tabelle 3 e 4** riassuntive delle proprietà e trasformate elementari.
- Slide 29-30: **Esercizi sulle trasformate** di funzioni periodiche particolari ($|t|$, $|\sin(t)|$, $\sin(t)/t$, ecc.).
- Slide 31: Riferimenti bibliografici (Schiff, Graf, Spiegel).

---

# Document 4: Calcolo dell'Antitrasformata di Laplace

- Slide 1-3: **Introduzione all'antitrasformata** - Schema del passaggio dal dominio delle trasformate al dominio del tempo tramite $\mathcal{L}^{-1}$.
- Slide 4: **Corrispondenza biunivoca** dell'antitrasformata a meno di insiemi di misura nulla.
- Slide 5: **Strumenti per l'antitrasformata** - Teorema del valore iniziale, valore finale, sviluppo di Heaviside (per $F(s)$ razionale).
- Slide 6-9: **Teorema del valore iniziale e finale** con esempi applicativi.
- Slide 10-15: **Sviluppo di Heaviside con poli reali distinti** ed esempi numerici passo-passo.
- Slide 16-18: **Sviluppo di Heaviside con poli reali multipli** ed esempi applicativi.
- Slide 19-24: **Sviluppo di Heaviside con poli complessi coniugati** e completamento dei quadrati.
- Slide 25-27: **Grado relativo nullo ($m=n$)** e comparsa dell'impulso di Dirac nell'antitrasformata.
- Slide 28-29: Esempio completo di risoluzione di un'equazione differenziale con condizioni iniziali tramite Laplace.

---

# Document 5: Risoluzione di Equazioni Differenziali con il metodo della Trasformata di Laplace

- Pagina 1-3: **Procedura ed esempi** di risoluzione di ODE lineari del secondo ordine con termini forzanti (es. $4t$) e scomposizione in evoluzione forzata ed evoluzione libera.
- Pagina 4-6: Applicazione ai **sistemi di equazioni differenziali** mediante matrici e calcolo dei fratti semplici per le componenti vettoriali $x(t)$ e $y(t)$.

---

# Document 6 (Slides): Modellistica dei sistemi dinamici meccanici (Carlo Famoso)

- Slide 1-3: Presentazione del corso di Teoria dei Sistemi (Università di Catania) ed introduzione ai sistemi meccanici in traslazione.
- Slide 4: **Corpo puntiforme in traslazione** - Seconda legge di Newton $M\ddot{p}(t) = F(t) = \sum_i F_i(t)$.
- Slide 5: **Molla ideale** - Forza elastica $F(t) = K[p_+(t) - p_-(t)]$.
- Slide 6: **Smorzatore ideale** - Forza d'attrito $F(t) = \beta[\dot{p}_+(t) - \dot{p}_-(t)]$.
- Slide 7-8: **Equazioni del moto per sistemi in traslazione** con forze esterne e interne.
- Slide 9-10: **Rappresentazione in variabili di stato** (scelta di posizione e velocità come stati).
- Slide 11-17: Esempio completo di un sistema meccanico a due masse con molle e smorzatori, ricavazione delle matrici $A, B, C, D$.
- Slide 18-22: Sistemi meccanici con masse nulle (elementi degeneri) e derivazione dello stato ridotto.
- Slide 23-26: **Sistemi meccanici in rotazione** (momento d'inerzia $J$, molla torsionale $K$, smorzatore rotazionale $\beta$).
- Slide 27: Tabella di corrispondenza tra grandezze meccaniche di traslazione e rotazione.
- Slide 28-34: Esempi di sistemi in rotazione a più corpi.
- Slide 35-37: Modellistica del **pendolo inverso** (sistema non lineare).
- Slide 38: Vignetta umoristica finale sui sistemi dinamici.

---

# Document 7: Schemi circuitali nel dominio del tempo e di Laplace

_(Placeholder: Tabella riassuntiva che mostra le relazioni costitutive per resistore R, condensatore C e induttore L nel dominio del tempo e le rispettive impedenze/ammettenze nel dominio di Laplace s)_

---

# Document 8 (Slides): Soluzione tramite la matrice esponenziale

- Slide 1-3: Esempio numerico di un circuito RLC con calcolo della matrice $e^{At}$ tramite autovalori e autovettori complessi coniugati.
- Slide 4-6: Calcolo di $e^{At}$ tramite il **Teorema di Hamilton-Cayley** e la matrice di Vandermonde.

---

# Document 9: Antitrasformata di Laplace e procedimenti di antitrasformazione

- Pagina 1-3: Definizione generale dell'integrale di inversione di Bromwich-Fourier, proprietà di linearità, riscalamento, traslazione e ritardo. Analisi delle funzioni razionali fratte (improprie, proprie non strettamente, strettamente proprie).
- Pagina 4-5: Sviluppo in fratti semplici con poli distinti o multipli e residui associati.
- Pagina 6-11: **Metodo del minimo comune multiplo**, **Metodo della formula generale**, **Metodo del riporto successivo** e **Teorema dei Residui**.
- Pagina 12-19: Antitrasformazione di funzioni con **poli complessi e coniugati** (fratti semplici combinati reali) ed esempi dettagliati.
- Slide/Pagina 20-22: Relazione tra la posizione dei poli nel piano complesso e i **modi della risposta** (stabilità, convergenza, oscillazioni).
- Pagina 23-28: Ulteriori esempi di risoluzione di equazioni differenziali ordinarie e sistemi di ODE.

---

# Document 10 (Slides): Modellistica dei sistemi dinamici elettrici (Carlo Famoso)

- Slide 1-5: Elementi fondamentali delle reti elettriche (Resistore, Condensatore, Induttore, Generatorio ideali di tensione e corrente) e convenzioni degli utilizzatori/generatori.
- Slide 6-11: Procedura per la formulazione della rappresentazione in variabili di stato per reti elettriche (leggi di Kirchhoff, scelta delle tensioni sui condensatori e correnti sugli induttori).
- Slide 12-14: Reti con bipoli non lineari $Z$.
- Slide 15-18: Reti elettriche **degenerate** (es. induttori in serie o condensatori in parallelo) e riduzioni di stato.
- Slide 20-21: Analogie energetiche tra domini fisici (elettrico, meccanico traslante, meccanico rotante, termico).

---

# Document 11: Laplace Transform (Compendio teorico ed esercizi - Parte 1)

- Pagina 1-8: Introduzione formale alla trasformata di Laplace, condizioni sufficienti di esistenza (ordine esponenziale), dimostrazioni delle proprietà principali (linearità, cambiamento di scala, derivazione, integrazione) e formule per funzioni standard ($t^n$, $e^{at}$, $\sin at$, $\cos at$, $\sinh at$, $\cosh at$).
- Pagina 9-13: Esercizi svolti sull'uso della linearità e del teorema dello shifting per il calcolo di trasformate complesse.
- Pagina 14-17: Trasformata della derivata e moltiplicazione per $t^n$ ($t\sin at$, $t^2\sin t$, ecc.).
- Pagina 18-26: Divisione per $t$ (teorema dell'integrale nel dominio di Laplace) con applicazione della regola de L'Hôpital e valutazione di integrali definiti tramite Laplace.
- Pagina 27-31: Trasformata di funzioni **piecewise continuous** (a tratti) e **funzioni periodiche** con la formula generale $\frac{1}{1-e^{-sT}}\int_0^T e^{-st}f(t)\text{d}t$.
- Pagina 32-42: **Trasformata Inversa**, formule elementari, primo teorema dello shifting inverso, divisione per $s$, e decomposizione in fratti semplici (casi con poli semplici e multipli).
- Pagina 43-47: **Teoremi del Valore Iniziale e Finale** con dimostrazioni rigorose e verifiche su esempi numerici.
- Pagina 48-54: **Teorema della Convoluzione** e sue applicazioni al calcolo di antitrasformate complesse ($f(t)*g(t)$).
- Pagina 55-66: Risoluzione completa di equazioni differenziali lineari del primo e secondo ordine con il metodo della trasformata di Laplace e condizioni iniziali assegnate.

---

# Document 12: Esercizi di Simulazione e Rappresentazione di Stato in MATLAB

- Pagina 1: **Esercizio 1** - Rappresentazione di stato di un sistema del secondo ordine (massa-molla-smorzatore $m\ddot{x} + b\dot{x} + kx = F$). Codice MATLAB per la creazione del modello (`ss`), simulazione a gradino (`step`) e impulso (`impulse`).
- Pagina 2: **Esercizio 2** - Conversione e simulazione di un sistema del terzo ordine descritto da un'equazione differenziale generale.
- Pagina 3-4: **Esercizio 3** - Circuito RLC di terzo ordine, definizione degli stati (tensioni sui condensatori) e script MATLAB per l'analisi temporale.
- Pagina 5-6: **Esercizio 4** - Braccio robotico a due giunti (sistema meccanico del terzo ordine per giunto) con matrici $A, B, C, D$ multi-ingresso multi-uscita (MIMO).
- Pagina 7-11: Suggerimenti generali per l'uso di MATLAB nell'analisi dei sistemi dinamici (`lsim`, `subplot`, `eig`, salvataggio dei workspace).

---

# Document 13 (Slides): Introduzione ai Sistemi Dinamici (Carlo Famoso)

- Slide 1-4: Scopo del corso, definizione di **Modello Matematico**, sistemi orientati, ingressi e uscite.
- Slide 5-6: Sistemi ed esperimenti, motivazioni per l'uso della modellistica matematica anziché test fisici diretti.
- Slide 7-8: Processi, parametri, variabili (ingresso, uscita, stato) e leggi fisiche (es. Legge di Hooke).
- Slide 9-10: **Classificazione dei sistemi** (naturali/artificiali, aperti/chiusi, varianti/stazionari, continui/discreti, deterministici/stocastici, lineari/non lineari).

---

# Document 14 (Slides): Rappresentazioni Equivalenti dei Sistemi Dinamici Lineari

- Slide 1-3: Introduzione al cambio di coordinate nello spazio degli stati ($x = Tz \iff z = T^{-1}x$) e trasformazione delle matrici del sistema ($\hat{A} = T^{-1}AT$, $\hat{B} = T^{-1}B$, $\hat{C} = CT$, $\hat{D} = D$).
- Slide 4-6: Dimostrazioni manoscritte dettagliate delle formule di trasformazione dello stato e dell'uscita.
- Slide 7: Proprietà delle matrici simili (stesso polinomio caratteristico, stessi autovalori, invarianza dell'esponenziale di matrice coniugato).
- Slide 8: Conclusioni sull'invarianza delle proprietà strutturali indipendentemente dalla scelta delle coordinate di stato.

---

# Document 15: Appunti Manoscritti - Esponenziale di Matrice

- Pagina 1-2: **Definizione di matrice esponenziale** tramite serie di potenze $\exp(A) = e^A = \sum_{k=0}^{+\infty} \frac{A^k}{k!}$ e dipendenza temporale $e^{At}$.
- Pagina 3-5: **Proprietà della matrice esponenziale** ($e^0 = I$, $e^{At}e^{A\tau} = e^{A(t+\tau)}$, invertibilità $(e^{At})^{-1} = e^{-At}$) e richiami di algebra lineare (matrici trasposte, hermitiane, antisimmetriche).
- Pagina 6-8: Proprietà di derivazione ($\frac{\text{d}}{\text{d}t} e^{At} = A e^{At}$), composizione e invertibilità temporale.
- Pagina 9: Proprietà di commutatività ($e^{(A+B)t} = e^{At}e^{Bt} \iff AB = BA$).

---

# Document 16 (Slides): Analisi dei Sistemi Dinamici in Forma di Stato - Definizioni

- Slide 1-3: Funzione di transizione dello stato $\phi(t, t_0, x_0, u(\cdot))$ e funzione di risposta $\gamma(t, t_0, x_0, u(\cdot))$. Definizioni di movimento (moto) e traiettoria.
- Slide 4-5: Stato di equilibrio temporaneo e stazionario, rappresentazione grafica nel piano/spazio degli stati.
- Slide 6-9: Proprietà di stazionarietà (traslazione temporale) e linearità (principio di sovrapposizione degli effetti: scomposizione in moto libero e moto forzato, risposta libera e risposta forzata).
- Slide 10: Conseguenze della stazionarietà ($t_0=0$) e della linearità per l'osservabilità.

---

# Document 17 (Slides): Soluzione di Sistemi Lineari Stazionari

- Slide 1-4: Richiami sulla soluzione di equazioni differenziali scalari e andamento della funzione esponenziale naturale $e^{ax}$ per $a>0, a=0, a<0$.
- Slide 5-7: **Caso vettoriale omogeneo** $\dot{x}(t) = Ax(t)$ con soluzione $x(t) = e^{At}x_0$ e proprietà dell'esponenziale come matrice di transizione.
- Slide 8-9: Proprietà di composizione temporale della matrice di transizione dello stato.
- Slide 10-17: **Basi teoriche per il calcolo di $e^{At}$**: polinomio caratteristico, autovalori, **Teorema di Cayley-Hamilton**, polinomio minimo, calcolo dell'inversa tramite la matrice aggiunta e cofattori.
- Slide 18-36: **Procedimento analitico basato sul polinomio interpolante** (metodo di Lagrange-Sylvester) per matrici con autovalori distinti o multipli (matrice di Vandermonde e Vandermonde generalizzata con blocchi di derivate).
- Slide 37-39: Definizione dei **modi del sistema** (termini elementari $e^{\lambda_i t}$, $t^k e^{\lambda_i t}$, e forme reali con $\sin$ e $\cos$ tramite la formula di Eulero).
- Slide 40-44: Esempi numerici dettagliati di calcolo di $e^{At}$ per matrici $2\times 2$ con autovalori distinti e coincidenti.
- Slide 45-48: **Formula di Lagrange** per il caso non omogeneo ($\dot{x}(t) = Ax(t) + Bu(t)$) con scomposizione in moto libero e moto forzato.
- Slide 49-53: **Risposta impulsiva** del sistema $W(t) = Ce^{At}B$ e determinazione sperimentale tramite l'impulso di Dirac.
- Slide 54-58: Soluzione di sistemi a **tempo discreto** ($x(k+1) = Ax(k) + Bu(k)$), potenze di matrice $A^k$, modi discreti e funzione di risposta nel dominio dei campioni.
