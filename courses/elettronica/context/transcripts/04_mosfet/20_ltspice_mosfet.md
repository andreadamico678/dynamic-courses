# 20 LTspice-it-IT

Domande su l'ultima lezione, ci siete?

Tutto bene? Va bene, allora vediamo se riusciamo a connettere qui.

A tavoletta, dunque oggi volevo vedere con voi qualche esercizio e una intanto una polarizzazione che è un po' più.

Tra virgolette sembra più complesso, ma in realtà può essere un po' più semplice.

Perché un'altro modo per polarizzare questi circuiti è anche tramite generatore di corrente.

Poi è una modalità che si utilizza in ambito di elettronica, circuita sì, solamente lo zoom sì.

Ok, nell'ambito di dell'elettronica integrata EE quindi vediamo un esempio di questo tipo di polarizzazione tramite generatori di corrente.

Tipicamente quello che si fa al Sof si viene molto bene perché comunque è un nodo AA bassa impedenza è una roba di questo tipo.

Questo consente in maniera abbastanza semplice anche di vedere strutture un po' più complesse, OK?

Allora questo è R due R uno RB uno con m uno è un generatore IB uno, RD due con m due è un generatore IB due e questa è la tensione di DD OK.

Nodi del circuito possiamo definirli nodo uno, nodo due, nodo 3 4 e poi abbiamo nodo 5 e nodo sei.

Questo per per Spies.

E poi i valori possiamo mettere, vediamo.

Mah, questo possiamo mettere anche 100 K. 100 K questo qua 1. 5 milliampere RD13K RD22KIB2 1. 5 milliampere IDD 10 volt okay.

Questi sono tutti e due da 100 su due, 100 su due e la BTN fissato ad un volt e il K primo con n sono 60 micro ampere sul volt quadro. No vabbè è l'anda.

Coefficiente effetto body 0. 02 volt alla -1 OK.

Quindi andiamo a vedere come fare l'analisi di un circuito di polarizzazione di questo genere e cerchiamo poi di farne anche la simulazione tramite Spice. Ok, domande.

Sì, avrei una domanda con Lambda intende il coefficiente di effetto boy o quello della lunghezza del canale e modulazione lunghezza di canale? È sbagliato? OK, va bene, ci siete?

OK, allora la prima cosa da vedere in questo circuito è assumiamo una regione di funzionamento e ipotizziamo che siano tutte e due i transistor in regione di saturazione, OK, per cui per entrambi varrà la legge dove la corrente di drain.

E quindi sarà ad esempio la d'uno o due.

Questo qua ora vediamo è un K primo con n mezzi V doppia su L per la loro VGS meno la VTN al quadrato.

OK in questo circuito osserviamo la la resistenza R uno ed R due.

Cerchiamo di capire più o meno cosa fa questo, cosa fanno i vari i vari pezzi di questo circuito.

Le resistenze R1ER2 vanno a fissare la tensione al punto uno OK, quindi vanno a polarizzare il gate del primo transistore tramite la solita o il solito equivalenti the avening o se vogliamo semplificarci un po' la vita.

Abbiamo visto, basta valutare il partitore perché poi di fatto il gate non assorbe corrente, quindi la caduta sulla resistenza equivalenti the Avening sarà praticamente nulla. Ok poi il generatore di correnti.

B uno già fissa la corrente di source di M uno e questa corrente di source è ovviamente al drain.

Al drain si può ripartire tra RD uno e da questo lato vede un gate, quindi da questo lato io non avrò corrente, per cui in realtà tutta la corrente B uno entra al source, esce al drain e va a scorrere su RD1OK.

Quindi la corrente di B uno interessa tutto questo ramo.

Va bene la stessa cosa possiamo dire per la corrente B due alla corrente B due interesserà tutto questo ramo OK, quindi entra al source e shaldraine di m due e cade sulla resistenza RD due.

Ci siete domande, ci siete ragazzi va bene quindi è chiaro allora quindi io posso dire che.

Questa corrente IG uno è uguale a zero, la corrente IG due sarà uguale a zero e quindi questo va ad implicare che la ID uno è uguale alla IB uno, quindi è nota e la ID due è uguale alla IB due e quindi anche questa è nota OK.

Ora se vedete questa relazione, una volta che avete la corrente nota l'unica incognita che rimane qua dentro è la VGS bene quindi questo mi permette se conosco la tensione V con uno dalla da questa espressione posso ricavare la vg. se dalla V con uno e la conoscenza della VGS posso trovare la tensione allo nodo quattro OK?

Questa corrente se abbiamo detto che scorre su RD uno mi permette di trovare data la VDD che fissa al nodo due la tensione a numero 3, la tensione al nodo tre e anche la tensione al gate del transistor m due.

La VGS me la ricavo sempre invertendo questa formula della corrente, quindi trovo la tensione a numero 6.

La corrente ib due scorre su RD due e trovo la tensione facilmente alla tensione numero 5.

Ok, andiamo a vedere, diciamo fatto il discorso in maniera un po' veloce, andiamo a vedere di procedere un po' più lentamente per capire il funzionamento del circuito, quindi in maniera abbastanza rigorosa.

Potrei fare DR uno ed R due equivalente di thevenin e quindi posso andare a scrivere questo un V equivalente è questa una.

Resistenza equivalente, la resistenza equivalente sarà il parallelo tra R uno ed R due e la V equivalente invece sarà la mia VDDR1 diviso R uno più R due OK, quindi questa banalmente diventa 5 volt e questa qua diventa la metà, visto che queste due sono uguali, quindi diventa 50 km.

Questo però è totalmente irrilevante.

Perché non scorrerà alcuna corrente qui questa è la IG uno che è uguale a zero.

Ok, poi abbiamo il gate Transistorm uno, qui avete la vostra resistenza e qui avete generatore IB1D1. 5.

Milliampere, ma questi 1. 5 milliampere scorrono anche qua e questo nodo si trova ad una tensione PDD che è +10 volt.

Questo era di uno va bene da tre. Chilohm, OK, allora immediatamente posso identificare questo sarà il mio nodo uno.

Questo sarà il nodo tre, questo è il nodo due e questo è il nodo quattro.

Andiamo ad analizzare questo primo pezzo di circuito. Va bene, visto che comunque la corrente qui sarà nulla.

Allora per questo primo pezzo di circuito posso invertire questa relazione corrente tensione per trovare la VGS dove la corrente D è uguale ovviamente alla IB uno.

Allora se in grado di invertire la mia VGS ottengo VGS del Transistore uno sarà VTN più radice corrente di drain quindi in questo caso IB1KN mezzi W su l del transistore uno questo è il K primo OK.

Questo quindi è un volt più qua avete 1. 5 Milli diviso qui sono 60 micron fratto due ma questa espressione di VGS uno dove l'ha dove l'ha ricavata invertendo questa ragazzi Ah okay okay okay va bene.

Se vedete avete ID portate tutto questo al denominatore questo blocco OK, tirate fuori la radice e sottraete VTNA tutte e due quindi ottenete questa.

Va bene, ci siete perfetto, bene, questo possiamo fare i conti e quindi viene.

Dunque qua avete 1005 60 100 per quattro diviso che va bene questo viene uno tutto questo termine e quindi questo qua viene due volt.

OK quindi la vostra VGS sarà esattamente due volte la VGS1OK bene da qui immediatamente possiamo trovare visto che la corrente IG uno è uguale a zero, la tensione V uno sarà la V equivalente meno la caduta sulla R equivalente che è il g uno per R equivalente.

E quindi ma questo è V equivalente e quindi questo è 5 volte la tensione V quattro quindi questa tensione qua è data la posso ricavare alla VGS uno perché VGS uno sarà VG uno meno VS uno quindi la tensione al nodo uno meno la tensione al nodo quattro.

E quindi questo implica che la tensione annodo quattro sia V uno meno VGS1V1 era 5 volt VGS uno è due questo sarà tre volte OKE trovo questa tensione qui.

Poi devo valutare la tensione annodo tre e la tensione annodo tre legge di OHM la corrente su RD uno è 1.5 milliampere.

E quindi posso scrivere VRD uno è uguale alla corrente che sarà la EB uno per RD uno la VRD1A sua volta è la tensione tra il nodo due meno la tensione al nodo tre è uguale ADB1RD1E.

Quindi questo mi dice che la tensione al nodo tre.

Sarà uguale AV due meno la caduta V uno.

Mi scusi, potrebbe andare un po' più piano perché non riusciamo a starle appresso con tutte le equazioni? Sì, diciamo.

Mi interessava darvi un'idea.

E poi anche perché questi punti le avete, se riuscite a recuperarli OK.

Poi volevo farvi vedere velocemente come si risolveva il circuito, però se seguite è meglio piuttosto che scrivere visto che le equazioni le avete e poi facciamo la simulazione. Spice, OK, non lo so, io posso andare più lento, però mi sembra non era questo lo scopo, soltanto che riuscirà a inquadrare tutto, tutte cose subito. Ok, va bene, OK, quindi allora questa è la V tre, ci siete?

Quindi abbiamo trovato questa tensione AV tre, io sto andando in maniera molto sistematica, va bene, questa è la legge di Ohm, OK, quindi tensione uguale corrente per resistenza, la VRD uno me la divido in V due meno V tre, quindi questa è la tensione a questo nodo, meno la tensione a questo nodo è uguale alla corrente per la resistenza.

Dopodiché l'incognita è la V tre e la porto dall'altro lato è un passaggio algebrico, la tensione V due sono 10 volt.

Meno la IB uno era tutta la corrente in questo ramo, quindi sono 1. 5 milliampere per tre K va bene il KE Milly si possono semplificare 1. 5 per tre fa 4. 5 e quindi questa qua diventa 5. 5 volt OK, ci siete?

A questo punto devo andare a verificare se la l'ipotesi di saturazione del transistor M uno è valida, quindi verifico.

Ipotesi di saturazione, cioè la VDS del Transistore uno deve essere maggiore della VD sat del Transistore uno che è VGS uno meno la VTN per definizione allora VDS1EVD meno VS quindi V tre meno V quattro.

Ok deve essere maggiore VGS uno l'avevamo ricavata in precedenza ed era uguale a due volt -1 volt OK quindi questo mi dice V tre abbiamo detto che è 5. 5 meno la tensione al modo quattro.

L'avevamo tirata fuori, qui è tre volte questa qua fanno due volte e mezzo che è maggiore di uno e siamo a posto OK, quindi la saturazione di M uno è confermata, va bene? Domande.

Ok, il punto di lavoro di questo circuito noi lo possiamo identificare andando a considerare la tensione V uno, la tensione ai nodi.

Ok che abbiamo trovato la tensione al nodo quattro è questa e la tensione al nodo tre va bene.

Quindi V uno sarà 5 volte, V quattro sono tre volte e questa 5.5 OK.

Ci siete?

E oltre alla corrente nel ramo quindi la corrente ID uno che è uguale AID uno uguale 1.5 milliampere va bene, quindi anche questo qua rappresenta un punto di polarizzazione del nostro circuito, OK?

Bene, andiamo a vedere il secondo pezzo.

Il secondo pezzo è un'altro transistor collegato al nodo 356 eccetera.

Quindi avete questa roba qua e la tensione al nodo tre è 5. 5 volte va bene perché l'ho ricavata prima.

Quindi per me questo circuito è come se fosse un come se avessi un generatore di tensione qui che polarizza.

PG due, questo è il nodo tre, questo è il transistor m due no scusate, qua è il generatore di corrente IB due.

RD due e questo qua era due K due km.

Ok questo è 1.5 gli ampere, i nodi sono tre questo qua 5 sopra e sei sotto, quindi questo 5, questo sei, questo qua rimaneva sempre il nodo due che si trova a 10 volt.

Ok quindi il secondo pezzo, una volta che io ho trovato la mia VG due pari a 5. 5 volt posso diciamo andarlo ad attaccare direttamente così OK in realtà quello che avrei dovuto fare magari una sorta di equivalente di tevenin di questo di questo circuito che ho qui, ma siccome al solito qui non assorbe corrente basta considerare la sola.

La sola tensione. OK, questo circuito che scendo un pochettino così lavoriamo direttamente qua, andiamola a risolvere sempre allo stesso modo.

Quindi la corrente IB due è uguale alla corrente che scorre al drain, quindi la ID due presa con questo verso?

OK, quindi questa qua sarà 1. 5 milliampere ancora una volta. Va bene, va bene la tensione al numero 3 la conosco perché è 5. 5 e anche in questo caso posso ricavare la VGS due cioè questa tensione VGS due.

Questa è invertendo l'equazione della corrente, sempre ipotizzando la solita.

Saturazione quindi ipotizzo la saturazione sarà BTN più radice della IB due fratto K primo con n mezzi W su l due i transistory sono gli stessi, quindi ho tutte cose uguali al primo transistory, quindi questo qua sarà 1+1.

E anche questo qua farà due volte OK la VGS due è uguale alla tensione al nodo tre meno la tensione al nodo sei quindi B tre meno V sei e quindi questo mi permette di trovare subito B sei che è uguale AV tre meno BGS due cioè 5. 5-2 volt e quindi questo qua farà 3. 5 volt.

Ok ci siete bene, in maniera del tutto simile a come ho fatto prima, queste B due cade su R due e quindi mi procurerà una VR una caduta su RD due che è data da ID due.

Per la resistenza RD, la VRD due è uguale AV due meno V 5 e quindi andando a considerare queste due equazioni posso ricavare la tensione V 5 come la V due meno. Questa è RD2IB2OIB2.

Per RD due scusate IB due per RD due quindi sono 10 volt -1. 5 Milli per due K OK.

Questo fa tre, quindi 10-3 fanno 7 volt va bene.

Andiamo a verificare se la VDS due è maggiore della VD sat del transistor 2VDS2 è uguale AV 5 no?

Questo qua implica V 5 Meno V sei deve essere maggiore.

Devo verificare di VGS due meno VTN allora V 5 abbiamo detto l'abbiamo trovata prima era e questa tensione qua 7 volt meno la tensione al numero 6 è qui ed è 3.5. Questo fa 3. 5 che è certamente maggiore.

Di un volt OKE, quindi anche in questo caso la situazione è verificata. Chi è il punto di lavoro?

E il punto di lavoro è questo, la IB due, l'attenzione al numero 3 già la conoscevamo perché certamente maggiore di un volt VGS due meno VTN fa un volt e si VGS due era due volte VGS due volte sì sì sì certo niente a posto qui sopra va bene.

Ok, professore, sì, praticamente quindi i due transistor sono quasi identici, solo che in uno la V drain è più alta perché c'è la resistenza più bassa.

Esatto quindi, e fa questo, ha anche una vgate leggermente superiore che è determinata dalla V drain del primo transistor. Ok, perché si è sistemato in questa maniera, cioè la V gate del primo transistor?

È polarizzata da questo partitore. OK, la DGS dei due sono uguali perché sono attraversati dalla stessa corrente, hanno la stessa costruzione, eccetera.

Quindi una volta che trovo la tensione a nodo uno scendo di una VGS che è quella che mi dà quella formula e mi trovo la tensione a nodo quattro va bene le tensioni, le cadute su RD uno ed RD due sono hanno la stessa corrente perché IB uno è uguale AIB due.

Numericamente però è chiaro che queste tre K, queste due K, quindi qui avrò una minore caduta.

Di conseguenza la tensione al nodo 5 me la trovo, ha un potenziale maggiore rispetto a quella al nodo tre. OK, va bene, sì, diciamo che questo compensa il fatto che la V gate è più alta a destra. Sì, sì, sì, compensa un pochettino.

Questo cioè mantiene più o meno le VDS ad un valore di di una certa sicurezza.

Sempre per consentire la saturazione. Sì, esatto.

Cioè se io diciamo è chiaro che se RD2ORD1 fossero state più grandi, quindi avessi avuto una maggiore caduta di tensione su queste resistenze, perché la corrente è la stessa, no?

Per far cadere più tensione basta aumentare queste resistenze.

Supponiamo RD uno, OK RD uno.

È più grande di di di tre CHILOHM.

La caduta al quattro diciamo dipendeva sempre da una VGS che si sarebbe comunque modificata, però la caduta su RD uno dipendeva dai V uno per RD uno OK se il nodo tre se la caduta diventa eccessiva, il nodo tre scende di parecchio e rischia di schiacciare la VDS dell'uno OK e quindi il transistor poi.

Se RD uno diventa troppo grande entra nell'altra ragione di funzionamento. OK, sì, sì, chiaro.

E la stessa cosa è anche perché, cioè nel senso, nel caso in cui noi avessimo un R uno troppo piccola rispetto AR due non funzionerebbe più nulla perché entrerebbe nel cut off, ma cioè poi ci sarebbe come fa a tirare la corrente?

Ni NI perché lì ho messo le dico NI perché ho messo un generatore di corrente ideale.

E quindi il generatore di correnti ideale, anche se ha una tensione fra i capi negativa, se ne frega e continua a tirare corrente, cioè in questo in questo circuito se lei lo va a simulare con Spice e mette ad esempio R 1 0, non gli metto un corto circuito, il circuito le funziona.

Vuol dire che avrà attenzione al nodo 1 0.

Ok, la tensione al nodo quattro sarà -2.

Certo perché deve passare la BTN, altrimenti non perché la la VGS è sempre la stessa, sto imponendo quella corrente.

Va bene la tensione nodo quattro è -2, ma quel generatore di corrente è ideale, quindi se ne frega e si tira -2 OK cioè proprio in questo circuito diciamo non riesco a fare in modo che questo dispositivo vada in cut off.

Va bene abbassando la tensione al gate.

Ok, Se però col generatore di corrente lo faccio con un'altra struttura attiva, ad esempio con un'altro transistor e con un circuito che si chiama specchio ricorrente, allora no, va bene.

Però per come è questo funziona sempre.

Va bene? Ok, altre domande, altre domande va bene, allora quello che vi voglio proporre è.

Vedete di se riuscite a simulare questo circuito e a fare una simulazione veloce di questo circuito con questi componenti e cercando di inserire un modello che abbia queste caratteristiche.

Troverete.

Lo scopo è quello di trovare il punto di lavoro, quindi basta anche una semplice punto P come comando al vostro Spice.

Il modello lo dovete creare voi con queste.

Con questi tre parametri dovreste ottenere qualcosa che non si discosta molto da quello che abbiamo fatto e il non si discosta molto è dovuto alla presenza di Lambda.

Se Lambda mettete zero dovete avere esattamente le stesse, le stesse equazioni che ho ricavato.

Va bene?

Ok, ci vediamo fra 10 minuti, va bene, io sono qua, stacco, diciamo la la la, la connessione lo sono qua dietro, quindi se mi chiamate avete bisogno di aiuto, volete condividere lo schermo?

Diamo un'occhiata alla alla vostra simulazione.

Appena qualcuno finisce mi mi chiama e vediamo cosa ha fatto. Ok, però ce le ha detto che lo dobbiamo fare con lambda uguale zero?

Potete farlo con l'amd uguale zero e verificare che le cose tornano esattamente come le abbiamo fatte.

Potete farlo anche con l'amd uguale 0. 02 e vedete di quanto si discosta.

Ok OK professore, una cosa OMEGA l dico, quant'era il rapporto Perché non l'ho 100 su 200 su due. Ok, quindi scritto là accanto ai transistor.

Ah sì perché non ho già fatto caso.

Perfetto sono ovviamente sono 100 micron, due micron OK, quindi dovete mettere 100 U due U do questo dettaglio. Ah professore, un'altra cosa possiamo dare al nodo messo a terra zero, giusto? Sì, il nodo a terra è zero, OK, quello per quello è zero.

Per definire cioè il nodo di massa, in questo caso intendi il riferimento, il nodo di riferimento, il potenziale di riferimento, quello è zero, OK.

Professore, onde evitare di avere correnti al contrario, per i generatori di tensione il primo nodo è quello positivo, per i generatori di corrente il il nodo quattro e il positivo, il nodo zero e il negativo OK.

Quindi la corrente va dal positivo al negativo OK, OK. Grazie.

Professore, Dimmi due cose che poi in realtà penso siano anche abbastanza semplici, però non si sa mai. La prima, ovviamente sia homega che l sono entrambi U.

Sì micron che poi potrei anche non metterli perché comunque l'unica volta che compaiono sono uno fratto l'altro quindi potrei mettere anche 100 m fratto due M però dico diciamo con questo modello level uno tenuto conto che non stiamo valutando condensatori va bene lo stesso Se però avessimo messo anche.

Parametri come risorse, Ray, Rain eccetera e così via.

Lui doveva calcolare anche effetti capacitivi, cambiava parecchio. Ok.

E poi un'altra cosa, i due n most sono dello stesso tipo, cioè sono dello stesso modello?

Lo scrivo una volta sola, stesso modello il modello che non c'è bisogno di ripeterlo due volte basta che lo chiamo nello stesso non può ripeterlo due volte. Ah OK, va bene.

Le dovrebbe dare un errore, se lo ripete due volte.

Allora ci avete combinato, ci siete riusciti?

Qualcuno aveva alzato la mano.

Leggi vedo no, niente, avevo alzato la mano per dire che avevo finito, non così. No vabbè, non l'ho visto. Io mi confondo coi nodi, non riesco mai a metterli in maniera corretta, mi fa vedere cosa ha fatto.

Eh il problema è che sono rimasto mezzo bloccato.

Cioè lo posso condividere un attimino lo schermo ma non riesco a regolarmi coi nodi un attimino devo accedere al portatile su teams qua okay professore?

Scusi, ma per Convenzione, ad esempio, quando dobbiamo scrivere 1 1 generatore di corrente, dobbiamo prendere i nodi.

Ad esempio da dove?

Prima quello dove punta la freccia del generatore e poi l'altro.

La Convenzione è questa.

Se avete un generatore di corrente Spies e la corrente è positiva in questa maniera, questo è il nodo positivo.

EE questo qua sarà il nodo negativo per lui OK in un generatore di tensione orientato in questa maniera, questo ovviamente il nodo positivo e questo qua è il nodo negativo.

Ok e in un resistore, se questo è il nodo positivo e questo qua è il nodo negativo, la corrente va in questa direzione.

Ok, la corrente va sempre in questa direzione per Spies anche in questi generatori OK, tant'è che in questi generatori, come ad esempio WDD che avete qua, vi troverete che ha una corrente negativa.

Il verso il riferimento della corrente è questo che sto indicando. Va bene però.

La diciamo, il valore negativo della corrente indicherà che la corrente sta andando dall'altro lato. Ora, se vedete avete sempre la stessa direzione della tensione e della corrente va bene.

Cioè la corrente va sempre dal nodo positivo al nodo negativo.

In qualunque elemento ha due terminali inspice. OK, ci siete?

Va bene, poi è chiaro che nel generatore di corrente fissate la corrente va bene, allora la corrente sarà forzata a fluire.

In questo modo le la tensione potrebbe essere anche una tensione negativa.

Cioè se vi dà.

Se Spice vi dà una tensione negativa, vuol dire che la tensione è positiva al nodo più e negativa, positiva al nodo meno e negativa al nodo più.

Nel generatore di tensione voi date una tensione che sarà positivo e orientato in questa maniera.

La corrente potrebbe essere negativa, vuol dire che sta salendo invece che scendere? OK sì, chi doveva farmi vedere il e io professore che stava rispondendo al mio collega, quindi mi sono bloccato un attimo.

Se vuole condividere OK.

Non so se si vede OK e non sono cioè non mi regolo mai con i nodi allora vabbè le resistenze non sono 1 1 problema diciamo le può mettere anche invertite no deve avere l'accortezza però tra quando mette R 101 OK poi si troverà una corrente negativa bene come valore cioè Spice poi ritornerà OK la corrente attraverso il resistore R uno e.

Top va bene, però siccome la corrente poi scorre dal nodo uno al nodo zero, fisicamente in questo circuito se lei indica mette la resistenza tra il nodo zero e il nodo uno, la corrente che si troverà in negativa va bene, va benissimo. Ecco, non non è un problema poi dunque nel dispositivo Mos.

La sintassi dei nodi OK, bisogna sempre partire dal drain gate, source e substrato e balk e la sintassi va fatta in questo giro.

Va bene quindi prima nodo il drain, poi il gate, poi il source e poi il balk.

Ma se il balk, come in questo caso, non è collegato a nulla, lo metto a zero, giusto? È al source.

Se non è collegato a nulla, ipotizziamolo al source e stiamo tranquilli, quindi lo può mettere al nodo quattro. Ok, ora vi dico, metterlo in questo caso anche al nodo zero, perché comunque non abbiamo un coefficiente di effetto body gamma, se non specifichiamo nulla è uguale a zero, bene.

E professore, di conseguenza non avremo un aumento della VPN ma la corrente, perché?

Cioè da zero a quattro, cioè il nodo positivo dovrebbe essere il quattro, cioè dato che sta o no, cioè dal disegno no eh dico, allora non è 4 0 sì 4 0 deve mettere okay, okay, okay, va bene.

Cioè io devo quando metto un generatore di corrente sono io a forzare il verso della corrente, no?

E quindi devo mettere 4 0, non posso mettere 0 4 perché altrimenti ho una corrente che sale è come se qua cambio il il generatore di tensione metto invece che 2 0 metto 0 2 sempre con 10 volte va bene?

Sto cambiando la polarità su quello devo fare attenzione OK?

Cioè il generatore di tensione mi forzo una tensione, quindi devo fissarne i nodi in maniera corretta in modo che la tensione sia positiva al punto giusto.

La stessa cosa sul generatore di corrente, devo fissare i nodi in maniera corretta, di modo che la corrente o entra o esce ma deve avere il verso che dico io. OK, poi la tensione sarà quello che sarà attenzione, ma quindi io praticamente devo adottare sempre la Convenzione dell'utilizzatore.

Non quella del generatore nei generatori.

Vai su, utilizza questa Convenzione. Ok, ma a me è un'altro dubbio che mi è sorto.

Nella nella maglia quella con R uno è il generatore IB uno la corrente e non.

Cioè io prendevo la corrente del generatore, quelle la corrente della maglia prendevo come verso quella che mi dava il generatore. Ecco perché avevo messo.

Avevo invertito i nodi perché se la corrente resistoria mi andava dal basso verso l'alto, la tensione praticamente avevo il più sotto e il meno sopra aspetti un secondo non ho non ho capito cosa vuoi dire.

Dunque ripeti io come corrente di maglia?

Come verso della corrente di maglia nella maglia dove c'ho R uno e il generatore di corrente IB uno avevo preso uno.

RD uno, stai parlando di questa resistenza qua?

No scusa non voi non vedete perché il sì il video l'ha condiviso il vostro collega un secondo allora OK dunque. RD uno, questa resistenza qua stiamo parlando?

No no io parlavo della dove c'è R1EIB1 questa.

Sì Ah OK questa maglia no vabbè ma lasciate stare la maglia qui ragazzi, cioè qui la la la la allora la maglia diventa questa va bene però in realtà attenzione, qua avete due maglie se volete questa è la IG OK e qua voi avete anche la vostra corrente IV uno che sta scorrendo in questa in questo verso va bene, ma la IG è uguale a zero.

Lasciatele stare le maglie.

OK, va bene, va bene le maglie fatevele le elettrotecniche e lasciatele lì. Va bene, va bene?

Allora correggo quello che devo correggere. Sì, diciamo.

Ci sarà un motivo per cui Spice utilizza l'analisi dei nodi, usiamo i nodi.

Va bene, state tranquillo.

Cioè con l'analisi e i nodi e le le le leggi kirkoff legge di ohm risolvete qualunque circuito Ok perfetto. Va bene, OK. Altre domande, professore, professore, sì.

R uno allora lo non lo dobbiamo considerare a questo punto, cioè io non ho ben capito, ora il mio collega ha detto che non lo so.

R uno, non lo dobbiamo considerare quando scriviamo su Spice, no Spice su Spice dovete mettere questo circuito interamente su Spice, voi dovete mettere eh, esatto, questo circuito qua.

Bene che il primo che ho disegnato, che è il circuito originale.

Perché quindi a questo punto su in R uno noi abbiamo il nodo, il nodo positivo non è zero perché è zero su R uno che la corrente dovrebbe salire verso il nodo uno, giusto?

Perché la corrente sale verso il nodo uno.

E sempre perché sto seguendo il verso di B uno della.

Qua non è IV uno ma è IG uno questa, ma io dico quello del generatore, del generatore IVU di questo generatore, ma qua c'è una corrente di V Zero.

Allora io il verso lo posso mettere come come diavolo voglio. Ok, poi però devo andare a scrivere delle equazioni coerenti.

Va bene allora fisicamente su questa, su queste due resistenze io ho 1 2 che è 10 volte va bene.

Un nodo uno.

Questo nodo qui è a zero la massa che è a zero volt. OKE, se ho 10 al nodo due e qui la massa che è a zero la corrente fisicamente scende OK poi io a questo punto posso scrivere cioè il mio circuito, lasciate stare la maglia.

Bene il mio circuito R due R uno.

È una roba di questo tipo.

Ho una batteria 10 volt, va bene, ho un generatore di tensione, quello che volete voi, ma il circuito è questo, va bene in questo circuito la corrente farà così e mi fissa attenzione al nodo B uno, OK, cioè ho questa corrente fisicamente?

Allora su Spice io poi posso andare a scrivere questo sarà il nodo due, questo sarà il nodo uno.

E questo sarà il nodo zero.

Su Spice posso scrivere R due tra due e uno quant'era di 100 quant'era di 100 K sì 100 K 100 KE posso scrivere R uno tra uno e zero i 100 K va bene se scrivo questa cosa?

Poi allora qui avete 10 volt con con 200 K 203 diviso avete 50 micron ampere di corrente.

Quindi questo qua quando Spice vi chiederete dammi la la corrente attraverso IR uno o dammi la corrente attraverso IR due, va bene?

Spice cosa farà?

Sa che R due è orientato in questa maniera, cioè questo è il più e questo è il meno e quindi se la corrente scorre così come effettivamente sta scorrendo lui mi restituirà un valore positivo.

Quindi qua lui mi tornerà a 50 U.

E anche qui tornerà 50 U, perché anche questa resistenza io l'ho orientata, l'ho scritta in questa maniera.

Va bene, poi potrei anche scrivere su Spice R uno come stava facendo il vostro collega, tra 0 100 K va benissimo lo stesso, OK, il punto qual è?

Quando a Spice chiederete mi dai la corrente attraverso R uno OK?

Voi avete disegnato e avete detto a Spice che questa resistenza ha un nodo positivo qui e un nodo negativo qui.

Bene la corrente. Attenzione però, sta scorrendo sempre in questa direzione, in questa freccia.

Ma Spice considera positive le correnti che vanno così, che vanno verso l'alto.

Ma è solo la Convenzione.

Anzi non la scriviamo così, perché così sembra. 1 1 tensione per Spice sono positive queste correnti va bene siccome la corrente scende e per Spice è positiva la corrente che va dal nodo più al nodo meno.

Quello che vi restituirà Spice sarà -50 U OKE se lasciate inalterata la riga di R due avrete gli R 2 50 U gli R 1-50 U.

Ok, quindi attenzione, una cosa è la Convenzione con cui state scrivendo determinati oggetti come le resistenze, i condensatori eccetera.

Quindi dove specificati in maniera chiara, chi è il nodo inteso come positivo e il nodo inteso come negativo?

Una cosa è poi fisicamente come si comporta il circuito e Spice vi restituisce le grandezze fisiche, quindi la corrente.

Che scorre in una resistenza, tenendo conto del dei versi che gli avete dato voi a quella resistenza. Professore, ma in questo secondo caso dove la R uno la mettiamo tra zero e uno?

Sarebbe un errore se lasciassimo la riga di R due così com'è? No, Assolutamente no.

Non le dobbiamo fare tutte quante con la stessa Convenzione.

A questo punto poi potete scrivere benissimo questo R due tra 2 1 di 100 KE Spice vi tornerà IR due uguale 51 perché è un errore.

No, no, va bene.

Pensavo che ormai se una l'avevamo scelta in quel modo, a questo punto le sceglievamo tutte, giustamente una vostra comodità.

Non c'è nessun errore a scrivere così perché voi state dicendo, scusate, andate a fare l'analisi.

Allora ragazzi guardate che l'elettrotecnica sembra una cosa complicatissima perché la fanno complicatissima, ma vi assicuro che è tutta una questione di segni e convenzioni che non vi dicono.

Ok, ed sta diciamo alla alla capacità del del dello studente.

Poi ste cose le capisce un po' quando fa elettronica.

Però quello che dovete fare voi quando studiate un circuito di elettrotecnica o comunque una qualunque rete è associare delle convenzioni e su queste convenzioni scrivere le equazioni.

Ok, cioè in questa situazione va bene, in questa prima situazione io sto descrivendo il mio circuito con R due qui, R uno qui, questo è il nodo zero, questo è il nodo uno, questo è il nodo due. Ok, e sto dicendo che la corrente IR due è questa.

Questa è la corrente IR due e qui gli sto dicendo che questa è la corrente IR uno.

Va bene e troverò che IR due e 50 micro ampere, micro ampere, EIR uno anche questa qua sarà 50 micro ampere.

In questa altra situazione io sto descrivendo un circuito che non è sbagliato. Descriverlo così è scomodo, ma non è sbagliato, OK?

Dove questa è 10 volt.

Come vedete il nodo due?

Nodo due questo sarà il nodo uno e sto dicendo a Spice questa per me è la corrente IR due e questa che sale la corrente IR1OK.

Questa sarà 50 micronmpere e questa sarà -50 micronmpere.

Ok, quindi dipende il valore di una corrente attraverso un elemento.

Dipende da come prendo il verso di questa corrente. D'altronde guardate qui, se fate la legge kirkoff a questo nodo, avete tutto quello che entra deve essere uguale a tutto quello che esce.

Quello che entra è IR due, quello che esce è IR uno e sono tutte e 2 50 micron ampere.

Ok perché la legge ikirkov a questo nodo?

Voi la Scriverete IR due uguale Air uno va bene, ma in questo caso se prendete questa Convenzione OK tutto quello che entra uguale a tutto quello che esce.

Voi avete due correnti entranti entranti quindi avete IR uno più.

IR due, tutto quello che entra uguale tutto quello che esce è zero, non sta uscendo nulla. OK, se vedete ho scritto due equazioni diverse ma sono accordate con un disegno e funzionano tutte e due perché in questo caso gli R due è 50 micro, gli R uno è 50 micro, in questo caso gli R due è 50 micro e gli R uno è -50 micro.

E tornano tutte e due. O K OK, perfetto grazie.

Era stato inizialmente la la corrente, però bisogna dare solo tanto i nodi esatto cioè e attenzione che inspice quando dichiarate.

Diciamo in elettrotecnica avete una maggiore libertà in Spice? No, perché in Spice quando dichiarate il nodo positivo e il nodo negativo, state automaticamente dicendo che il verso della corrente è questo, OK.

Quindi Spice lavorerà sempre con questi segni accordati con la tensione così e la corrente così.

Bene, in elettrotecnica voi avete una libertà in più, potete invertire questo segno di tensione corrente OK, tant'è che in elettrotecnica voi potrete scrivere anche V uguale meno R per i va bene, basta prendere questa è la mia attenzione, VE questa è la corrente I e la legge di on vi cambia.

Giusto perché ho invertito una corrente.

Ci siete? Ovviamente questo è sbagliato, no, è solo scomodo, non l'ho usato, basta, OK.

Ci sono domande.

Se dovete ancora dare elettrotecnica, cercate di rivedere tutto sotto quest'ottica. Va bene, qualcuno ha fatto, ha finito? Sì, sì, l'ho fatto vedere, sì.

Dai qualcuno che condivide lo schermo Eh ma chi cioè lo dica lei no leggi lei ha fatto la forza Ah OK e che ne so allora questo è il circuito, come l'ho scritto su Spice qua c'è il modello. Ah beh questo è un commento mio.

Va bene, sì sì va bene, questo è il circuito e aspetti che le condivido il punto log.

Cioè il punto log si chiama non mi ricordo, sì sì, il punto log, questo qua, che comunque viene abbastanza simile ai calcoli nostri e poi ovviamente tipo questo viene tre e 47, a noi veniva tre E 5, questo due e 48, a noi due e 5 questo Lambda qua, giusto?

Sì, sì, ho messo Lambda, è questo qui che lo fa cambiare e ci dà il solito warning, vedi che sono troppo piccoli, vabbè questi ce ne freghiamo, me lo fai rivedere il circuito per favore?

Sì, certo.

Allora se mettiamo l'amd uguale a zero, otteniamo esattamente le stesse cose. Ok?

Quindi R due abbiamo messo tra uno e due Ok, lei l'ha messa esattamente al contrario, tutte e due, ma non non mi dà nessun tipo di no, non dà alcun tipo di problema.

Però se andiamo a vedere il punto Log OK troverò corrente su R 2-50 micro corrente su R 1-50 micro.

Ma io forse posso anche vederli assieme se condivido così e che io sono un po' stupidino e non c'ho pensato prima, ma se io faccio così e condivido tutto lo schermo e sì, se mi Condividi tutto lo schermo non li può fare vedere tutti assieme, esatto e così li vediamo tutti e due, ci facciamo un po' i fatti suoi, se magari gli fa bene si vabbè, se non ha nessun film pirata buttato sul desktop non succede niente no no, al massimo c'ho qualche gioco Eh vabbè, OK.

Va bene se vede no il dunque il file questo è il log file dovrebbe scendere sotto su Ah perfetto questo qua no no su Windows non c'è qua sotto devo fare così OK allora IIR uno infatti le dà un segno meno, EIR due pure PR uno sì qua sotto alla fine, giusto?

Tra l'altro sono correnti piccolissimi, sono 50 micron. No, non sono piccoli 50 micron micron.

E micro, se facciamo micro elettronica non sono piccoli io io lavoro anche con i nano di corrente, quindi non sono sì sicura no, quello è, quello è zero quella quella di balk è proprio una corrente di tra l'altro io ho assunto perché non abbiamo detto diversamente che aspetti e si è messo dietro. E vabbè sì.

Che source e balk siano connessi?

Va benissimo.

Allora qua non le darà nessun effetto perché non c'è. Non abbiamo scritto gamma, vero, vero, vero che li ho messi comunque gamma non lo abbiamo messo, gamma non lo assume zero OK vabbè, poi vediamo la allargo un po' questa finestra, questa qui vabbè, non c'è bisogno di allargarla un po' di più, ma non OK.

Va bene.

Poi IB uno va bene tra quattro e zero che scende, m 131 4 4 va bene, R 232 OK tre K va bene, RD1M25366 va bene, OK, perfetto va bene.

Avete tutti sì che chi era? Eh sì Matteo, volevo chiedere una cosa un attimo, ma il fatto io per esempio avevo messo M1EM2 alla fine totalmente la stessa cosa, no, cioè come come riga, cioè l'avevo messa tipo in mezzo, cioè l'ordine. No, no, l'ordine è irrilevante, è totalmente irrilevante, non deve eseguire un dell'istruzione, lui deve creare una matrice.

Anche il punto model posso metterlo in teoria alla fine dove volete?

Ok e poi l'ultima cosa per il valore di l perché io avevo messo uno per esempio, cioè questo era uno stand, cioè uno cioè 1 1 micron ovviamente ce ne ho 1 1 ma dico che valore avrei dovuto mettere questo qua? 200 non ho capito il valore come come valore di l no per esempio mio collega ha messo due micron, cioè io io ne ho messo uno, l'avevo scritto quant'era. Ah OK.

Ah OK, non l'ho visto io. Va bene, va bene, va bene, va bene, OK, OK, era nel è nel disegno, lo trova su OneNote che accanto c'è 100/2 OK Graziella, l'ho visto, va bene, sì, c'è qualcun altro che vuole far vedere?

Sì, mi sente, io non capisco perché, cioè ho scritto penso tutto uguale anche al ragazzo ma non mi parte, cioè se io faccio run aspetti un attimo che condivido.

Penso di aver scritto tutto giusto, non capisco però se faccio la simulazione mi mi dice Questo manca il modello c'è qualche problema del modello?

Vediamo appunto model e MTN most no mai n most scritto ha scritto MT non mai ok ora parto perfetto OK niente era una cavolata va bene grazie.

Sì, va bene, ha altre domande, ci siete?

Va bene, allora vediamo. 1, 1.

Altro esempio, abbastanza velocemente, questa volta con un pimos. OK, allora nel caso di un pimos.

L'idea è quella di fare una roba di questo tipo. Sì e noi non vediamo.

Ah già scusate, condividiamo qua schermo.

Okay, va bene, ero un po' passato davanti.

OK quindi qui avete la vostra alimentazione VDD quindi potete mettere un circuito fatto in questa maniera.

Questo è VDD sempre da 10 volt, questo sarà il transistor m uno.

Ricordatevi che il drain è qua sotto a questo punto quindi questa RD uno.

RS 1, questa qua sarà R due e questa qua sarà R uno, cioè in questo caso l'ha disegnato essendo un pimos, l'ha disegnato al contrario, ha messo il source sopra. Esatto, perché la corrente nel Pimus va dal source al drain. Sì, sì, solo che disegnato così sembra giustamente un enneus perché fatto al contrario va perché un enneus.

Quando avete questo circuito qua voi ricordatevi sempre che la tensione è positiva qua, negativa qua quindi questa sarà la vostra VSD questa VGS è una VSG positiva in questa maniera e avete sempre una corrente di drain che esce OK se usate queste convenzioni siete a posto.

Ok, e potete utilizzare anche le stesse equazioni, va bene?

Allora questo possiamo fare.

Qua avevo dei valori 350 K, questo qua poteva essere 650 K queste è quattro K, questo 8 KEI nodi possiamo mettere sempre questo nodo uno.

Nodo due e nodo tre e nodo quattro e ovviamente questo nodo zero va bene come elementi. Poi avete VTP, tensione di soglia -1 volt, il vostro K primo con p 100.

Micro ampere su volt quadro Lambda possiamo ipotizzare zero e le dimensioni W su l del transistor possono essere 120 su uno. OK, ci siete?

Allora nell ennemos io lavoravo, se con la maglia diciamo che era in basso che era questa qua va bene.

Nel primo devo lavorare con la maglia in alto perché devo includere nella mia maglia la la tensione di gate source, anzi visource gate in questa situazione va bene allora senza scomodare tevenin.

OK, questo circuito posso renderlo in maniera un po' più diretta in questa maniera.

Per quanto riguarda la maglia di ingresso, qui avete la tensione ad anodo due va bene?

Che poi è sempre la tensione equivalente di thevenin in realtà ed è R uno.

Diviso R uno più R due per VDDOKE questa sarà la stessa tensione che avete al nodo due.

Io sto sfruttando il fatto che già so che qui dentro non entra corrente.

OK che la i gate è uguale a zero va bene, quindi mi evito la resistenza equivalente di the Avenue o K poi avete.

Il vostro transistor fatto in questa maniera e quello che mi interessa è essenzialmente questa maglia e questo nodo si trova a 10 volt, questo sarà RS uno e la corrente qui è la mia ID Rain, poi da qui a qui ho una VSG.

Orientata in questa maniera, OK, ci siete.

Non ha disegnato la resistenza equivalente, perché tanto non ci va a corrente e quindi non cade a tensione.

Non ci va a corrente, non cade tensione la leva però, cioè di norma a rigore sì.

Ok OK, ma siccome già l'ho fatta 200 volte ho capito che sta resistenza qua non c'è.

Andiamo in maniera un po' più veloce.

Va bene?

La mia via equivalente questa si dovrebbe trovare, si trova immediatamente perché è il partitore tra R1ER1 più R due per vd.de, quindi sono R uno abbiamo 650 diviso.

Tre e 50+650 ma questo fa 1000 quindi 650/1000 per 10.

Capite bene che dovrebbe darmi vi dirà 6. 5 volt OK quindi il nodo due questa è la tensione al nodo due si trova a 6. 5 volt questi 6. 5 volt EE qui invece al nodo 1 10.

Va bene quindi la tensione tra il nodo uno e il nodo due sarà 10 volt -6 e 5 quindi o tre volte e mezzo tra questo nodo e questo nodo.

OKE questi devono cadere una parte su RS uno e mi danno la correntei. de una parte come VSGE anche questo mi darà la corrente ID OK ci siete?

Allora andiamo a partiamo da qua, dalla VDD. Partiamo dalla tensione alta, quindi la tensione VDD OK, cade una parte capi DRS uno.

Scegliamo il verso.

Ovviamente la tensione concorde con questo qua quindi sarà VRS uno.

Una parte diventa la VSG OK e fino ad arrivare a Massa ho anche la V equivalente o se volete la V due sono la stessa cosa va bene.

Quindi questa diventa la mia equazione di maglia OK e se volete sto partendo da qua, dalla massa.

PDDE quindi la tensione in questo modo, caduta su RS uno caduta su VSGE, poi la caduta ai capi di questo generatore equivalente che avete qua o se volete è caduta ai capi di R uno.

Va bene che è esattamente la V due.

Ok domande.

Ci siete su questo?

In questo caso dobbiamo utilizzare le maglie e non i nodi perché tipo, non ci sono i generatori di corrente che ci aiutavano prima, giusto?

Io in realtà non è che stiamo proprio usando le maglie. Ok ancora, finora ho scritto una legge di Kirkoff, OK?

Se volevo usare le maglie dovevo includere anche la IG eccetera.

Qui di fatto ho una sola corrente, va bene?

Cioè è una tecnica secondo me un po' la la la più veloce. Ok, proprio scrive la legge Ircof direttamente parto da vd.de, dal VDD ci devo arrivare a zero.

Sono qui io 10 volte devo arrivare a zero.

Come ci arrivo? Cado su RS uno, cado su VSGE, cado su V equivalente.

Ok professore, magari nella simulazione posso sfruttare anche l'equivalente di Revenue, giusto?

Sì, però diciamo equivalente, nel senso che io posso sostituire il blocco nella simulazione, cioè, ma poi ci devo mettere un'altro generatore, chi me lo fa fare? Ok, questo è se voglio vedere che effettivamente l'equivalente i temi di disfunzione, cioè posso fare queste verifiche, ma vediamo se dall'elettrotecnico mi hanno sparato fesserie? No, però non ha molto senso, va bene, cioè è una verifica di quello, lo può fare.

Allora questo lo conosco perché 10 volte la caduta su RS uno me lo devo trasformare in qualcosa di un po' più comodo, devo cercare di esprimere tutto.

Se vi ricordate in funzione di V di VSG OK dove poi so 3OVSG meno la VTH no quindi avevo questo tipo di di equazione, allora questa va scritto in questa maniera, la VRS uno.

Legge di ohm e i capi di questa resistenza è data da RS uno per la corrente ID che la sta attraversando e se ipotizzo la solita saturazione questo qua sarà RS uno e poi qua avete il KP primo mezzi W su LVSG meno Btp questo lo prendo in valore assoluto OK?

Bene, poi avete sostituendolo qui dentro avete tutto in funzione dell'unica variabile incognita VSG, quindi possiamo scrivere VDB questa meno V due lo portiamo da questo lato, gli leviamo, la VTP.

In questa situazione qui abbiamo uguale RS uno K primo p mezzi W su LVSG, meno Btp al quadrato, più ISG, meno Btp OK.

Ci siete?

Questa è sostanzialmente questa relazione che ho riscritto qua, va bene dove ho passato dall'altro lato al primo membro V due e ho sottratto meno Btp da noi membri, OK?

Qui abbiamo quindi un'equazione di secondo grado, quindi il e avete meno B, che sarà quindi il mio -1 più la radice Delta è B quadrato 1^2-4 AC, quindi avete il vostro.

Più RS uno K primo p fratto due W su l quattro in realtà questo e questo si semplifica, quindi qua avete due, questo è AE poi qui avete VDD meno, V due meno.

Btp OK.

E qui avete fratto due a sarà RS1KP primo W su l giusto questo è VSG meno Btp OK?

Quindi qua abbiamo -1 più radice uno più allora RS uno abbiamo detto che era quattro K, quindi due per quattro K per K primo p abbiamo detto 100 micro e il V doppia l è 120, quindi 100% 100.

Micro %20 Fratto uno VDD sono 10 volt meno, la V due l'abbiamo ricavata prima erano 6. 5 -1, la VTP era un volt giusto?

Sì, Btp -1, volto, valore assoluto eccetera.

OKE qua avete RS uno sono quattro K per 100 micro %20 su uno OK se vi fate questo conto quello che si ha dunque una roba di questo genere due qua.

Non possiamo dire punto 120 per per per 10 7. 5 meno per uno più la radice uno meno okay 1 4. 4 101 120 per per diviso se ha fatto i conti bene dovrebbe essere dunque zero circa 030303 vabbè 0 3 volte dai ritorna perché sopra abbiamo due per quattro K percento %20 su uno e sotto abbiamo.

Perché è il quattro AC. Ah c il due OK, no niente, non avevo copiato due, niente, niente a posto questo è, diciamo verrebbe quattro qua ci doveva essere, no? Aspetta, RSU, sì, hai hai ragione, qua c'è 1 1.

No, no, giusto, giusto è però forse sotto devo mettere no fratto due a va bene, ok diviso due a no no, giusto, giusto, OK, perché il due si semplifica, va bene, il professore potrebbe spostare un po' più a sinistra, no a sinistra dall'altro lato Aspe facciamo una cosa, OK, perfetto, perfetto, OK, quindi questo è 0 3 volte vuol dire che la vostra vsg.

Oke.it P +0.3 volt, cioè 1.3 volt va bene?

Allora una volta che trovate la vostra vsg voi se volete potete sostituire questa, la la corrente eccetera e tirartela qua, ma la cosa più comoda è fare la seguente, la tensione di source, quindi la V tre.

Ok è uguale alla V due quindi questa tensione qua e poi salite di una VSG va bene e quindi siete V due era 6.5 +1. 3 va bene e questo qua fa 7.8 volt OK?

A questo punto la corrente di drain va bene, potete ricavarvela o sostituendo questo BSG entro l'equazione della corrente, cioè questa questo pezzo, ma forse in maniera più semplice visto che avete come resistenza, è la VRS uno fratto la RS uno.

EVRS1 è la tensione al nodo uno che fissa questa 10 volte la tensione al nodo tre che abbiamo ricavato ora questi 7. 8 e quindi avete IDD meno V tre fratto RS uno quindi sono 10 meno V tre sono 7. 8 fratto RS uno sono quattro K.

E quindi questo qua fa 10 7 punti 8-4 e tre diviso sono 555 150 micro ampere di corrente di tre, va bene?

Una volta che ho la corrente di drain, questa corrente è l'unica che scorre in tutto il ramo, quindi scorre su RS uno, scorre su M uno e entra in al source di MU uno, esce al drain di m uno e va su RD1OKE, quindi V quattro sarà data da RD uno per ID.

OKE questo qua dovrebbe fare 4. 4 volt perché visto che questo se questo è 8 KE questo è quattro Ka parità di corrente qua sviluppo il doppio della tensione. La tensione su RS uno era 2. 2 e qua farà 4. 4 OK quindi punto di lavoro e questa l'ho trovata. I quattro l'ho trovato, la corrente di grain l'ho trovata.

La tensione V due l'ho trovata perché era qua, va bene.

Quindi questi qua sono le tensioni ai nodi e le correnti ai rami. Domande OK, allora questo lo verificate, diciamo con con Spice.

Provate a fare la simulazione di questo circuito EE andate a vedere cosa succede.

Volevo proporvi velocemente se riusciamo a farlo invece un'altra simulazione che era quello di una porta logica, ad esempio inverter.

Ok la porta logica inverter abbiamo visto che è una roba di questo genere e possiamo vedere di fare questa è una logica RTL logica RTL, cioè resistenza, transistor resistence, transistor logic.

OK, questa è la vostra in questa è la vostra out. Va bene, questa sarà R possiamo mettere R uno, questa qua sarà m uno.

Qui mettete una tensione di alimentazione VDD valore 5 volt.

M uno ha queste caratteristiche, dunque possiamo immaginare che il W su L.

Possiamo metterlo piccolino? 5 su 1 1 K primo con n di 80 micro ampere su volt quadro è la VTN di un volt OK Lambda se volete mettetelo ma.

Possiamo metterla anche 0. 01 volte alla -1 OKO se volete ser.

Insomma non è particolarmente rilevante o significativo qui.

La vostra R uno invece è una resistenza questa possiamo metterla? Bah 5. 6 K io ho fatto il calcolo dove se metto questi 5.6 K con questo?

Transistor quando in ingresso due volte e mezzo in uscita ottengo due volte e mezzo OK.

Questo calcolo si fa in maniera abbastanza semplice, io voglio una uscita che sia vidi di mezzi OK trovare R uno tale che se vg S.

Uno cioè V in EVD Dimezzi questo implica V out uguale VD dimezzi va bene in questa maniera io dovrei avere un circuito che fa una roba di questo tipo?

Questo parte così fino a un volto sarà sicuramente fermo, l'ho studiato ieri questa cosa qua quindi questo sarà VTN dopo di che scende.

E poi se ne entra in triodo e scenderà.

Così va bene, ci sarà un punto dove entro in trilogo e voglio fare in modo che se questo è 5 volt il centro questo passa per 2.5. 2. 5 va bene, quindi sto cercando di rendere sostanzialmente la la soglia.

La VTL simmetrica OK, la logic treshold VTL simmetrica.

Va bene, quindi per farlo devo impostare questa equazione e questo vuol dire la V out è data da VDD meno la caduta sulla resistenza, cioè R uno per la corrente di grain.

Va bene?

E contestualmente la corrente di drain OK è uguale. AK primo sarò qua, quindi sarò sicuramente in regione di in regione di saturazione no, perché se queste due tensioni devono essere uguali è come se avessi una la famosa connessione a diodo OK, quindi la saturazione è garantita, quindi posso usare la formula della saturazione.

E questo dovrebbe essere V di mezzi meno VTN al quadrato. Ok, combino queste due relazioni, questo qua deve essere uguale AVD di mezzi anche combino queste due relazioni.

Chi è l'incognita, l'incognita R uno ho tutto.

Professore, a me non mi è chiara la questione della B in uguale AB di dimezzi via auto uguale AB di dimezzi te lo sto imponendo io voglio cercare di fare questa porta simmetrica, OK?

Con una soglia logica dove sostanzialmente io dovrei avere se il segnale è basso, se l'input è basso questo è in questo è altro. Ok, se l'input è basso la tensione è di uscita alta e se l'input invece è alto la tensione è di uscita bassa. Ok, e voglio cercare di fare questo circuito simmetrico, il che vuol dire che tutti i segnali che sono al di sotto di due volte e mezzo mi danno in uscita un qualcosa che è superiore a due volte e mezzo.

Ma quindi in questo, cioè io qua non avrei la questione del noise e quindi del fatto che il me ne frego, questa è l'unica cosa, l'unica specifica che sto facendo e giusto per giocare no per mettere.

Quindi qua non ho quella questione di ambiguità in cui mi arriva in quel punto non so se è alto o basso, ma intanto no, qua sto imponendo intanto la soglia logica, poi troverò magari che il noise margin fa schifo perché in realtà la pendenza di questo circuito non è granché.

Ok, va bene, quindi i punti A -1, i punti dove la pendenza è a -1, questo lo potete verificare, non sono il massimo. Ok, quindi probabilmente mi converrà secondo step, andare a vedere.

Sacrifico la simmetria alla soglia logica e cerco di fare un guadagno maggiore di questo circuito in modo che la pendenza è più Sharp.

Ok, più ripida per fare la pendenza più ripida però, o aumento il V doppio su l di questo circuito?

Bene perché mi aumenta la corrente, o aumento la resi il valore di resistenza R uno. Ok, però questo mi porta ad avere una soglia logica che sarà inevitabilmente più bassa.

Va bene?

Ok, io non ho specifiche particolari, quindi sto ipotizzando che ci sia una specifica di questo genere.

Voglio fare R uno in modo che il circuito sia simmetrico, va bene quindi trovare R uno e poi vado a simulare. Va bene?

Allora se io vado a fare la simulazione di questo circuito, OK.

Ecco la simulazione. Come la devo fare?

La simulazione la dovete fare.

Vabbè a questo punto ve le imposto e poi potete farle direttamente voi a casa.

Io voglio tenere un grafico di questo tipo, va bene?

Di conseguenza quello che devo andare a mettere qui sarà sicuramente un generatore BDD messo qua. OK, attenzione costante BDD. 5 volte va bene, ma anche un generatore messo qui che posso chiamare IGS con un nome di fantasia, OK?

A vg S io potrei assegnare boh un valore arbitrario, ma insomma se voglio avere questa caratteristica poco poco importa, perché la riga successiva è quella, diciamo che mi deve dare l'analisi e l'analisi deve essere una dc sweep, cioè uno spazzolamento in dc dove nell'asse x ho la mia variabile.

Cioè OVGS va bene che è l'input per farlo.

Scriverò una riga di questo tipo.

Punto di CVGS.

Il nome deve essere accordato chiaramente con quello che metto qui come generatore.

E poi devo dire che VGS varia da zero a 5 volt a passi ad esempio di un milli. OK, ricordatevi che questo è start.

Stop step OK, lancio la simulazione, in simulazione dovrò andare a vedere quello che ho al nodo di uscita e quindi se i nodi sono 1, 2 e tre devo andare a vedere la tensione al nodo due va bene?

Fate questo questa analisi, dopodiché potreste anche valutare.

Se riuscite potreste cercare i punti a pendenza -1, questo potete farlo con due.

Con i due cursori basta che mettete due cursori lì vicini, quindi questo sarà il primo.

Ad esempio questa è la vostra curva.

Immaginate questo qua è la vostra curva, se voi vi piazzate un cursore qui su questo punto, un'altro cursore vicino su questo punto, questo è il cursore uno, questo è il cursore due Spice vi darà una tabella dove vi dà cursore uno e allora vi dà il valore XE il valore Y, poi vi dice cursore due il valore x il valore YE, poi qua avete i Delta.

Delta, cioè le variazioni di e quindi qua vi trovate il Delta X, il Delta y, ma vi trovate anche lo slop che sarà Delta y su Delta X OK, allora dovete focalizzare l'attenzione, dovete sistemare questi due cursori molto vicini tra di loro in modo da avere quasi una derivata OK, in modo che questo qua fa circa -1.

Va bene a questo punto il punto segnalato ora questo da questo che saranno molto simili dei due cursori vi da chi sono i valori di XEI valori di YE vi potete ricavare sulla base del grafico che abbiamo visto prima che abbiamo visto ieri ci sono le varie tensioni VHVILVOHEVOLE di conseguenza valutare anche i nuovi smartphone, OK?

Quindi margine di inferiore e superiore.

La cosa che poi osserverete è che la pendenza di quest'affare fa abbastanza schifo.

Aumentare la pendenza cosa vorrebbe dire?

O aumentare il V doppio su LO, aumentare la resistenza, facciamoli tutti e due e quindi poi aumentare R uno a 20 K.

Per esempio EW su L invece che 5 su uno, ad esempio 20 su uno. Ok, questo vi aumenta notevolmente il guadagno, quindi otterrete qualcosa di più Sharp, cioè più ripido. Bene, quindi otterrete qualcosa che magari sarà più o meno così.

Dopo il vostro due volte e mezzo però sarà qui.

Va bene? Vabbè, pazienza.

Anche in questa situazione andate a valutare chi sono i punti a pendenza, -1 qui e andate a verificare chi sono i vostri valori DOLEDH.

Va bene questo esercizio per la settimana.

Professore, io mi è venuto un dubbio con questi guardando questo esercizio di livello teorico, ma noi stiamo ipotizzando in questo caso che la corrente nel.

Nel mostro nel transistor sia quella di saturazione.

Ma non avevamo detto che allora il transistor lavora in saturazione per i circuiti analogici? Questo ci sì.

Questo circuito lavora in questa zona.

Qui sono in cut off, OK fino alla soglia, fino a vtn.

Poi c'è una parte di saturazione da qui a qui lavora in saturazione.

E poi qua lavoro in periodo OK ora dove questa è la trans caratteristica, quando il circuito funziona dalla porta logica lavorerà qui.

Qui non ci lavoro in mezzo.

Però se io voglio sistemare la soglia logica in modo che l'uscita è 02:30 quando l'ingresso è 02:30 va bene la VGS la sto imponendo uguale alla VDS.

E se VGS quindi cioè sto facendo VGS uguale AVDS uguale VD di mezzi per dire questa è la mia connessione va bene ma in questa situazione la VDS è sicuramente maggiore di VGS meno BTN perché queste due sono uguali e quindi ho zero maggiore di meno BTN che è sempre vera e quindi sono in saturazione.

Ok, cioè il circuito non lavorerà mai in questo punto, ma io sto imponendo se devo imporre questa condizione.

Questa condizione è verificata quando il dispositivo è in saturazione e quindi i conti per valutare R uno e ottenere questa condizione con la trans caratteristica che passerà per la saturazione OK, devono essere fatti con la corrente in saturazione.

OK, chiaro, perfetto. Sì, l'avevo accennato, ma chiaramente era stato breve, le è sfuggito. OK, altre domande. Va bene.

OK ragazzi, ci vediamo lunedì a questo punto di nuovo in presenza, immagino se non ci sono altri altre altre novità.

OK, va bene, arrivederci, arrivederci, arrivederci, arrivederci.
