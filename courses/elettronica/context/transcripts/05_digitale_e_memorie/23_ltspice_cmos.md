# 23 LTspice-it-IT

Allora vediamo che riusciamo a fare.

Ci siete da casa? Ci siete? Mi sentite?

Sì, professore, OK.

Va bene, sono qua con l'altro computer schermo.

Allora quello che volevo fare con voi oggi era andare a vedere.

Alcune simulazioni con con Spice appunto per verificare qualche circuito che abbiamo visto in nella parte del del digitale.

Allora come modelli noi utilizzeremo questi due che abbiamo.

Diciamo che ho ho impostato giusto per avere un pieno controllo.

Della della situazione è una tecnologia che potrebbe essere assimilabile assimilabile a una vecchia tecnologia tipo da due micron, da un micron insomma, quindi abbastanza grande, ma d'altronde se usiamo modelli tipo level uno non possiamo sicuramente descrivere tecnologie più moderne, però gli effetti principali riusciremo sicuramente AA determinarli ho aggiunto anche il tiocx che permette di di.

A Spice di descrivere la capacità del dell'ossido e di conseguenza la CGS. Ok, quindi avete una descrizione proprio di un carico di un effetto capacitivo minimo, ma ci servirà per un'altro tipo di simulazione?

Ok queste linee di comando ve le pubblico nella chat, perché a casa?

Quindi metto qua.

Potete fare un copia incolla direttamente sul vostro Spice e voi ve le dovete copiare.

Se si già siete su One note ve le potete prendere da OneNote.

Ok allora quello che volevo fare era proprio realizzare un inverter e analizzare la trans caratteristica di questi inverter.

Quindi cosa dobbiamo fare?

Dobbiamo andare sostanzialmente su Spice e realizzare un circuito che è una roba di questo tipo.

Questo sarà piedino di input, questo qua sarà il piedino di output.

Qui avete la vostra VDD, questa potete metterla ad esempio a 5 volt e qui avrete il vostro ground zero.

Che questo qua può essere m uno e questo qua m due come dimensioni qua io ho messo delle dimensioni minime tipo lunghezza di canale, un micron e due micron.

E quindi l'nnemos tipicamente si fa di dimensioni minime, quindi due su uno il pimos si fa un po' più grande. Perché?

Perché avete un KP questo qui vi ricordo il coefficiente che identifica New mobilità. Per Cox l'ossido è lo stesso, perché la T Ox sarà la stessa.

Ma tipicamente la mobilità è diversa, gli ennemos hanno una mobilità da due a tre volte più grande del pimos, in questo caso è esattamente tre e quindi per avere una sorta di simmetria nella corrente di uscita del vostro dispositivo, nella corrente di drain sostanzialmente il pimos si dovrebbe fare tre volte l'ennemos, quindi qui dovrei avere 1 3 su un scusate 1 6 su uno.

In realtà si fa un po' di meno, perché se io metto sei su uno la capacità di ingresso di questa porta diventa eccessivamente carica, quindi si cerca di fare un trade off, cioè una sorta di compromesso tra non far crescere molto la capacità di ingresso e quindi rendere la porta più veloce e comunque eguagliare.

La massima corrente che questi due dispositivi, sia l'nmos che il pimos sono in grado di erogare qualora diciamo in condizioni di cortocircuito.

Quindi quello che si fa è realizzarlo due volte e di conseguenza questo qua possiamo farlo quattro su uno. Ok, questo è il mio Consiglio.

Dopodiché qui andiamo a mettere un generatore.

Bene che potremmo chiamare benissimo vin con un nome di fantasia e facciamo una punto DC in modo da analizzare la trans caratteristica dove chi varierà sarà proprio il generatore V in da zero a 5 volt a passi di un milli.

OK quello che devo andare a vedere sarà la mia via out OK via out rispetto.

A in e mi aspetto una roba di questo genere. Ok, dovrei ottenere una curva di questo tipo.

Ci siamo, quindi vi ricordo la descrizione del mosfet, i nodi questi qua potete chiamarli direttamente in out e se volete questo qua.

Potete mettere il nome VDD, ricordatevi di mettere qui un'alimentazione da 5 volt, quindi dovete mettere un generatore costante.

La sintassi dei Mos vi ricordo che è m numero e dopodiché dovete mettere i nodi nodo drain, nodo gate, nodo source e nodo balk il nome quindi ad esempio nel nostro caso Mode n oppure mode P.

E poi W uguale eccetera, l'uguale eccetera. Va bene.

Quindi provate a fare questa simulazione e vi lascio. Cosa? Sì, una DC, OK.

Poi su questa simulazione quindi dovremmo identificare i punti di passaggio tra cos'è cut off, tiodo e saturazione e cerchiamo di capire come funzionano anche sulla base di quello che abbiamo visto in teoria.

Poi un'altra cosa era, OK, facciamo variare Lambda se vi ricordate.

Qualcuno mi aveva chiesto, esatto, diciamo sul discorso di questo, di questo Lambda, cioè la resistenza infinita e del perché in regione di saturazione io avessi un guadagno praticamente infinito con lambda uguale a zero. OK, allora provate a mettere lambda uguale a zero nei due modelli e vedrete che avrete proprio un guadagno infinito in regione di saturazione, mentre se mettete un numero sì.

No vabbè finisco e poi glielo do, però se mettete dicevo un numero finito di questo Lambda avrete una pendenza sostanzialmente di questo punto, quindi si parlerà.

Avremo una differenza in questo punto, OK, quindi sarà più o meno pendente. Sì, cosa pin potete metterlo anche AVD di mezzi, tanto è irrilevante.

OK ai fini di questa di questa cosa c'è poi l'analisi sarà la na la punto DC ed è una DC sweep.

Sì da casa cosa mi stavate chiedendo?

Intanto V in dico posso metterlo pure a zero no OK e invece VDD sta tra il nodo, cioè facciamo che il due è zero giusto?

C'è l'altro nodo di VDD è zero.

I nodi potete chiamarli direttamente o in out, EVDD va benissimo.

Oppure se volete ci mettete i numeri 1, 2 e tre. Va bene, fate fate voi cosa fa Eh?

VDD è un generatore che va fra tre.

È zero e massa certo se se scrivo 5 volt 5 volt sono tra tre nodo tre e massa OK ci siete.

Stessa cosa dre in gate source, balk in giro è sempre quello.

Chiaramente sono sì vabbè avrete sempre 2 1, in un caso avrete 2100, nell'altro 2133 sì e beh per forza qua sì 3 0 di di di di va collegata fra il nodo tre e il nodo zero OK?

Speriamo il primo che finisce di condividere lo schermo e vediamo e poi vediamo se riusciamo a fare anche un buffer.

Professore, io dovrei aver fatto?

Sì, vediamo, torna la la curva. Sì, sì, torna e ha una certa un certo tratto dolce perché c'è Lambda okay, aspetti che condivido lo schermo vede quello che vedo? Sì, un secondo.

Questo è il circuito, lo faccio più grosso, anche troppo grosso.

No, no, va bene, va bene, OK, quindi ci sono modelli, manca la parte sopra? Ah sì, credo di sì.

E dov'è, anche perché funziona.

Boh non lo so.

Vabbè c'era comunque c'era un'altro punto model sopra non so dove sia finito anche perché ripeto funziona KN era uguale giusto?

KPKP si chiama sempre no e 60 60 ET oxer è uguale il +1 che mi dà fastidio che sono sfasati aspetti OK.

Ignora i limiti dell'ossessivo compulsivo ho un problema crediti aver un problema comunque facendo questa cosa il grafico viene così no?

Per farlo ripartire aspetti mi convince 305. 2 1 no m due perché non è 3 1 m due aspetti che vedo il circuito non lo vedo più aspetti che lo guardo sul quaderno M uno che m due è quello sopra, no mi sa che no, perché no? Scusi, drain m due il drain è sempre sotto.

Ah vero.

Olivia, questo non cambia molto, però credo che la cosa più problematica sia il balk che è connesso e quindi c'hai una bella corrente di diodo che ti scorre.

Allora source and drain li puoi anche scambiare lui funziona lo stesso, però il balk lo stavi connettendo a un nodo sbagliato, quindi avevi un diodo in conduzione.

No al modo tre. Certo, vabbè, adesso è al contrario, l'avevi messa al al modo due, sì, sì, sì, sì, sì, al contrario, ora sì, ora devi essere simmetrico, ora è più è più simmetrico. Certo, mi ha fregato il fatto che sono fatto il contrario, ovvio.

No, diciamo source e drain sono esattamente simmetrici, per cui se li scambi poi è semplicemente quando li vai a richiamare, chiedi la di Train, chiedi Lady sorce, per lui sono scambiati.

Il circuito però funziona in maniera esattamente uguale.

Il problema era il vaso allarga la finestra, ci sto vedendo un secondo con Land uguale a zero, come viene curiosità? Ah, viene più, viene dritto con l'and uguale a zero viene dritto. Che cosa devo allargare?

E quella finestra lì della della simulazione, sì, sì, clicca due volte oppure sì, perfetto.

Va bene, questa è con l'abd uguale a zero, questa è con l'abd uguale a zero.

E allora qua tu hai avete se fino a un volt, OK.

Quindi per tensione di ingresso fino a un volt avete il l'endmos spento e il primo invece si trova in regione di triodo no?

Infatti avete esattamente 5 volt dopodiché avete il passaggio M uno va in saturazione m due diciamo in triodo.

Quindi il primus va in triodo e avete la curva e questa curva se vi ricordate l'avrete fino alla.

Bisettrice OK più la soglia va bene quindi la bisettrice +1 volt OK e dovrebbe essere questo qua la la la la bisettrice diciamo dovrebbe passare intorno alle 2, 2 e tre sì, 2E42E3 eccetera.

Ora vediamo perché se vedete la la regione di transizione non la vede a 02:30, il circuito non è simmetrico.

OK, la vede un po' più sotto, circa 02:35 o qualcosa del genere? Sì, due e 30, 4, 2 e 35. Esatto.

Questo perché?

Perché il pimos è differente. Dall'nmos.

Esatto, perfetto. Se lo fate sei va bene, se il pimos lo fate sei su uno.

Questa i due circuiti diventa esattamente gli stessi perché le soglie sono praticamente le stesse, cambia il segnoovviamentemaquelloeovviochechecambiaelesoavetelestessesoglieeglistessikkokintesocomenew.co XW su LE di conseguenza vi passerà per 02:30. Ok, se fate questa prova voi qua come siete combinati in Aula?

Vi siete fatto? Ok?

Prova a mettere sei giusto passa a 02:30 OK sì. Ah.

Ho detto ho provato a modificare l'APP.

Va bene, ci siete?

Quindi questa è la vostra caratteristica, quindi se voi erede più o meno fino a qua, fino a che siete un volt ne avete uno totalmente spento, dopodiché avete l'ingresso in triodo va bene, poi avete la saturazione dei due, poi l'altro di un periodo e poi avete l'altro totalmente spento.

La soglia quindi dipende dalla.

Questa è la soglia logica.

Il punto dove avete la massima pendenza è sostanzialmente il punto, grosso modo dove avrete la soglia logica no quellav.pl se vi ricordate, in particolare se voi provate a corto circuitare ingresso e uscita, il circuito vi resterà in piedi e avrà esattamente il valore della vostra soglia logica.

Cioè si troverà dove la bisettrice interseca questa curva, perché se corto, circuitati, ingresso, uscita, vi state mettendo sulla bisettrice OK e il punto di lavoro stabile sarà dove la bisettrice interseca questa curva OK sarà sicuramente in saturazione.

Per spostare questa curva, quindi questa soglia logica, cioè il punto di massima pendenza, se diminuite il V doppio del P si sposterà verso sinistra perché vuol dire che l'n Moss è più potente OK, quindi diciamo più a parità di TGS vi sta dando più corrente se diminuite il V doppio del P.

Ok, oppure se aumentate il V doppia LN, cioè se fate LN più grosso più diciamo più forte rispetto al TIMOS va bene, vuol dire a parità di TGS gli riesce ad erogare più corrente.

Questa soglia logica si sposta verso sinistra.

Ok perché a parità di variazione di ingresso.

E rispetto alla soglia no, a parità di Delta del dell'ingresso l'ennemos tira giù più corrente e quindi questo qua diciamo si butta giù prima, tirato giù prima e quindi questo interverrà a una tensione minore.

Viceversa se fate il p molto più grande rispetto al all'ennemos la soglia si sposterà a destra.

Questo può essere utile.

E qualora vogliate diciamo controllare la soglia della vostra porta logica professore, praticamente qui abbiamo quella che noi andiamo a cambiare durante tutto quanto il grafico EVG, giusto?

La la V in sì è la VGS che corrisponde alla VGS della n Mos alla VG cioè alla VGS perché S è è zero OK?

EE quindi cambiandola durante tutta questa cosa a un certo punto arriviamo, cioè il pimos entra in triodo. Perché?

Perché PSD diventa maggiore di PSD sat, giusto?

Allora lì il pimos è in saturazione.

Ah certo, lì entra in saturazione, ovvio.

Ok, dove, dove è messo quel punto del del cursore?

Va bene scusa, no, è in periodo OK, giusto? Sì, il primo è in periodo e l'ennemos è in saturazione, va bene, OK, qui stanno tipo tutte e due in saturazione e due in saturazione e poi viceversa sotto avete l'ennemos in periodo, il primo è in saturazione e poi tipo se io questo lo sposto perché poi non va, non va in toto qui, tipo l'ennemos è in.

Triodo però ancora il saturazione.

Il pimus è ancora in saturazione, tipo da qui in poi va in in cut off, da lì in poi il pimus va in cut off. OK, perfetto, va bene.

OK va bene, qua mi potete sbizzarrire.

Potete cambiare i Lamda ad esempio per vedere come varia la pendenza, oppure potete cambiare il W su l vi ho dato suggerimenti nel nel file di testo cambiate il W doppio del timos, il W doppio delle n mosse e vedete un po' come vi varia la soglia. Sì sì.

Sì, Eh sì, più o meno con la con l'intersezione voi allora voi potete fare il grafico, per esempio se volete della se fate ad trace provate ad aggiungere la traccia.

Sì, fate aggiungi traccia in questo grafico qui no che devo aggiungere? No, non da là, non da là lo devi scrivere tu.

Dunque dov'è c'è un'altro vai ci sopra un momento no no è auto, no, quello è auto range a sinistra.

Ok, perfetto.

Allora qua puoi mettere dunque vin questo sì, sì, sì, sì, in +1 sì +1, OK.

Perfetto, lui l'ha disegnata in blu, ora si vede qua, malissimo, però il punto intersezione è esattamente il punto dove entra il dove tutti e due i dispositivi oltre quello entra in saturazione. Va bene, lo trovate qua perché è la soglia la teoria andatevi a vedere la teoria. OK, se invece vi andate a vedere l'altro din -1 meno l'altra soglia eh beh, dove entra in saturazione l'altro?

E vi trova la regione che sta in mezzo a queste 2 2 linee, è quella che vi identifica la saturazione.

Ok, esatto, questi due stanno in saturazione, tutti e due. Perfetto, va bene cosa? Sì, ora non me lo ricordo.

Come diavolo però tornava, va? Sì, sì, no, una è +1 e l'altra è -1.

Vatti a rivedere la teoria, non mi fare rifare le perché volevo fare l'altro. Va bene, OK, ci siete, va bene, andiamo avanti con l'altro esercizio.

Allora l'altro esercizio, io volevo proporre il taperate butter, cioè diciamo come pilotare grossi cari grossi carichi capacitivi.

Con dov'è qua allora?

Come pilotare grossi carichi capacitivi quindi ad esempio una capacità di 10 dico Farad OK con una cassata dirimpente va bene allora quello che dobbiamo fare adesso è la seguente, dunque, intanto.

Proviamo a pilotare e facciamo l'esperimento di pilotare il grosso carico capacitivo con un inverter minimo.

Va bene, quindi il circuito che mi dovete fare deve essere una roba di questo tipo.

Mettete qua il vostro inverter.

Questo sarà il vostro input e quindi gli potete dare ad esempio un gradino che sale in questa maniera e poi gli attaccate la vostra capacità c con LI 10, FAQ oh per fare questo inverter vi conviene utilizzare i sotto circuiti.

Bene allora per fare un sottocircuito dovete fare vediamo se riusciamo a fare così sub shift.

KT, questa è la sintassi, adesso stiamo qua.

Dunque a questo punto mettete il nome del dispositivo, il dispositivo poi a quattro terminali.

Perché dobbiamo descriverlo? Esatto, quindi saranno 12BDD.

DSS, questo qua sarà input e output. Ok, saranno questi qua e quindi scriveremo out in DDDP. SS, OK a questo punto abbiamo la descrizione dei transistor quindi che stanno all'interno del Sottocircuito il Sottocircuito poi finirà con punto.

Ens OK che sta apparendo sub Circuit.

Quindi m uno deve essere tra out in VSSVSS mode NE qua possiamo mettere W uguale, dunque mettiamo due micron, l'uguale un micron e poi mettiamo anche il fattore di moltiplicazione m uguale.

E tra parentesi mettiamo un valore m che è un parametro che poi riusciremo a passare al nostro dispositivo.

In questo modo noi siamo in grado di fare una porta m volte più grande rispetto alle altre.

OKM due out in VE scusate VDD sopra deve essere VDD quindi VDDDSS mod P.

W uguale quattro UL uguale uno UM uguale anche qui m 2 3 m uno è quello sotto hai ragione vabbè va sono rincretinito giusto?

Era giusto? Ok, va bene, OK, cosa e ma è il fattore in moltiplicazione in questo caso, cioè mi dice quanti dispositivi sto mettendo in parallelo. Esatto, cioè allora potrei fare.

O modificare il V doppio, cioè nel senso faccio V doppio più grande, invece di mettere due, se lo voglio il doppio metto quattro OK, però con m è più comodo perché così ho una porta base e poi col fattore di moltiplicazione M riesco a stanziare la portavabeneokaquesto.se.

Io voglio fare il mio circuito.

Quello che devo fare è richiamare il mio inverter, allora il mio inverter lo vado a richiamare con X uno x vi ricordo dice Spice sto utilizzando il professore, sì, intanto sono stato col microfono aperto tutto il tempo, non me n'ero accorto.

Mi scusi, spero non si sentito niente ma non credo.

Seconda cosa, ma perché due volte VSS, due volte VDD?

Perché uno è il source e uno è il varco?

Ah ah OK, praticamente sono tipo a cosa sono collegati i piedini di fatto avete sempre quattro nodi va bene, qua c'è il vostro, qua c'è il vostro balk, OK e la sintassi è sempre drain che questo qua in tutti e due i casi, gate e poi source balk dell Ennemos sono questi, source, balk e elpimus sono questi qua OK, sì, sì, perfetto, grazie.

Allora qui a questo punto dobbiamo mettere X uno e allora qui possiamo chiamarlo questo lo possiamo chiamare direttamente il nodo in e questo, chiamiamolo con un nome di fantasia, direttamente nodo uno.

Ricordiamoci che dobbiamo mettere poi le alimentazioni, quindi questo qua può essere direttamente il nodo zero e questo qua chiamiamolo nodo D va bene.

Quindi scriveremo X uno e questo sarà tra il nodo uno e il nodo in attenzione.

Io sto scrivendo la sequenza dei pin esattamente come l'ho dichiarata nel Sottocircuito OK, nel Sottocircuito io ho dichiarato auto in vd.de VSS, quindi in questa sequenza devo dargli diciamo i miei pin per cui devo mettere prima l'output che sarà il nodo uno poi.

Il nodo di input poi posso mettere il nodo.de poi il nodo zero. Ok, a questo punto devo dare il nome Inv che è il nome con cui ho chiamato il sottocircuito e dopo il nome posso mettere il valore di m che verrà passato come parametro OK capacità CL.

Tra il nodo uno e il nodo 0 10 Pico Farad e qui sopra posso mettere V in tra il nodo in e il nodo zero e questo possiamo fare.

PVLA0 Vali zero a 10 picosecondi diventa 5 volte OK facciamo solo.

Il gradino a salire WDD generatore di alimentazione tra il nodo. de il nodo zero di valore 5 volt cosa V doppia L è una funzione lineare a tratti Peace wise linear, quindi io sto descrivendo un gradino in questa maniera. 0 0, questo è l'asse.

Temporale, questo invece è l'asse delle tensioni a 10 picosecondi vai ad assumere il valore in 5 volte, dopodiché questo valore mi resta costante, pari all'ultimo valore che ho messo.

OK 10 picosecondi è abbastanza corto come?

Il tempo sì deve passare per quei: deve passare al punto zero.

Qua posso mettere una sequenza di tanti, tante coppie di punti e saranno sempre tempo, tensione, tempo, tensione, tempo, tensione. Ok, e lui poi va a interpolare i vari punti, va bene e zero a zero, diciamo all'istante zero.

Gli devo dare una partenza.

All'istante zero vali zero.

Il primo è tempo, il secondo è volt, tempo volt. Ok, picosecondi, certo, esatto, 5 volte va bene. Posso continuare?

Certo, potrei anche farla scendere, se la voglio fare scendere, però gli devo dare.

Un'altro punto qui, OK, e poi un punto dove scende, quindi gliene devo dare altri due.

Va bene, però lasciamola così.

Semplifichiamo il lavoro, andiamo, professore, era sempre valore, istante, valore, istante. Sì, istante, istante, tempo, tensione, tempo, tensione. Ok, 10 P sono i secondi e 5 sono i volte.

Esatto, OK.

E anche 0 0 il primo e tempo il secondo, secondi il secondo e volta va bene?

A questo punto l'analisi deve essere un appunto TRAN o KE qua potete direttamente mettere ad esempio 100 nano ora quello che ottenete sarà una roba di questo tipo.

Avete una sola porta, quindi questa qua è la mia porta X uno e avete un inverter, quindi se parte da zero qua parte da 5 volte ovviamente quindi otterrete.

Cercate di prevedere cosa ottenete, avete la scarica del vostro condensatore OK?

Quello che dobbiamo andare a vedere è il tempo di propagazione, quindi istante di tempo in cui questa curva passa da 2. 5 volte OK rispetto al 50% del della mia curva iniziale, ma la curva iniziale posso approssimarla praticamente a zero perché sono solo 10 picose sale in 10 picosecondi e quindi metà questa metà, questo istante sarà 5 picosecondi.

Ok, quindi gli dovrei dare a tutti i valori che vado a trovare. Poi -5 picosecondi OK, ma se metto a zero va bene.

Quindi devo andare a vedere a leggere il valore che ho qui a 2. 5 e devo leggere questo.

Questo sarà il mio tau, come l'abbiamo chiamato tau p, tempo di propagazione. Ok, bene, allora facciamo una tabellina.

Una porta quindi m uguale uno e abbiamo un tau p riuscite a leggerlo?

Quant'è vabbè 22 nanosecondi vi interessa l'ordine di grandezza?

Ok 22 nanosecondi ci siete?

Bene, adesso modifichiamo e mettiamo una seconda porta. OK, andiamo a vedere. Anzi, intanto facciamo un conto, carta e penna prima.

Noi abbiamo dunque una capacità dell'ossido con questo spessore dell'ossido. Ok, la capacità dell'ossido che abbiamo.

È dato da Y con ox Fratto TOX.

Questo valore già l'ho calcolato, sono 70 nano farad circa al centimetro quadro OK, quindi sono 70 nano farad al centimetro quadro.

Le capacità c gate canale che grosso modo posso ipotizzare che siano CGS sono 2, 1 è la CGS dell Ennemos, l'altra è la CGS del pimos.

OK, allora la CGSLN most sarà W per l per questa c ox va bene e verrà un certo valore. Andate provate a calcolarlo voi.

Va bene, vi ricordo che C ox è in centimetri quadri. Bene, quindi quello che dovete fare qui sarà mettere W ed l in centimetri.

Ok, il che vuol dire che se l è un micron sarà uno per 10 alla -6 sarà uno per 10 alla -6%, quindi 10 alla -4 va bene, quindi W era due, avete due per 10 alla -4, uno per 10 alla -4 e poi avete il valorei. co X sono 70 nano per 10 alla -9.

Vedete cosa vi viene questo valore?

La CGS del P anche qua sarà questo è WN, qua dovrete mettere WP per l per c ox e ovviamente vi verrà un valore che è doppio, perché il V doppio l'avete doppio.

Ok la capacità quindi di ingresso della porta la vostra c in è la CGS dell'n più la CGS del Pimos.

E questo valore l'avevo calcolato ieri, è 4.2 femtofarad OK, valutato così è una stima, però funzionicchia, OK, ci siete, ci siete ora la teoria che cosa mi dice?

La teoria mi dice.

Che è se voglio pilotare questa capacità grande con una cascata di inverter?

Il numero di Stati il numero di inverter che devo andare a mettere OKE era il logaritmo. Se vi ricordate della CL.

Fratto C in cioè la capacità dell'inverter iniziale sì.

E vabbè, ma questo me lo sistemo mettendo un inverter minimo all'inizio.

Sì, sì, metto due inverterminimi all'inizio. No, no, no, non metto un inverter alla fine che è grande qua. Esatto, non lo metto all'inizio, OK, va bene, OK, quindi questo qua diventa logaritmo e qua avete 10 Pico diviso 4.2 Femto, OK, quindi è come dire 10.000/4. 2 me lo fate sto conto? 10 piccolo diviso 4.2 FEM OK sono circa 7, 8 va bene, questo è il numero di Stati OK, quindi tra 7 e 8 Stati OK.

Vabbè vediamo se funziona e tra 7 8 stadi ognuno aumentato di un fattore pari ad e numero di Nepero OK, quindi in questo caso io ho 22 nano.

Aggiungiamo un secondo stadio OK che è più grande rispetto al primo, quindi il fattore in moltiplicazione dovrebbe essere due e 78.

Mettiamo tre OK chiaramente due e 78 m va a numero interno.

Quindi quello che dobbiamo fare adesso è andare a costruire OA modificare il nostro circuito perché fa sta cosa.

Niente magari con questo o K quindi avevamo 7.8 Stati bene.

Allora andiamo, torniamo qui nel nostro circuito e andiamo a modificare questo in questa maniera.

Aggiungiamo un x due che tra il nodo due e il nodo uno.

A questo punto B zero va bene lo stesso m uguale tre ECL.

Ricordiamoci di mettere il CL.

Sempre al nodo due, OK?

MEE sì, se volete ci potete mettere e elevato a uno professore sì, sempre X uno perché stiamo chiamando il sotto circuito sì.

E quando andiamo a fare l'analisi cos'è che dobbiamo graficare? Va beh, nell'analisi dobbiamo graficare come prima vedevo V uno il circuito, adesso è questo giusto?

Avete questi X uno che m uguale a uno faccio, avete la vostra in il vostro gradino in ingresso qui avete x due con il vostro gradino in uscita questa è la cicone l.

Nodo due e nodo uno. OK, adesso la curva sarà sì, va bene, vi mettete sempre la 2. 5 e andate a verificare questo tempo e vedete di quanto si è ridotto. OK, proprio effettivamente dobbiamo andare a graficare la V uno, la V due, la B due, no, l'uscita.

Questa della capacità. Esatto, esatto.

Vi piazzate perché il tempo di propagazione è definito con il tempo in cui la vostra curva passa il 50% del del vostro del vostro valore finale.

Andate a vedere quant'è. 24, 4 no hai sbagliato la connessa è la capacità CL nodo due no se la lascia al nodo uno Ah 10 va bene, quindi abbiamo.

Non riusciamo a fare sto tabellino m uguale uno poi abbiamo m uguale due da UP sarà circa 10 nanosecondi OK quindi già si è abbattuto in un'altro po.

Ok aggiungiamone un'altro X uno x due.

X tre, quindi qua avete il nodo uno, nodo due, nodo tre, qua avete la cicon l Andate a vedere cosa succede.

Il nodo tre stavolta decresce sempre 02:30 e sempre t.

Il valore dovrà essere è elevato a due.

Ok, quanto fa è elevato a due, quindi X tre.

E qui avete nodo tre, nodo 2 7. Vabbè, mi fido.

E qua la cicon l Non dimenticate di cambiarlo al nuovo tre e andate a vedere al nuovo tre, OK?

In questo caso con m tre tra UP diventa 3. 3 nanosecondo.

OK qui a questo punto potete anche mettere 10 nanosecondi ah per transitorio così però ti accorcia la finestra temporale. Bene, stessa cosa la cosa è abbastanza.

Ripetitiva x quattro tra il nodo quattro e il nodo tre è elevato a tre.

Quanto fa quant'è ah.

Mi accorgo bene a ciconello, ovviamente annodo quattro da casa ci siete quant'è.

Mi fido più di lui. Hai attaccato, l'hai staccata la capacità.

Hai messo m 20 qua uno c'hai 1234 qua in sequenza qua hai 123. Vabbè.

Quant'è allora uno un numero da casa cosa?

Ragazzi da casa aiutatemi qua, sono imbranati.

A me risulta uno e 98 vabbè uno e 98 no vabbè uno e 98 dai nano secondo poi m uguale 5 e allora anche qua no è elevato a quattro x 554.

Sì 0 5 quant'è 55 sì dai 55.

Vabbè facciamo anche col sei dai X665G0.

IN uguale quant'è elevato a 5 148 e qua lo mettiamo direttamente al nuovo sei OK se volete fare delle prove intermedie per trovare questo valore, ma insomma dovrebbe essere.

Chi è questo con m 5 giusto?

Sì o Ah qua era du qua era circa due nanosecondi giusto?

Quindi con m sei tra UPE zero. 0 58 nanosecondi OK, facciamo m 7, facciamo gli ultimi due, sì.

E perché c'è la propagazione di tutti gli altri 776.

Quant'è 403 okay, m sei qua 7.

Quanto quindi avete zero. Vabbè dai 0. 46 nanosecondi.

OKM 8 e a questo.se ne dovrebbe salire.

Sì, 05052 nanosecondo.

Quindi il minimo lo sto raggiungendo qui. 7 stadi? Sì, voglio dire poi.

A questo punto uno dovrebbe anche farsi due conti di ottimizzazione ingegneristica. No?

Matematicamente abbiamo trovato che il minimo è tra 7 e 8 OK, però capite bene che 0 58 e 0 46 sono parenti.

Magari se gli mettono Stati in meno riesco a ottenere con un adeguato consumo di area più o meno lo stesso risultato.

Ok, quindi questa la prima.

Vi invito a fare la stessa simulazione, questa volta però con due fattori, sempre così, proprio aumentando la la la la vostra porta di un fattore non ottimo che è uno è quattro, che è quello che tipicamente si usa.

Quindi la prima porta è una, la seconda quattro, la terza 16 e così via. Va bene?

E l'altra 10 quindi 110100 1000 va bene e vedete cosa ottenete?

Ok cosa i valori di M che dovete mettere qua va bene, cioè fate provate a fare il diciamo.

A identificare i punti del tempo di propagazione così come avete fatto adesso.

Va bene? Esatto. Aumentandola, A4A4E 10 a 10 OKE, andate a cercare il minimo.

Allora qual è il discorso?

Otterrete un minimo che non sarà il minimo possibile che sto tenendo qua.

Qui ottenete 0 46 che questo è proprio il minimo che la teoria vi dice che potete raggiungere. Va bene?

Lì otterrete un minimo anche in quel caso, perché oltre aumentando un numero di porte in maniera eccessiva, poi il tempo di provocazione prima se ne scende, poi se ne comincia a risalire. OK, quindi otterrete un minimo, però non sarà così minimo quanto questo minimo va bene, però verosimilmente con 10 proprio sarà abbastanza diverso.

Ma con quattro mi aspetto che sia simile e magari utilizzo qualche porta in meno.

Ok, allora quattro probabilmente può essere più conveniente. Sì, tenete presente, poiché qui stiamo trascurando una cosa, l'effetto di autocaricamento della porta, il self Loading.

Perché non ho messo né le c tre in balke ne le c source back se dovessi descrivere anche queste due, probabilmente è non sarebbe il multiplo ottimo.

Ok sì cosa no gli devo specificare anche le le CJ devo mettere l'area sicuramente ma gli devo specificare anche le CJ OK a.

No, quella è CJ.

È un parametro di processo, quindi glielo volevo dare io.

Il parametro del di progetto poi diventa l'area che è proporzionale al W, quindi l'area la devo scrivere in funzione di di. MA questo punto OK sì, il veto il veto ottimale è OK, esatto.

Però il veto ottimale è, e se io considero che ogni capacità, ogni porta logica ha solo una capacità di ingresso, OK, in realtà la porta logica ha una capacità di ingresso e una capacità di uscita che io sto assumendo zero perché sto dicendo la porta logica, visto che la porta successiva è molto più grande, no?

La capacità di carico di quel nodo dipende dalla porta successiva.

In realtà un po' di carico lo dà anche la porta stessa, OK?

Se la capacità di carico è nell'ordine della capacità di ingresso, no?

Prendiamo qui il la la prima porta. Ok, allora in questo caso il nodo uno da cosa è caricato?

Il nodo uno è caricato dalla porta due, che è qua.

Metti che è quattro volte va bene, e questa qua è una porta uno.

Ok, allora il nodo uno è caricato da quattro volte la capacità dell'inverter minimo, perché è quello successivo.

Ma se la capacità di uscita della porta X uno OK è simile alla sua capacità di ingresso, bisogna aggiungere un'altra c quindi in realtà al nodo io ho 5 c, non ho quattro c della porta successiva, ma ho quattro della successiva una.

C'è un errore piccolo.

Che quattro con 5 sono il 20% va bene, però questo fa sì che magari il numero ottimale non è, è che è un'altro.

Non trovo una soluzione in forma chiusa.

Il problema è questo, perché non si fa?

Perché non trovo una soluzione in forma chiusa, cioè?

Dovrei farlo?

Si può impostare la l'analisi, trovo un un'equazione che può essere risolta numericamente e trovo che grosso modo il numero ottimale è circa quattro, poi li poi li devo fare, oltretutto circa quattro, poi siccome li devo fare a numeri interi gli ultimi numeri interi se tra tre e quattro ci metto quattro è buono, cioè OK anche perché.

Un'analisi un po' più attenta di questa funzione gli fa vedere che non varia di moltissimo. No, voi mettendo quattro è vero che non trovate 0 46, ma magari trovate 0 55 come valore minimo, OK, quindi tutto sommato non ho un grosso scostamento, va bene? Domande professore, sì.

Ciro, devo chiedere, puoi ripetere questo discorso?

Diciamo di trovare a casa a fare con Emma quattro a quattro, sì, esatto, invece di metterlo qui, Eh, fate esattamente la stessa simulazione che abbiamo fatto ora, cioè mettete prima.

Vabbè X uno, già l'avete fatto prima x due. Ok, è la capacità la collegate solo al nodo due, quindi potete commentare tutto il resto.

Ok però invece di emme uguale tre, mettete emme uguale quattro.

Ok Ah OK vabbè e poi dopo mettertiamo quindi m uguale 8 e poi 12 no 4^2 quindi 16 ah OK 4^2 perfetto cioè invece la base diciamo è uguale a quattro, la base deve essere quattro e poi lo fate con la base 10 va bene?

Cioè state variando il vostro beta.

Se riprendete la teoria beta era il rapporto di area tra la porta successiva e la porta precedente.

Ok e abbiamo trovato dalla teoria l'ottimo deve essere il numero di nepero.

Ok, proviamo cosa succede con quattro, che è un numero comodo anche bene e vedrò che non si discosterà molto da questo.

Proviamo cosa succede con 10 OK domande.

Ok grazie, prego. Va bene, ho altro exercise allora vediamo di realizzare adesso un Lech SRE.

Il Lech SR è una roba di questo tipo, quindi sono due porte nord.

In cascata questo lo possiamo realizzare in due modi, o mi faccio in un sotto circuito la porta nord e poi connetto due porte nord X1EX2, oppure le faccio direttamente con i transistor. Ok, una porta Nord è una roba di questo tipo, è un circuito abbastanza?

Semplice, perché è abbastanza comune, quindi devo fare Ior tra due ingressi e questo qua dal punto di vista di gli enne vuol dire metterli in parallelo.

Quindi questo qua ad esempio è l'ingresso a questo qua sarà l'ingresso B, che questa qua sarà la mia uscita C OK e ciò che poi è in parallelo con gli ennemos va in serie.

Sopra okequindiquaavropossiamomettereae. de qui avete VDD va bene, quindi questa sarà la vostra porta, no?

Ok, ora come lo faccio?

Il flip flop il flip flop se vedete.

Ha la solita struttura dei dei due inverter in cascata? No?

Quando voi avete i due inverter che abbiamo connesso così abbiamo detto, questo è 1 1 circuito di stabile sono questi due e gli inverter sono fatti in questa maniera.

Questo è un inverter messo così e questo qua è un'altro inverter.

No scusate quest'è limos messo così OK, che connessione sto facendo?

Sto connettendo l'uscita di una all'ingresso dell'altro e viceversa, quindi.

Questa è l'uscita di un inverter e devo andarla a connettere con questo ingresso.

OK, questa è l'uscita di uno e devo andarla a connettere con questo ingresso. Va bene?

Questo blocco è il blocco che mantiene la memoria e c'è sempre OK ed è quello che devo ripetere. Quindi è il core.

Sostanzialmente che mi mantiene la memoria anche nel Flip nel Lech fatto a porte nord. Ok, difatti una porta nord.

Io poi come la realizzo una porta nor la realizzo andando a mettere qui un'altro inverter e qui un'altro inverter.

Che sarà il secondo ingresso, no?

D'altronde andate a vedere.

Questa è la vostra porta nord giusto?

Quindi avete questi due che sono le connessioni, le facciamo colorate così in blu questa e questa OKE poi avete questi altri due va bene e questi glieli aggiungo.

E saranno ad esempio set e reset.

Questo sarà il segnale i set.

Ma attenzione, oltre a metterlo qua in parallelo devo andarlo a mettere anche in serie A questo transistor OK?

Quindi posso cancellare questi qua e metterlo così ci siete e stessa cosa.

Sarà questo e sarà il reset. Va bene.

Poi se vi ricordate al SET qui corrispondeva il Q negato, al reset corrispondeva QE, quindi questo sarà q negato e questo qua sarà q va bene?

E se vedete questo blocco quindi quest'affare qui.

E esattamente la mia porta, no che avete l'uscita è questo nodo intermedio due transistor che sono questi due NP che formano diciamo questo ingresso qua OKE, questi altri due transistor, questo e quest'altro sopra che formano l'ingresso di self.

Nel flip flop sono così, se metti il set a uno Q segnato va a zero in questo risotto o in quello transistor level, OK?

Perché c'è questo q segnato qua?

Vabbè esce fuori questo è il segnale, poi esce fuori, io me lo tiro così e lui se ne esce fuori qua il segnale, cioè se lo metto così lo capisce lo stesso non è che cambia molto OKE, stessa cosa qua non volevo pasticciare disegno perché altrimenti però è quello.

Va bene professore, la Parte Rossa cos'è che rappresenta di memoria rappresenta sostanzialmente l'inserimento come da questi da da questi due inverter io vado a Madonna qua rottura di scatole scusa come da questi due inverter io poi devo andare a incastrare e realizzare le porte norme.

Ok, cioè sto aggiungendo le porte norr agli inverter ma attenzione, l'elemento di memorizzazione mi sto identificando nelle due porte nord l'elemento di memorizzazione che è questo OK che formano i due inverter che realizzano la memoria che hanno questa retroazione va bene?

E questo lo vedete se mettete 7 reset a zero. Ok, i transistor in rosso è come se non ci fossero, perché quelli sopra sono dei cortocircuiti, quelli sotto sono dei circuiti aperti e cosa vi rimane solo sono solo gli inverter neri. Ok.

Più o meno ci sono.

Praticamente abbiamo che quello nero tutto a sinistra, ovvero gli inverter neri sono la parte nera del disegno di tutti e due i colori, mentre invece quello sotto che sono le porte.

Noor però con l'elemento di memoria sono tutto il disegno OKOK va bene, cioè se vogliamo diciamo io ho scritto sopra, ma questo è.

Questo circuito è così OK, questi sono i due inverter per realizzare diciamo le nor devo andare a mettere altri due transistor che elaborano il secondo ingresso OK e come lo elaboro il secondo ingresso e un transistor va in parallelo nella parte n nella parte P va in serie.

Quello lì che noi avevamo fatto a sinistra prima erano solo le porte nord.

Esatto, le note no, a sinistra ancora di più.

Cioè non si vede in questo momento nello schermo c'era da qualchealtrapartequaquestoquaquestosonosololenorquestaeunanorsiquestaeunaportanordovequihoa.be C.

Ok ed è la connessione, se se andate a vedere questa porta nord con questo avete la stessa cosa questi due stanno facendo faranno l'elemento di memoria OK e dove ce lo ha metto il setto e il reset OK.

Picche allora se metti 7 a uno okay, cu negato se ne va a zero.

Va bene, perfetto.

Se è collegato se ne va a zero.

Qui se ne va uno perché c'è un inverter che li collega. Esatto, reset a zero.

Quindi la la parte rossa di destra che è collegato al reset non ce l'hai, va bene.

E quindi tu stai forzando tramite la Parte Rossa collegata al set, uscita AQ negato la stai buttando a zero OK, e siccome tra l'uscita Q negata e l'uscita Q c'è il not di destra che ti trovi a destra Q se ne va uno.

Ok, guardatelo a caso, però diciamo non è una cosa è è esattamente quello che abbiamo studiato qua, però qua a livello di porte, là a livello transistorico.

Ok, a livello logico è facile, a livello transistor uno deve esserci, però se uno li tratta sempre come interruttori diciamo non è cioè è semplice no?

D'altronde io se metto 7 alto OK, se il 7 è alto sto aprendo il le il pimus di sopra che quindi è sconnesso OK?

E Ku negato se ne va a zero perché il transistore n mosso rosso a sinistra col legato al set diventa un corto circuito, me lo porta a Massa. OK, quello è è assodato l'altra parte.

L'altro lato del circuito a questo punto è un inverter, dove l'uscita è QE, l'ingresso è q negato e se q negato è 0, 2 è uno.

Okay, ci siete? Va bene qui.

A questo punto vediamo appunto quel quel problema che se essere uguale a uno ed era uguale a uno avevamo anche qua q uguale a uno EQ negato uguale a uno.

Quindi in quel caso noi stiamo venendo R uguale a zero.

In quella maniera così q ci dipende solamente da alcune case no?

Dall'otto OK grazie bene, chiaramente ho la configurazione di 7 quindi 7 1 R zero OK ci siete? Va bene, a questo punto devo dare, potete fare la simulazione di questo circuito dando questi ingressi.

Anzi, questa sequenza di ingressi, la sequenza ingressi che gli dovete dare è una sequenza che fa un set, l'avete qui, poi passi in memoria, poi fa un reset, poi vai in memoria, poi li mette tutti e due a uno, quindi 1 1 set, reset a uno e poi torna di nuovo a fare il set, OK, quindi questo vuol dire che dovete dare.

Ai vostri segnali la seguente forma d'onda, allora il segnale 7 deve passare, dunque deve essere 7, quindi deve partire da uno, da un valore alto, OK, poi deve andare in memoria e quindi se deve andare in memoria deve scendere giù, OK fino a qua poi.

Devo andare in reset in reset vuol dire che il reset che è uno, il set deve continuare a stare zero, poi torni in memoria, quindi continua ad essere così, dopodiché deve tornare a uno perché tutte e due devono fare 1 1 e poi lo voglio di nuovo al SET, così va bene.

Il reset invece è un segnale che deve fare 7, allora 7 vuol dire che deve stare a zero, poi memoria sta a zero, poi deve fare il reset, quindi se ne deve andare a uno, poi deve andare in memoria, quindi deve tornare a zero, poi lo voglio di nuovo a uno e poi di nuovo 7A0OK.

Quindi dategli questi ingressi.

Per dare questi ingressi, la cosa più comoda è usare una PWL. Ok, allora quello che vi Consiglio è di creare un parametro dei dei parametri ad esempio, che poi potete utilizzare nel vostro.

Circuito ad esempio.

Param e potete dargli il periodo di clock che potrebbe essere 10 nanosecondi e poi punto param un TRE può essere i 10 picosecondi OK a questo punto quando gli date la vostra PWL OK.

Come potrebbe essere quella del reset.

Quella del reset potrebbe essere una roba di questo genere. A zero gli dai zero OK, poi a due t, questo è zero, questo è t, questo è due t, questo è 3T4T5T6T OK, quindi a zero gli dai zero, poi a due T.

A due per T.

Attenzione cosa gli devo dare qua?

A due t gli devo dare sempre zero OK perché deve stare costante, poi deve salire.

Quindi questo qua sarà due t più il TR.

E qua e qua deve fare 5 volte. Ok, poi la vedete con onda quadra.

Ma attenzione, onda quadra sono sono trapezi. Va bene?

Chiaro?

Spice non ha discontinuità di prima, specie tra pezzi.

Va bene quindi a due TR deve fare 5 a tre T.

Quindi a tre T deve continuare a fare 5EA3T più TR torna A0OKE così via va bene questo glielo dovete dare ad esempio reset potete fare VR tra il nodo.

R è zero, potete dargli ad esempio zero volte, dopodiché PVL, eccetera.

Potete dare benissimo questa sequenza qui.

Ok, sì, sì, definiscono dei parametri che poi potete utilizzare. Esatto, sono costanti, vengono sostituite all'inizio della simulazione. Bene.

Sì, sì, sono parentesi graffe, se mettete tra li dovete mettere. Sì.

La sintassi vuole che i parametri stiano all'interno delle parentesi graffe anche quando avete passato prima il fattore M.

Ok Ah no, la moltiplicazione va prima dell'addizione, ma certo ******* si comporta diversamente.

Ok va bene, e di questo qua questo punto potete fare direttamente la simulazione. TRAN.

E beh qua sei t me lo uso pure qua no così parametrizzate il il tutto. Ok, qui io vi ho già definito i transistor, potete utilizzare tranquillamente i transistor i minimi, anche se in realtà poi non si fa.

Non si fa perché si cerca sempre di creare, di fare in modo che il il percorso abbia sempre la stessa resistenza.

Per cui se ad esempio andate a vedere qua se questo lo faccio con W abbiamo detto due OK, quindi la resistenza verso il basso e due anche questo qua magari lo farò con un percorso due verso l'alto quando c'ho il percorso verso WDD devo considerare che ho due resistenze in serie.

Ok allora V doppio. Attenzione, la la resistenza è inversamente proporzionale AV doppio e quindi questo qua tipicamente lo faccio quattro e quattro di modo che ho 1 2 equivalente anche verso sopra. Ok, mi devo porre nel caso peggiore ovviamente verso sotto quando c'ho AEB che sono tutti e due alti è ovvio che ho due in parallelo con due, il che fa U uno.

Va bene però uno è meglio, c'è una resistenza che è più diciamo è più piccola.

OK però fregatevene potete utilizzare benissimo per tutti i pimos il valore due e scusate il valore. No, questo qua non è queste.

Scusate questo deve essere 8, certo perché due è già.

Allora perché il valore?

Questo è due perché è un n Mos, ma il primo deve essere quattro e siccome ce l'ho in serie devo raddoppiare ancora, quindi questo qua deve essere 8 se voglio fare questo gioco.

Il gioco è quello di avere le resistenze che siano simili sopra e soc.

Questo è due micron, questo è due micron, questo è 8 micron e questo è 8 micron, cioè normalmente è il gioco è quello di avere qualcosa corrispondente all'inverter all'Inverter.

Allora un inverter io come lo faccio?

L'avevo fatto qua con due micron e qua avevo messo quattro micron.

Questa era l'inverter. Va bene, benissimo, devo sempre avere verso il basso un percorso che si equivalente a due micron verso l'alto un percorso che si equivalente a quattro micron. Ok Eh?

Tenete presente che la resistenza, attenzione, la resistenza è proporzionale a uno su W.

Eh va bene quindi verso il basso io c'ho due micron.

Quando è attivo un solo transistor bene, quando sono attivi due transistor o due micron in parallelo con due micron meglio OK va bene e quindi avrò quattro micron di di quando sono attivi tutti e 2 4 micron e cosa totale, la resistenza diventa proporzionale a un quarto.

Ok verso l'alto devono essere accesi tutti e due che altrimenti ho sempre infinito quando sono accesi tutti e due c'ho 8 e 8 OK 8 e 8 in serie fa praticamente me me me li me li va a dimezzare OK e quindi ho un'equivalente di quattro vabbè vabbè fregatevene voi utilizzate direttamente?

Lasciate stare mettete qui usare due micron di WNE quattro micron di WP.

Fate così tanto funziona lo stesso OK, cioè non ve ne accorgete solo da un punto di vista dinamico?

Questa ottimizzazione si fa esclusivamente perché così da un punto di vista dinamico ho lo stesso circuito RC.

Grosso modo va bene, c'è la resistenza, le R on di di pilotaggio e la stefa.

Il digitale funziona sempre, va? Sì, certo che gliel'ho dato 0 0 e quando c'ho 0 0 mi mantiene lo stato precedente.

No e infatti io dovrò notare qui che cosa l'uscita. Cosa mi aspetto dell'uscita?

L'uscita dovrebbe andarmi a uno OK, qua mi dovrebbe andare a uno e qua mi dovrebbe mantenere uno perché memorizza.

Poi mi deve scendere a zero perché c'ho un reset OK poi continua a memorizzare zero, poi va uno attenzione che vanno a uno per tutte e due sia q che QB.

OK poi continua così.

Dopodiché gli sto dando un set e quindi se vado a vedere q mi farà e mi continuerà a fare così QB.

Invece ho q negato che è chiamato di QB qua farà zero, qua farà zero e dopodiché qui sale e fa uno.

Qui farà uno e qui c'ho la configurazione 1 1 che è quella proibita.

Perché continua a farmi uno esatto e questo qua deve tornare a zero perché c'ho una configurazione di 7 OK, quindi esatto.

Quando gli arriva 1 1 va a violare la condizione che cui deve essere.

No, e come in assembler, voi potete scrivere in mezzo al programma e poi non vi funziona più niente. Ok, OK.

Allora sì va bene un'altra cosa che vi volevo far vedere queste qua magari ve ve ve le vedete a casa allora è questo, se dal voglio passare al mi scusi io non ho capito, effettivamente abbiamo fatto i conti, la teoria e tutto, ma effettivamente è come andare a realizzare questo circuito.

Cioè io mi devo fare quel coso a destra con 253 transistor? Veramente sono solo 8.

E beh dico sono tanti.

Dico non c'è un modo tipo un microcircuito sono tanti, no?

Sono 8 righe di codice, quindi non c'è un tipo un microcircuito che li ha già, no?

Se vuole si può fare questo qua. Va bene, si fa un sotto circuito con questi quattro transistor.

Ok, definendolo così proprio con a. be CE dopodiché mi utilizza due porte X1EX2 per fare questi quattro transistor.

Ho capito pensavo ci fosse un modo più veloce no? A livello transistor level no, il modo più veloce può essere quello di che c'è qualcuno che ha già fatto questo lavoro per lei e quindi lei utilizza queste porte?

Va bene, è esattamente come la programmazione lei c'ha delle librerie di componenti oppure le librerie se le deve creare lei.

In questo caso noi stiamo creando una libreria di componenti. Ok, ho capito, va bene.

L'altra cosa che vi volevo far vedere è ad esempio questo circuito.

Allora in questo circuito.

È sostanzialmente la cascata di una di una end porta che noi non riusciamo a fare in maniera naturale con una nor.

Però attenzione, quando faccio la cascata di una end con una nor, questo circuito è abbastanza banale da realizzare, perché è una funzione logica, OK, abbastanza completa, che alla fine è negata.

Cioè è una funzione logica particolare, ha tre ingressi che alla fine viene negata perché la porta.

Che io sto utilizzando è di fatto una roba di questo tipo OKE, quindi avrò la mia and e questa è la mia norma e questisonoitreingressiquindiioapcequestael'uscitachiamiamoladchecose.de DEA per B.

Più C.

Il tutto negato e ma questa la so sintetizzare in un unico circuito, OK perché questa qua sarà la full down network, quindi quella che devo mettere in basso è a per BE quindi avrò una cosa di questo tipo. Abe, poi qui avete c.

CE sopra questa sarà a questo punto la mia uscita cioè la mia. de sopra devo mettere C OK in serie al parallelo dei due di AEB AEB OK bene ora vi faccio notare che questi due transistor.

Al solito realizzano perché CEC sono collegati tra di loro.

Li vedete questi due sono collegati tra di loro?

Questi due transistor realizzano il solito inverter che fa la parte di memoria di memorizzazione. Bene, e gli altri sono i due segnali AEB OK, e allora se lo vedete così si capisce come funziona sto circuito.

Guardate qua.

Questo circuito è diviso in due parti, la parte AA sinistra e la parte BA destra.

La parte a è esattamente quello che ho disegnato qua, OK e qui avete il vostro ingresso che ho chiamato C viene connesso tra +1 a ed n uno AE sono questi due.

Ok qui avete N3AEN2AE sono questi due.

Quindi questo sarà AE questo qua sarà B okecosianchequaquasaraaequasara. be sono P3AEP3B sono questi due riuscite a vederli? Ci siete? Sono in parallelo, questi due sono in parallelo e questi due sono in serie.

Vabbè poi cambia un po' la connessione ma si tratta di girare un transistor. Ecco, se provate a ridisegnare è abbastanza semplice, va bene bene.

Quindi una volta che io ho identificato questa porta e riesco a farla, a questo punto gli devo attaccare i segnali perché questo C?

Va connesso che questo va connesso così per fare l'elemento di memoria e quindi sono questi due che realizzano l'elemento di memoria che vi trovate qua.

Questo è l'elemento di memoria sono i due inverter in cascata CEC al solito gate al drain Rain gate. Sì e questa questo sì.

Esatto va bene, poi avete.

Al terminale che ho chiamato bisto mettendo il clock che è questo e attenzione che va sia sull'uno che sull'altro, quindi lo metto in mezzo e glielo faccio andare da qui e da qui OK da un lato, poi io ho set dall'altro reset basta avete questa porta? OK, vi invito a farla e a dargli esattamente la stessa sequenza di questo.

Magari aggiungendo un clock, facendo questa sequenza quando il clock è a zero e questa sequenza quando il clock è a uno va bene, quindi raddoppiate la cosa.

OK clock a anzi vi conviene lasciare i segnali così e il clock, il clock glielo date così.

Esatto, a metà bravo cosa?

No figuri 10 nanosecondi enorme.

Quindi non però questo vi semplifica, perché questi due segnali così non li tocca una volta che vi siete scritti tutta questa linea di codice lunga, no, non lo toccate. Cosa?

Potete anche farvi ecco questo, siete liberi nel senso potete anche farvi questo sotto circuito e poi collegare questo sotto circuito in questa in questa configurazione è esattamente la stessa cosa. Va bene? Ok, io direi che possiamo concludere, sì, non lo so, quello per i digitali, quello se si fa in digitali.

Ragazzi, se non ci sono domande.
