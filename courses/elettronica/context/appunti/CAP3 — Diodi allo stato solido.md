# 3. Diodi allo stato solido

## Diodi a giunzione pn

Esistono vari tipi di diodi: diodi a giunzione pn, diodi Zener, diodi Schottky, etc.
Iniziamo ad introdurre il diodo che viene chiamato **“diodo a giunzione pn”**: esso connette due regioni, la regione di tipo “p” e la regione di tipo “n”.

La giunzione pn che collega le due regioni viene creata in sede di fabbricazione: si parte dal silicio di tipo n e, con opportuni passaggi, viene creata una “sacca” al suo interno di tipo p. Oppure, analogamente, si parte dal silicio di tipo p e si crea la sacca di tipo n al suo interno. A prescindere dal metodo di fabbricazione, l’importanza alla base del funzionamento di questo diodo sta nel fatto che le due aree “p” ed “n” siano opportunamente collegate.

> **[Diagramma: Struttura fisica del diodo planare]**
> Sezione trasversale di un wafer di silicio di tipo n (`n-type silicon wafer`, base rettangolare) al cui interno, nella parte superiore, è diffusa una sacca di silicio di tipo p (`p-type silicon`). Due contatti metallici superiori collegano rispettivamente la regione p e la regione n.

Supporremo che la concentrazione pn corrisponda ad un **parallelepipedo** con **concentrazioni uniformi** per cui si avrà:
- **la regione p drogata con un drogaggio uniforme con $N_A$ atomi accettori.** Effettuando un drogaggio con atomi accettori, dato che essi hanno meno elettroni del silicio, rimane un “buco” in cui potrebbero finire gli elettroni sotto eccitazione termica, questo porta alla formazione di lacune mobili che si formano quando un elettrone lascia il proprio legame per finire in una lacuna libera; pertanto in questo caso si ha una regione in cui la carica negativa è fissa e quella positiva è mobile.
- **la regione n drogata con un drogaggio uniforme con $N_D$ atomi donori.** Effettuando un drogaggio con atomi donori, dato che essi hanno più elettroni del silicio, uno di essi rimane libero di spostarsi e, sotto eccitazione termica, quando si rompono i legami covalenti, gli elettroni si spostano per le lacune, per cui si ha la carica negativa mobile mentre quella positiva è fissa.

Il punto di contatto delle due zone prende il nome di **giunzione metallurgica** (anche se in realtà non è una vera e propria giunzione perché non vengono collegati due diversi materiali, un tipo “p” e un tipo “n” ma una delle due regioni viene ottenuta drogando una sacca dell’altra regione; ad esempio, nel silicio di tipo “n” è possibile ottenere il silicio di tipo “p” mediante opportuno drogaggio).

> **[Diagramma: Modello a parallelepipedo della giunzione pn]**
> Un parallelepipedo diviso verticalmente al centro dalla giunzione metallurgica (`Metallurgical junction`):
> - Lato sinistro (`p`): terminale `Anode` (anodo) collegato a una regione tratteggiata di contatto. Concentrazioni: $p_p = N_A$, $n_p = \frac{n_i^2}{N_A}$.
> - Lato destro (`n`): terminale `Cathode` (catodo) collegato a una regione tratteggiata di contatto. Concentrazioni: $n_n = N_D$, $p_n = \frac{n_i^2}{N_D}$.

La **Regione p** viene anche detta **regione dell’anodo** mentre la **Regione n** viene detta **regione del catodo**.
Ai capi del semiconduttore vi sono due giunzioni per il collegamento del dispositivo: si tratta dell’**anodo** e del **catodo**. Il diodo viene rappresentato nei circuiti con il simbolo a fianco; la “freccia” indica il verso di percorrenza della corrente; vedremo infatti che **la corrente (alternata) può scorrere all’interno del dispositivo solo se ha un verso di percorrenza che va da anodo a catodo e viene invece bloccata se questa procede al contrario** (la “barretta” indica che la corrente non può passare da catodo ad anodo).

> **[Diagramma: Simbolo circuitale e package del diodo]**
> - Package fisico cilindrico con banda grigia/chiara sul lato del catodo (`K`) e corpo scuro sul lato dell'anodo (`A`).
> - Simbolo circuitale: triangolo con la punta rivolta verso destra (regione `p` / `Anodo`, terminale `A`) che preme contro una barretta verticale (regione `n` / `Catodo`, terminale `K`).

---

Il diodo può lavorare in **polarizzazione diretta** oppure in **polarizzazione inversa**:
- **Polarizzazione diretta:** Il diodo viene collocato in modo che la corrente al suo interno scorri dall’anodo al catodo e la tensione ai suoi capi abbia un valore positivo.
- **Polarizzazione inversa:** Il diodo viene collocato nel circuito in modo da “opporsi” alla corrente: in questa situazione la corrente che attraversa il diodo è nulla, infatti quest’ultimo non permette la circolazione di corrente dal catodo all’anodo. La tensione ai suoi capi sarà negativa.

> **[Diagramma: Circuiti di polarizzazione diretta e inversa]**
> - **Polarizzazione diretta** ("Vi è passaggio di corrente: la lampadina si accende"): Circuito chiuso a singola maglia con generatore di tensione DC a sinistra (polo `+` in alto, `-` in basso), diodo in alto orientato con anodo a sinistra e catodo a destra (concorde con la corrente $i$ che scorre in senso orario dal `+` verso il catodo), e una lampadina accesa (gialla) sul ramo destro.
> - **Polarizzazione inversa** ("Non vi è passaggio di corrente: la lampadina non si accende"): Circuito analogo con generatore DC a sinistra (`+` in alto), ma il diodo sul ramo superiore è invertito (catodo/barretta a sinistra, anodo/triangolo a destra). La corrente è $i = 0$ (freccia sbarrata) e la lampadina sul ramo destro è spenta (grigia).

---

## Elettrostatica del diodo pn

Vediamo di studiare l’elettrostatica del diodo pn, ovvero il suo **comportamento quando esso si trova in equilibrio elettrostatico**.
Si supponga di graficare come segue: si pone l’asse $x$ parallelamente al dispositivo posto in orizzontale e si faccia coincidere l’origine (punto $0$) con il punto della zona metallurgica.

> **[Diagramma: Sistema di riferimento lungo l'asse $x$]**
> Stesso modello a parallelepipedo con giunzione metallurgica al centro in $x = 0$, asse $x$ orizzontale orientato verso destra. Regione `p` ($x < 0$) con $N_A \approx p_p$ e terminale `Anode`; regione `n` ($x > 0$) con $N_D \approx n_n$ e terminale `Cathode`.

Il dispositivo è drogato: nella zona p è drogato con $N_A$ atomi accettori, nella zona n con $N_D$ atomi donori.
$N_A$ è circa uguale alla concentrazione dei portatori maggioritari $p_p$; dualmente, $N_D$ è circa uguale alla concentrazione dei portatori maggioritari $n_n$.

Si supponga di drogare la regione p con i seguenti valori:
- **p-side:** $p_p = N_A = 10^{17}\text{ cm}^{-3}$ (Portatori maggioritari), $n_p = \frac{n_i^2}{N_A} = 10^3\text{ cm}^{-3}$

E la regione n con i seguenti valori:
- **n-side:** $p_n = \frac{n_i^2}{N_D} = 10^4\text{ cm}^{-3}$, $n_n = N_D = 10^{16}\text{ cm}^{-3}$ (Portatori maggioritari)

[Si noti che per la legge di massa il valore totale di carica, dato dal prodotto della concentrazione di portatori, è sempre pari a $n_i^2 = 10^{20}$: $10^{17} \cdot 10^3 = 10^{16} \cdot 10^4 = 10^{20}$].

Nota la concentrazione dei portatori maggioritari, è possibile ottenere la concentrazione di portatori minoritari: la somma dei due esponenti è sempre pari al valore $n_i^2 = 10^{20}$; dato che si deve far in modo che la somma degli esponenti sia sempre pari a $20$, si deve eseguire il prodotto in modo tale che $N_A \cdot N_D = n_i^2 = 10^{20}$ (più precisamente $p_p \cdot n_p = n_i^2$ e $n_n \cdot p_n = n_i^2$), pertanto è sempre possibile ottenere la concentrazione di portatori minoritari attraverso la formula inversa:
$$n_p = \frac{n_i^2}{p_p} = \frac{n_i^2}{N_A}$$

Analizzando la formula dal punto di vista degli esponenti, questo prodotto consiste praticamente nella differenza tra esponenti: infatti, se la concentrazione dei portatori maggioritari sono $p_p = 10^{17}$, ne segue necessariamente che $n_p = 10^3$ affinché la somma degli esponenti sia pari a $20$.

Supponiamo di inserire nell’asse delle ordinate i valori di $p$ ed $n$ in scala logaritmica (dato che la concentrazione arriva fino all’ordine pari a $10^{17}$).

> **[Grafico: Profilo delle concentrazioni $p, n$ in scala logaritmica lungo $x$]**
> - Asse orizzontale: $x$, con l'origine $0$ alla giunzione e gli estremi della regione di carica spaziale segnati a $-x_p$ (lato p) e $x_n$ (lato n).
> - Asse verticale: $p, n$ (scala logaritmica).
> - Curva delle lacune $p(x)$: costante a $p_p = 10^{17}/\text{cm}^3$ per $x < -x_p$, scende ripidamente nella regione $[-x_p, x_n]$ attraversando la giunzione, fino a stabilizzarsi a $p_n = 10^4/\text{cm}^3$ per $x > x_n$.
> - Curva degli elettroni $n(x)$: costante a $n_p = 10^3/\text{cm}^3$ per $x < -x_p$, sale ripidamente nella regione $[-x_p, x_n]$ fino a stabilizzarsi a $n_n = 10^{16}/\text{cm}^3$ per $x > x_n$.

- Nella regione di tipo p abbiamo una concentrazione di lacune $p_p$ (“p” = lacune, pedice “p” = “zona p”) che è esattamente la concentrazione drogante e varia da $10^3/\text{cm}^3$ a $10^{17}/\text{cm}^3$. Avremo più lacune, con una concentrazione $p_p = 10^{17}$ e meno elettroni, con concentrazione $n_p = 10^3$.
- Nella regione di tipo n abbiamo una concentrazione di elettroni $n_n$ (“n” = elettroni, pedice “n” = “zona n”) che spazia da $10^4/\text{cm}^3$ a $10^{16}/\text{cm}^3$. Avremo più elettroni, con una concentrazione $n_n = 10^{16}$ e meno lacune, con concentrazione $p_n = 10^4$.

Analizzando la curva nella regione p, il valore delle lacune deve passare da un valore molto alto come $10^{17}$ ad uno molto basso come $10^3$.
In maniera simile, nella regione n, il valore degli elettroni deve passare da $10^{16}$ a $10^4$.

La differenza di concentrazione, come abbiamo già detto, genera un **gradiente** per cui viene generata una **corrente di diffusione** che consente il “transito” delle particelle dalla zona a concentrazione maggiore fino a quella a concentrazione minore.
I gradienti di concentrazione causano una corrente di diffusione di elettroni e lacune dalla regione “p” alla regione “n” (o viceversa, è analogo). Avendo già chiarito che la regione n è la regione più ricca di elettroni e che la regione p è quella più ricca di lacune, possiamo dire che **con la generazione della corrente di diffusione gli elettroni migrano verso la regione p e, dualmente, le lacune migrano verso la regione n.**

Vista la dualità tra elettroni e lacune, focalizzeremo l’attenzione sugli elettroni, consapevoli del fatto quanto detto valga anche per le lacune.
**Gli elettroni, a causa della corrente di diffusione, migrano dalla regione n (dove vi è una concentrazione di elettroni maggiore) alla regione p (dove la concentrazione di elettroni è minore).**
Questo flusso di corrente non è alimentato da nessun circuito, questo significa che esso è destinato ad esaurirsi entro un certo tempo finito.

Nelle due zone vi sono due concentrazioni differenti di elettroni: è maggiore nella zona n e minore nella zona p. L’elettrone, staccandosi dal proprio atomo, lascia la zona n migrando verso le lacune, nello specifico nelle lacune degli atomi di drogante.
Inizialmente verrà riempita la prima colonna della regione p, in questo modo si avrà una colonna di ioni positivi nella regione n e una colonna di ioni negativi nella regione p. Man mano che gli elettroni si spostano verso la zona p, lasciano degli ioni positivi nella zona n e fanno diventare gli atomi al quale si attaccano degli ioni negativi; così facendo avremo **nella zona p una serie di ioni negativi e nella zona n una serie di ioni positivi.**

> **[Diagramma: Formazione della prima colonna di ioni nella giunzione]**
> Rettangolo diviso in zona `p` (sinistra) e zona `n` (destra). Un elettrone ($e^-$) attraversa la giunzione da `n` verso `p`, lasciando una colonna di ioni positivi (`+`) sul bordo sinistro della zona `n` e creando una colonna di ioni negativi (`-`) sul bordo destro della zona `p`.

Man mano che vengono riempite tutte le file degli ioni negativi della zona p, vengono realizzate delle **cariche fisse: viene infatti creata della carica fissa positiva nella regione n e della carica fissa negativa nella regione p.**
**Avendo creato delle cariche fisse nei due lati si viene a formare un campo elettrico.**
Fintanto che lo spostamento riguarda la prima colonna della regione n dal quale partono gli elettroni e la prima colonna della regione p nel quale arrivano il campo elettrico è molto debole.

Come accennato, la concentrazione maggiore è nel lato p: i portatori maggioritari nel lato p sono $p_p = N_A = 10^{17}/\text{cm}^3$ mentre i portatori maggioritari nel lato n sono $n_n = N_D = 10^{16}/\text{cm}^3$ quindi $N_A > N_D$, per cui gli ioni in tale zona sono più fitti rispetto agli ioni nella zona n. Spostandosi gli elettroni nelle altre file, si vengono a formare più file con cariche positive fisse nel lato n e più file con cariche negative fisse nella zona p, di conseguenza il campo cresce d’intensità.

Per definizione, il **campo elettrico esce dalla carica positiva ed entra nella carica negativa** ma, sempre per definizione, **attira le cariche negative verso le cariche positive, per cui vengono presi gli elettroni dalla zona p e li riportati nella zona n, facendo fare ad essi il percorso inverso, generando così la corrente di deriva**. Possiamo quindi affermare che **la corrente di deriva riporta gli elettroni nel lato n (il lato di appartenenza iniziale).**

Allora ci troviamo in una situazione in cui si ha **una corrente di diffusione che porta gli elettroni dal lato n al lato p** attraverso la differenza di gradiente di concentrazione di elettroni tra le due zone ed **una corrente di deriva che si forma per l’azione del campo elettrico, che riporta gli elettroni dal lato p al lato n** (riportando alla situazione iniziale), si noti che il campo elettrico si viene a formare una volta che nel lato p si hanno cariche negative fisse e nel lato n si hanno cariche positive fisse).

> **[Diagramma: Equilibrio dinamico tra diffusione e deriva]**
> Zona `p` con più colonne fitte di ioni negativi (`-`) e zona `n` con colonne meno fitte di ioni positivi (`+`).
> - Frecce blu sopra e sotto indicano il campo elettrico $\vec{E}$ diretto da `n` (cariche `+`) verso `p` (cariche `-`).
> - Freccia verde sotto (`Diffusione`) diretta da `n` verso `p` (verso sinistra).
> - Freccia blu sotto (`Deriva`) diretta da `p` verso `n` (verso destra).

Quando il campo elettrico è suficientemente grande il moto di deriva e quello di diffusione si equivalgono e si raggiunge un **equilibrio dinamico**: apparentemente non si riesce ad osservare poiché si è in una situazione di equilibrio, per cui tutto sembra statico; in realtà l’equilibrio è raggiunto dinamicamente, dell’alternarsi del moto di diffusione e del moto di deriva.
Il campo elettrico è elevato se si ha un numero elevato di “colonne” di ioni, per cui è necessario un gran numero di atomi affinché la corrente di deriva del campo elettrico possa bilanciare quella di diffusione.

Ricapitolando, affermiamo che:
1. I gradienti di concentrazione (dovuti dalla differenza di portatori maggioritari tra la zona p e la zona n del diodo) causano una **corrente di diffusione** che va dalla regione p alla regione n.
2. Gli elettroni si muovono quindi dalla zona n alla zona p, lasciando dietro di essi degli atomi donori ionizzati, ovvero **cariche positive fisse**.
3. Arrivati nella regione p, **gli elettroni si ricombinano con le lacune degli atomi accettori**, creando degli atomi accettori ionizzati, ovvero **cariche negative fisse**.
4. Il passaggio di elettroni sotto l’azione della corrente di diffusione cessa non appena si crea un **numero di cariche positive fisse nella regione n pari al numero di cariche negative della regione p**; in questo modo il materiale si mantiene neutro (non ha una carica globale perché le cariche fisse si compensano).
5. Nella regione in cui si ha maggiore concentrazione (in cui vi sono più portatori maggioritari) la regione di spazio tra gli atomi è minore, poiché essi sono più “fitti”: nella regione n gli atomi arrivano fino ad $x_n$ mentre la regione p si estende fino a $-x_p$. Ne segue che, se $N_A > N_D$ allora $x_p < x_n$. Dire che le due cariche fisse (negativa e positiva) devono essere uguali significa che deve essere vera la relazione:
   $$q N_A x_p = q N_D x_n$$
   La regione che si trova tra $-x_p$ e $x_n$ si chiama **regione di carica spaziale** o **regione svuotata**.
   “regione di carica spaziale” poiché si formano una carica positiva in un lato e una negativa nell’altro, ricoprendo l’intero spazio; “regione svuotata” si riferisce al fatto che la regione è stata svuotata di portatori liberi: gli elettroni e le lacune si scambiano di zona e si “fissano” negli atomi della regione.
6. La regione di carica spaziale induce un **campo elettrico** che porta alla formazione di una **corrente di deriva dalla regione n alla regione p** (il campo va dalle cariche positive a quelle negative), che riporta gli elettroni dalla regione p (in cui si erano stabiliti) alla regione n (la loro regione “di partenza”).
7. Si ristabilisce **l’equilibrio** quando si bilanciano la corrente di diffusione e quella di deriva e quindi quando la corrente totale è nulla.

---

## Elettrostatica della giunzione pn

Come abbiamo detto, esiste una **regione di carica spaziale** che va da $-x_p$ a $x_n$: $[-x_p, x_n]$. La neutralità della carica impone che:
$$q N_A x_p = q N_D x_n$$

Con $N_A$ si indica la **concentrazione di atomi accettori** che, in questo caso, hanno perso la lacuna, diventando degli ioni negativi. Moltiplicando questa quantità per “$q$” (la carica), si ottiene la quantità di carica negativa fissa per unità di volume: $q N_A$.
Dall’altro lato dell’uguale il discorso è analogo: con $N_D$ si indica la concentrazione di atomi donori *(nel testo originale scritto per refuso "accettori")* che, in questo caso, hanno perso l’elettrone, diventando degli ioni positivi. Moltiplicando per la carica “$q$” si ottiene la quantità di carica positiva fissa: $q N_D$.
Se si vuole ottenere la quantità di carica per unità di volume si deve eseguire il prodotto tra le quantità di carica per l’area (uguale per entrambe) e gli estremi della regione di carica spaziale: $-x_p$ e $x_n$. Ottenendo così la formula scritta.

Avremo dunque una concentrazione di carica “$\rho(x)$”, chiamata anche **densità di carica**, nonché la carica per unità di volume, che si può ricavare come la carica di ogni singola particella moltiplicata per la totalità delle particelle, per cui avremo due densità di carica per ogni lato date da:
$$\rho_p(x) = q N_A x_p \qquad \rho_n(x) = q N_D x_n$$
*(Nota: nel grafico della densità di carica $\rho(x)$ per unità di volume, i valori sono $-qN_A$ in $[-x_p, 0]$ e $+qN_D$ in $[0, x_n]$, mentre le cariche totali per unità di area sono $qN_A x_p$ e $qN_D x_n$).*

Grafichiamo mettendo lungo l’asse delle ascisse “$x$” e lungo quello delle ordinate la densità $\rho(x)$, che sarà data da $qN_D$ nel caso dell’area n e da $-qN_A$ per l’area p. [Si noti che, anche se i “rettangoli” che si sono formati sono apparentemente differenti, in realtà l’area è uguale, infatti $\rho_p(x) = q N_A x_p = q N_D x_n = \rho_n(x)$].

> **[Grafico: Densità di carica $\rho(x)$ nella regione di carica spaziale]**
> - Asse orizzontale: $x$, con estremi $-x_p$ (a sinistra) e $x_n$ (a destra).
> - Asse verticale: $\rho(x)$.
> - Funzione a gradini rettangolari: nulla fuori da $[-x_p, x_n]$; costante negativa pari a $-qN_A$ nell'intervallo $[-x_p, 0]$; costante positiva pari a $+qN_D$ nell'intervallo $[0, x_n]$. L'area del rettangolo negativo ($qN_A x_p$) è uguale all'area del rettangolo positivo ($qN_D x_n$).

Possiamo trarre il campo elettrico che si viene a formare una volta che le cariche fisse si stabilizzano dalla seguente formula:
$$\nabla \cdot \varepsilon(x) = \frac{\rho(x)}{\varepsilon_s}$$
In cui figurano:
- $\nabla$: Operatore “Nabla”, vettore delle derivate parziali
- $\varepsilon$: Campo Elettrico totale
- $\rho(x)$: concentrazione di carica
- $\varepsilon_s$: Permettività elettrica del silicio *(nel testo indicato come "Campo Elettrico del silicio")*

Poiché si sta analizzando il caso unidimensionale, l’operatore nabla corrisponde ad un vettore monodimensionale, ovvero ad una semplice derivata, quindi la relazione diventa:
$$\frac{d\varepsilon(x)}{dx} = \frac{\rho(x)}{\varepsilon_s}$$

Da questa relazione, se si volesse arrivare ad ottenere il campo elettrico, si deve applicare l’operatore inverso della derivata, ovvero l’integrale:
$$\varepsilon(x) = \int \frac{\rho(x)}{\varepsilon_s}\,dx$$
Per cui il campo elettrico si trova come l’integrale della concentrazione di carica rapportata al valore della permettività del silicio.

Dal corrispettivo grafico si può notare che la concentrazione di carica assume il valore $0$ al di fuori dell’intervallo $[-x_p, x_n]$ e all’interno di esso vale $-qN_A$ nel sottointervallo $[-x_p, 0]$ e $qN_D$ nel sottointervallo $[0, x_n]$.
Questo significa che inizialmente il campo elettrico è nullo, poi assume un andamento decrescente da $-x_p$ a $0$ perché ha un segno negativo; decrescerà fino ad un valore “$-E$”, dopo di che riprenderà a crescere e assumerà un andamento crescente da $0$ a $x_n$, per poi assumere nuovamente il valore nullo una volta oltrepassato il valore $x_n$.
Per il teorema di Gauss, al di fuori dell’intervallo, esso vale $0$, infatti al di fuori di esso non vi è concentrazione di carica.

> **[Grafico: Andamento del campo elettrico $\varepsilon(x)$]**
> - Asse orizzontale: $x$, con estremi $-x_p$ e $x_n$ e origine $0$.
> - Asse verticale: $\varepsilon(x)$.
> - Per $x < -x_p$: $\varepsilon(x) = 0$ ("Per il teorema di Gauss").
> - Da $-x_p$ a $0$: retta lineare decrescente da $0$ fino al picco negativo $-E$ in $x = 0$.
> - Da $0$ a $x_n$: retta lineare crescente da $-E$ fino a $0$ in $x = x_n$.
> - Per $x > x_n$: $\varepsilon(x) = 0$ ("Campo elettrico nullo, integrale di una costante").

Il valore “$E$” è identico sia in fase di decrescita che in fase di crescita poiché si tratta della stessa area.
**NB:** si è ipotizzato che l’andamento della concentrazione di carica sia perfettamente “rettangolare”, in realtà la discesa e la salita del valore di $\rho(x)$ all’interno dell’intervallo $[-x_p, x_n]$ non è così brusco: non vi sono delle salite e delle discese così istantanee, esse sono più morbide. Tuttavia, aver assunto il suo andamento sia più “istantaneo” ha aiutato nel comprendere il comportamento del campo elettrico; in realtà l’andamento del campo elettrico non sarà così “spigoloso” ma sarà anch’esso più morbido.

È evidente come il campo elettrico sia negativo, poiché assume solo valori negativi fino ad un valore minimo pari a $-E$; questo significa che è orientato in contrapposizione all’asse di riferimento considerato. Quindi il valore “$-E$” non è “il valore minimo del campo elettrico”, “$E$” è il valore massimo che il campo elettrico potrà assumere, è assunto negativo perché il campo agisce in verso opposto al riferimento considerato; girando il diodo il valore massimo del campo elettrico sarà positivo poiché l’andamento del campo è concorde agli assi di riferimento. Quindi, anche se vi è il meno davanti, il valore “$-E$” si riferisce al valore massimo che il campo può assumere.

> **[Diagramma: Inversione dell'orientamento del diodo e segno di $\varepsilon(x)$]**
> - Sinistra: giunzione `p` a sinistra, `n` a destra; il campo elettrico $\varepsilon(x)$ ha un picco negativo $-E$ in $x=0$.
> - Destra: giunzione invertita (`n` a sinistra, `p` a destra); il campo elettrico $\varepsilon(x)$ ha un picco positivo $+E$ in $x=0$.

Il fatto che vi sia un campo elettrico induce a pensare che vi sia anche un certo potenziale, per definizione esso è l’opposto dell’integrale del campo elettrico:
$$\varphi(x) = -\int \varepsilon(x)\,dx$$
*(Nota: nella formula nel testo originale è omesso il segno meno davanti all'integrale, ma il testo spiega subito che il potenziale è opposto al campo).*

Il potenziale è definito a meno di una costante, per cui è possibile shiftare la funzione che lo rappresenta.
Analizzando l’andamento del campo elettrico possiamo dedurre quello del potenziale: al di fuori dell’intervallo $[-x_p, x_n]$ il campo vale zero, per cui il potenziale è costante; in $[-x_p, 0]$ il campo è decrescente (negativo), ne consegue che il potenziale è crescente poiché sono opposti; in $[0, x_n]$ il campo è crescente (negativo che tende a zero), per cui il potenziale continua a crescere con concavità opposta *(nel testo: "sarà decrescente" riferito alla derivata seconda/pendenza)*.
Si supponga che il valore costante che assume il potenziale prima di $-x_p$ valga zero (un valore costante scelto per semplicità), mentre dopo $x_n$ si supponga che esso valga un valore costante che chiameremo $\varphi_j$ in cui “$j$” sta per “junction potential” ($=$ potenziale di giunzione) (o analogamente “$V_{bi}$” dove “bi” sta per built-in potential, sarebbe il potenziale di giunzione).

> **[Grafico: Andamento del potenziale elettrico $\varphi(x)$]**
> - Asse orizzontale: $x$, con $-x_p$ e $x_n$.
> - Asse verticale: $\varphi(x)$.
> - Per $x < -x_p$: costante a $0$.
> - Tra $-x_p$ e $x_n$: curva a "S" (due rami di parabola raccordati in $x = 0$) che sale da $0$ fino a $\varphi_j$.
> - Per $x > x_n$: costante a $\varphi_j$ ("distanza tra i valori assunti agli estremi dell'intervallo").

Abbiamo quindi definito il valore al di fuori degli estremi dell’intervallo, valutiamo adesso ciò che accade all’interno di esso:
Sia per il tratto da $-x_p$ a $0$ che per quello da $0$ a $x_n$ la funzione è lineare; per cui il potenziale, trattandosi di un integrale di una funzione lineare, consiste in una funzione quadratica che si “spezza” in due rami di parabola (uno che va da $-x_p$ a $0$ e l’altro che prosegue da $0$ a $x_n$); ai fini dello studio è irrilevante come il potenziale arrivi da $0$ a $V_{bi}$.
Ciò che è importante ricordare è la differenza che vi è prima e dopo l’intervallo $[-x_p, x_n]$, in cui i due valori agli estremi differiscono della quantità $\varphi_j$.
Inoltre, il potenziale non ha un significato fisico: non troveremo difatti mai il valore $\varphi_n$ o $\varphi_p$ singoli ma solo la differenza di potenziale data, appunto, dalla differenza di queste due quantità.

Il valore di $\varphi_j$ è dato dalla seguente equazione:
$$\varphi_j = V_T \ln\left(\frac{N_A N_D}{n_i^2}\right)$$
In cui:
- $V_T$: Tensione termica, tipicamente si aggira intorno al valore di $25\text{ mV}$, si ricava come: $V_T = \frac{kT}{q}$
- $N_A N_D$: Prodotto tra le concentrazioni di portatori maggioritari nel lato “n” e nel lato “p”.

Un’altra equazione importante è quella che riguarda l’**estensione (larghezza) della regione svuotata** (o della regione di carica spaziale), nonché la distanza che si ha tra gli estremi $-x_p$ e $x_n$:
$$w_{do} = x_p + x_n = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)\varphi_j}$$

Introducendo l’operatore parallelo, possiamo osservare che possiamo scrivere quanto segue:
$$\left(\frac{1}{N_A} + \frac{1}{N_D}\right) = \frac{1}{N_A \parallel N_D}$$
Nel parallelo “vince” il valore minore (ha più influenza nella formula), quindi **se vi è una parte tra n e p che ha una concentrazione di portatori maggioritari minore (quella con un drogaggio “minore”), questa “vince” sull’altra per definizione dell’operatore parallelo e ciò ci porta ad affermare che al posto dell’operazione parallelo è possibile direttamente sostituire la concentrazione minore di portatori maggioritari.**
Esempio: se il drogaggio della parte “n” prevede un $N_D$ pari a $10^{17}$ e quello della parte “p” prevede un $N_A$ pari a $10^{16}$ allora si può affermare che $\frac{1}{N_A \parallel N_D} \approx \frac{1}{N_A}$ *(con $N_A = 10^{16}$)* commettendo un errore di circa il $10\%$.

---

Continuiamo a considerare gli elettroni, tenendo presente che quanto detto vale anche per le lacune, e affermiamo che:
A causa della formazione di concentrazioni differenti nelle due regioni p ed n si forma una **corrente di diffusione** pari a:
$$j_n^{\text{diff}} = q D_n \frac{\partial n}{\partial x}$$
Quando si formano le cariche fisse si stabilisce un campo elettrico, che porta ad una **corrente di deriva** data da:
$$j_n^{\text{drift}} = q \mu_n n \varepsilon$$
La corrente totale è data dalla somma del contributo diffusivo e di quello di deriva e tale quantità dovrà essere nulla, dato che il materiale è neutro (infatti non è possibile osservare corrente):
$$j_n^T = j_n^{\text{diff}} + j_n^{\text{drift}} = q D_n \frac{\partial n}{\partial x} + q \mu_n n \varepsilon = 0$$

Traendo il campo elettrico $\varepsilon$ da questa formula è possibile capire quanto debba valere affinché il valore della corrente di deriva bilanci quello della corrente di diffusione.
Inoltre, questa formula ci dà un’altra informazione aggiuntiva: la corrente di diffusione viene compensata dalla corrente di deriva generata dal campo elettrico e le due si annullano a vicenda.
Il campo elettrico porta alla formazione di un potenziale che viene definito **potenziale di giunzione (o potenziale di barriera)** che blocca il flusso continuo di elettroni per deriva: man mano che passano gli elettroni per effetto della corrente di deriva cresce tale potenziale fino ad arrivare a tal punto da non far passare alcun elettrone, bloccando l’intero processo.

L’azione di un diodo verte sulla barriera creata dal potenziale $\varphi_j$: se ad esso viene aggiunta una tensione esterna (quindi se viene polarizzato il dispositivo con una tensione esterna), tale tensione si somma (algebricamente) alla tensione che si viene a creare per la differenza dei potenziali delle regioni p ed n.
- Se mediante la tensione esterna si riesce a **diminuire** la tensione delle due regioni si lascia scorrere la corrente di deriva poiché verranno abbassati i potenziali delle due regioni, quindi le “barriere” da essi formati, aumentando la corrente di deriva aumenta, chiaramente, anche la corrente totale.
  - Se diminuiamo il potenziale di giunzione, diminuiamo la deriva che viene compensata dalla diffusione.
  - La corrente di deriva sarà piccola perché non supportata da portatori.
  - Essendo i meccanismi asimmetrici, otteniamo un comportamento di corrente abbastanza asimmetrico.
- Viceversa, aumentando la barriera (quindi **sommando una tensione esterna che aumenti il valore della tensione interna**) si avrà un movimento di deriva più piccolo, in altre parole: **diminuisce la corrente di deriva** e quindi la corrente totale.

Quindi modulando (variando) la tensione interna è possibile far valere una corrente sull’altra (quindi far “vincere” la corrente di deriva sulla corrente di diffusione o viceversa), per modulare la differenza di potenziale interna è necessario applicare una tensione esterna.

---

## Le caratteristiche $i$-$v$ (corrente-tensione) del diodo

Si supponga di voler collegare al diodo un generatore di tensione, in modo da fornire ad esso una differenza di potenziale esterna per variare il valore di quella interna. Supponiamo che il collegamento avvenga in modo che il polo negativo del generatore sia collegato dalla regione n del diodo e che il polo positivo sia collegato alla regione p; con questo collegamento e la tensione che abbia valore positivo si sta effettuando una **polarizzazione diretta** (viene detta diretta quando si effettuano i collegamenti [polo negativo del generatore – regione n del diodo] e [polo positivo del generatore – regione p del diodo] e $v_D > 0$).

> **[Diagramma: Circuito di polarizzazione del diodo con regione di carica spaziale (SCR)]**
> Parallelepipedo del diodo diviso in: regione `p` (a sinistra, con contatto metallico `Metal contact` e caduta di tensione $v \cong 0$), regione di carica spaziale centrale `SCR`, e regione `n` (a destra, con `Metal contact` e $v \cong 0$). Ai capi esterni è applicata la tensione $v_D$ tramite un generatore di tensione in basso con polo `+` collegato alla regione `p` (a sinistra) e polo `-` collegato alla regione `n` (a destra). La corrente $i_D$ scorre dal `+` del generatore verso la regione `p`.

La tensione erogata dal generatore $v_D$ è applicata ai due terminali; in realtà, il diodo è formato da tre terminali *(regioni)*:
1. una regione drogata di tipo n che è praticamente una resistenza;
2. la regione di carica spaziale;
3. la regione di tipo p che è un’altra resistenza.
*(Il diodo effettivo è solo la regione di carica spaziale; la corrente è osservabile solo se abbastanza grande).*

Fintanto che le correnti sono piccole, la caduta di potenziale ai capi delle resistenze è praticamente nulla.
Questo significa che tutta la tensione applicata con il generatore va a cadere direttamente ai bordi della regione di carica spaziale poiché, come detto, decade nelle resistenze (che formano le zone p ed n) in misura trascurabile.
Quindi è come se la tensione erogata dal generatore $v_D$ va a sommarsi algebricamente alla tensione interna; questo significa che la barriera del potenziale è modulata non più con la tensione interna $\varphi_j$ ma con la combinazione di quest’ultima e la tensione esterna erogata dal generatore: $\varphi_j - v_D$.

La tensione che viene dissipata nelle regioni p ed n è praticamente minima, almeno fintanto che le correnti sono piccole (infatti, dalla legge di Ohm: $v = R \cdot i$, se la corrente è piccola la tensione è altrettanto piccola), queste regioni (p ed n) vengono dette **regioni quasi neutre** perché in seguito alla polarizzazione del diodo non hanno praticamente perso i portatori, che hanno mantenuto la propria carica fissa, mantenendo la proprietà di neutralità complessiva del materiale.
Dato che la tensione non decade ai capi p ed n, essa dovrà decadere in un’altra regione: **decade ai capi della regione di carica spaziale.**

Con la presenza del generatore esterno, la tensione interna totale è diventata:
$$\varphi_j - v_D$$

Alla tensione è correlata la barriera (che cresce al crescere del potenziale), quindi variando la tensione $v_D$ varia anche la tensione interna al diodo e di conseguenza anche la barriera che si viene a creare, nello specifico:
- **Se $v_D > 0$** la barriera del potenziale si riduce e quindi si ha una grande corrente di diffusione che attraversa la giunzione.
- **Se $v_D < 0$** la barriera del potenziale aumenta e quindi la corrente di diffusione che attraversa la giunzione diminuisce a causa di tale barriera.
  Infatti, quando si fornisce una tensione esterna $v_D$ minore di zero la corrente scorre da catodo ad anodo, ovvero utilizza una polarizzazione inversa ed il diodo a giunzione p-n non funziona! (Saranno altri i diodi che funzioneranno con tale polarizzazione, come i diodi Zener, come vedremo).
- **Nel caso $v_D = 0$** si ottiene il campo interno non perturbato da tensione esterna.

> **[Grafico: Potenziale $\varphi(x)$ al variare di $v_D$]**
> - Asse orizzontale: $x$, con $-x_p$ e $x_n$.
> - Asse verticale: $\varphi(x)$.
> - Tre curve a "S" che partono da $0$ per $x < -x_p$ e si stabilizzano per $x > x_n$:
>   - Curva superiore ($v_D < 0$): raggiunge un livello più alto ($\varphi_j - v_D > \varphi_j$).
>   - Curva intermedia ($v_D = 0$): raggiunge $\varphi_j$.
>   - Curva inferiore ($v_D > 0$): raggiunge un livello più basso ($\varphi_j - v_D < \varphi_j$).

Si noti che non è possibile nella realtà applicare una tensione esterna $v_D$ che sia maggiore della tensione interna $\varphi_j$ perché ai capi del diodo p ed n la tensione decade e nella regione di carica spaziale giunge un valore di tensione che è sempre minore di $\varphi_j$ (in questo senso, possiamo pensare alle regioni n e p come dei “muri” che devono essere oltrepassati affinché la tensione esterna arrivi ad interferire con quella interna, come se fossero dei “filtri”).
Inoltre, la corrente che scorre all’interno del dispositivo ha un andamento esponenziale, se ci si avvicina troppo alla tensione $\varphi_j$ andrebbe a finire che la corrente che attraversa il dispositivo è talmente tanta che si brucia quest’ultimo, arrivando quindi a danni irreversibili. **Quindi non sarà mai possibile fornire una tensione esterna che sia maggiore di quella interna, se si riuscisse l’elevata corrente brucerebbe il diodo.**

### Caso $v_D > 0$ (Polarizzazione diretta)

Quando $v_D > 0$ viene abbassata la barriera e si ha un forte flusso di portatori, ovvero un forte **flusso diffusivo**: un grande numero di elettroni che passa dalla regione n alla regione p e, dualmente, un gran numero di lacune che passa dalla regione p alla regione n. Questo significa che **la corrente che viene generata assume un valore molto grande.**

> **[Diagramma: Flusso dei portatori e circuito per $v_D > 0$]**
> - A destra: rettangolo diviso in regione `p` (con lacune `+` blu) e regione `n` (con elettroni `-` rossi). Freccia rossa grande indica il flusso di elettroni da `n` verso `p`; freccia blu grande indica il flusso di lacune da `p` verso `n`. Etichetta: `Polarizzazione diretta`, $J_T = J_p + J_n$ grande.
> - In basso: circuito con generatore di tensione $v_D > 0$ in alto (polo `+` a sinistra, `-` a destra) collegato a un diodo in basso con anodo a sinistra e catodo a destra; la corrente $j_D$ scorre in senso orario attraverso il diodo.

Così facendo la corrente $j_D$ nel diodo può essere vista con l’andamento descritto dal grafico ed assume un valore grande [ricorda: il flusso della corrente elettrica ha un verso identico a quello delle particelle positive].
Quando si applica una tensione esterna maggiore di $0$ viene abbassata la barriera e viene favorito il flusso diffusivo, si ha lo spostamento di un gran numero di portatori maggioritari, che porta alla formazione di **una grande corrente**.

### Caso $v_D < 0$ (Polarizzazione inversa)

Quando $v_D < 0$ viene alzata la barriera, quindi viene aumentato il potenziale, di conseguenza anche il campo elettrico. Infatti, in questo caso **non si ha un processo diffusivo ma un processo di deriva**: si hanno degli elettroni che si devono muovere dalla regione p alla regione n e delle lacune che percorreranno in verso opposto.
Nella regione p si hanno pochissimi elettroni (vi sono più lacune perché si tratta di cariche positive) quindi in realtà gli elettroni che si muovono sono molto pochi, il che implica che la corrente che viene generata da questo flusso è molto piccola. Dualmente, le lacune nella regione n sono molto poche (perché appartengono a cariche negative), quindi anche il flusso delle lacune è piccolo. **La corrente che viene generata assume un valore molto piccolo.**
La corrente “reverse” che viene generata $j_R$ è una corrente molto piccola e può essere rappresentata come segue:

> **[Diagramma: Flusso dei portatori e circuito per $v_D < 0$]**
> - A destra: rettangolo diviso in regione `p` (pochi elettroni `-` rossi) e regione `n` (poche lacune `+` blu). Freccia rossa indica il piccolo flusso di deriva di elettroni da `p` verso `n`; freccia blu indica il piccolo flusso di lacune da `n` verso `p`.
> - In basso: circuito con generatore $v_D < 0$ in alto (polo `-` a sinistra, `+` a destra) collegato al diodo in basso (anodo a sinistra, catodo a destra); la corrente inversa $j_R$ scorre in senso antiorario (da catodo ad anodo).

*(Nota: nel testo originale appare un titolo "vD > 0" per refuso, ma il paragrafo descrive il caso $v_D < 0$)*:
Quando si applica una tensione esterna minore di $0$ viene alzata la barriera e viene favorito il flusso di deriva, si ha lo spostamento di un numero piccolo di portatori minoritari, che porta alla formazione di una **piccola corrente: si tratta della corrente inversa di saturazione**, che è talmente piccola da non essere misurabile. Tipicamente, la corrente inversa di saturazione non è presa in considerazione perché molto piccola.

Quindi, per quanto detto finora, per identificare la corrente che attraversa il diodo può essere considerata solo la corrente $i_D$. La legge che caratterizza tale corrente è di tipo esponenziale:
$$i_D = I_S \left[ \exp\left(\frac{v_D}{n V_T}\right) - 1 \right]$$
*(nella teoria $n$ è pari ad $1$; la corrente in un diodo è una funzione non lineare della tensione applicata)*

In cui:
- $I_S$: è la **corrente di saturazione**, è una costante che dipende dalle proprietà fisiche del materiale con il quale è costruito il diodo, si trova nell’ordine di $10^{-15}\text{ A} = 10\text{ fA}$ ($10$ fempto-ampère).
- $\exp\left(\frac{v_D}{n V_T}\right)$: termine esponenziale che tiene conto della tensione termica $V_T$ scalato per un termine costante chiamato coefficiente di emissione o di non fedeltà $n$ (nel nostro caso vale $1$ per cui può essere omesso) e della tensione esterna applicata da un opportuno generatore $v_D$.
- La presenza di “$-1$” garantisce che, quando $v_D = 0$ la corrente $i_D$ vale $0$ (perché $e^0 = 1$ per cui $e^0 - 1 = 1 - 1 = 0$).

Quando la tensione è negativa l’esponenziale tende a zero e la corrente $I_S$ assume un segno negativo: $-I_S$ (che significa che la corrente, anziché andare dal catodo all’anodo, percorre il verso opposto: dall’anodo al catodo — *ovvero da catodo ad anodo rispetto al verso convenzionale*). La corrente del diodo $I_S$ non si può apprezzare in una normale scala perché ha un valore molto piccolo e la scala utilizzata nel grafico $i_D/v_D$ è logaritmica/lineare, per cui non è così tanto accurata da permettere la visualizzazione dell’azione di tale corrente.

> **[Grafico: Caratteristica $i_D$-$v_D$ su scala dei femtoampere ($10^{-15}\text{ A}$)]**
> - Asse orizzontale: `Diode voltage (V)` da $-0.2\text{ V}$ a $0.1\text{ V}$.
> - Asse verticale: `Diode current (A)` da $-2.00 \times 10^{-15}\text{ A}$ a $1.20 \times 10^{-14}\text{ A}$.
> - Per $v_D < 0$: la curva si appiattisce orizzontalmente al valore costante $-I_S$ (circa $-1 \times 10^{-15}\text{ A}$).
> - Passa per l'origine $(0, 0)$ e cresce esponenzialmente per $v_D > 0$.

---

Supponiamo di voler fare uno “zoom” per osservare meglio l’azione della corrente $I_S$ nel grafico $i_D/v_D$; riscriviamo la formula per ricavare la corrente $i_D$:
$$i_D = I_S \left( e^{\frac{v_D}{V_T}} - 1 \right)$$
*Abbiamo scritto l’esponenziale senza contare la “$n$” perché, come detto, avremo sempre che $n = 1$.

Come abbiamo detto in precedenza, sappiamo che $V_T = 25\text{ mV}$, per cui per una tensione $v_D = 100\text{ mV}$ avremo che la corrente $i_D$ sarà data da:
$$i_D = I_S \left( e^{\frac{v_D}{V_T}} - 1 \right) = I_S \left( e^{\frac{100 \cdot 10^{-3}}{25 \cdot 10^{-3}}} - 1 \right) = I_S (e^4 - 1) \approx I_S (54 - 1) \approx 54 I_S$$
Dato che il valore di $V_T$ è costante, possiamo affermare che per tensioni fornite dal generatore maggiori di $100\text{ mV}$ ($v_D \ge 100\text{ mV}$) si può omettere il “$-1$” perché è poco influente nel risultato finale; quindi possiamo affermare che:
$$\text{Per } v_D \ge 100\text{ mV} \implies i_D \approx I_S e^{\frac{v_D}{V_T}}$$
Il valore $v_D \ge 100\text{ mV}$ è quel valore tale che rende possibile l’apprezzamento dell’azione di $I_S$, affinché se ne possa apprezzare l’azione nel grafico $i_D/v_D$.

Sotto questa ipotesi ($v_D \ge 100\text{ mV}$) e supponendo che $I_S = 10 \cdot 10^{-15}\text{ A}$, verifichiamo che valore debba assumere $v_D$ per ottenere una corrente $i_D \ge 1\text{ mA}$:
$$i_D \approx I_S e^{\frac{v_D}{V_T}} \implies 10^{-3} = 10 \cdot 10^{-15} e^{\frac{v_D}{V_T}}$$
$$e^{\frac{v_D}{V_T}} = \frac{10^{-3}}{10^{-14}} = \frac{1}{10^{-11}} \implies \frac{v_D}{V_T} = \ln\left(\frac{1}{10^{-11}}\right) \approx 25.32$$
$$v_D = 25.33\, V_T = 25.33 \cdot 0.025 \approx 0.633\text{ V}$$
Si deve avere che $v_D$ valga circa $0.63\text{ V}$ *(nel testo scritto per refuso "63 mV" e "$i_D \ge 1\text{ A}$", ma il calcolo mostra $0.633\text{ V}$ per $1\text{ mA}$)* affinché si possa ottenere una corrente $i_D \ge 1\text{ mA}$.

Nello specifico, è possibile osservare come a piccole variazione della tensione fornita $v_D$ corrispondano delle variazioni di corrente $i_D$; con i medesimi passaggi possiamo tabulare le correnti corrispondenti in funzione delle piccole variazioni della tensione erogata dal generatore $v_D$:

| $V_D$ | $i_D$ |
| :--- | :--- |
| $0.5\text{ V}$ | $5\text{ }\mu\text{A}$ |
| $0.63\text{ V}$ | $1\text{ mA}$ |
| $0.7\text{ V}$ | $14\text{ mA}$ |

> **[Grafico: Caratteristica $i_D$-$V_D$ su scala dei milliampere]**
> - Asse orizzontale: $V_D$ da $0$ a $1\text{ V}$ (tacche a $0.2, 0.4, 0.6, 0.8, 1$).
> - Asse verticale: $i_D$ da $0$ a $3\text{ mA}$ (tacche a $1\text{ mA}, 2\text{ mA}, 3\text{ mA}$).
> - La curva rimane praticamente a $0$ fino a circa $0.5\text{ V}$, poi sale bruscamente intorno a $0.6\text{ V}$–$0.7\text{ V}$, andando rapidamente fuori scala sopra $0.7\text{ V}$.

Osservando il grafico, con un valore $v_D = 0.7\text{ V}$ si finisce già fuori scala; per questo motivo, affinché si possa osservare un minimo effetto di $i_D$ ci si deve trovare in un range di tensione che non vada oltre a $v_D = 0.7\text{ V}$; in generale, per il silicio, non si osservano effetti fintanto che non si eroghi una tensione di almeno $v_D = 0.4\text{ V}$; per il germanio questo valore cambia, a tensioni minori si possono già osservare degli effetti.
Tipicamente, i valori dei dispositivi con cui si lavora sono in silicio e prevedono una tensione maggiore o uguale a $0.6\text{ V}$ o $0.7\text{ V}$ affinché si possano notare gli effetti sulla corrente $i_D$.

*(Nota a margine)*:
- Si può notare qualcosa solo quando l'esponenziale fa $10^9$ ($-1$ trascurato). Il valore di $v_D$ per la quale l'esponente fa $10^9$ (e quindi si abbia una corrente apprezzabile $i_D \simeq 1\text{ }\mu\text{A}$):
  $$1\text{ }\mu\text{A} = 1\text{ fA} \cdot e^{\frac{v_D}{V_T}} \implies v_D = V_T \ln\left(\frac{10^{-6}}{10^{-15}}\right) = 0.025 \ln(10^9) \approx 0.52\text{ V}$$
  $$v_D = 0.025 \ln(10^{12}) \approx 0.69\text{ V}$$
  Sotto tale valore la corrente è praticamente nulla/costante nonostante cresca in modo esponenziale.

---

Come già specificato, la corrente $i_D$ si trova con la seguente formula:
$$i_D = I_S \left[ \exp\left(\frac{v_D}{n V_T}\right) - 1 \right]$$
In cui figurano i seguenti parametri:
- La **corrente di saturazione $I_S$** è una corrente costante che dipende dal materiale utilizzato per la realizzazione del diodo e tipicamente si trova in un range tra $10^{-18}\text{ A}$ (corrente di saturazione in diodi all’arseniuro di gallio) e $10^{-9}\text{ A}$ (corrente di saturazione in diodi al germanio):
  $$10^{-18}\text{ A} \le I_S \le 10^{-9}\text{ A}$$
  $I_S$ è proporzionale ad $n_i^2$ (e infatti varia insieme ad esso una volta che viene cambiato il materiale).
- La **tensione termica $V_T$** è una tensione che varia con la temperatura, a temperatura ambiente è costante e vale:
  $$V_T = 25\text{ mV}$$
- La **tensione applicata $v_D$** con il generatore esterno fornita dall’utente inserendo il diodo in un circuito.
- La **costante $n$** ha un valore che varia da $1.0$ a $1.1$ nei diodi al silicio, viene assunto pari ad $1$ per le applicazioni cui faremo riferimento.

Per cui per i diodi al silicio possiamo assumere la seguente formula per la corrente:
$$i_D = I_S \left[ \exp\left(\frac{v_D}{V_T}\right) - 1 \right]$$

> **[Diagramma: Convenzione di segno su diodo e generatore]**
> Circuito a singola maglia con diodo in alto (anodo a sinistra con `+`, catodo a destra con `-`, tensione $v_D$ ai capi) e generatore $v_D$ in basso (`+` a sinistra, `-` a destra). La corrente $i_D$ entra nell'anodo.

Possiamo pertanto vederlo come un **resistore non lineare**, in cui la legge $i$-$v$ ha un andamento trascendente (mentre nei resistori lineari la legge $i$-$v$ è quella lineare di Ohm: $V = R \cdot i$).

Aiutandoci con il grafico che già abbiamo ottenuto, visto in una scala nell’ordine delle decine di milliAmpére, possiamo affermare che:
- Per $v_D = 0$ non circola corrente, infatti risulta che $e^0 = 1$ per cui, applicando la formula, si ha:
  $$i_D = I_S \left[ \exp\left(\frac{v_D}{V_T}\right) - 1 \right] = I_S [e^0 - 1] = I_S [1 - 1] = 0\text{ A}$$
- Per $v_D < 0$ il diodo essenzialmente **non conduce** perché la corrente $i_D$ che viene generata è molto piccola.
- Per $v_D > 0$ il diodo si trova in **polarizzazione diretta** ma esso **conduce corrente quando $v_D$ assume il valore di tensione di turn-on**, nel nostro caso tale valore di aggira tra $0.5\text{ V}$ e $0.7\text{ V}$. Il valore di turn-on non ha una definizione precisa: esso dipende dalla scala poiché è il valore di tensione per il quale si possa osservare, nella scala del grafico, un minimo contributo in corrente. [Ogni $100\text{ mV}$ c’è un fattore pari a $52$: ogni $100\text{ mV}$ vi è un aumento della corrente di due ordini di grandezza circa].

> **[Grafico: Caratteristica $i_D$-$v_D$ con tensione di turn-on e zero bias]**
> - Asse orizzontale: `Diode voltage (V)` da $-1.5\text{ V}$ a $1.5\text{ V}$.
> - Asse verticale: `Diode current (A)` da $-0.02\text{ A}$ a $0.10\text{ A}$.
> - Punto `Zero bias` segnato nell'origine $(0, 0)$.
> - Punto `Turn-on voltage` segnato intorno a $0.6\text{ V}$–$0.7\text{ V}$, dove la curva inizia a salire quasi verticalmente fino a $0.08\text{ A}$.

Osservando il grafico, la tensione, grossomodo, si blocca una volta superato il valore di turn on: è possibile ottenere grosse escursioni di corrente in funzione di piccoli valori di tensione. Possiamo quindi affermare che con il diodo acceso, quando circola corrente, **la tensione è quasi indipendente dalla corrente applicata**. La definizione di “tensione quasi indipendente” ci riporta a quella di un generatore di tensione.
*(Superato il valore di TURN-ON ($0.5$–$0.7\text{ V}$) basterà una piccola variazione di tensione per avere grandi variazioni di corrente).*

---

Con differenti grafici è possibile osservare le caratteristiche $i$-$v$ del diodo da differenti prospettive:
- Una delle rappresentazioni possibili è il grafico $i$-$v$ in scala semilogaritmica: data la rapida escursione della corrente in funzione di piccole variazione di tensione, è possibile graficare la tensione in scala lineare e la corrente in scala logaritmica per osservare meglio l’escursione di quest’ultima. Il grafico che si ottiene è praticamente una retta (che arriverebbe a toccare il valore di $I_S = 10^{-15}$ se non vi fosse il valore “$-1$” nella formula che fa arrivare la corrente a zero, che in scala logaritmica consiste nel valore $-\infty$, tuttavia, se la scala fosse un po’ più ampia saremmo in grado di osservare che la retta passa per $I_S$; in questo modo, indirettamente, si misura questo valore: si tira una linea e si verifica per quale valore si ottiene).

> **[Grafico: Caratteristica $i$-$v$ in scala semilogaritmica]**
> - Asse orizzontale: `Diode voltage (V)` lineare da $0.0\text{ V}$ a $1.0\text{ V}$.
> - Asse verticale: `Diode current (A)` logaritmica da $10^{-15}\text{ A}$ a $10^{-1}\text{ A}$.
> - La curva è una retta crescente con pendenza costante `Slope ≅ 1 decade/60 mV`, con parametri $I_S = 10^{-15}\text{ A}$ e $V_T = 0.025\text{ V}$.

- Se la $I_S$ aumenta allora diminuisce la soglia di turn on: infatti il germanio, che è il materiale che ha una corrente $I_S$ maggiore rispetto agli altri materiali con il quale viene costruito un diodo ha la minore soglia di turn on. Nel grafico è possibile osservare l’andamento descritto, in cui la freccia di $I_S$ indica la crescita di quest’ultima.

> **[Grafico: Confronto di tre curve $i$-$v$ al variare di $I_S$]**
> - Tre curve esponenziali $A$, $B$, $C$ su scala lineare ($0$–$1.0\text{ V}$, $-0.02$–$0.10\text{ A}$).
> - La curva $A$ ha la tensione di turn-on più bassa (circa $0.55\text{ V}$), seguita da $B$ (circa $0.65\text{ V}$) e $C$ (circa $0.75\text{ V}$). La freccia $I_S$ punta verso l'alto e a sinistra (da $C$ verso $A$), indicando che all'aumentare di $I_S$ la soglia di turn-on diminuisce. Distanza tra curve adiacenti: $\sim 60\text{ mV}$.

---

## Approssimazione dell’equazione del diodo

- Quando $v_D < 0$ si dice che il diodo è in **polarizzazione inversa (reverse bias)**, se si fornisce una tensione $v_D \le -4 V_T$ l’equazione del diodo può essere approssimata come segue:
  $$i_D = I_S \left[ \exp\left(\frac{v_D}{V_T}\right) - 1 \right] \approx -I_S \qquad v_D \le -4 V_T$$
  L’esponenziale con un valore di tensione fornita minore o uguale a $-4 V_T$ assume un valore molto piccolo, infatti viene trascurato e si tiene in considerazione solo il valore “$-1$”.

- Quando $v_D > 0$ si dice che il diodo ha una **polarizzazione diretta (forward bias)**, se si fornisce una tensione $v_D \ge 4 V_T$ l’equazione del diodo può essere approssimata come segue:
  $$i_D = I_S \left[ \exp\left(\frac{v_D}{V_T}\right) - 1 \right] \approx I_S \exp\left(\frac{v_D}{V_T}\right) \qquad v_D \ge 4 V_T$$
  L’esponenziale con un valore di tensione fornita maggiore o uguale a $4 V_T$ assume un valore elevato, infatti viene trascurato il termine “$-1$” poiché irrilevante rispetto al valore assunto dall’esponenziale.

Si noti che le approssimazioni sono state effettuate per i valori di $v_D$ maggiori o uguali a $\pm 4 V_T$, dato che $V_T = 25\text{ mV}$ a temperatura ambiente, **le approssimazioni sono state effettuate per valori di $v_D = \pm 100\text{ mV}$**, il valore al di là del quale si hanno informazioni significative sul grafico della corrente.

---

## Coefficienti di temperatura del diodo

Risolvendo la legge del diodo per ricavare la tensione $v_D$ (quindi applicando la formula inversa a quella già vista), otteniamo:
$$v_D = V_T \ln\left(\frac{i_D}{I_S} + 1\right) = \frac{kT}{q} \ln\left(\frac{i_D}{I_S} + 1\right)$$

Se la corrente $i_D$ è abbastanza grande, ovvero se $i_D \gg I_S$, il “$+1$” è trascurabile, per cui:
$$v_D \approx \frac{kT}{q} \ln\left(\frac{i_D}{I_S}\right)$$

Considerando che $I_S$ è proporzionale ad $n_i^2$, che varia fortemente con la temperatura. Si può trovare, derivando $v_D$ rispetto alla temperatura, la seguente equazione:
$$\frac{dv_D}{dT} = \frac{v_D - V_{G0} - 3 V_T}{T}$$

Si dimostra che la variazione di tensione fornita al diodo rispetto alla temperatura dipende dalla tensione stessa $v_D$ e da una tensione $V_{G0}$ che è l’equivalente in tensione dell’energia di gap: L’energia di gap, a temperatura ambiente, vale $E_G = 1.12\text{ eV}$, per ottenere l’equivalente in volt si divide per la carica:
$$V_{G0} = \frac{E_G}{q} = 1.12\text{ V}$$

Assumendo una tipica tensione fornita $v_D = 0.65\text{ V}$ e la tensione termica a temperatura ambiente $V_T = 0.025\text{ V}$, alla temperatura $T = 300\text{ K}$ otteniamo:
$$\frac{dv_D}{dT} = \frac{(0.65 - 1.12 - 3 \cdot 0.025)}{300} = -1.82\text{ mV/K}$$
*(Nota: nel testo originale è scritto per refuso `0.0025` invece di `0.025`, ma il risultato `-1.82 mV/K` corrisponde a `3 * 0.025 = 0.075`)*.

Seppur in modo approssimato, abbiamo ottenuto che polarizzando il diodo con una corrente costante in modo da ottenere una tensione iniziale di $v_{D0} = 0.65\text{ V}$ e riscaldando quest’ultimo con una qualsiasi fonte di calore la tensione fornita calava: da $0.65\text{ V}$ il valore diminuiva di circa $2\text{ mV}$ per ogni grado Kelvin.
**Quindi un diodo polarizzato con corrente costante ha una tensione che intorno a valori critici cala in funzione della temperatura di un fattore pari a $-1.82\text{ mV/K}$ (circa $2\text{ mV}$ per ogni grado Kelvin).**

### Esempio: Dispositivi PTAT
Con le nozioni ottenute è possibile creare un termometro che si basi sulla variazione della tensione fornita al diodo rispetto alla temperatura, ovvero il funzionamento di un tipico termometro elettronico.
Si prendono due diodi e questi vengono polarizzati con due correnti note: $i_1$ e $i_2$; si fa in modo che una delle due correnti sia $M$ volte l’altra:
$$i_1 = M i_2$$
Possiamo allora scrivere le formule per ricavare le tensioni fornite ai diodi: $v_{D1}$ e $v_{D2}$:
$$v_{D1} = V_T \ln\left(\frac{i_{D1}}{I_S}\right) \qquad v_{D2} = V_T \ln\left(\frac{i_{D2}}{I_S}\right)$$
Viene quindi letta la differenza tra queste due tensioni: mediante un amplificatore viene amplificata tale differenza, viene inviata ad un apposito convertitore digitale e viene manipolato il segnale digitalizzato in modo da calcolare tale differenza.
La differenza che si ottiene è praticamente:
$$v_{D1} - v_{D2} = V_T \ln\left(\frac{i_1}{I_S}\right) - V_T \ln\left(\frac{i_2}{I_S}\right) = V_T \ln\left(\frac{i_1}{i_2}\right) = \frac{kT}{q} \ln\left(\frac{i_1}{i_2}\right)$$
*(Nota: nel testo originale il rapporto finale nel logaritmo è scritto $i_2/i_1$ per refuso, ma da $\ln(i_1) - \ln(i_2)$ segue $\ln(i_1/i_2)$).*

Come abbiamo fissato, le due correnti sono proporzionali: $i_1 = M i_2$ per cui otterremo:
$$v_{D1} - v_{D2} = \frac{kT}{q} \ln\left(\frac{i_1}{i_2}\right) = \frac{kT}{q} \ln(M)$$
Per cui **la differenza di tensione $v_{D1} - v_{D2}$ è proporzionale alla temperatura assoluta.**

Una delle caratteristiche celate ma fondamentali del funzionamento di questo circuito è che **i due diodi hanno la stessa corrente di saturazione $I_S$**: abbiamo la certezza che ciò venga rispettato quando i due diodi appartengono alla stessa fetta di silicio: hanno in comune la stessa corrente di saturazione dato che essa dipende dal materiale.

Questo sta alla base di un **dispositivo PTAT: Proportional-To-Absolute-Temperature**, un circuito sul quale si basa un termometro elettronico. Quest’ultimo avrà il seguente schema:

> **[Diagramma a blocchi: Termometro elettronico PTAT]**
> Catena da sinistra a destra:
> 1. `PTAT voltage generator` (genera le due tensioni proporzionali alle correnti) $\to$ ingressi `+` e `-` di un blocco `Amplification` (amplificatore differenziale `A`).
> 2. Uscita dell'amplificatore $\to$ `A/D Converter` (convertitore Analogico/Digitale).
> 3. Bus a `n` bit $\to$ `Digital scaling and offset`.
> 4. Uscita $\to$ `Display`.

- Un generatore PTAT che genera le correnti in maniera che l’una sia multipla dell’altra.
- Un amplificatore differenziale che amplifica la differenza tra le due tensioni $v_{D1} - v_{D2}$, quest’ultimo è fondamentale affinché la misurazione sia accurata poiché devono essere manipolate tensioni molto piccole, che devono essere necessariamente amplificate e non distorte affinché possano essere correttamente elaborate.
- La differenza tra le due tensioni amplificata viene passata ad un convertitore Analogico/Digitale, che convertendola genera una parola formata da un numero $n$ di bit.
- La sequenza di bit viene passata ad un opportuno dispositivo di scaling che consente la dimostrazione sul display della temperatura percepita.

---

## Diodi sotto polarizzazione inversa (Non passa corrente)

Quando si lavora in condizioni di polarizzazione inversa nei diodi si ha una corrente che ha verso positivo *(nel riferimento inverso)* ed una tensione che ha un andamento negativo.
**Per evitare di lavorare con una tensione negativa è possibile definire la tensione inversa (reverse) definita come l’inverso della tensione diretta:**
$$V_R = -V_D$$
Di conseguenza, il potenziale della giunzione risulta essere: $\varphi_j \to \varphi_j + V_R$.

Tenendo in considerazione la tensione inversa possiamo verificare come cambia l’equazione della regione di carica spaziale:
Essa si trova come somma delle due aree di carica: $w_D = x_p + x_n$, nello specifico:
$$w_D = x_p + x_n = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)(\varphi_j + V_R)} = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)\varphi_j \left(1 + \frac{V_R}{\varphi_j}\right)} = w_{d0}\sqrt{1 + \frac{V_R}{\varphi_j}}$$

> **[Grafico: Potenziale $\varphi(x)$ in polarizzazione inversa]**
> - Asse orizzontale $x$ con $-x_p$ e $x_n$ (larghezza a riposo $w_{d0}$).
> - Asse verticale $\varphi(x)$ da $\varphi_p$ fino a $(\varphi_j + V_R)$. La barriera di potenziale aumenta all'aumentare di $V_R$.

Possiamo suddividere, per comodità, i termini sotto radice *(con prodotto, non somma; nel testo appare un `+` per refuso)*:
$$w_D = x_p + x_n = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)\varphi_j} \cdot \sqrt{1 + \frac{V_R}{\varphi_j}} = w_{D0}\sqrt{1 + \frac{V_R}{\varphi_j}}$$
In questo modo possiamo ottenere sotto la prima radice una quantità “misurabile”: la regione di carica spaziale iniziale quando vi è una polarizzazione nulla, definiamo questa quantità $w_{d0}$; il secondo termine sotto radice, invece, è la variazione che si ottiene in seguito alla polarizzazione.
In questo modo si sorvola sul problema della conoscenza delle quantità di drogante ($N_A$ ed $N_D$) che potrebbero anche non essere costanti.

Chiaramente, più aumenta la tensione inversa (che è opposta alla tensione diretta: $v_r = -v_d$) e più aumenta la regione di carica spaziale (si estende).

Nei vari grafici possiamo notare quanto segue:
- La regione di carica spaziale aumenta in larghezza, poiché l’altezza dipende dalla carica;
- Estendendosi la regione di carica spaziale aumenta anche l’area del campo elettrico (il “triangolo” che lo rappresenta ha un’area maggiore);
- Insieme all’area del campo elettrico, aumenta anche la barriera di potenziale.

> **[Grafici: Effetto dell'aumento di $V_R$ su $\rho(x)$, $E(x)$ e $\varphi(x)$]**
> Tre pannelli affiancati:
> 1. **Regione di carica spaziale ($\rho(x)$):** aumenta in larghezza (frecce rosse spingono $-x_p$ verso sinistra e $x_n$ verso destra), l'altezza rimane $-qN_A$ e $+qN_D$, quindi l'area dei rettangoli cresce.
> 2. **Campo elettrico ($E(x)$):** aumenta l'area del triangolo negativo (il picco scende più in basso e la base $[-x_p, x_n]$ si allarga).
> 3. **Barriera di potenziale ($\varphi(x)$):** aumenta all'aumentare del campo, quindi la curva sale fino a un livello più alto $\varphi_j + V_R$.

Quanto detto vale per l’aumento della tensione inversa. Data la legge che le lega, quando aumenta la tensione inversa diminuisce quella diretta; quindi possiamo dire che gli stessi effetti ottenuti nei grafici si ottengono alla diminuzione della tensione diretta, mentre sono totalmente opposti se quest’ultima cresce.
[Dualmente possiamo osservare che diminuendo la tensione diretta $v_D$ aumenta quella inversa $v_R$, tuttavia, questo caso è meno frequente poiché se si diminuisse troppo il valore di $v_D$ si rischierebbe che non circola corrente (al di sotto di $100\text{ mV}$ non si notano più effetti)].

Più si polarizza in tensione inversa e più cresce il campo elettrico; questo vuol dire che all’interno della regione di carica spaziale si iniziano a creare coppie elettroni-lacune, che possono partecipare alla conduzione. Viene allora generata una corrente non costante, essa è **la corrente inversa di saturazione**, che risulta essere più grande della corrente di saturazione nel caso di tensione diretta ($I_S$), infatti essa potrebbe anche risultare misurabile. È possibile ricavare tale corrente inversa di saturazione come segue:
$$I_S = I_{S0}\sqrt{1 + \frac{V_R}{\varphi_j}}$$
Man mano che la tensione inversa $v_R$ aumenta, la corrente inversa di saturazione aumenta di conseguenza, infatti non è costante.

---

Se viene aumentata eccessivamente la tensione inversa si ha la **rottura della giunzione (junction breakdown)**, in realtà non è una vera e propria rottura, ciò che accade è quanto segue: sotto opportune condizioni di drogaggio, aumentando la tensione inversa $v_R$ aumenta anche il campo elettrico della regione di carica spaziale, diremo che il diodo entra nella *breakdown region*, di conseguenza la corrente aumenta rapidamente.

> **[Grafico: Caratteristica $i$-$v$ in regione di breakdown]**
> - Asse orizzontale: `Diode voltage (V)` da $-5\text{ V}$ a $1\text{ V}$.
> - Asse verticale: `Diode current (A)` da $-0.2\text{ A}$ a $0.1\text{ A}$.
> - A $0\text{ V}$ c'è il punto di riferimento $(0,0)$. Spostandosi verso sinistra (tensioni negative), la corrente rimane quasi nulla fino alla tensione di rottura $-V_Z$ (circa $-4\text{ V}$), dove la curva scende quasi verticalmente con pendenza $\text{Slope} = \frac{1}{R_Z}$.
> - Riquadro interno (`TC of V_Z`): mostra la soglia a $5.6\text{ V}$ ($V_Z$) dove il coefficiente di temperatura cambia segno.

Nel grafico, la tensione parte da $0\text{ V}$ (in cui vi è il “pallino” di riferimento), aumentare la tensione inversa significa spostarsi per tensioni negative, per cui valuteremo il grafico spostandoci da destra a sinistra, aumentando la tensione negativamente (questo perché nel grafico si sta considerando la $v_D$ e non la $v_R$, per cui, dato che $v_R = -v_D$, aumentando la $v_R$ aumenta $-v_D$, ovvero $v_D$ aumenta negativamente).
Arrivato ad una certa tensione $V_Z$, detta **“tensione di rottura” (breakdown voltage)**, il grafico della corrente inizia a scendere: questo significa che la corrente inversa $i_R$ sta aumentando negativamente (decresce perché nel grafico è rappresentata $i_D$).

Supponendo di cambiare il posizionamento del diodo, possiamo lavorare direttamente con la tensione inversa $v_R$ e la corrente inversa $i_R$: noteremo un aumento positivo nel grafico poiché stavolta non lo stiamo valutando in funzione di $-v_D$ e $-i_D$ ma in funzione di $v_R$ e $i_R$.
Si tenga presente che il diodo è un resistore non lineare, questo significa che cambiando il verso di quest’ultimo varia l’andamento della corrente.

> **[Diagramma: Circuito e grafico nel primo quadrante $(v_R, i_R)$]**
> - Sinistra: circuito con generatore $-v_D = v_R$ (`+` in alto) collegato al catodo (`K`) del diodo; la corrente $i_R = -i_D$ entra nel catodo.
> - Destra: grafico $i_R$ vs $v_R$ nel primo quadrante: la corrente è nulla fino a $V_Z$, poi sale ripidamente verso l'alto.

**NB!** La corrente che scorre non è la corrente di deriva, seppur è opposta alla corrente di diffusione. Tale corrente appartiene ad un altro modello, che affronteremo a breve.

$V_Z$ è un valore che dipende dal livello di drogaggio della zona meno drogata “$N$”:
$$V_Z \propto \frac{1}{N} \qquad [2\text{ V} \le V_Z \le 2000\text{ V}]$$
Dato che “$N$” può variare in diversi ordini di grandezza, anche $V_Z$ può variare in più ordini di grandezza. È possibile costruire dei diodi con un valore di tensione di rottura prefissata: esistono diodi che hanno tale tensione talmente elevata da non entrare in gioco, altri invece che la sfruttano a proprio vantaggio.
Nei diodi che sfruttano la tensione di rottura si ha la possibilità di avere una conduzione di corrente inversa in una determinata regione, il che significa che può essere “programmato” il valore della tensione attraverso il drogaggio, scegliendo il dispositivo con un opportuna tensione (es: un diodo Zener da $5\text{ V}$).

Esistono due meccanismi differenti di breakdown:
1. **Meccanismo a valanga (avalanche breakdown)**
2. **Meccanismo Zener (Zener breakdown)**

Per quanto i due meccanismi di attivazione siano differenti, il diodo che viene adoperato è sempre lo stesso: **il diodo Zener**.

### 1. Meccanismo a Valanga
Il meccanismo a valanga si ha tipicamente per tensioni di breakdown alte: $V_Z \ge 5.6\text{ V}$.
Come già detto, aumentando la tensione inversa aumenta anche il campo elettrico e di conseguenza anche la corrente inversa. Il campo elettrico aumenta fino a raggiungere livelli piuttosto elevati, in questo scenario elettroni e lacune possono acquistare una notevole velocità con il quale si spostano, per cui acquisiscono una notevole energia con il quale possono urtare le particelle del reticolo.
Se una lacuna o un elettrone ha un’energia sufficiente, può urtare un atomo in modo che si rompa il legame covalente che lo unisce all’altro atomo e si crei una nuova coppia elettrone-lacuna, che si unisce alla conduzione; questa nuova coppia può acquisire una notevole energia che potrebbe urtare un altro atomo e portare alla formazione di un’altra coppia elettrone-lacuna, e si continua “a valanga” con questo meccanismo, da cui prende il nome.
La chiave del funzionamento è l’alto valore del campo elettrico che innesca il movimento degli elettroni e delle lacune che, spezzando man mano i legami covalenti delle altre particelle, danno vita all’effetto “a valanga”.

> **[Diagramma: Collisione ionizzante a valanga (`Ionizing collision`)]**
> Un elettrone (`-`) ad alta energia urta un atomo del reticolo, generando una coppia elettrone (`-`) + lacuna (`+`); a loro volta questi accelerano e urtano altri atomi generando ulteriori coppie in cascata.

### 2. Meccanismo Zener
Il meccanismo Zener invece si ha quando il diodo è pesantemente drogato, nello specifico quando la regione meno drogata subisce un pesante drogaggio. In questa situazione si ha un elevato campo elettrico ma questo è confinato una regione spaziale molto ristretta, infatti dalla formula di quest’ultima:
$$w_D = x_p + x_n = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)(\varphi_j + V_R)}$$
Risulta evidente che la regione spaziale è indirettamente proporzionale alla concentrazione di drogante: avendo un drogaggio notevole (poiché anche la parte meno drogata subisce un drogaggio notevole), il valore di questa regione viene notevolmente diminuito, per cui essa risulta essere un’area molto ristretta.
Avendo un campo elettrico elevato confinato in una regione molto piccola si ha l’effetto che in meccanica quantistica prende il nome di **effetto tunnel**: questo effetto si osserva quando si hanno delle barriere di potenziale estese in aree sottili, **esiste una probabilità finita che una particella riesca ad attraversare questa barriera.**
Praticamente, quel che accade è che si ha un piegamento della banda di valenza e della banda di conduzione, in modo che entrambe mantengano sempre la distanza di gap (per cui si piegheranno in modo equivalente), tuttavia, siccome questo accade in una zona molto ristretta (nel grafico possiamo notare una barriera “triangolare” in uno spazio molto ristretto), può capitare che un elettrone possa passarvi attraverso, passando così dalla banda di valenza a quella di conduzione.
Quando il drogaggio nella zona meno drogata è “meno concentrato” la barriera rimane comunque la stessa ma l’area è maggiore quindi gli elettroni non riescono ad oltrepassarla (non interviene l’effetto tunnel).

> **[Diagramma a bande: Effetto tunnel Zener]**
> Banda di conduzione $E_C$ (in blu) e banda di valenza $E_V$ (in verde) separate dal `GAP`. Nella giunzione fortemente drogata le bande si piegano ripidamente formando una barriera triangolare sottile (evidenziata in rosa). Un elettrone ($e^-$) nella banda di valenza attraversa per effetto tunnel la barriera orizzontalmente passando nella banda di conduzione.

*(Nota: Campo elettrico elevato, capace di strappare gli elettroni dal legame covalente senza nessun tipo di impatto; a livello pratico i due meccanismi sono indistinguibili se non per la temperatura).*

Da un punto di vista corrente-tensione ($i$-$v$) è indistinguibile la differenza tra i due meccanismi. La differenza la si percepisce solo dal punto di vista della **temperatura**:
- **Per il meccanismo a valanga** si ha che all’aumentare della temperatura le particelle si agitano (vibrano), aumentando la vibrazione degli atomi aumentano gli urti della particella che occupa la regione svuotata. Questo significa che, dato che la probabilità che avvenga un urto aumenta in funzione della temperatura, si necessita di un’energia minore affinché l’urto avvenga poiché, appunto, vi sono più urti. Quello che in realtà si desidera ottenere è che la temperatura influisca il meno possibile: si vorrebbe avere un numero minore di urti in modo che il campo elettrico si “carichi” e dia una certa energia (velocità) all’elettrone che urterà l’atomo; se aumenta la probabilità che avvenga un urto non si accumula sufficiente energia: non appena avviene un urto viene persa l’energia accumulata. In altre parole: **aumentando la temperatura aumentano gli urti, che avvengono con probabilità più alta ma ad energia minore.**
  Allora per il meccanismo a valanga si necessita che all’aumentare della temperatura aumenti anche il campo elettrico perché in questo modo l’urto avviene con più energia e, anche se vi sono un numero maggiore di urti, questi avvengono con un’energia maggiore (nel poco spazio dell’urto la particella accelera maggiormente).
  Quanto dedotto ci porta ad affermare che **se cresce la temperatura, affinché il meccanismo a valanga avvenga, cresce anche il valore della tensione di breakdown $V_Z$.**
- **Per il meccanismo Zener** si ha un campo elettrico talmente elevato che riesce esso stesso a strappare l’elettrone da un legame covalente tra atomi, facendolo saltare dalla banda di valenza alla banda di conduzione per effetto tunnel.
  Se si aumenta la temperatura viene fornita energia dall’esterno, per cui l’energia che serve affinché si strappi l’elettrone dal proprio legame diminuisce: si può diminuire l’intensità del campo elettrico perché viene fornita energia esterna (in precedenza bastava già il campo stesso a strappare via l’elettrone, fornendo ulteriore energia a quest’ultimo si necessita di meno intensità di campo per strappare via l’elettrone).
  Allora per il meccanismo Zener si necessita che all’aumentare della temperatura diminuisca anche il campo elettrico.
  Quanto dedotto ci porta ad affermare che **se cresce la temperatura, affinché il meccanismo Zener avvenga, diminuisce anche il valore della tensione di breakdown $V_Z$.**

Indipendentemente dal meccanismo, il diodo che funziona con una certa tensione di breakdown viene commercialmente chiamato diodo Zener. Per capire se questo diodo funziona con un meccanismo a valanga o con un meccanismo Zener si deve studiare il suo comportamento in funzione della temperatura: **se la tensione di breakdown aumenta all’aumentare della temperatura allora il diodo funziona con meccanismo a valanga, se invece la tensione di breakdown diminuisce quando la temperatura aumenta allora il meccanismo sarà quello Zener.**
Da un punto di vista della modellistica il funzionamento non varia: la differenza sta nel comportamento rispetto alla temperatura, per cui solo se il modello è orientato alla specifica sulla temperatura è importante capire quale sia il meccanismo utilizzato dal dispositivo; se la temperatura non è presa in considerazione non è evidente alcuna differenza tra un diodo Zener con meccanismo a valanga ed un diodo Zener con un meccanismo Zener.

Un diodo a giunzione PN si comporta come un interruttore: fintanto che la tensione è positiva ma non raggiunge i valori di $0.6\text{ V}$–$0.7\text{ V}$ non conduce una corrente significativa (perché è molto bassa). Se la tensione è negativa l’unico apprezzamento di corrente è quello della corrente di diffusione *(in realtà di deriva dei portatori minoritari)*, data per effetto del campo elettrico che fa spostare i portatori minoritari, ma anche tale effetto di corrente è irrilevante, a meno che la tensione non scende al punto di raggiungere il valore di breakdown ($V_Z$): in tal caso la tensione porterebbe alla rottura del diodo a giunzione PN. Quest’ultimo non può lavorare in tale regione, saranno diodi come il diodo Zener a poter lavorare nella regione di breakdown, “spegnendosi” al di fuori di essa.

**Regione Zener:** la regione Zener o zona di Breakdown è la regione in cui scorre la corrente inversa $I_R$ con andamento crescente. Si ricordi che la corrente è positiva e procede dalla regione n alla regione p.
La zona Zener si riconosce dalla salita della corrente inversa $I_R$.

---

## Il diodo Zener

Il Diodo Zener è un diodo che viene progettato per operare nella zona di breakdown, in prossimità della tensione di Zener $V_Z$, in cui la caratteristica (curva) del diodo diventa quasi verticale, indipendentemente dal meccanismo. Viene rappresentato dal simbolo circuitale a lato.

> **[Diagramma: Simbolo circuitale e modello equivalente del diodo Zener]**
> - Simbolo: come il diodo normale, ma la barretta verticale del catodo ha due alette piegate alle estremità (a forma di "Z").
> - Modello equivalente in regione di breakdown: serie tra un resistore $R_Z$ (in alto) e un generatore di tensione continua $V_Z$ (polo `+` rivolto verso il catodo, `-` verso l'anodo).

In un diodo normale viene applicata normalmente una tensione fra anodo (regione p) e catodo (regione n), come indicato dalla parte blu del grafico rappresentato, causandone in tal modo una **polarizzazione diretta**. In questo modo il diodo è operativo nella sua zona caratteristica, corrispondente al quadrante superiore destro del piano.
Quando invece viene applicata una **polarizzazione inversa**, come indicato nella parte rossa del grafico, il diodo lavora nel quadrante inferiore sinistro del piano.

> **[Grafico: Caratteristica completa $I$-$V$ del diodo Zener e circuiti di polarizzazione]**
> - Primo quadrante (blu, `polarizzazione diretta`): corrente $I$ entra nell'anodo `A`, tensione $V$ positiva. La curva sale esponenzialmente dopo $V_\gamma$.
> - Terzo quadrante (rosso, `polarizzazione inversa`): corrente $I$ entra nel catodo `K`, tensione $V$ negativa. La corrente rimane nulla fino a $-V_Z$, poi scende quasi verticalmente con pendenza $\frac{\Delta I}{\Delta V} = \frac{1}{R_D}$ (o $1/R_Z$).
> - In basso (`Approssimazione`): linearizzazione a tratti della caratteristica diretta: retta con pendenza $\tan\alpha = 1/R_D$ che interseca l'asse $V$ in $V_\gamma$, modellata come interruttore ideale in serie a generatore $V_\gamma$ e resistenza $R_D$ (o diodo ideale con $V$ e $I$).

Un Diodo Zener è costituito in modo da poter lavorare in zona di **polarizzazione inversa**, infatti lo abbiamo presentato come un diodo che lavora con tale polarizzazione. Il valore di $V_Z$ dipende dalla resistività delle due giunzioni, infatti varia con il drogaggio delle due zone (delle due giunzioni); è possibile fabbricare diodi Zener con un valore di $V_Z$ variabile tra $2\text{ V}$ e circa $100\text{ V}$.

Nella regione Zener, ovvero nella regione in cui scorre una corrente positiva (da n a p) crescente corrispondente ad una tensione al di là della tensione di breakdown $V_Z$, si ha una tensione costante e, assumendo che la salita sia lineare, si ha una certa resistenza che è caratterizzata proprio dalla pendenza della retta crescente (ad esempio, se fosse totalmente perpendicolare all’asse $V_R$ la resistenza sarebbe nulla).
Tipicamente la resistenza $R_Z$ ha un valore molto piccolo:
$$R_Z \le 100\text{ }\Omega$$
La corrente che scorre all’interno del diodo Zener è una corrente che può diventare incontrollata: essa deve essere limitata altrimenti il diodo andrebbe distrutto, per cui è necessario fornire una certa tensione affinché la corrente risulti limitata e non dannosa per il diodo stesso.

Si noti che il diodo Zener è in grado di lavorare sotto condizione di polarizzazione inversa, tuttavia, se polarizzato con una polarizzazione diretta, quest’ultimo si comporta come un comune diodo a giunzione pn.

---

## Effetti capacitivi delle giunzioni pn

Sia i diodi basati su polarizzazione diretta sia quelli basati su polarizzazione inversa hanno degli effetti capacitivi associati alle giunzioni pn;
Abbiamo cariche positive da un lato e cariche negative dall’altro e tali cariche possono variare in funzione della tensione applicata.
**Gli effetti capacitivi impediscono alla tensione all’interno del diodo di variare in maniera istantanea** (come nel condensatore e nell’induttore, la tensione non può avere delle discontinuità di prima specie).

### Effetti capacitivi in polarizzazione inversa

In un diodo con **polarizzazione inversa** possiamo osservare solo **un effetto capacitivo**, dovuto all’accumulo di carica nella regione di carica spaziale.
In questo scenario abbiamo una quantità di carica nella regione n ($Q_n$) che equivale, in valore assoluto, alla quantità di carica nella regione opposta p ($Q_p$): $Q_n = |Q_p|$.
Tale carica è data dagli atomi di drogante che sono ionizzati, quindi dipende da particelle che sono esattamente uguali alle particelle di atomi di drogante inserite. Moltiplicando la concentrazione per la singola carica si ottiene la carica per $\text{cm}^3$, moltiplicando anche per il volume si ottiene la carica totale:
$$Q_n = (q N_D) x_n A$$
- $q =$ carica
- $N_D =$ concentrazione ($q N_D =$ carica per $\text{cm}^3$)
- $x_n =$ regione di carica spaziale della giunzione “n”
- $A =$ area dispositivo ($x_n A =$ volume)

[Abbiamo ricavato solo $Q_n$ ma, dualmente, otteniamo anche $Q_p$, in quanto quest’ultima è esattamente opposta a $Q_n$, infatti in valore assoluto si eguagliano].

Si supponga adesso si voglia considerare tale carica non più in funzione della sola regione sul quale si trova, ma in funzione dell’intero semiconduttore, ovvero dell’intera regione di carica spaziale $w_d$. Partiamo dal presupposto che deve accadere che $N_D x_n = N_A x_p$ perché le cariche nei due lati devono essere uguali affinché si abbia la neutralità del semiconduttore. Da questa uguaglianza scriviamo $x_p$ (o $x_n$) come segue:
$$N_D x_n = N_A x_p \implies x_p = \left(\frac{N_A}{N_D}\right) x_n$$
*(Nota: nel testo originale il rapporto è scritto $N_A/N_D$ per refuso; da $N_D x_n = N_A x_p$ segue $x_p = \frac{N_D}{N_A} x_n$, che poi porta correttamente a $x_n = \frac{N_A}{N_D + N_A} w_d$).*

Per definizione, la regione di carica spaziale è data dalla somma tra la regione di carica della giunzione “n” e quella della giunzione “p”, per cui è possibile sostituire l’uguaglianza trovata nella formula che descrive la regione di carica spaziale (totale):
$$w_d = x_n + x_p = x_n + \left(\frac{N_D}{N_A}\right) x_n$$
A partire da questa formula possiamo esplicitare $x_n$ (regione di carica spaziale della giunzione n) in funzione di $w_d$ (regione di carica spaziale totale):
$$x_n = \frac{N_A}{N_D + N_A} w_d$$
Avendo ottenuto $x_n$ in funzione di $w_d$ è possibile scrivere l’equazione della carica in funzione della regione di carica totale:
$$Q_n = (q N_D) x_n A = q N_D \left[\frac{N_A}{N_D + N_A} w_d\right] A = q \left[\frac{N_D N_A}{N_D + N_A}\right] w_d A$$
Si tenga presente che possiamo sostituire con l’operatore parallelo il rapporto tra la somma ed il prodotto delle concentrazioni, ottenendo così in forma compatta la medesima formula:
$$Q_n = q [N_A \parallel N_D] w_d A$$

Per avere un effetto capacitivo si deve avere una relazione tra carica e tensione: per definizione la capacità è data da una quantità di carica che si accumula attraverso l’azione di una tensione ($q = CV \to C = \frac{q}{V}$).
Nel caso del diodo con polarizzazione inversa l’effetto capacitivo è dato dal fatto che $Q_n$ è la carica totale accumulata, mentre la tensione si trova nella definizione di regione di carica spaziale $w_d$, infatti esplicitando la formula per ricavare $w_d$ ricaviamo la relazione diretta tra carica e tensione:
$$w_d = w_{d0}\sqrt{1 + \frac{v_R}{\varphi_j}} \implies Q_n = q \left[\frac{N_D N_A}{N_D + N_A}\right] w_d A = q \left[\frac{N_D N_A}{N_D + N_A}\right] \left[w_{d0}\sqrt{1 + \frac{v_R}{\varphi_j}}\right] A$$
La carica dipende in maniera non lineare dalla tensione applicata.

### Capacità di giunzione
In questo scenario preferiamo non definire la capacità con la solita definizione: $C = \frac{q}{V}$ poiché questa relazione è “poco utile” al nostro fine (è una relazione lineare e noi abbiamo una capacità non lineare).
Preferiremo piuttosto definire quest’ultima in funzione della regione di carica spaziale (totale), nello specifico vorremmo capire cosa accade alla variazione di carica quando viene variata la tensione applicata.
**Se si varia la tensione di una certa quantità, qual è l’incremento di carica corrispondente?**
L’incremento di carica a seguito di un incremento di tensione definisce una derivata, che ci porta alla definizione di una **capacità incrementale**, che prende il nome di **capacità di giunzione**:
Fissata la tensione reverse $v_R$ fornita al diodo, la capacità di giunzione $C_j$ dà informazioni circa l’aumento della carica $Q_n$ a fronte dell’aumento della tensione da $v_R$ a $\Delta v_R$.
$$C_j = \frac{dQ_n}{dV_R} = \frac{C_{j0} A}{\sqrt{1 + \frac{V_R}{\varphi_j}}}$$
Questa relazione è più adatta alla nostra situazione poiché, come già detto, la capacità legata agli effetti capacitivi del diodo è una capacità non lineare, in cui la relazione $C = \frac{q}{V}$ ha poco significato.
$C_{j0}$ è il valore della capacità (incrementale) di giunzione che si ottiene quando $V_R = 0$ e quando $A = 1$, per questo motivo prende il nome di **capacità di giunzione a polarizzazione nulla e area unitaria**:
$$C_{j0} = \frac{\varepsilon_s}{w_{d0}} \left[\frac{\text{F}}{\text{cm}^2}\right]$$
*(Effetto capacitivo: viene scomodo lavorare con dispositivi non lineari, quindi cerchiamo di capire qual è il punto di lavoro $V_R$ e ci spostiamo rispetto ad esso).*

[Nella definizione di questa capacità manca l’area poiché essa è definita in $\text{F/cm}^2$ e non in $\text{F}$, infatti l’area viene inclusa quando si considera la capacità di giunzione $C_j$].
$C_{j0}$ può essere vista come la capacità di un condensatore a facce piane e parallele immerso in un dielettrico con costante dielettrica $\varepsilon_s$ (quella del silicio) e a distanza $w_{d0}$.

> **[Grafico: Analogia con il condensatore a facce piane tramite le "lamine di carica"]**
> Profilo rettangolare della densità di carica $\rho(x)$ (in blu) con l'aggiunta di due sottili "lamine di carica" ai bordi esterni (in rosso) che si allargano quando aumenta $V_R$, poste a distanza $w_{d0}$ l'una dall'altra.

Fisicamente, questa definizione ha il seguente significato: aumentando la tensione aumenta anche la carica, il che significa che la regione di carica rappresentata nel grafico si “allarga” di una certa quantità, delle “lamine di carica”; le lamine di carica distano di una quantità $w_{d0}$, poiché lavoriamo con il silicio, la sua costante dielettrica la definiamo come $\varepsilon_s$; questo comportamento è analogo a quello che si otterrebbe con un condensatore piano (a facce piane e parallele) mettendo una certa carica in entrambe le armature, poste ad una distanza $w_{d0}$.

$C_{j0}$ è un parametro legato al processo tecnologico: dipende dalle varie concentrazioni $N_D$ ed $N_A$, da $\varphi_j$... Mentre l’area è un parametro legato esclusivamente al progetto: è modificabile come si preferisce. Per questo motivo viene lasciata al di fuori nella formula della capacità di giunzione a polarizzazione nulla $C_{j0}$ e viene definita quest’ultima con area unitaria: lasciando la definizione con un’area unitaria essa prescinde dalla forma del dispositivo; in questo modo il progettista provvede ad utilizzare un’area adeguata alla capacità $C_j$ mentre il diodo può essere creato da terze parti con un opportuno $C_{j0}$ che prescinde dalla forma del dispositivo sul quale verrà montato.

### Diodi Varactor
*(Diodo utilizzato come condensatore con polarizzazione inversa)*
Visti gli effetti capacitivi, alcuni diodi possono essere impiegati con dei profili particolari (in cui $N_A$ ed $N_D$ sono variabili) sfruttando queste caratteristiche, venendo quindi controllati come dei veri e propri condensatori; quest’ultimi prendono il nome di **diodi varactor**.
Essi si comportano come dei condensatori controllati in tensione (e quindi sono “programmabili” poiché controllando la tensione si può agire sulla capacità); vengono utilizzati ad esempio nei circuiti a radiofrequenza, questi circuiti sono praticamente dei circuiti $L$-$C$ che devono essere opportunamente “accordati” affinché ricevano la frequenza opportuna.

> **[Diagramma: Circuito accordatore $L$-$C$ con diodi varactor back-to-back]**
> Un nodo superiore alimentato da $V_{DD}$ si collega a due induttori in parallelo (uno a sinistra, uno a destra, con un generatore di segnale `+` a sinistra). I due rami scendono verso una coppia di diodi varactor collegati in configurazione *back-to-back* (catodi uniti al centro, anodi verso i rispettivi induttori). Il nodo centrale tra i due catodi è collegato a una tensione di controllo $V_C$ generata da un `Circuito Elettronico` (`VC tensione di controllo`).

Questi circuiti possono essere realizzati con due induttori collegati a due diodi che sono connessi nella modalità *back-to-back*, in modo che tra essi non circoli corrente, emulando così il funzionamento di un condensatore; controllando la tensione che vi è tra i diodi $V_C$, con un opportuno circuito elettronico, è possibile agire sulla frequenza di risonanza, in modo da muoversi tra le stazioni.

### Effetti capacitivi in polarizzazione diretta
In un diodo in polarizzazione diretta è possibile osservare due effetti capacitivi: oltre che all’**effetto capacitivo di giunzione**, vi è anche l’**effetto capacitivo di diffusione**.
*(Nota: A differenza di quella di giunzione che la troviamo nella regione svuotata e avviene anche senza corrente, qui abbiamo un grande flusso di lacune ed elettroni: Corrente $\implies$ accumulo di carica $\implies$ effetto capacitivo).*

In questa situazione vi sono lacune che si spostano dalla regione p alla regione n ed elettroni che si spostano in maniera opposta (da n a p). Nella regione n vi sono dei portatori minoritari che contengono delle lacune, il passaggio di altre lacune dalla regione p aumenta il numero di questi portatori.
Avviene praticamente l’iniezione di lacune ($F_p$) in questa regione e si ottiene un grande incremento del numero di lacune che, dopo un certo tempo, deve ritornare al suo valore di equilibrio (avremo un valore $p_n(x)$ che tende a calare per stabilizzarsi).
In maniera simile avviene l’aumento di portatori minoritari della regione p, in cui vi è l’iniezione di elettroni ($F_n$), che portano all’aumento del valore $n_p(x)$ che prima o poi tende a raggiungere l’equilibrio.
Questa situazione porta alla formazione di un gradiente di concentrazione, formando in questo modo della corrente di diffusione.

> **[Diagramma: Iniezione di portatori minoritari in polarizzazione diretta]**
> - Due schizzi superiori: giunzione `p`-`n` alimentata da $V_D$. Lacune ($+$) iniettate da `p` in `n` ($F_p$) producono un profilo esponenziale decrescente $p_n(x)$ nella regione `n`; elettroni ($-$) iniettati da `n` in `p` ($F_n$) producono un profilo esponenziale decrescente $n_p(x)$ nella regione `p`.
> - Diagramma inferiore: regione `p` (rosa) con profilo $n_p(x)$ che cresce verso la giunzione, regione `n` (verde) con profilo $p_n(x)$ che decresce allontanandosi dalla giunzione, separate al centro dalla `Regione di carica spaziale`.

### Effetto capacitivo di diffusione
L’area sottesa dai grafici di $p_n$ ed $n_p$ è praticamente la carica; **la carica si accumula nelle regioni quasi neutre p ed n e non nella giunzione** (linea centrale che separa le due regioni), questi accumuli di carica creano un **effetto capacitivo di diffusione**.
L’accumulo di carica può avvenire solo a patto che le correnti siano molto alte, per questo motivo possono avvenire solamente in polarizzazione diretta.

Quando circola la corrente diretta viene immagazzinata una certa quantità di carica nelle zone neutre, vicino i bordi della regione di carica spaziale, proporzionale alla corrente che scorre nel diodo: **maggiore è la corrente e maggiore sarà la quantità di carica:**
$$Q_D = i_D \tau_T$$
Il coefficiente di proporzionalità tra la corrente e la quantità di carica viene detto **tempo di transito $\tau_T$** (dimensionalmente, la proporzionalità è garantita da un tempo).

Anche in questo caso non saremo interessati alla definizione di capacità come rapporto della carica sulla tensione ai capi del condensatore: $C = \frac{q}{V}$ ma siamo interessati alla variazione di carica in funzione della variazione di tensione fornita. Quindi analizzeremo la variazione della carica totale $Q_D$ in funzione della variazione della tensione $v_D$: $C_D = \frac{dQ_D}{dv_D}$.
Per definizione, abbiamo detto che la carica $Q_D$ è data da:
$$Q_D = i_D \tau_T$$
Ma, sempre per definizione, possiamo sostituire la corrente $i_D$ nella formula, poiché questa, quando il diodo è direttamente polarizzato e la tensione fornita ha un valore $v_D \ge 4 V_T$ è data da:
$$i_D = I_S e^{\frac{v_D}{V_T}}$$
Per cui otteniamo:
$$Q_D = i_D \tau_T = \tau_T \left(I_S e^{\frac{v_D}{V_T}}\right)$$
Per ricavare la capacità come derivata della quantità di carica rispetto alla tensione diretta fornita $v_D$ deve essere derivata la quantità appena ricavata, effettuando la derivata di questa otteniamo quanto segue:
$$\frac{dQ_D}{dv_D} = \frac{d\left[\tau_T\left(I_S e^{\frac{v_D}{V_T}}\right)\right]}{dv_D} = \frac{\tau_T I_S e^{\frac{v_D}{V_T}}}{V_T} \qquad \text{ma } i_D = I_S e^{\frac{v_D}{V_T}} \implies \frac{dQ_D}{dv_D} = \frac{\tau_T \left(I_S e^{\frac{v_D}{V_T}}\right)}{V_T} = \frac{\tau_T i_D}{V_T}$$

Per cui possiamo affermare che la quantità di carica è direttamente proporzionale alla corrente che scorre nel dispositivo ($i_D$) [maggiore è la corrente e maggiore sarà la quantità di carica].
$$C_D = \frac{dQ_D}{dv_D} = \frac{\tau_T i_D}{V_T}$$

L’effetto capacitivo dipende quindi da:
- Un **tempo di transito $\tau_T$**, che è un parametro costruttivo (un parametro di processo).
- Dalla **tensione termica $V_T$**, che è un parametro fisico ma dipendente dalle condizioni termiche esterne (dalla temperatura).
- Dalla **corrente $i_D$** che attraversa il dispositivo stesso.

L’effetto capacitivo di diffusione si osserva solo in **polarizzazione diretta**, dato che solo in questo caso si può osservare il passaggio di elettroni e di lacune per effetto della corrente di diffusione (data dalla differenza di concentrazione dei portatori).
In generale si ha che tale effetto capacitivo è comunque minore dell’effetto capacitivo di giunzione, comune a tutti i diodi a prescindere da quale sia la loro polarizzazione.

Ricapitolando, abbiamo ottenuto due effetti capacitivi:
- **Effetto capacitivo di giunzione**, comune a tutti i diodi, a prescindere dalla loro polarizzazione.
- **Effetto capacitivo di diffusione**, correlato allo spostamento delle cariche con la corrente di diffusione e, pertanto, ricavabile solo nel caso di polarizzazione diretta.

Entrambi gli effetti sono stati ricavati ottenendo dapprima la carica totale nel semiconduttore (quindi ricavando la carica in una singola regione ed estendendo poi tale concetto a tutto il semiconduttore) e derivando quest’ultima quantità in funzione della tensione di alimentazione esterna (di polarizzazione).
Non abbiamo, infatti, potuto utilizzare la relazione lineare $C = Q/V$ perché le capacità dei diodi riguarda dei dispositivi (appunto, i diodi) che sono non lineari, per cui siamo dovuti passare al calcolo della capacità come variazione della carica in funzione della variazione di tensione di polarizzazione: $C = dQ/dV$.

---

## Diodi a barriera Schottky

La giunzione pn, che unisce appunto la regione p alla regione n, non è l’unico modo per creare dei diodi. Esistono infatti dei diodi che lavorano sostituendo ad una delle due regioni della giunzione pn un contatto metallico, in modo da formare una giunzione metallo-conduttore; questi prendono il nome di **diodi Schottky**.
I diodi Schottky si creano connettendo un semiconduttore di tipo n direttamente ad un metallo, in questo caso **l’anodo sarà costituito dalla parte di metallo**; viene aggiunta una **regione $n^+$ al catodo** per ottenere un connettore ohmico.

> **[Diagramma: Simbolo circuitale e struttura del diodo Schottky]**
> - Simbolo circuitale: diodo con barretta del catodo avente alette piegate ad angolo retto (a forma di "S" squadrata).
> - Struttura fisica: blocco di `n-type semiconductor` con contatto `Metal` a sinistra (terminale `Anode`, `Rectifying contact`) e regione fortemente drogata `n+` a destra con contatto metallico (`Ohmic contact`, terminale `Cathode`).

Il **contatto ohmico** è un contatto tra un metallo ed un semiconduttore debolmente drogato *(nota: per essere ohmico il semiconduttore deve essere fortemente drogato $n^+$ o $p^+$; se è debolmente drogato forma un contatto raddrizzante Schottky)*, è un contatto di tipo raddrizzante *(nel testo originale i due concetti sono invertiti: il contatto metallo-semiconduttore debolmente drogato è raddrizzante, mentre il contatto ohmico con $n^+$ presenta caratteristiche $i$-$v$ lineari)*: presenta una caratteristica $i$-$v$ simile a quello della giunzione pn a causa della formazione di una barriera simile a quella presente in un diodo a giunzione pn. Tuttavia, il contatto ohmico presenta delle caratteristiche $i$-$v$ lineari e può essere assimilato ad una resistenza di valore ridotto.
*(Dal contatto alla regione ci sarà una resistenza in serie parassita).*

Questo significa che **non si deve mai connettere un semiconduttore debolmente drogato ad un metallo perché altrimenti si rischia di creare un diodo Schottky, i contatti metallici devono essere inseriti solo in regioni $n^+$ o $p^+$.**

> **[Diagramma: Contatti in alluminio su silicio $p^+$ e $n^+$]**
> Sezione di un substrato `n` con una sacca `p+` (giunzione pn, terminale `A` con contatto `Al`) e una sacca `n+` (terminale `K` con contatto `Al`). Etichetta: `n+ necessario per evitare diodo Schottky`.

Caratteristiche del diodo Schottky:
- Il diodo Schottky ha tipicamente una tensione di soglia $V_Z$ *(tensione di turn-on / soglia)* molto minore di quella dei diodi a giunzione pn (circa $0.3\text{ V}$ contro $0.7\text{ V}$).
- In questo diodo non si hanno accumuli di carica perché nella regione del metallo non si hanno accumuli di carica. Questo significa che, ad esempio, non sarà possibile osservare l’effetto capacitivo di diffusione.

> **[Grafico: Confronto caratteristica $i$-$v$ tra diodo Schottky (`SB`) e diodo `pn`]**
> - Asse orizzontale: `Diode voltage (V)` da $0.0\text{ V}$ a $1.0\text{ V}$.
> - Asse verticale: `Diode current (A)` da $0$ a $1.00 \times 10^{-2}\text{ A}$.
> - La curva `SB` (Schottky Barrier) inizia a salire ripidamente intorno a $0.25\text{ V}$–$0.35\text{ V}$, mentre la curva `pn` inizia a salire intorno a $0.65\text{ V}$–$0.75\text{ V}$.

Il modellino SPICE del diodo Schottky prevede un generatore controllato in tensione da una legge trascendente, la legge che abbiamo precedentemente visto:
$$i_D = I_S \left[\exp\left(\frac{v_D}{N V_T}\right) - 1\right]$$
Collegato ad una resistenza $R_S$ che rappresenta le zone neutre e ad un condensatore $C$ per modellare gli effetti capacitivi.

> **[Diagramma: Modello equivalente SPICE del diodo]**
> - A sinistra: diodo ideale tra `anode` e `cathode` con corrente $i'_D$ e tensione $v'_D$.
> - Al centro: modello equivalente completo con `anode` in alto, resistore serie $R_S$, e in parallelo tra il nodo interno e `cathode` un generatore di corrente controllato $i_D$ (con tensione $v_D$) e una capacità totale $C = C_j + C_D$.
> - Equazioni SPICE a destra:
>   $$i_D = \text{IS} \left[\exp\left(\frac{v_D}{\text{N} V_T}\right) - 1\right]$$
>   $$C_D = \text{TT} \frac{i_D}{\text{N} V_T} \quad \text{for } v_D \ge 0$$
>   $$C_j = \frac{\text{CJO}}{\left(1 - \frac{v_D}{\text{VJ}}\right)^M} \text{RAREA}$$

Questo significa che SPICE sarà in grado di calcolare, ad esempio, la capacità del diodo una volta che ad esso vengono passati i parametri progettuali come $C_j$, $\tau_T$, etc.
La legge per calcolare la capacità $C_j$ in tale modello è leggermente differente: anziché la radice vi è un valore “$M$” *(nel testo scritto "N")* che tipicamente spazia tra $\frac{1}{2}$ e $\frac{1}{3}$, vi è un parametro che prende il nome di “RAREA” che consiste nell’area che occupa il diodo.

---

## Layout del diodo

Un diodo può essere realizzato con un determinato layout: **la regione di tipo n consiste in una intera fetta di silicio, all’interno di essa viene creata la regione p con opportuni “solchi” (sacche p); in figura possiamo notare il catodo, ovvero la regione n, più esterno mentre l’anodo, la regione p, più interno.**
Il grigio scuro sta ad indicare le zone metalliche mentre i “buchi” segnati sono le zone dove vengono inseriti dei connettori in metallo, in modo che vengano così collegati il metallo nella zona inferiore e quello nella zona superiore: viene inserito il connettore all’interno del foro e quest’ultimo farà contatto con il metallo che si trova allo strato più interno.
Nei diodi a giunzione pn devono essere messi in contatto le regioni n con le regioni p, il contatto avviene sulla regione $n^+$;
Se si toglie la regione p si ottiene un diodo Schottky, in cui il contatto tra le due regioni n avviene direttamente con il metallo.

> **[Diagramma: Vista dall'alto (layout) e sezione trasversale di diodo pn (a) e diodo Schottky (b)]**
> - **(a) `pn junction diode`**:
>   - Vista dall'alto: striscia centrale `Anode` (`p-type diffusion`) con contatti quadrati (via/buchi) circondata lateralmente da due strisce `Cathode` (`n-type silicon`) con contatti quadrati.
>   - Sezione trasversale: substrato `n-type silicon`, strato isolante superiore $\text{SiO}_2$ con aperture per i contatti metallici `C` (su regioni `n+` esterne) e `A` (su sacca `p` centrale).
> - **(b) `Schottky barrier diode`**:
>   - Vista dall'alto e sezione trasversale identiche, ma senza la sacca `p` sotto il contatto centrale `A`: il metallo dell'anodo `A` tocca direttamente il substrato `n-type silicon`, mentre i contatti `C` toccano le regioni `n+`.
