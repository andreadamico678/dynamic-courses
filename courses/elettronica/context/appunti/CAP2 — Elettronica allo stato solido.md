# 2. Elettronica allo stato solido

## I semiconduttori

I materiali, dal punto di vista elettrico, si possono suddividere a seconda della **resistività** ($\rho$) che essi hanno, ovvero dalla capacità di ognuno nell'opporsi al passaggio di corrente elettrica:

- **Isolanti:** godono di ottima resistività, oponendosi al passaggio di corrente ($\rho > 10^5\ \Omega\cdot\text{cm}$).
- **Conduttori:** la loro resistività è pessima, sono infatti noti per favorire il passaggio di corrente poiché la loro opposizione è praticamente minima; tipicamente questi materiali appartengono ai metalli ($\rho < 10^{-3}\ \Omega\cdot\text{cm}$). *(Nota: l'annotazione a margine riporta $10^{-3}\ \Omega\cdot\text{cm} < \rho < 10^5\ \Omega\cdot\text{cm}$ per i semiconduttori.)*
- **Semiconduttori:** sono praticamente la via di mezzo tra le prime due categorie: hanno una resistività migliore dei conduttori e riescono a condurre la corrente elettrica meglio degli isolanti; le loro caratteristiche di isolamento/resistività possono dipendere dalle temperature ($10^{-3}\ \Omega\cdot\text{cm} < \rho < 10^5\ \Omega\cdot\text{cm}$).

Parliamo di **semiconduttori elementari** se questi sono composti da un **solo tipo di atomi**, tipicamente questi atomi sono quelli appartenenti alla IV colonna della tavola periodica degli elementi:

- **Il Carbonio:** è un semiconduttore particolare che viene poco trattato.
- **Il Silicio:** è l'elemento base che oggi viene utilizzato per la realizzazione dei circuiti integrati.
- **Il Germanio:** è stato per anni l'elemento base per realizzare i circuiti integrati ma da tempo è stato abbandonato perché ha delle caratteristiche interessanti ma meno performanti del silicio.

**Il Silicio** gode dei seguenti vantaggi:
- di avere un'energia di Gap molto alta;
- aver costo basso;
- l'ossidazione forma un ossido isolante stabile sul silicio.

Il Germanio ha una quantità di elettroni maggiore del Silicio, tuttavia è preferibile utilizzare il Silicio poiché gli atomi si possono aggiungere successivamente con il drogaggio, per cui è preferibile partire da una base con meno elettroni e aggiungerne tanti quanti ne servono a posteriori, per cui il silicio è più funzionale.

Inoltre, c'è anche da specificare come il Silicio sia meno costoso del Germanio, in quanto si può facilmente trovare in natura (circa il 25% della crosta terrestre è formata da silicio). **Ne consegue dunque che tra tutti i materiali semiconduttori il silicio è quello preferito in assoluto.**

Un materiale altrettanto importante che deriva dal silicio è l'**ossido di silicio**: il processo di ossidazione del silicio porta ad avere questo elemento che **è un ottimo isolante** ed è spesso impiegato come isolante di alcuni dispositivi.

Oltre ai semiconduttori elementari esistono anche dei **semiconduttori composti**, che sono formati da un elemento della III colonna ed uno della V colonna oppure da un elemento della II colonna ed uno della VI colonna (infatti i collegamenti avvengono in modo tale che la media faccia 4: sia tra 3 e 5, come l'**Arsenuro di Gallio (GaAs)**, che tra 2 e 6 la media è pari a 4).
Ultimamente sono anche utilizzati semiconduttori formati da due elementi della IV colonna (ancora volta la media è pari a 4): come ad esempio il **Carburo di silicio (SiC)** dato dall'unione di Silicio (Si) e Carbonio (C) che ha delle caratteristiche interessanti specialmente sulla dissipazione di potenza o il **SiGe** dato dal Silicio (Si) ed il Germanio (Ge); un altro elemento molto utilizzato è il **Nitruro di Gallio**.
Noi principalmente lavoreremo con il Silicio.

Si noti che ogni elemento chimico è costituito da un valore detto **energia di GAP** ($E_G$): l'energia da fornire ad un elettrone affinché un elettrone appartenente ad un legame covalente si stacchi e diventi libero (e quindi si possa unire al flusso di elettroni che forma la corrente elettrica), quando un elettrone diventa libero raggiunge una regione detta **banda di conduzione**; tutti gli elettroni nella banda di conduzione sono pronti a condurre energia elettrica.

| Semiconductor | $E_G$ (eV) |
| :--- | :---: |
| Carbon (diamond) | 5.47 |
| Silicon | 1.12 |
| Germanium | 0.66 |
| Gallium arsenide | 1.42 |
| Gallium nitride | 3.49 |
| Indium phosphide | 1.35 |
| Boron nitride | 7.50 |
| Silicon carbide | 3.26 |
| Silicon germanium | 1.10 |
| Cadmium selenide | 1.70 |

*(Figura a margine: estratto della tavola periodica per le colonne IIIA, IVA, VA, VIA con B, C, N, O; Al, Si, P, S; Zn, Ga, Ge, As, Se; Cd, In, Sn, Sb, Te; Hg, Tl, Pb, Bi, Po.)*

---

## Il Legame covalente

Il legame covalente è un legame tra atomi che può avere differenti forme:
- **Legame covalente policristallino:** un gruppo di atomi assume una determinata forma e tale gruppo viene legato ad altri che potrebbero avere delle forme differenti da esso. Quindi gli atomi si dispongono lungo più direzioni differenti tra loro, ovvero lungo più cristalli.
- **Legame covalente a singolo cristallo:** tutti gli atomi si dispongono in modo da formare un unico cristallo. Questa forma è quella desiderata per i semiconduttori: si deve cercare di ottenere del silicio molto puro che si dispone con un legame a singolo cristallo, è importante lavorare con **elementi molto puri con legami a singolo cristallo**.
- **Legame covalente amorfo:** è un legame che non prevede una forma cristallina, a differenza dei primi due. La differenza sostanziale sta nel fatto che il reticolo cristallino che si forma dai primi due legami è globalmente più ordinato rispetto al reticolo che si viene a formare con i legami amorfi.

Un atomo di silicio, trovandosi nel IV gruppo della tavola periodica, ha **4 elettroni di legame**, posti nel guscio più esterno per legarsi ad altri atomi, con un legame covalente a singolo cristallo. Ogni atomo si collega agli altri a formare una struttura cristallina che ha la forma di un diamante: proprio come il carbonio, anche il silicio ha una forma del reticolo simile a quella di un diamante. Un elettrone libero viaggia all'interno del reticolo, chiaramente a seconda della direzione può trovare più o meno resistenza.

*[Diagramma 3D del reticolo cristallino del silicio]:*
- *Atomo di Silicio*: cella elementare tetraedrica con passo $a/2$ (un atomo centrale legato a 4 vicini).
- *Più atomi legati tra loro*: struttura cubica a facce centrate tipo diamante di passo $a$.
- *Vista prospettica interna*: tunnel esagonali/regolari lungo una direzione cristallografica visti da un elettrone che attraversa il reticolo.

Il modello tridimensionale del legame covalente risulta essere piuttosto complicato da trattare, per questo motivo ci affidiamo ad una rappresentazione bidimensionale:

*[Diagramma 2D del reticolo del silicio]:* Griglia $3 \times 3$ di atomi `Si`, ciascuno collegato ai 4 vicini (sopra, sotto, sinistra, destra) tramite coppie di linee parallele con frecce opposte, che rappresentano i legami covalenti (ciascun legame contiene 2 elettroni condivisi; un legame evidenziato mostra un punto/elettrone con etichetta "Covalent bond filled with an electron").

Il reticolo è formato da tanti atomi di Silicio che sono legati tra loro attraverso i 4 elettroni di legame che possiedono. Ogni atomo di silicio "vede" 8 elettroni, quindi raggiunge l'ottetto\*, raggiungendo così la stabilità energetica.

Alla temperatura di $0\ \text{K}$ tutti gli elettroni sono impiegati nel legame covalente e non possono muoversi, o comunque se si muovono si alternano non lasciando il reticolo: se un elettrone si sposta in una regione più a destra se ne sposterà un altro che assumerà il suo posto, riportano il sistema in equilibrio: nessun elettrone lascia la struttura.
Quindi a tale temperatura nel silicio, ma più in generale nei semiconduttori, non vi è passaggio di corrente.

*\*Regola dell'ottetto: "Quando un atomo possiede il livello elettronico esterno completo (detto anche 'guscio di valenza'), in genere costituito da otto elettroni, esso è in condizione di stabilità energetica e tende a non formare ulteriori legami. [G.N. Lewis]"*

---

## Movimento di elettroni e lacune

Aumentando la temperatura ($T > 0\ \text{K}$), un certo numero di elettroni potrebbe raggiungere una energia tale da poter rompere il legame e staccarsi dall'atomo, diventando un elettrone libero e spostandosi all'interno del reticolo, nella zona che prende il nome di **banda di conduzione**. Sotto l'azione di un campo elettrico l'elettrone inizia a muoversi, un flusso di quest'ultimi forma la corrente elettrica.

Quando un elettrone si stacca lascia un vuoto, permettendo ad un altro elettrone impegnato in un altro legame covalente di occuparlo. Quindi in presenza di un campo elettrico gli elettroni liberi si muovono e alcuni elettroni che rimangono legati agli atomi possono spostarsi per occupare i posti che gli elettroni lasciano una volta che si staccano dall'atomo; parleremo quindi di **movimento di elettroni e movimento di lacune (hole)**.

*[Diagramma in alto a destra - Campo elettrico $\mathcal{E}$]:*
Un campo elettrico $\mathcal{E}$ è diretto da $+$ (sinistra) a $-$ (destra). Nel reticolo 2D di `Si`:
- Un **elettrone libero** $(-q)$ si muove verso il polo $+$ (sinistra).
- Una **lacuna (hole)** $(+q)$ si sposta verso il polo $-$ (destra).

Quando un elettrone si sposta si ha un movimento di elettrone, tuttavia, nulla vieta di pensare che sia stata in realtà la lacuna a spostarsi: prima essa si trovava nella posizione che aveva lasciato "scoperta" l'elettrone che si è staccato e poi essa cambia la sua posizione, non appena un qualsiasi altro elettrone dell'atomo parte dalla sua posizione originale e occupa il GAP lasciato dall'elettrone libero.
Quindi la lacuna che lascia l'elettrone si muove, nello specifico essa si muove nella direzione opposta all'elettrone, per cui dato che l'elettrone è una particella negativa, possiamo vedere la lacuna come una **particella positiva** opposta all'elettrone.

*[Diagramma doppio del movimento elettrone-lacuna]:*
- *Sinistra:* Reticolo $2 \times 3$ di atomi `Si` con legami covalenti e elettroni `e⁻`. Un legame in basso tra due `Si` mostra un elettrone `e⁻` che si stacca lasciando una `Lacuna⁺` (vuoto rosso).
- *Destra:* Un elettrone dal legame adiacente salta nella lacuna (`Movimento Elettrone` in rosso verso sinistra/alto), facendo apparire la `Lacuna⁺` nella posizione precedente (`Movimento Lacuna` in arancione verso destra).

È più semplice contare il numero di lacune in banda di valenza piuttosto che il numero di elettroni: il silicio ha una densità atomica (numero di atomi) nell'ordine di $5 \cdot 10^{22}\ \text{atomi/cm}^3$; dato che il silicio ha 4 elettroni di legame, il numero di elettroni coinvolti in legame covalente in un centimetro cubo di materiale è $4 \cdot (5 \cdot 10^{22}) = 20 \cdot 10^{22} = 2 \cdot 10^{23}$.
Alla temperatura $T = 300\ \text{K}$ la concentrazione di elettroni liberi (elettroni che si "staccano" dal legame covalente) è circa $n_i = 10^{10}\ \text{elettroni/cm}^3$, questo numero è pari alle lacune dato che per tanti elettroni che "abbandonano" la propria posizione vi è la formazione di una lacuna (un GAP lasciato dall'elettrone stesso), per cui avremo di conseguenza, in modo equivalente: $n_i = 10^{10}\ \text{lacune/cm}^3$.

Rispetto alla totalità degli elettroni presenti in un $\text{cm}^3$ di silicio, il numero di lacune (quindi quello degli elettroni liberi) è irrisorio: gli elettroni totali sono nell'ordine di $10^{23}$, le lacune sono nell'ordine di $10^{10}$.
Nella banda di conduzione si troveranno i $10^{10}$ elettroni liberi; tuttavia è molto difficile contare quest'ultimi e distinguerli da quelli non liberi impegnati in un legame covalente: sottraendo da un numero di elettroni totali nell'ordine di $10^{23}$ un numero di elettroni liberi che si trova nell'ordine di $10^{10}$ non viene percepita una misurazione accurata (rimarrebbe comunque un numero elevato di elettroni, nell'ordine di $10^{23}$).
**È quindi più semplice contare il numero di lacune in banda di valenza, che è equivalente al numero di elettroni liberi ma facilmente distinguibile dal resto di elettroni all'interno dell'atomo.**

Quindi lo spostamento riguarda gli elettroni ma, dato che ad ogni elettrone che si sposta si viene a creare una lacuna, viene considerato il numero di lacune che si formano perché è difficile contare gli elettroni e distinguerli tra quelli che lasciano il reticolo e quelli fissi nel legame covalente.

---

## La concentrazione intrinseca di portatori

Abbiamo definito **densità atomica / concentrazione intrinseca di portatori** $n_i$ ("intrinseca" perché si parla di silicio puro, "portatori" poiché si tratta di elettroni che trasportano elettricità) che rappresenta il numero di elettroni che si liberano dal legame covalente in un volume di $1\ \text{cm}^3$. È possibile ricavare questa quantità con la seguente formula:

$$n_i^2 = B T^3 \exp\left(-\frac{E_G}{kT}\right) \quad (\text{cm}^{-6})$$

Nella formula figurano dei parametri che dipendono solo dal materiale utilizzato:
- **$E_G$ è l'energia di gap**, ovvero la minima energia necessaria affinché l'elettrone si stacchi, rompendo il legame covalente, e formi il "gap" (che abbiamo chiamato lacuna); questo parametro si misura in **elettronvolt [eV]**. Si noti che una variazione dell'energia di gap può portare una notevole differenza tra i semiconduttori perché questa quantità si trova all'esponente di un esponenziale. Se l'energia di gap è maggiore di $2\ \text{eV}$ a temperatura ambiente si ha praticamente un isolante. **Per cui possiamo dire che l'energia di gap discrimina gli isolanti dai semiconduttori.**
  Dato che vi è un segno meno all'esponenziale e che $kT$ è un valore costante, l'energia di gap sancisce la differenza tra il comportamento degli isolanti e quello dei semiconduttori: gli isolanti hanno una energia di gap maggiore di 2, il che significa che l'esponenziale sarà del tipo $e^{-x}$ con "$x$" un numero maggiore di 2, questo significa che **la concentrazione intrinseca di portatori (nonché il numero di elettroni liberi in un $\text{cm}^3$) tende a decrescere quando aumenta l'energia di gap.**
- **$B$ è una costante che dipende dal materiale**, solitamente le costanti hanno comunque un ordine di grandezza uguale per tutti, questo implica che un cambiamento di tale costante non pesa come il cambiamento dell'energia di gap poiché, come detto, quest'ultima si trova in un esponenziale.

E vi sono poi dei parametri costanti o comunque non dipendenti dal materiale:
- **$k$ è la costante di Boltzmann**, essa vale $1.38 \cdot 10^{-23}\ \text{J/K}$ *(nel testo originale è scritto $1.83 \cdot 10^{-23}\ \text{J/K}$)* o analogamente $8.62 \cdot 10^{-5}\ \text{eV/K}$.
- **$T$ è la temperatura assoluta** al quale sta operando il dispositivo, si misura in Kelvin $[\text{K}]$.

Indichiamo con "$n$" la **concentrazione di elettroni liberi**; nel silicio puro questa quantità coincide con la densità intrinseca di portatori:

$$n_i = n$$

---

## Grafico di Arrhenius

Poiché l'andamento della concentrazione intrinseca di portatori al quadrato (legge che abbiamo visto precedentemente) è difficile da trattare, ci si affida alla rappresentazione di Arrhenius che rappresenta il logaritmo di $n_i^2$ e non direttamente quest'ultimo. In questo modo si passa ad una rappresentazione lineare su scala logaritmica.

Eseguendo i calcoli infatti possiamo ottenere quanto segue:
Se $y = n_i^2 = B T^3 e^{-\frac{E_G}{kT}}$, allora possiamo scrivere:

$$\log_{10} y = \log_{10}(n_i^2) = \log_{10}\left[B T^3 e^{-\frac{E_G}{kT}}\right]$$

Per comodità assumeremo che una costante "$A$" sia data come prodotto delle costanti $B$ e $T$: $A = B T^3$:

$$\log_{10} y = \log_{10}\left[A e^{-\frac{E_G}{kT}}\right]$$

Dalle proprietà del logaritmo possiamo scrivere:

$$\log_{10}\left[A e^{-\frac{E_G}{kT}}\right] = \log_{10} A + \log_{10} e^{-\frac{E_G}{kT}} = \log_{10} A + \left(-\frac{E_G}{kT}\right)$$

*(Nota: nell'appunto il cambio di base da $\ln$ a $\log_{10}$ è omesso per semplicità didattica.)*

A questo punto, per proseguire con la rappresentazione di Arrhenius, moltiplichiamo e dividiamo il secondo termine per $1000$, in modo da sistemare i fattori di scala, ottenendo così il valore $1000k$ al denominatore del secondo membro ed il termine $1000/T$ a moltiplicare quest'ultimo:

$$\log_{10} y = \log_{10} A - \frac{E_G}{1000k}\left(\frac{1000}{T}\right)$$

In questo modo nell'asse $y$ avremo il logaritmo della funzione "$y$" e, utilizzando una scala logaritmica possiamo direttamente scrivere "$y$" anziché "$\log(y)$". Nell'asse $x$ verrà posto $1000/T$; in questo modo la funzione diventa lineare e la pendenza della curva è proporzionale all'energia di attivazione ($E_G$).

*[Grafico 1 - Schematizzazione di Arrhenius]:*
- Asse $y$ (scala logaritmica): $y$ ($10^0, 10^1, 10^2$).
- Asse $x$ (lineare): $1000/T$.
- Curva: retta decrescente con pendenza negativa proporzionale a $E_G$.

*[Grafico 2 - Grafico di Arrhenius per Germanio, Silicio e Arsenuro di Gallio]:*
- Asse $y$ (scala logaritmica): Intrinsic carrier density ($\text{cm}^{-3}$), da $10^0$ a $10^{16}$.
- Asse $x$ inferiore (lineare): Reciprocal temperature ($1000/T$), da $2$ a $5$.
- Asse $x$ superiore (non lineare, corrispondente): Temperature ($\text{K}$), rispettivamente $500, 333, 250, 200\ \text{K}$.
- Curve (rette decrescenti da sinistra a destra):
  - **Germanium** ($E_G = 0.66\ \text{eV}$): pendenza meno ripida, valori più alti (da $\sim 10^{15}$ a $1000/T=2$ fino a $\sim 10^{9}$ a $1000/T=5$).
  - **Silicon** ($E_G = 1.12\ \text{eV}$): pendenza intermedia (da $\sim 10^{14}$ a $1000/T=2$ fino a $\sim 10^{3}$ a $1000/T=5$; a $300\ \text{K}$, $1000/T \approx 3.33$, vale $\sim 10^{10}\ \text{cm}^{-3}$).
  - **Gallium arsenide** ($E_G = 1.42\ \text{eV}$): pendenza più ripida, valori più bassi (da $\sim 10^{13}$ a $1000/T=2$ fino a $\sim 10^{0}$ a $1000/T=5$).

Si noti che nella spiegazione abbiamo supposto che $A = B T^3$, questa approssimazione è stata effettuata solo per affrontare la rappresentazione di Arrhenius, supponendo che il coefficiente sia lineare. Nella realtà non è esattamente lineare poiché è un termine al cubo, tuttavia l'influenza di questo termine è minima (nella funzione "comanda" l'esponenziale).

---

## Elettroni e lacune

Quando viene fornita l'energia di gap, alcuni elettroni si possono sganciare dal proprio legame covalente, rimanendo liberi nel reticolo. Quando un elettrone si sgancia dal proprio legame esso lascia un vuoto, che viene detto **lacuna**. Accade che gli elettroni presenti nei legami si spostino dalla propria posizione ad una lacuna rimanendo comunque all'interno del proprio reticolo.
Poiché l'elettrone è visto come carica negativa, la lacuna viene vista come carica positiva, in contrapposizione all'elettrone. Infatti, come abbiamo già visto, i due si muovono in maniera opposta. In questo modo, piuttosto che vedere il movimento dell'elettrone, possiamo associare alla lacuna il movimento poiché quando un elettrone si muove da un legame ad un altro automaticamente si muove anche la lacuna in maniera opposta: si crea la lacuna dal posto che lascia l'elettrone e si "riempie" quella che precedentemente era libera, accogliendo l'elettrone nel legame covalente.

Quindi la lacuna diventa una pseudo-particella positiva, che effettivamente riserva tutte le caratteristiche che potrebbe avere una particella positiva.

Poiché vi sono più lacune all'interno del reticolo, possiamo parlare di **densità di lacune**, ovvero del numero di lacune per unità di volume: $p\ [\text{lacune/cm}^3]$.

**In un materiale puro il numero di lacune deve necessariamente essere uguale al numero di elettroni liberi**, per cui possiamo scrivere:

$$n = p = n_i$$

Da questa uguaglianza possiamo trarre un'equazione che prende il nome di **legge dell'azione di massa**:

$$p n = n_i^2$$

Questa legge vale sia per il silicio intrinseco ($=$ puro) in equilibrio termico sia per il silicio drogato, avente un numero di elettroni modificato; il che significa che nonostante l'aggiunta di elettroni, il materiale tende sempre a raggiungere un equilibrio: il prodotto tra il numero di lacune $p$ ed il numero di elettroni liberi $n$ è sempre pari a $n_i^2$, la concentrazione intrinseca dei portatori.

---

## Correnti di deriva

La corrente è definita come la **quantità di carica che fluisce attraverso un conduttore per unità di tempo** (concetto di flusso di elettroni); il fatto che "fluisce" implica che essa dovrebbe avere una direzione, in realtà non è così poiché la corrente è un numero scalare.
Da un punto di vista macroscopico parliamo di corrente, al livello microscopico quello che si può notare è il movimento di elettroni, che avviene con una certa velocità. Tale velocità sarà, chiaramente, una grandezza vettoriale avente un modulo, una direzione ed un verso.

*[Diagramma del conduttore prismatico]:* Un parallelepipedo di lunghezza $L$ e sezione trasversale di area $A$, con portatori che si muovono a velocità $v$ lungo la lunghezza $L$.

La corrente si ottiene come rapporto tra la carica totale "$Q_t$" e l'unità di tempo "$t$"; se le particelle hanno una velocità costante, il tempo impiegato a percorrere una distanza "$L$" lo si può interpretare come il rapporto tra la distanza percorsa "$L$" e la velocità "$v$" delle particelle nel percorrerla (formula inversa della velocità), per cui associando $t = L/v$ (con $v =$ velocità delle particelle ed $L =$ spazio percorso) possiamo scrivere:

$$I = \frac{dQ_t}{dt} \longrightarrow I = \frac{Q_t}{t} = \frac{Q_t}{L/v} = \frac{Q_t}{L} v$$

*(Nota: nell'appunto è scritto $v/L$ al denominatore per refuso, ma il risultato $\frac{Q_t}{L} v$ è corretto.)*

Si noti che abbiamo utilizzato $Q_t$, che è la totalità di cariche espressa in Coulomb, ma noi dovremo cercare di lavorare con la singola carica.
La **densità di corrente** rappresenta la quantità di corrente che attraversa una superficie unitaria, infatti si misura in $\text{A/cm}^2$, per cui si ricava come rapporto tra la corrente e l'area che essa attraversa:

$$j = \frac{I}{A}$$

Sostituiamo il valore di $I$ con la formula precedente (come rapporto tra la carica totale e lo spazio percorso, moltiplicato per la velocità). Così facendo otteniamo al denominatore "$AL$" questa quantità identifica un volume, infatti è data dalla lunghezza del tratto percorso e dalla sezione (area) che viene attraversata. Facendo le dovute sostituzioni otteniamo:

$$j = \frac{I}{A} = \left(\frac{Q_t}{L} v\right) \cdot \frac{1}{A} = \left(\frac{Q_t}{AL}\right) v$$

Quindi ritroviamo la carica totale sul volume che essa percorre; il rapporto tra queste due grandezze identifica una densità, nello specifico la **densità di carica** $[\text{C/cm}^3]$, chiamando questa quantità con la lettera "$Q$" possiamo scrivere che la **densità di corrente** altro non è che il **prodotto tra la densità di carica e la velocità delle cariche**:

$$j = \frac{Q_t}{AL} v = Q \cdot v$$

In questa formula si racchiude anche un'altra informazione: si ha già la notazione vettoriale perché la velocità è una grandezza vettoriale, mentre la densità è una grandezza scalare, la risultante del loro prodotto (la densità di corrente) sarà una grandezza vettoriale avente il modulo dato dal prodotto tra il modulo della velocità e la densità di carica e con il verso e la direzione della velocità. Quando la carica è negativa la velocità avrà un verso e la corrente si sposterà in verso opposto.

Avendo parlato di densità di lacune e densità di elettroni, è facile ricavare la densità di carica: la densità di elettroni "$n$" è il numero di elettroni che si trovano in un centimetro cubo. Per ricavare la densità di carica basterà moltiplicare tale numero per il valore della carica "$q$":

$$Q = q \cdot n$$

Con questa formula abbiamo legato un concetto macroscopico (il concetto di densità di carica $Q$) ad un concetto microscopico (la carica $q$ e la densità di elettroni $n$).

---

## Mobilità

Quando viene applicata una forza ad un corpo avente una certa massa, tale massa accelera. In elettrostatica le cariche possono essere viste come corpi generici che accelerano una volta sottoposte al campo elettrostatico, che altro non è che un campo di forze.

Questo principio vale nel vuoto, in un semiconduttore questo non è completamente vero poiché le particelle non si muovono nel vuoto ma all'interno del reticolo del semiconduttore. Per cui sottoponendo la particella libera all'interno del semiconduttore all'azione di un campo elettrico, quest'ultima inizialmente accelera ma andrà ad urtare le altre particelle del reticolo, diminuendo così la sua accelerazione. L'azione del campo non cessa, per cui una volta che la particella si è fermata riprenderà ad accelerare fino al prossimo urto, per poi accelerare nuovamente, riprendo il ciclo la particella si muoverà all'interno del reticolo urtando di volta in volta le altre particelle.

*[Diagramma del moto a zig-zag in campo $\mathcal{E}$]:* Linee di campo $E$ orizzontali dirette verso destra. Una particella rossa (elettrone) si muove a zig-zag urtando gli atomi del reticolo (cerchi neri).

*NB: Ciò che chiamiamo volgarmente "urti" in realtà sono interazioni quantistiche, che noi immaginiamo come urti perché modellizziamo un elettrone come una pallina.*

Sperimentalmente quello che si ricava è che la particella non si muove con un moto accelerato ma con un moto rettilineo uniforme, proporzionale al campo. Questo significa che **la velocità della particella è proporzionale al campo elettrico** cui è sottoposto il semiconduttore; la costante di proporzionalità prende il nome di **mobilità** $\mu$, essa viene misurata in $\text{cm}^2/\text{Vs}$ [centimetri quadri/volt secondo].

Abbiamo parlato genericamente di "particella", non specificando se quest'ultima sia un elettrone o una lacuna; dato che l'elettrone viene assunto come carica negativa e la lacuna come carica positiva possiamo scrivere le formule in funzione dei segni delle cariche:

$$v_n = -\mu_n \mathcal{E} \quad \text{(Elettroni)} \qquad\qquad v_p = \mu_p \mathcal{E} \quad \text{(Lacune)}$$

Con $\mu_n$ mobilità degli elettroni, $\mu_p$ mobilità delle lacune e $\mathcal{E}$ campo elettrico.

*[Diagramma direzione velocità]:* Campo elettrico $\mathcal{E}$ diretto da $+$ (sinistra) a $-$ (destra). L'elettrone ($e$) ha velocità $v_n = -\mu_n \mathcal{E}$ diretta verso sinistra (verso $+$); la lacuna ($p$) ha velocità $v_p = \mu_p \mathcal{E}$ diretta verso destra (verso $-$).

Dalle formule ne consegue che gli elettroni si muovono in verso opposto al campo elettrico, le lacune hanno un verso concorde al campo. Si ricordi che il campo elettrico si muove dalle cariche positive alle cariche negative, per cui se si inserisce un elettrone libero all'interno del campo esso si muoverà in modo opposto a quest'ultimo, verso le particelle positive; se invece si inserisce una lacuna libera allora questa si muoverà in maniera concorde al campo.

Quindi le particelle libere che sono sottoposte alla forza di un campo elettrico si muovono con un moto rettilineo uniforme, la velocità che esse assumono prende il nome di **velocità di deriva**, possiamo allora definire quest'ultima come segue:
**"la velocità di deriva è la velocità che le particelle di un semiconduttore assumono quando sono sottoposte all'azione di un campo elettrico".**

Per valori di campo elettrico poco elevati, ovvero per un campo che sia nell'ordine di $10^3\ \text{V/cm}$, la velocità di deriva è proporzionale al campo elettrico.
Nel silicio intrinseco si hanno delle costanti di mobilità che valgono circa:

$$\mu_n = 1350\ \text{cm}^2/\text{Vs} \quad \text{(Elettroni)} \qquad\qquad \mu_p = 500\ \text{cm}^2/\text{Vs} \quad \text{(Lacune)}$$

Questi valori sono differenti in base al testo perché il concetto di mobilità dipende dalla direzione: essendo in un reticolo a seconda della direzione in cui si sposta la particella si vede una configurazione differente del reticolo, per cui gli urti avvengono in modo differente. La mobilità viene misurata con il tensore.

---

## La velocità di saturazione

La velocità di deriva varia in funzione del campo elettrico. Possiamo notare dal seguente grafico l'andamento della velocità in funzione del campo elettrico di tre materiali: Silicio, Germanio e Arsenuro di Gallio.

*[Grafico log-log: Carrier drift velocity (cm/s) vs Electric field (V/cm) a $T = 300\ \text{K}$]:*
- Asse $x$ (logaritmico): Electric field ($\text{V/cm}$), da $10^2$ a $10^6$.
- Asse $y$ (logaritmico): Carrier drift velocity ($\text{cm/s}$), da $10^5$ a $10^8$.
- La pendenza del tratto iniziale lineare rappresenta la mobilità $\mu$.
- **Silicio (Si)**: linea continua per elettroni, tratteggiata per lacune. Andamento lineare fino a $\mathcal{E} \approx 10^3 - 10^4\ \text{V/cm}$, poi satura intorno a $v_{\text{sat}} \approx 10^7\ \text{cm/s}$ per $\mathcal{E} > 10^4\ \text{V/cm}$.
- **Germanio (Ge)**: mobilità iniziale leggermente più alta del Si, satura sotto $10^7\ \text{cm/s}$.
- **Arsenuro di Gallio (GaAs, electrons)**: mobilità iniziale molto più alta, raggiunge un picco superiore a $2 \cdot 10^7\ \text{cm/s}$ intorno a $3 \cdot 10^3\ \text{V/cm}$, poi decresce verso $\sim 10^7\ \text{cm/s}$.

Prendendo in esame il silicio possiamo notare che **il grafico assume un andamento lineare fino ad un campo elettrico molto piccolo, nell'ordine che sta tra $10^3$ e $10^4$**, per campi che si trovano entro questo ordine di grandezza si ha che la velocità di deriva e il campo elettrico sono lineari e sono legati dalle equazioni (lineari): $v_n = -\mu_n \mathcal{E}$ (elettroni) e $v_p = \mu_p \mathcal{E}$ (lacune).
Per cui **le leggi per la velocità di deriva che abbiamo dedotto valgono solo per campi elettrici piccoli**, che si trovano entro un certo ordine di grandezza (nel caso del silicio si parla di $10^3/10^4$).

Quando l'ordine di grandezza del campo elettrico è superiore all'ordine per il quale vale la legge lineare che lo lega alla velocità di deriva si dice che **la velocità di deriva si satura**: il campo elettrico, appartenendo ad un ordine di grandezza elevato, esercita una forza maggiore e questo comporta che vi sono così tanti urti all'interno del reticolo che non si riesce a superare la **velocità di saturazione**, che solitamente si trova nell'ordine di $10^7\ \text{cm/s} = v_{\text{sat}}$.

Definiamo allora **"velocità di saturazione" come velocità massima raggiungibile da un portatore dovuta dall'azione di un campo elettrico.**
*(Nota a margine: Sopra l'ordine di $10^4$ la velocità satura perché il reticolo è pieno di urti.)*
Nel caso dell'arsenuro di gallio si prende in considerazione la velocità di deriva degli elettroni rispetto alle lacune.
*(Noi andremo a considerare sempre delle equazioni lineari tra la velocità di deriva ed il campo elettrico anche se esso ha un ordine elevato, tuttavia questa è un'approssimazione che in realtà non funzionerebbe.)*

---

## La resistività

Abbiamo definito la densità di corrente come prodotto tra la densità di carica per la velocità; all'interno del semiconduttore abbiamo elettroni e lacune, per cui possiamo individuare due tipi di densità di corrente: quella dovuta al movimento degli elettroni e quella dovuta al movimento delle lacune.

La **densità di carica** è data dal numero di particelle (siano esse elettroni o lacune) che viene moltiplicato per la carica che esse trasportano (che sarà negativa per gli elettroni e positiva per le lacune):

$$Q_n = n \cdot (-q) \qquad Q_p = p \cdot (q)$$

$[n =$ numero elettroni, $p =$ numero lacune, $q =$ carica$]$

Prendendo in considerazione la velocità di deriva otteniamo la densità di corrente di deriva e possiamo ottenerla sia per gli elettroni che per le lacune:
- **Densità di corrente di deriva per gli elettroni:** è data dalla densità di carica degli elettroni moltiplicata per la velocità di deriva di quest'ultimi (inversa al campo elettrico):

$$j_n^{\text{drift}} = Q_n v_n = (-qn)(-\mu_n \mathcal{E}) = q n \mu_n \mathcal{E} \quad (\text{A/cm}^2)$$

- **Densità di corrente di deriva per le lacune:** è data dalla densità di carica delle lacune moltiplicata per la velocità di deriva di quest'ultime:

$$j_p^{\text{drift}} = Q_p v_p = (+qp)(+\mu_p \mathcal{E}) = q p \mu_p \mathcal{E} \quad (\text{A/cm}^2)$$

Le due formule sulla densità di deriva ci danno, praticamente, la legge di Ohm applicata al caso microscopico, in forma differenziale.

In un semiconduttore si hanno sia elettroni che lacune, per cui è possibile ottenere la **densità di corrente di deriva totale** come somma tra le due densità ottenute (legge vettoriale concorde al verso del campo elettrico):

$$j_T^{\text{drift}} = j_n^{\text{drift}} + j_p^{\text{drift}} = q (n \mu_n + p \mu_p) \mathcal{E} = \sigma \mathcal{E}$$

Mettendo a fattor comune otteniamo l'espressione scritta, nello specifico abbiamo ottenuto il termine $\sigma$ che è la **conducibilità**:

$$\sigma = q (n \mu_n + p \mu_p)$$

A questo punto possiamo esplicitare la **I legge di Ohm in forma differenziale**:

$$i = \frac{V}{R} \quad \Longleftrightarrow \quad j_T^{\text{drift}} = \sigma \mathcal{E}$$

L'inverso della conducibilità esplicita la **resistività**:

$$\rho = \frac{1}{\sigma} = \frac{1}{q (n \mu_n + p \mu_p)}$$

---

## Drogaggio e impurità nei semiconduttori

Al semiconduttore possono essere aggiunte delle **impurità in maniera controllata**, scegliendo quale sia la quantità di atomi di impurità, in modo da **alterare in modo vantaggioso le caratteristiche del semiconduttore**; questo modo di procedere prende il nome di **drogaggio (o doping)**.
A seguito dell'operazione di drogaggio, il materiale risultante non sarà più intrinseco (puro) ma sarà **estrinseco (o drogato o ancora impuro)**.

Le impurità di drogante permettono di **variare la concentrazione di elettroni e/o lacune**, potendo così agire sulla **resistività** del semiconduttore, infatti come abbiamo visto la resistività è data da:

$$\rho = \frac{1}{\sigma} = \frac{1}{q (n \mu_n + p \mu_p)}$$

Modificando la concentrazione di elettroni e lacune si agisce sulla mobilità di quest'ultimi ($\mu_n$ e $\mu_p$), parametri da cui dipende la resistività.

**Per il silicio le sostanze droganti comuni sono elementi che si trovano nella III colonna della tavola periodica: il Boro (B) ed elementi nella V colonna della tavola periodica: il Fosforo (P) e l'Arsenico (As).**

### Drogaggio con atomo donore

Si immagini di avere un reticolo cristallino ordinato e di sostituire un atomo di Silicio con un **atomo pentavalente** (quindi del quinto gruppo), come Fosforo o Arsenico; supponiamo che l'elemento drogante sia il Fosforo (P).

*[Diagramma 2D del reticolo drogato con Fosforo]:* Griglia $3 \times 3$ di atomi `Si` dove l'atomo centrale è sostituito da `P` (Fosforo, cerchio rosso). `P` forma 4 legami covalenti con i 4 `Si` adiacenti, lasciando un quinto elettrone ($-q$) debolmente legato (linea a zig-zag) vicino allo ione fisso $+q$.

Dato che il fosforo è **pentavalente**, nel suo guscio esterno vi sono **5 elettroni** e non 4 come in un atomo di silicio; questo significa che **4 elettroni su 5 prendono parte al legame covalente con l'atomo di silicio adiacente mentre l'unico che non viene adoperato nel legame rimane legato all'atomo di fosforo**.
La differenza sostanziale sta nel fatto che **il legame che lega l'unico elettrone "spaiato" al fosforo è un legame debole di natura "Coulombiana"**: l'elettrone è una particella negativa e nel nucleo del fosforo vi sono le particelle positive che lo attraggono; tale legame è molto debole rispetto a quello covalente tra i due atomi: basta un'azione termica per spezzarlo; data la debolezza del legame, nel silicio drogato si è ottenuto praticamente **un elettrone libero**. In questo caso l'atomo di fosforo è l'**atomo donore (o donatore)**, alla temperatura ambiente di $100\ \text{K}$ *(o superiore, es. $300\ \text{K}$)* ogni atomo donore dona un elettrone.

Chiaramente, l'atomo di fosforo che si inserisce nel drogaggio è intrinsecamente in equilibrio elettrostatico: per 5 elettroni vi sono 5 particelle che ne bilanciano la carica, 5 particelle positive che si trovano nel nucleo (protoni e neutroni); **quando l'atomo si lega al reticolo e rimane un elettrone libero accade che l'atomo diventa una particella positiva: uno ione positivo**.
Si noti però che, a differenza della lacuna che è una particella positiva mobile, **lo ione è una particella positiva fissa**.
Questo significa che nel drogaggio viene sempre introdotta sia una carica positiva che una carica negativa; nello specifico, diremo che **quando si ha un atomo donore la carica positiva è fissa mentre la carica negativa è mobile.**

### Drogaggio con atomo accettore

Quando per il drogaggio si utilizza un elemento **trivalente** (del terzo gruppo), come il Boro, vengono impiegati tutti e tre gli elettroni nel guscio esterno di questo elemento per stabilire il legame covalente con gli atomi di Silicio. Dato che il silicio prevede quattro elettroni di legame, avremo che tre di essi si legano ai tre elettroni dell'atomo drogante ed uno rimane spaiato.
**Il risultato è che rimane una lacuna mobile all'interno del reticolo del nuovo materiale drogato**, che deriva dal fatto che non tutti gli elettroni vengono impiegati per formare il legame covalente.

*[Diagramma 2D del reticolo drogato con Boro]:* Griglia $3 \times 3$ di atomi `Si` dove l'atomo centrale è sostituito da `B` (Boro, cerchio verde). `B` forma 3 legami completi e un quarto legame incompleto con un elettrone mancante, creando una `Hole +q` mobile, mentre `B` diventa uno ione fisso $-q$.

L'atomo di drogante, persa la lacuna mobile, si ritrova ad avere un elettrone in più vincolato dal legame covalente; si ritroverà una carica pari a $-4$ (dovuta agli elettroni) che vengono bilanciati da una carica $+3$ (le particelle positive del nucleo), **rimane una carica negativa fissa: uno ione negativo**.
**Gli atomi che hanno una carica negativa fissa e ne cedono una positiva, che sarà pertanto mobile, vengono chiamati atomi accettori (o accettatori).**

Ricapitolando:
- **Gli atomi del V gruppo** che vengono impiegati per drogare il silicio **sono atomi donori**, essi **cedono una carica negativa mobile**, caricandosi positivamente e diventando pertanto una **carica positiva fissa**. D'altronde è facile ricordare che, avendo un elettrone di legame in più (5 elettroni in totale), gli atomi appartenenti a questo gruppo donino un elettrone al silicio che ne ha 4.
- **Gli atomi del III gruppo** che vengono impiegati per drogare il silicio **sono atomi accettori**, essi **guadagnano una carica positiva mobile**, caricandosi negativamente e diventando pertanto una **carica negativa fissa**. D'altronde è facile ricordare che, avendo un elettrone di legame in meno (3 elettroni in totale), gli atomi appartenenti a questo gruppo ricevano un elettrone al silicio che ne ha 4.

**Si ha un limite nel numero di atomi di drogaggio da inserire: un limite inferiore al di sotto del quale non avrebbe senso aggiungere un atomo drogante per cui non se ne osserverebbe alcun effetto ed un limite massimo da non superare legato alla struttura del reticolo del semiconduttore.**

Il drogaggio avviene per alterare il numero di elettroni o lacune all'interno del semiconduttore, inserendo un atomo per ogni elettrone (o lacuna) da aggiungere; per sapere quale sia il numero di elettroni per $\text{cm}^3$, ovvero quale sia la concentrazione, di atomi da inserire teniamo presente che gli elettroni del silicio intrinseco a temperatura ambiente sono nell'ordine di $10^{10}$; dal grafico di Arrhenius possiamo constatare cosa accade aumentando la temperatura: l'ordine di grandezza della concentrazione di elettroni nel silicio intrinseco aumenta, ad esempio per una temperatura di circa $400\ \text{K}$ la concentrazione è nell'ordine di $10^{12}$.

### Numero minimo di atomi droganti

Per lavorare in modo da alterare almeno un minimo le proprietà elettriche del silicio intrinseco si devono aggiungere almeno $10^{12}$ atomi droganti; mettendone di meno, ad esempio $10^8$, non ci si accorge di alcun effetto drogante poiché i nuovi atomi droganti vengono "oscurati" dai $10^{10}$ atomi già presenti nel silicio intrinseco.
**Se si deve alterare le proprietà elettriche del materiale si deve inserire un numero minimo di atomi di drogante che sia superiore al numero di elettroni preesistenti** ($10^{12} > 10^{10}$ numero elettroni).

Per capire quale sia il numero di elettroni preesistenti si lavora al caso peggiore: si contano gli elettroni a temperature molto alte, in questo modo si droga il semiconduttore prendendo in analisi un numero di atomi maggiore rispetto a quello che si avrebbe quando ci si trova a temperatura ambiente. Possibilmente ci si sposta a due ordini di grandezza maggiori rispetto al caso peggiore: nell'esempio precedente, nel caso peggiore, si hanno $10^{12}$ elettroni, utilizzeremo allora $10^{14}$ atomi droganti.

*Si preferisce il silicio invece che il germanio perché questo a temperature molto elevate ha un numero elevato di atomi:* man mano che si alza la temperatura, nel germanio si doveva utilizzare un numero notevole di atomi che possibilmente veniva superato una volta che il semiconduttore lavorava a temperature alte; in questo modo il semiconduttore si comporta come un semiconduttore di Germanio intrinseco, ritornando così alla situazione iniziale. Ecco perché il germanio non è stato più utilizzato e ad esso viene preferito il silicio.

### Numero massimo di atomi droganti

Il numero massimo di atomi droganti si può stimare tenendo in considerazione la concentrazione massima di elettroni nel materiale. Nel caso del silicio si parla di $5 \cdot 10^{22}$ elettroni, non può essere superato tale limite; quindi gli atomi da inserire per il drogaggio non deve superare la soglia di $5 \cdot 10^{22}$ (per il silicio) poiché si altererebbe troppo la struttura del semiconduttore. Se si necessita di un drogaggio con questo numero elevato di atomi è meglio cambiare materiale ed utilizzare un altro semiconduttore.
Per non alterare eccessivamente la struttura del semiconduttore è sempre bene rimanere due ordini di grandezza minori della soglia, nel caso del silicio quindi **il drogaggio può avvenire con un numero di atomi non maggiore di $10^{20}$.**

Quindi il range del numero di atomi per il drogaggio del silicio si trova nel range tra $10^{14}$ e $10^{20}$:

$$10^{14} < n_{\text{atomi drogaggio}} < 10^{22}\ (= \text{numero atomi silicio})$$

Il che significa che si può lavorare con ben 6 ordini di grandezza.

---

## Ripercussioni sugli elettroni e sulle lacune dei semiconduttori dopo il drogaggio

Nel materiale drogato la concentrazione di elettroni e di lacune non è più la stessa del materiale intrinseco: vengono inserite una serie di atomi droganti che portano all'aggiunta di particelle fisse e mobili (se l'atomo è donore allora si hanno lacune fisse ed elettroni liberi, se l'atomo è accettore viceversa).

- **Se nel semiconduttore si ha una concentrazione di elettroni maggiore della concentrazione delle lacune il materiale è detto di tipo n** ($n > p$).
- **Se nel semiconduttore si ha una concentrazione di lacune maggiore della concentrazione degli elettroni il materiale è detto di tipo p** ($p > n$).

In un semiconduttore drogato vi sarà sempre una concentrazione di portatori molto grande che prende il nome di **portatore maggioritario** (di elettroni, ad esempio, se il materiale è stato drogato con alcuni atomi donori) e una concentrazione molto piccola del portatore di segno opposto, che prende il nome di **portatore minoritario** (le lacune, in questo caso).

Definiamo:
- $N_D = \text{concentrazione di impurità donori (atomi pentavalenti) } [\text{Atomi/cm}^3]$
- $N_A = \text{concentrazione di impurità accettori (atomi trivalenti) } [\text{Atomi/cm}^3]$

I numeri $N_D$ e $N_A$ vengono scelti in fase di progettazione, quando si decide di drogare il materiale poiché indica la quantità di atomi che si intende impiegare per il drogaggio. Nella più immediata e semplice delle ipotesi si può immaginare che il drogaggio avvenga con un numero $N_D$ di atomi donori ed un numero $N_A = 0$ di atomi accettori o viceversa.
Si noti che le cariche possono essere fisse e mobili: all'interno del semiconduttore devono essere tenute in considerazione tutti e quattro le quantità: elettroni fissi e mobili e lacune fisse e mobili. $N_D$ ed $N_A$ sono cariche fisse poiché una volta che gli atomi perdono un elettrone o una lacuna (a seconda se si parla di atomi donori o accettori), diventano delle cariche fisse:
- Se si sta inserendo un numero $N_D$ di atomi donori si stanno inserendo degli atomi che cedono un elettrone, per cui $N_D$ identifica particelle prive di una carica negativa, che diventano pertanto delle **cariche positive fisse**.
- Dualmente, inserendo $N_A$ atomi accettori si stanno inserendo degli atomi che cedono una lacuna e che quindi diventano delle **cariche negative fisse**.

Avendo chiare queste nozioni possiamo trarre una **formula di bilanciamento di carica** che eguaglia la carica positiva totale alla carica negativa totale nel semiconduttore:

$$q(N_D + p - N_A - n) = 0$$

Dove:
- $N_D =$ cariche positive fisse
- $p =$ cariche positive mobili
- $N_A =$ cariche negative fisse
- $n =$ cariche negative mobili

Le cariche devono essere sempre bilanciate affinché il materiale risulti elettrostaticamente in equilibrio.

### Legge dell'azione di massa per i semiconduttori drogati

Precedentemente abbiamo visto la **legge dell'azione di massa**, trattandola come proprietà del silicio intrinseco; in esso, l'unico modo per formare elettroni e lacune è quello di "sganciare" un elettrone dal legame covalente che forma e, di conseguenza, viene generata una lacuna; per cui è ovvio che il numero di elettroni e lacune è uguale: $p = n$ e da questa uguaglianza viene tratta proprio la legge dell'azione di massa: $p = n \to pn = n_i^2$.
Nel semiconduttore drogato accade che il prodotto $pn$ rimane costante e sempre uguale ad $n_i^2$. Allora a questo punto ha senso distinguere "$p$" ed "$n$" poiché, a differenza del caso del silicio puro, questi due numeri sono differenti e quindi ha senso contraddistinguere il loro rapporto come "$n_i^2$", che sarà un numero costante.

Aumentando il numero di elettroni a seguito del drogaggio è molto probabile che una lacuna incontri uno di essi, quando ciò accade i due si "uniscono": l'elettrone "cade" nella lacuna e si forma nuovamente il legame covalente, cessando di essere così libero di circolare nel reticolo. Quindi un aumento del numero di elettroni fa necessariamente diminuire il numero di lacune, ecco perché il prodotto della legge dell'azione di massa rimane sempre costante e pari a $n_i^2$:

$$p n = n_i^2$$

La legge sull'azione di massa interessa solo il **numero di cariche libere** ($n =$ elettroni liberi, $p =$ lacune libere) poiché solo queste possono combinarsi tra loro formando nuovi legami covalenti. Fissato il materiale, il numero $n_i^2$ dipende solo dalla temperatura al quale opera il semiconduttore; fissata la temperatura questo numero diventa una costante. Nel silicio, a temperatura ambiente, avremo che $n_i = 10^{10}$ per cui $n_i^2 = 10^{20}$.

### Materiale di tipo n (maggior concentrazione di elettroni)

Quando si droga un semiconduttore con una serie di atomi donori si introducono più elettroni che lacune, per cui si ha che la concentrazione degli elettroni è maggiore di quella delle lacune: $N_D > N_A$ (il caso più semplice è drogare con atomi donori e nessun atomo accettore in modo che $N_D$ assuma un determinato valore ed $N_A = 0$).
Denotiamo le concentrazioni con il pedice "$n$" per indicare che stiamo operando su un materiale di tipo n:
- $n_n =$ elettroni in un materiale di tipo n
- $p_n =$ lacune in un materiale di tipo n

Si prenda l'equazione del bilancio di carica e si sostituisca la legge dell'azione di massa:
- Formula bilancio di carica: $N_D + p_n - N_A - n_n = 0$
- Legge di massa: $p_n n_n = n_i^2 \to p_n = \frac{n_i^2}{n_n}$

Sostituendo quanto ottenuto nell'equazione del bilancio di carica otteniamo:

$$N_D + \left(\frac{n_i^2}{n_n}\right) - N_A - n_n = 0$$

Moltiplichiamo tutti i termini per $n_n$:

$$n_n^2 - (N_D - N_A) n_n - n_i^2 = 0$$

Risolviamo l'equazione di secondo grado rispetto a $n_n$:

$$n_n = \frac{N_D - N_A}{2} + \frac{1}{2}\sqrt{(N_D - N_A)^2 + 4n_i^2}$$

Prendiamo la **radice positiva** poiché non avrebbe senso prendere una concentrazione di elettroni negativa.

Nel caso comune si droga con dei materiali in modo che la quantità di drogante sia superiore ad $n_i$ (concentrazione intrinseca, nel silicio vale $10^{12}$ a temperature elevate), per cui per un drogaggio efficace si deve avere la condizione $N_D - N_A \gg 2n_i$. Di conseguenza, $(N_D - N_A)^2 \gg 4n_i^2$, quindi si può trascurare $4n_i^2$ sotto radice:

$$n_n = \frac{N_D - N_A}{2} + \frac{1}{2}\sqrt{(N_D - N_A)^2} = N_D - N_A$$

Quindi possiamo affermare che **la concentrazione di elettroni è data dalla differenza delle quantità di elementi droganti che vengono inseriti**:

$$n_n = N_D - N_A$$

Nella condizione in cui si droga solo con $N_D$ (quando $N_A = 0$) allora $n_n = N_D$. Sostituendo nella legge dell'azione di massa otteniamo anche $p_n$:

$$p_n = \frac{n_i^2}{N_D - N_A}$$

### Materiale di tipo p (maggior concentrazione di lacune)

Quando si droga un semiconduttore con una serie di atomi accettori si introducono più lacune che elettroni ($N_A > N_D$).
Denotiamo le concentrazioni con il pedice "$p$":
- $n_p =$ elettroni in un materiale di tipo p
- $p_p =$ lacune in un materiale di tipo p

Dall'equazione del bilancio di carica $N_D + p_p - N_A - n_p = 0$ e dalla legge di massa $n_p = \frac{n_i^2}{p_p}$ otteniamo:

$$p_p^2 - (N_A - N_D) p_p - n_i^2 = 0$$

Risolvendo rispetto a $p_p$:

$$p_p = \frac{N_A - N_D}{2} + \frac{1}{2}\sqrt{(N_A - N_D)^2 + 4n_i^2}$$

Nel caso comune ($N_A - N_D \gg 2n_i$), trascurando $4n_i^2$:

$$p_p = N_A - N_D$$

E dalla legge dell'azione di massa:

$$n_p = \frac{n_i^2}{N_A - N_D}$$

### Considerazioni sui portatori minoritari ed i portatori maggioritari

Dalla legge di massa $p_n n_n = n_i^2$ (nel silicio $n_i^2 = 10^{20}$), fissando $n_n \approx 10^{15}$ sappiamo già che $p_n = 10^5$ (differiscono di 10 ordini di grandezza). Lavorando al caso limite inferiore ($n_n \approx 10^{14}$) avremmo $p_n \approx 10^6$ (8 ordini di grandezza).
I portatori minoritari hanno un'importanza notevole perché **dominano i processi di ricombinazione** (entrano in gioco nel trasporto di corrente).
I portatori minoritari assumono invece un ruolo poco rilevante nella **corrente di deriva**:

$$j_T^{\text{drift}} = j_n^{\text{drift}} + j_p^{\text{drift}} = q (n\mu_n + p\mu_p)\mathcal{E} = \sigma \mathcal{E}$$

Quindi **il movimento di corrente di deriva è "dominato" dal portatore maggioritario**.
**La concentrazione dei portatori maggioritari rimane indipendente dalla temperatura, mentre la concentrazione dei portatori minoritari cresce esponenzialmente al crescere della temperatura** (poiché sono proporzionali a $n_i^2$).

---

## Mobilità e resistività nei semiconduttori drogati

### Mobilità

Nei materiali intrinseci la mobilità è un numero puro. Quando viene drogato il materiale, vengono inseriti degli atomi che, perdendo la loro carica, diventano ioni (ioni positivi se donori, ioni negativi se accettori). Tali ioni si trovano in mezzo al reticolo e **disturbano il movimento delle cariche**, contribuendo alle deviazioni delle particelle mobili. Quindi **l'inserimento di elementi droganti disturba e riduce la mobilità delle particelle libere nel reticolo**.

*[Grafico: Mobility at 300 K in $\text{cm}^2/\text{V}\cdot\text{s}$ vs Total impurity concentration $N_T = N_D + N_A$ in $\text{atoms/cm}^3$]:*
- Asse $x$ (logaritmico): $N_T = N_D + N_A$ da $10^{14}$ a $10^{21}\ \text{atoms/cm}^3$.
- Asse $y$ (lineare): Mobilità a $300\ \text{K}$ da $0$ a $1400\ \text{cm}^2/\text{Vs}$.
- **Curva Electrons**: parte da $\sim 1350\ \text{cm}^2/\text{Vs}$ fino a $10^{15}$, scende drasticamente tra $10^{16}$ e $10^{19}$, e si assesta intorno a $\sim 100\ \text{cm}^2/\text{Vs}$ per $10^{19}-10^{21}$.
- **Curva Holes**: parte da $\sim 480-500\ \text{cm}^2/\text{Vs}$ fino a $10^{15}$, scende tra $10^{16}$ e $10^{19}$, e si assesta intorno a $\sim 50\ \text{cm}^2/\text{Vs}$.
- La mobilità diminuisce di un solo ordine di grandezza quando la concentrazione aumenta di 7 ordini di grandezza; varia quindi in maniera "morbida".

### Resistività

La resistività per materiale di tipo $n$ e di tipo $p$ è approssimabile (trascurando i portatori minoritari) come:

$$\rho_n = \frac{1}{\sigma_n} \approx \frac{1}{q \mu_n (N_D - N_A)} \qquad\qquad \rho_p = \frac{1}{\sigma_p} \approx \frac{1}{q \mu_p (N_A - N_D)}$$

La resistività del materiale di tipo N è minore di quella di tipo P perché la mobilità è maggiore per gli elettroni ($\mu_n > \mu_p$).

*[Grafico log-log: Resistivity ($\Omega\cdot\text{cm}$) vs Impurity concentration ($\text{cm}^{-3}$) per Silicon 300 K]:*
- Asse $x$ (logaritmico): Impurity concentration da $10^{12}$ a $10^{21}\ \text{cm}^{-3}$.
- Asse $y$ (logaritmico): Resistivity da $10^{-4}$ a $10^4\ \Omega\cdot\text{cm}$.
- Due curve quasi lineari decrescenti: **p type (boron)** sta leggermente sopra **n type (phosphorus)** a parità di concentrazione (poiché $\mu_p < \mu_n$). Tra $10^{16}$ e $10^{19}$ si nota una leggera curvatura dovuta alla variazione di mobilità, poi torna lineare.

---

## Corrente di diffusione

Abbiamo analizzato la corrente di deriva, prodotta sotto l'azione di un campo elettrico. Adesso parleremo di **corrente di diffusione**: questa è uno spostamento di carica dovuto ad una **differenza di concentrazione** tra due regioni di spazio; poiché la differenza di concentrazione è indicata con una derivata, parleremo di **gradiente di concentrazione**.

*[Diagramma in alto a destra]:* Cubo/parallelepipedo attraversato da un campo $E$ (frecce blu), con portatori (cerchi) che si muovono all'interno.

### Corrente di diffusione e metalli

Questa corrente è impossibile da trovare nei metalli: in questi gli elettroni sono in numero elevato per cui non è possibile avere dei gradienti di concentrazione, ovvero delle zone in cui si accumulano gli elettroni, lasciando così zone in cui vi sono meno elettroni. Nei metalli la concentrazione è uniforme in tutto il materiale.

### Corrente di diffusione e semiconduttori

Nei semiconduttori invece è possibile avere una corrente di diffusione. Infatti, mentre i portatori maggioritari sono parecchi e si comportano come il "mare di elettroni", è differente il caso dei portatori minoritari: essendo in quantità minore, se si riesce ad alterare la concentrazione dei portatori minoritari è possibile creare un gradiente di concentrazione di quest'ultimi e questi gradienti possono portare alla generazione di corrente.

Per aumentare la concentrazione di portatori minoritari una soluzione è **illuminare il materiale**: si creano coppie elettrone-lacuna illuminando il materiale con una luce (o laser) ad una certa energia (maggiore dell'energia di gap).
Ad esempio, in un semiconduttore di tipo $n$ con $10^{16}$ elettroni/$\text{cm}^3$ e $10^4$ lacune/$\text{cm}^3$, se illuminiamo aggiungendo $10^8$ coppie elettrone-lacuna:
- Il peso di $10^8$ elettroni ai $10^{16}$ preesistenti è trascurabile.
- Pesa invece in modo differente l'aggiunta delle $10^8$ lacune alle $10^4$ già presenti: viene alterato lo stato di quest'ultime.
Nella regione illuminata si hanno $10^8$ lacune aggiuntive, lontano dalla zona illuminata si hanno $10^4$ lacune: si crea un **gradiente di concentrazione delle lacune**, e i portatori di carica si spostano dalla zona a maggiore concentrazione a quella a minore concentrazione, generando corrente.

In realtà, quando viene illuminato il materiale non si aggiungono esattamente delle coppie elettroni-lacune, bensì si ha una generazione di tale coppie al secondo; elettroni e lacune tendono a ricombinarsi in modo da raggiungere nuovamente l'equilibrio entro un certo **tempo di assestamento**; trascorso tale tempo si ricombinano le coppie. A regime, quello che troveremo è un numero "aggiuntivo" di $10^8$ coppie. Con il silicio il processo con l'illuminazione è piuttosto difficile da realizzare, non è così invece per l'arseniuro di gallio.

Un'alternativa all'illuminazione per la generazione di corrente di diffusione è legata al **drogaggio non uniforme**: nei semiconduttori il livello di drogaggio non è costante, questo può portare alla formazione di gradienti di concentrazione di elettroni o lacune. I portatori liberi tendono a muoversi da una regione ad alta concentrazione verso una zona di bassa concentrazione, come avviene per il principio dei vasi comunicanti (o come il diffondersi del fumo in una stanza).

Distinguiamo i due metodi per ricavare la corrente di diffusione:
1. **Illuminazione (metodo sostenuto):** si applica una forzante continua (`LUCE`) che genera continuamente coppie elettrone-lacuna nel punto illuminato; spenta la luce la concentrazione decade e si ristabilisce l'equilibrio.
2. **Drogaggio non uniforme (metodo non sostenuto):** all'istante $t = 0$ le particelle sono concentrate su un lato; per $t > 0$ si spostano verso l'altro lato. Si forma un campo elettrico dovuto allo spostamento degli elettroni, generando una corrente di deriva opposta che tende a ristabilire l'equilibrio, dopodiché la corrente di diffusione cessa.

La corrente di diffusione è **proporzionale al gradiente di concentrazione**, e quindi sarà proporzionale alla derivata; maggiore è la differenza di concentrazione tra i due punti del semiconduttore e maggiore sarà la corrente di diffusione.

*[Grafico: Concentrazione $n(x)$ or $p(x)$ vs posizione $x$]:*
- Asse $x$: posizione da $x_{\text{MIN}}$ a $x_{\text{MAX}}$.
- Asse $y$: concentrazione da $n_{\text{MIN}}\ (p_{\text{MIN}})$ a $n_{\text{MAX}}\ (p_{\text{MAX}})$.
- Curva crescente linearmente da $(x_{\text{MIN}}, n_{\text{MIN}})$ a $(x_{\text{MAX}}, n_{\text{MAX}})$ (Positive concentration gradient).
- La diffusione dei portatori (Carrier diffusion) avviene da $x_{\text{MAX}}$ verso $x_{\text{MIN}}$ (da destra a sinistra).
- Di conseguenza: **Hole current** è diretta verso sinistra (concorde al flusso delle lacune), mentre **Electron current** è diretta verso destra (opposta al flusso degli elettroni).

Il coefficiente di proporzionalità tra il flusso $\varphi$ e la derivata prende il nome di **coefficiente di diffusione** ($D_n$ per gli elettroni, $D_p$ per le lacune) e si misura in $[\text{cm}^2/\text{s}]$:

$$\varphi_n = D_n \left(-\frac{\partial n}{\partial x}\right) \qquad\qquad \varphi_p = D_p \left(-\frac{\partial p}{\partial x}\right)$$

Per ricavare la densità di corrente di diffusione basta moltiplicare il flusso ottenuto per la carica trasportata ($-q$ per elettroni, $+q$ per lacune):

$$\text{Elettroni: } j_n^{\text{diff}} = (-q) D_n \left(-\frac{\partial n}{\partial x}\right) = +q D_n \frac{\partial n}{\partial x} \quad (\text{A/cm}^2)$$
$$\text{Lacune: } j_p^{\text{diff}} = (+q) D_p \left(-\frac{\partial p}{\partial x}\right) = -q D_p \frac{\partial p}{\partial x} \quad (\text{A/cm}^2)$$

Si noti che **la corrente di diffusione prescinde dal campo elettrico**: la corrente dipendente da quest'ultimo è la corrente di deriva, non quella di diffusione. Per questo motivo tale corrente si forma solo dove vi sono portatori maggioritari e minoritari (nei semiconduttori), mentre è assente nei conduttori poiché la concentrazione è praticamente uniforme.

---

## Relazione di Einstein: l'azione combinata di corrente di deriva e corrente di diffusione

Einstein trovò una relazione che mette in relazione i due meccanismi fisicamente diversi: il coefficiente di diffusione ($D_n, D_p$) e la mobilità ($\mu_n, \mu_p$) hanno un rapporto costante:

$$\frac{D_n}{\mu_n} = \frac{D_p}{\mu_p} = \frac{kT}{q} = V_T$$

Dove $k$ è la costante di Boltzmann, $T$ è la temperatura assoluta $[\text{K}]$ e $q$ è la carica $[\text{C}]$.
Dall'analisi dimensionale $\frac{kT}{q} = \frac{[\text{J/K}]\cdot[\text{K}]}{[\text{C}]} = \frac{[\text{J}]}{[\text{C}]} \triangleq [\text{V}]$ è una tensione, chiamata **Tensione termica $V_T$**; a temperatura ambiente avremo che $V_T \approx 25\ \text{mV}$ (o $26\ \text{mV}$).

---

## Corrente totale

La corrente totale è formata da 4 contributi di corrente:
- **Corrente di elettroni:** corrente di deriva degli elettroni + corrente di diffusione degli elettroni.
- **Corrente di lacune:** corrente di deriva delle lacune + corrente di diffusione delle lacune.

$$j_n^T = q \mu_n n \mathcal{E} + q D_n \frac{\partial n}{\partial x} \qquad\qquad j_p^T = q \mu_p p \mathcal{E} - q D_p \frac{\partial p}{\partial x}$$

Sostituendo $D_n = \mu_n V_T$ e $D_p = \mu_p V_T$ (relazione di Einstein) e raccogliendo $q \mu_n n$ (e $q \mu_p p$):

$$\text{Elettroni: } j_n^T = q \mu_n n \left(\mathcal{E} + V_T \frac{1}{n}\frac{\partial n}{\partial x}\right) \qquad\qquad \text{Lacune: } j_p^T = q \mu_p p \left(\mathcal{E} - V_T \frac{1}{p}\frac{\partial p}{\partial x}\right)$$

Studiando in dettaglio ciò che accade nel semiconduttore, queste relazioni dovranno essere associate all'**equazione di Gauss** (prima equazione di Maxwell):

$$\nabla \cdot \mathcal{E} = \frac{Q}{\epsilon_s}$$

---

## Modello a banda di energia

### Modello a banda di energia per semiconduttori intrinseci

In un singolo atomo i livelli di energia sono quantizzati (nei livelli `1s`, `2s`, `2p`, `3s`, `3p`, `3d`, `4s`, `4p`, `4d`, `4f`); quando si uniscono due atomi dello stesso materiale, per il principio di Pauli, il livello di energia si suddivide in due. Con un sistema di $n$ atomi che interagiscono, il livello iniziale si suddivide in $n$ piccoli livelli, formando **bande energetiche** (separate da zone proibite).

Analizzando il Silicio (4 elettroni di legame nel guscio esterno), vi sono 8 livelli energetici per atomo: 4 occupati e 4 liberi. Quando si forma un cristallo con $n$ atomi, gli $8n$ livelli si suddividono in due bande:
- **Banda di valenza** (inferiore): $4n$ livelli energetici (occupati dagli elettroni di legame a $T = 0\ \text{K}$).
- **Banda di conduzione** (superiore): $4n$ livelli energetici (vuota a $T = 0\ \text{K}$, ospita gli elettroni liberi per $T > 0\ \text{K}$).

*[Diagramma a bande di energia]:*
- Asse verticale: `Energy` (crescente verso l'alto).
- In basso: **Valence band** (limite superiore $E_V$).
- Al centro: zona proibita di ampiezza $E_G = E_C - E_V$ (**energy bandgap**).
- In alto: **Conduction band** (limite inferiore $E_C$).
- A $T = 0\ \text{K}$: tutti i $4n$ elettroni sono nella banda di valenza; la banda di conduzione è vuota (nessuna lacuna).
- A $T > 0\ \text{K}$: alcuni elettroni acquisiscono energia $\ge E_G$ e saltano dalla banda di valenza alla banda di conduzione, lasciando altrettante lacune (`Hole`) nella banda di valenza.

L'energia di bandgap $E_G$ vale:
$$E_G = E_C - E_V$$
($1.12\ \text{eV}$ per il silicio, $0.66\ \text{eV}$ per il germanio, $1.42\ \text{eV}$ per l'arseniuro di gallio).
Nel semiconduttore puro si ha:

$$n_{\text{Banda Conduzione}} = p_{\text{Banda Valenza}}$$

### Modello a banda di energia per semiconduttori estrinseci (drogaggio con donore)

Inserendo atomi donori (es. Fosforo, 5 elettroni), il quinto elettrone non partecipa al legame covalente e si trova ad un livello energetico aggiuntivo **$E_D$** molto vicino alla banda di conduzione $E_C$ (nel fosforo $E_C - E_D = 0.045\ \text{eV}$). Basta una minima energia termica (a temperatura ambiente) per far passare tutti gli elettroni dal livello $E_D$ alla banda di conduzione $E_C$, lasciando $N_D$ cariche positive fisse al livello $E_D$.
*(Nota: se si inseriscono talmente tanti atomi droganti da creare una banda che si sovrappone alla banda di conduzione, il semiconduttore è detto **degenere** e si comporta come un conduttore metallico.)*

### Modello a banda di energia per semiconduttori estrinseci (drogaggio con accettore)

Inserendo atomi accettori (es. Boro, 3 elettroni), l'atomo accettore introduce dei livelli energetici **$E_A$** molto vicini alla banda di valenza $E_V$ (nel boro $E_A - E_V = 0.044\ \text{eV}$). Basta un minimo aumento di temperatura per far sì che gli elettroni si spostino dalla banda di valenza $E_V$ al livello $E_A$, occupandolo (cariche negative fisse) e lasciando $p = N_A$ lacune mobili nella banda di valenza.

### Modello a banda di energia per semiconduttori estrinseci (drogaggio con donore e accettore)

Se si droga un semiconduttore sia con $N_D$ atomi donori che con $N_A$ atomi accettori contemporaneamente si ottiene quello che viene detto **semiconduttore compensato**.
Dal punto di vista del modello a banda, si aggiungono $N_D$ livelli vicino ad $E_C$ ed $N_A$ livelli vicino ad $E_V$. Si ha una compensazione: gli elettroni liberi di $N_D$ occupano i posti liberi ("buchi") in $N_A$ creando rispettivamente ioni positivi da un lato e negativi dall'altro, mentre gli elettroni che rimangono liberi saltano nella banda di conduzione (con sollecitazione termica). Il numero di elettroni liberi è pari a $n = N_D - N_A$.

---

## Fabbricazione dei circuiti integrati

I circuiti a stato solido (in silicio) sono fabbricati attraverso una serie di passi elementari a temperature precise:

1. **Ossidazione:** dalla fetta di silicio viene creato uno strato di ossido di silicio ($\text{SiO}_2$, vetro/isolante) a circa $1000\,^\circ\text{C}$ in due modi:
   - *Dry* (con ossigeno): $\text{Si} + \text{O}_2 \to \text{SiO}_2$ (più lento).
   - *Wet* (con vapore acqueo): $\text{Si} + \text{H}_2\text{O} \to \text{SiO}_2 + \text{H}_2$ (più veloce).
2. **Tecniche per il drogaggio:**
   - **Diffusione Termica:** a circa $1000\,^\circ\text{C}$ il silicio è immerso in una nube di materiale drogante ($D_n \approx 10 \cdot 10^{-15}\ \text{cm}^2/\text{s}$).
   - **Impiantazione Ionica:** con un cannoncino elettronico vengono sparati ioni di arsenico, boro o fosforo nella fetta di silicio; regolando l'accelerazione si controlla la profondità.
3. **Crescita Epitassiale:** la fetta di silicio viene messa in un forno con vapori di silicio che si aggregano mantenendo lo stesso orientamento cristallino (usata ad es. per i transistor bipolari).
4. **Chemical Vapor Deposition (CVD):** deposito di sottili strati (film) di metallo, alluminio, rame o tungsteno sulla fetta di silicio per costruire piste e contatti.
5. **Fotolitografia:** permette di trasferire forme geometriche coprendo le aree di non interesse e lasciando scoperte solo le aree d'interesse, consentendo di lavorare in parallelo su milioni di transistor in un'unica fetta.

### Esempio di fabbricazione: Diodo integrato
Partendo da una fetta di silicio di tipo $n$ (`n-type silicon wafer`), si vuole realizzare una sacca di tipo $p$ (`p-type silicon`) al suo interno con due contatti in alluminio (`Al contact`):
- **1.1 Ossidazione:** si cresce uno strato di $\text{SiO}_2$ su tutta la fetta.
- **1.2 Copertura:** si stende uno strato di polimero protettivo detto **photoresist**.
- **1.3 Esposizione:** tramite una maschera (`p-region mask`) e luce (`Exposure light`), si espone e si ammorbidisce il photoresist nella zona desiderata, rimuovendolo insieme all'ossido sottostante con un attacco acido.
- **2. Impiantazione ionica (drogaggio):** si bombarda la fetta con ioni boro (accettori, tipo $p$); il photoresist protegge il resto della fetta. Si preferisce l'impiantazione ionica alla diffusione termica perché è direzionale (evita la diffusione laterale sotto il photoresist). Poi si rimuovono photoresist e $\text{SiO}_2$.
- **3. Chemical Vapor Deposition (CVD):** si fa crescere nuovo $\text{SiO}_2$, si aprono due finestrelle (una su $p$ e una su $n$) tramite fotolitografia, si deposita Alluminio ($\text{Al}$) su tutta la fetta e si rimuove l'eccesso lasciando i due contatti metallici esterni collegati alle regioni $p$ ed $n$.

---

# 3. Diodi allo stato solido

## Diodi a giunzione pn

Il **diodo a giunzione pn** connette due regioni: una regione di tipo $p$ (drogata uniformemente con $N_A$ atomi accettori, dove $p_p = N_A$ e $n_p = n_i^2 / N_A$) e una regione di tipo $n$ (drogata uniformemente con $N_D$ atomi donori, dove $n_n = N_D$ e $p_n = n_i^2 / N_D$).
Il punto di contatto delle due zone prende il nome di **giunzione metallurgica** (`Metallurgical junction`).

- La **Regione p** viene detta regione dell'**anodo** ($A$).
- La **Regione n** viene detta regione del **catodo** ($K$).

*[Simbolo circuitale del diodo]:* Un triangolo che punta da Anodo ($A$, lato $p$) verso una barretta verticale al Catodo ($K$, lato $n$): `A ──|>|── K`. La corrente può scorrere solo da Anodo a Catodo ed è bloccata nel verso opposto.

Il diodo può lavorare in:
- **Polarizzazione diretta:** corrente scorre da anodo a catodo, tensione ai capi positiva ($V > 0$). *[Circuito: batteria con $+$ verso l'anodo del diodo e lampadina accesa.]*
- **Polarizzazione inversa:** il diodo si oppone alla corrente ($i = 0$), tensione ai capi negativa ($V < 0$). *[Circuito: batteria con $+$ verso il catodo del diodo e lampadina spenta.]*

---

## Elettrostatica del diodo pn

Studiamo il comportamento del diodo $pn$ in **equilibrio elettrostatico**. Poniamo l'asse $x$ orizzontalmente con l'origine $x = 0$ in corrispondenza della giunzione metallurgica ($p$ a sinistra per $x < 0$, $n$ a destra per $x > 0$).

Esempio numerico (nel silicio a $T$ ambiente, $n_i^2 = 10^{20}\ \text{cm}^{-6}$):
- **p-side:** $p_p = N_A = 10^{17}\ \text{cm}^{-3}$ (maggioritari), $n_p = n_i^2 / N_A = 10^3\ \text{cm}^{-3}$ (minoritari).
- **n-side:** $n_n = N_D = 10^{16}\ \text{cm}^{-3}$ (maggioritari), $p_n = n_i^2 / N_D = 10^4\ \text{cm}^{-3}$ (minoritari).

Dalla legge dell'azione di massa ($p n = n_i^2 = 10^{20}$), nota la concentrazione dei maggioritari si ricava subito quella dei minoritari (la somma degli esponenti fa sempre 20).

*[Grafico: Profilo di concentrazione $p, n$ (scala logaritmica) vs $x$]:*
- Asse $x$: posizione lungo il diodo, con la regione di svuotamento $[-x_p, x_n]$ attorno a $x = 0$.
- Asse $y$ (scala logaritmica):
  - Nella regione $p$ ($x < -x_p$): $p_p = 10^{17}\ \text{cm}^{-3}$ (curva superiore), $n_p = 10^3\ \text{cm}^{-3}$ (curva inferiore).
  - Nella regione $n$ ($x > x_n$): $n_n = 10^{16}\ \text{cm}^{-3}$ (curva superiore), $p_n = 10^4\ \text{cm}^{-3}$ (curva inferiore).
  - All'interno di $[-x_p, x_n]$ le curve di $p$ ed $n$ si incrociano passando rapidamente dai valori maggioritari ai valori minoritari.

La differenza di concentrazione genera un gradiente che causa una **corrente di diffusione**: gli elettroni migrano dalla regione $n$ alla regione $p$ e le lacune dalla regione $p$ alla regione $n$.
Man mano che gli elettroni si spostano dalla zona $n$ alla zona $p$, lasciano dietro di sé degli atomi donori ionizzati (cariche positive fisse $+$ nella zona $n$) e si ricombinano con le lacune nella zona $p$ creando atomi accettori ionizzati (cariche negative fisse $-$ nella zona $p$).

Si viene così a formare un **campo elettrico $\mathcal{E}$** diretto dalle cariche positive fisse (zona $n$) verso le cariche negative fisse (zona $p$), cioè da destra verso sinistra. Questo campo elettrico genera una **corrente di deriva** che riporta gli elettroni da $p$ verso $n$ (e le lacune da $n$ verso $p$). Quando il campo elettrico è sufficientemente grande, il moto di deriva e quello di diffusione si equivalgono e si raggiunge un **equilibrio dinamico** (corrente totale nulla).

La regione compresa tra $-x_p$ e $x_n$ si chiama **regione di carica spaziale** o **regione svuotata** (poiché è svuotata di portatori liberi). Poiché $N_A > N_D$ ($10^{17} > 10^{16}$), la regione svuotata si estende meno nel lato più drogato ($x_p < x_n$). La neutralità della carica impone:

$$q N_A x_p = q N_D x_n$$

### Elettrostatica della giunzione pn

Le densità di carica per unità di superficie nei due lati della regione di carica spaziale $[-x_p, x_n]$ sono $\rho_p(x) = q N_A x_p$ e $\rho_n(x) = q N_D x_n$.
*(Nota: nel grafico della densità di carica volumetrica $\rho(x)$ vs $x$, $\rho(x) = 0$ fuori da $[-x_p, x_n]$, vale $-q N_A$ in $[-x_p, 0]$ e $+q N_D$ in $[0, x_n]$; i due rettangoli hanno aree uguali.)*

Dall'equazione di Gauss unidimensionale:

$$\nabla \cdot \mathcal{E}(x) = \frac{\rho(x)}{\epsilon_s} \implies \frac{d\mathcal{E}(x)}{dx} = \frac{\rho(x)}{\epsilon_s} \implies \mathcal{E}(x) = \int \frac{\rho(x)}{\epsilon_s}\, dx$$

*[Grafico del campo elettrico $\mathcal{E}(x)$ vs $x$]:*
- Fuori da $[-x_p, x_n]$: $\mathcal{E}(x) = 0$.
- Da $-x_p$ a $0$: $\mathcal{E}(x)$ decresce linearmente da $0$ fino al picco negativo $-E$ (in $x = 0$).
- Da $0$ a $x_n$: $\mathcal{E}(x)$ cresce linearmente da $-E$ fino a $0$.
- *(Nota: il segno negativo indica che il campo è diretto in verso opposto all'asse $x$, cioè da $n$ verso $p$. Se si inverte il diodo, il picco sarà positivo $+E$.)*

Il **potenziale elettrico** $\varphi(x)$ è legato al campo elettrico da:

$$\varphi(x) = -\int \mathcal{E}(x)\, dx$$

*(Nota: nell'appunto il segno meno è omesso nella formula $\varphi(x) = \int \mathcal{E}(x)\,dx$, ma il grafico mostrato è coerente con $\varphi = -\int \mathcal{E}\,dx$.)*

*[Grafico del potenziale $\varphi(x)$ vs $x$]:*
- Per $x < -x_p$: costante e pari a $0$.
- In $[-x_p, x_n]$: cresce con andamento parabolico (due rami di parabola raccordati in $x = 0$).
- Per $x > x_n$: costante e pari a $\varphi_j$ (o $V_{bi}$, **potenziale di giunzione** / *built-in potential*).

Il valore di $\varphi_j$ è dato da:

$$\varphi_j = V_T \ln\left(\frac{N_A N_D}{n_i^2}\right)$$

L'estensione (larghezza) della regione svuotata $w_{do}$ è:

$$w_{do} = x_p + x_n = \sqrt{\frac{2\epsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)\varphi_j}$$

Usando l'operatore parallelo $\frac{1}{N_A} + \frac{1}{N_D} = \frac{1}{N_A \parallel N_D}$, nella formula "vince" il drogaggio minore (es. se $N_D = 10^{17}$ e $N_A = 10^{16}$, $\frac{1}{N_A \parallel N_D} \approx \frac{1}{N_A}$ con errore $\sim 10\%$).

All'equilibrio, la corrente totale degli elettroni (e delle lacune) è nulla:

$$j_n^T = j_n^{\text{diff}} + j_n^{\text{drift}} = q D_n \frac{\partial n}{\partial x} + q \mu_n n \mathcal{E} = 0$$

Il potenziale di giunzione $\varphi_j$ funge da **potenziale di barriera** che blocca il flusso netto di portatori. Se si applica una tensione esterna al diodo, questa si somma algebricamente a $\varphi_j$: riducendo la barriera scorre corrente, aumentandola la corrente resta bloccata.

---

## Le caratteristiche i-v (corrente-tensione) del diodo

Collegando al diodo un generatore di tensione $v_D$ (polo positivo su $p$, polo negativo su $n$ per la **polarizzazione diretta** con $v_D > 0$), il diodo è formato da tre regioni:
1. una regione drogata di tipo $n$ (resistenza piccola, $v \cong 0$, regione quasi neutra);
2. la regione di carica spaziale (`SCR`);
3. una regione drogata di tipo $p$ (resistenza piccola, $v \cong 0$, regione quasi neutra).

Tutta la tensione $v_D$ applicata cade ai bordi della regione di carica spaziale (`SCR`), modulando la barriera di potenziale interna che diventa $\varphi_j - v_D$:
- **Se $v_D > 0$ (polarizzazione diretta):** la barriera di potenziale si riduce ($\varphi_j - v_D$) e si ha un forte flusso diffusivo di portatori maggioritari (elettroni da $n$ a $p$, lacune da $p$ a $n$), generando una grande corrente $j_D$. *(Non è possibile applicare $v_D > \varphi_j$ perché la corrente esponenziale brucerebbe il diodo.)*
- **Se $v_D < 0$ (polarizzazione inversa):** la barriera di potenziale aumenta ($\varphi_j + |v_D|$), bloccando la diffusione; scorre solo una piccolissima corrente di deriva dovuta ai portatori minoritari, detta **corrente inversa di saturazione** ($I_S$, nell'ordine di $10^{-15}\ \text{A} = 10\ \text{fA}$).
- **Se $v_D = 0$:** campo interno non perturbato, corrente nulla.

L'equazione caratteristica del diodo è di tipo esponenziale:

$$i_D = I_S \left[\exp\left(\frac{v_D}{n V_T}\right) - 1\right]$$

Dove:
- $I_S$: **corrente di saturazione** ($10^{-18}\ \text{A} \le I_S \le 10^{-9}\ \text{A}$, proporzionale a $n_i^2$).
- $V_T$: **tensione termica** ($V_T \approx 25\ \text{mV}$ a temperatura ambiente).
- $n$: coefficiente di emissione o non idealità (tra $1.0$ e $1.1$ nel silicio; assunto $n = 1$).

Per il silicio ($n = 1$):

$$i_D = I_S \left[\exp\left(\frac{v_D}{V_T}\right) - 1\right]$$

*[Grafico i-v su scala fA ($-2 \cdot 10^{-15}$ a $1.2 \cdot 10^{-14}\ \text{A}$ vs $-0.2$ a $0.1\ \text{V}$)]:*
- Per $v_D < 0$, la corrente tende asintoticamente a $-I_S$.
- In $v_D = 0$, $i_D = 0$.
- Per $v_D > 0$, cresce esponenzialmente.

### Esempio numerico ($V_T = 25\ \text{mV}$, $I_S = 10^{-14}\ \text{A}$)
- Per $v_D = 100\ \text{mV}$: $i_D = I_S (e^4 - 1) \approx 54 I_S$.
- Per $i_D = 1\ \text{mA}$: $v_D = V_T \ln\left(\frac{10^{-3}}{10^{-14}}\right) = 0.025 \cdot \ln(10^{11}) \approx 0.633\ \text{V}$.

| $v_D$ | $i_D$ |
| :---: | :---: |
| $0.5\ \text{V}$ | $5\ \mu\text{A}$ |
| $0.63\ \text{V}$ | $1\ \text{mA}$ |
| $0.7\ \text{V}$ | $14\ \text{mA}$ |

*[Grafico i-v su scala mA ($-0.02$ a $0.10\ \text{A}$ vs $-1.5$ a $1.5\ \text{V}$)]:*
- Per $v_D < 0$: corrente praticamente nulla ($\approx 0$ su questa scala).
- **Zero bias** ($v_D = 0$): $i_D = 0$.
- **Turn-on voltage** ($\sim 0.5\text{–}0.7\ \text{V}$ nel silicio): superata questa soglia, la corrente cresce quasi verticalmente (ogni $100\ \text{mV}$ aumenta di $\sim 52$ volte, ovvero $\sim 60\ \text{mV/decade}$). La tensione ai capi del diodo acceso è quasi indipendente dalla corrente.

*[Grafico semilogaritmico $\log_{10}(i_D)$ vs $v_D$]:*
- Asse $x$ (lineare): $v_D$ da $0.0$ a $1.0\ \text{V}$.
- Asse $y$ (logaritmico): $i_D$ da $10^{-15}$ a $10^{-1}\ \text{A}$.
- La curva è una retta con pendenza di **1 decade ogni $60\ \text{mV}$** ($\text{Slope} \cong 1\ \text{decade/60 mV}$).
- Aumentando $I_S$ (es. dal silicio al germanio), la curva si sposta verso sinistra, riducendo la tensione di turn-on (di $\sim 60\ \text{mV}$ per ogni decade di aumento di $I_S$).

### Approssimazione dell'equazione del diodo
- **Polarizzazione inversa ($v_D \le -4 V_T = -100\ \text{mV}$):** l'esponenziale è trascurabile, quindi:
  $$i_D \approx -I_S$$
- **Polarizzazione diretta ($v_D \ge 4 V_T = +100\ \text{mV}$):** il termine $-1$ è trascurabile, quindi:
  $$i_D \approx I_S \exp\left(\frac{v_D}{V_T}\right)$$

---

## Coefficienti di temperatura del diodo

Risolvendo la legge del diodo per $v_D$ (con $i_D \gg I_S$):

$$v_D = V_T \ln\left(\frac{i_D}{I_S} + 1\right) \approx \frac{kT}{q} \ln\left(\frac{i_D}{I_S}\right)$$

Derivando $v_D$ rispetto alla temperatura $T$ (tenendo conto che $I_S \propto n_i^2$ varia fortemente con $T$):

$$\frac{dv_D}{dT} = \frac{v_D - V_{G0} - 3V_T}{T}$$

Dove $V_{G0} = \frac{E_G}{q} = 1.12\ \text{V}$ (equivalente in tensione dell'energia di gap del silicio).
Per $v_D = 0.65\ \text{V}$, $V_T = 0.025\ \text{V}$ e $T = 300\ \text{K}$:

$$\frac{dv_D}{dT} = \frac{0.65 - 1.12 - 3(0.025)}{300} = -1.82\ \text{mV/K}$$

Quindi un diodo polarizzato a corrente costante ha una tensione che cala di circa **$2\ \text{mV/K}$** al crescere della temperatura.

### Esempio: Dispositivi PTAT
Un termometro elettronico **PTAT** (*Proportional-To-Absolute-Temperature*) usa due diodi identici (sulla stessa fetta di silicio, quindi con la stessa $I_S$) polarizzati con correnti diverse $i_1 = M i_2$:

$$v_{D1} - v_{D2} = V_T \ln\left(\frac{i_1}{I_S}\right) - V_T \ln\left(\frac{i_2}{I_S}\right) = \frac{kT}{q} \ln\left(\frac{i_1}{i_2}\right) = \frac{kT}{q} \ln(M)$$

La differenza di tensione è direttamente proporzionale alla temperatura assoluta $T$.
*[Schema a blocchi PTAT]:* `PTAT voltage generator` $\to$ `Amplification` (amplificatore differenziale $+ / -$) $\to$ `A/D Converter` ($n$ bit) $\to$ `Digital scaling and offset` $\to$ `Display`.

---

## Diodi sotto polarizzazione inversa

Definendo la **tensione inversa** $V_R = -V_D$, il potenziale di giunzione diventa $\varphi_j + V_R$.
La larghezza della regione di carica spaziale diventa:

$$w_D = x_p + x_n = \sqrt{\frac{2\epsilon_s}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)(\varphi_j + V_R)} = w_{d0}\sqrt{1 + \frac{V_R}{\varphi_j}}$$

All'aumentare di $V_R$:
1. La regione di carica spaziale aumenta in larghezza ($w_D > w_{d0}$).
2. Aumenta l'area del triangolo del campo elettrico $E(x)$.
3. Aumenta la barriera di potenziale $\varphi_j + V_R$.

Inoltre, aumentando il campo elettrico nella regione di carica spaziale, la corrente inversa di saturazione non è costante ma cresce leggermente con $V_R$:

$$I_S = I_{S0}\sqrt{1 + \frac{V_R}{\varphi_j}}$$

### Rottura della giunzione (Junction Breakdown) e Diodo Zener

Aumentando eccessivamente la tensione inversa $V_R$, il diodo entra nella **breakdown region** in corrispondenza della **tensione di rottura** $V_Z$ (*breakdown voltage*): la corrente inversa cresce rapidamente (nel grafico $i_D$ vs $v_D$, a $v_D = -V_Z$ la curva scende quasi verticalmente con pendenza $\text{Slope} = 1/R_Z$).

*[Grafico i-v in breakdown]:*
- Asse $x$: Diode voltage (V), da $-5$ a $1\ \text{V}$.
- Asse $y$: Diode current (A), da $-0.2$ a $0.1\ \text{A}$.
- A $v_D = -V_Z$ ($\approx -4\ \text{V}$ nel grafico), la corrente scende bruscamente con pendenza $1/R_Z$.
- Riquadro interno: $\text{TC of } V_Z$ cambia segno intorno a $V_Z = 5.6\ \text{V}$ (negativo sotto $5.6\ \text{V}$, positivo sopra).

$V_Z$ dipende inversamente dal drogaggio $N$ della zona meno drogata:

$$V_Z \propto \frac{1}{N} \qquad [2\ \text{V} \le V_Z \le 2000\ \text{V}]$$

Esistono due meccanismi di breakdown (entrambi sfruttati commercialmente nel **diodo Zener**):
1. **Meccanismo a Valanga (Avalanche breakdown):** tipico per tensioni alte ($V_Z \ge 5.6\ \text{V}$). L'elevato campo elettrico accelera i portatori, che urtano gli atomi del reticolo (*ionizing collision*) generando nuove coppie elettrone-lacuna, che a loro volta ne generano altre "a valanga".
   - *Effetto della temperatura:* aumentando $T$, aumentano le vibrazioni e gli urti nel reticolo, quindi i portatori accumulano meno energia tra un urto e l'altro; serve un campo elettrico maggiore, per cui **$V_Z$ aumenta all'aumentare della temperatura** ($\text{TC} > 0$).
2. **Meccanismo Zener (Zener breakdown):** tipico per diodi pesantemente drogati ($V_Z < 5.6\ \text{V}$). La regione di carica spaziale $w_D$ è molto ristretta, quindi il campo elettrico è altissimo in uno spazio sottilissimo. Le bande $E_C$ ed $E_V$ si piegano creando una barriera triangolare sottile che gli elettroni attraversano per **effetto tunnel** dalla banda di valenza alla banda di conduzione.
   - *Effetto della temperatura:* aumentando $T$, si fornisce energia termica esterna, quindi serve meno campo elettrico per strappare gli elettroni; **$V_Z$ diminuisce all'aumentare della temperatura** ($\text{TC} < 0$).

---

## Il diodo Zener

Il **Diodo Zener** è progettato per operare nella zona di breakdown, in prossimità della tensione di Zener $V_Z$ (variabile tra $\sim 2\ \text{V}$ e $\sim 100\ \text{V}$), in cui la caratteristica diventa quasi verticale.
- In polarizzazione diretta si comporta come un comune diodo a giunzione $pn$ (con tensione di soglia $V_\gamma$).
- In polarizzazione inversa (quadrante inferiore sinistro) entra in conduzione a $V_Z$ con una piccola resistenza differenziale $R_Z \le 100\ \Omega$ ($\frac{\Delta V}{\Delta I} = R_Z$); la corrente inversa $I_R$ deve essere limitata esternamente per non distruggere il diodo.
- Modello equivalente linearizzato in regione Zener: generatore di tensione $V_Z$ in serie con una resistenza $R_Z$.

---

## Effetti capacitivi delle giunzioni pn

Gli effetti capacitivi impediscono alla tensione ai capi del diodo di variare istantaneamente.

### Effetti capacitivi in polarizzazione inversa (Capacità di giunzione)
In polarizzazione inversa si osserva solo l'effetto capacitivo dovuto all'accumulo di carica nella regione di carica spaziale: $Q_n = (q N_D) x_n A = |Q_p|$.
Dalla neutralità $N_D x_n = N_A x_p$ e $w_d = x_n + x_p$, si ricava $x_n = \frac{N_A}{N_D + N_A} w_d$, quindi:

$$Q_n = q \left[\frac{N_D N_A}{N_D + N_A}\right] w_d A = q \left[N_A \parallel N_D\right] w_{d0} \sqrt{1 + \frac{V_R}{\varphi_j}}\, A$$

Poiché la carica dipende in modo non lineare da $V_R$, si definisce la **capacità incrementale di giunzione** $C_j$:

$$C_j = \frac{dQ_n}{dV_R} = \frac{C_{j0} A}{\sqrt{1 + \frac{V_R}{\varphi_j}}}$$

Dove $C_{j0}$ è la **capacità di giunzione a polarizzazione nulla e area unitaria**:

$$C_{j0} = \frac{\epsilon_s}{w_{d0}} \quad \left[\frac{\text{F}}{\text{cm}^2}\right]$$

Fisicamente equivale a un condensatore piano con dielettrico $\epsilon_s$ e armature distanti $w_{d0}$.

#### Diodi Varactor
I **diodi varactor** sono diodi utilizzati in polarizzazione inversa come condensatori controllati in tensione (es. per accordare circuiti L-C a radiofrequenza). Spesso si collegano due diodi in configurazione *back-to-back* (catodi uniti) controllati da una tensione $V_C$ per variare la frequenza di risonanza.

### Effetti capacitivi in polarizzazione diretta (Capacità di diffusione)
In polarizzazione diretta, oltre a $C_j$, si ha l'**effetto capacitivo di diffusione**, dovuto all'accumulo di portatori minoritari iniettati nelle regioni quasi neutre ($p_n(x)$ nella zona $n$ e $n_p(x)$ nella zona $p$, ai bordi della regione di carica spaziale).
La carica immagazzinata è proporzionale alla corrente diretta $i_D$:

$$Q_D = i_D \tau_T$$

Dove $\tau_T$ è il **tempo di transito**. Sostituendo $i_D \approx I_S e^{v_D / V_T}$ (per $v_D \ge 4 V_T$) e derivando rispetto a $v_D$:

$$C_D = \frac{dQ_D}{dv_D} = \frac{\tau_T I_S e^{v_D / V_T}}{V_T} = \frac{\tau_T i_D}{V_T}$$

*(In generale, $C_D$ è presente solo in polarizzazione diretta ed è proporzionale alla corrente $i_D$.)*

---

## Diodi a barriera Schottky

I **diodi Schottky** sostituiscono una delle due regioni della giunzione $pn$ con un contatto metallico, formando una **giunzione metallo-conduttore** (`Metal` + `n-type semiconductor`).
- L'**anodo** è costituito dal metallo (contatto rettificante).
- Al **catodo** viene aggiunta una regione $n^+$ per ottenere un **contatto ohmico** (caratteristica $i$-$v$ lineare a bassa resistenza).
- *[Simbolo circuitale]:* Simbolo del diodo con la barretta del catodo ripiegata a "S" quadra alle estremità.

Non si deve mai connettere un semiconduttore debolmente drogato ad un metallo perché altrimenti si rischia di creare un diodo Schottky; i contatti metallici devono essere inseriti solo in regioni $n^+$ o $p^+$.

Caratteristiche del diodo Schottky:
- Ha tipicamente una tensione di soglia molto minore di quella dei diodi a giunzione $pn$ ($\sim 0.3\ \text{V}$ contro $\sim 0.65\text{–}0.7\ \text{V}$, come mostrato dal confronto delle curve $SB$ vs $pn$).
- Non si hanno accumuli di carica nella regione del metallo, quindi **non si osserva l'effetto capacitivo di diffusione** (è più veloce in commutazione).

### Modello SPICE del diodo
Il modello SPICE prevede:
- Un generatore di corrente controllato in tensione:
  $$i_D = I_S \left[\exp\left(\frac{v_D}{N V_T}\right) - 1\right]$$
- Una resistenza serie $R_S$ (che rappresenta le zone neutre).
- Un condensatore in parallelo $C = C_j + C_D$:
  $$C_D = \text{TT} \frac{i_D}{N V_T} \quad (\text{for } v_D \ge 0) \qquad\qquad C_j = \frac{\text{CJO}}{\left(1 - \frac{v_D}{\text{VJ}}\right)^M} \text{RAREA}$$
  dove $M$ spazia tipicamente tra $\frac{1}{2}$ e $\frac{1}{3}$ e $\text{RAREA}$ è il fattore d'area del diodo.

### Layout del diodo
- **Diodo a giunzione pn:** su una fetta di silicio di tipo $n$ (`n-type silicon`) viene realizzata una sacca interna di tipo $p$ (`p-type diffusion`) per l'anodo (`A`) e una regione $n^+$ esterna per il contatto ohmico del catodo (`C`), con strato isolante di $\text{SiO}_2$ e contatti metallici attraverso le finestre.
- **Diodo a barriera Schottky:** stessa struttura ma senza la sacca $p$; il contatto metallico dell'anodo (`A`) poggia direttamente sul silicio di tipo $n$ debolmente drogato.
