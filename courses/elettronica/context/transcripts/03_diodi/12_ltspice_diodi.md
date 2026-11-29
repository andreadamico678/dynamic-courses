# 12 LTspice-it-IT

OK, allora proviamo a fare la simulazione di questo circuito in in inspice dunque un circuito di questo genere?

Devo prendere ovviamente Carta e penna, ridisegnarlo e quindi possiamo fare.

Vediamo se conviene. Sì, facciamo un'altro, un'altro blocco, dai.

Dunque lezione 12, Spice e diodi. OK, allora il mio circuito è una cosa di questo tipo, quindi avete un generatore di attenzione che è costante e poi avevate una resistenza. Questa era di 10 K, questa era di 10 volt.

E poi un vostro diodo OK fatto in questa maniera?

E allora qua possiamo identificare questo nodo come massa, il nodo zero, questo sarà il nodo uno e questo sarà il nodo due OK, questa la resistenza R con uno è questo qua.

Il diodo che chiamiamo D con uno va bene.

Allora inspice, per descrivere una cosa di questo genere io devo andare a scrivere una netlist, ad esempio possiamo fare circuiti circuito con un periodo e dopodiché mettiamo generatore 1+1 tra questo qua.

Questo è connesso tra i nodi uno e zero e il valore 10 volt OK resistenza R uno connesso tra i nodi uno e due di valore 10 KE poi abbiamo un diodo di uno connesso tra i nodi due e zero ora.

Per quanto riguarda il diodo, la sintassi del Diodo è una roba di questo genere.

Chiaramente un dispositivo ha due terminali no?

E di conseguenza devo andare a dare, come in dispositivi, a due terminali, il nodo positivo e il nodo negativo.

Le resistenze sono dispositivi simmetrici, condensatori induttori pure, il diodo no, quindi va sempre dato l'anodo prima e il catodo dopo, ovviamente intendendo con l'anodo il terminale positivo. Ok, poi il diodo non è un elemento ideale, è sempre un elemento reale, è essendo un elemento reale.

Io ho bisogno di averlo associato ad un modello che verrà descritto in una riga successiva, OKE, quindi in questo modello io specificherò il nome del modello perché posso avere più modelli di Dio.

Il mio modello in questa situazione potrebbe essere anche un modello che ora mio madre mi devo andare a scrivere e possiamo mettere diodi reati? OK, questo qua sarà il nome del mio modello a seguire poi devo andare a scrivere.

O lo scrivo io o me l'ha dato qualcun altro. Faremo entrambe le combinazioni.

Il mio modellino del diodo, il modello del diodo deve cominciare con la keyword. Model. Va bene?

A seguire nella punto model deve esserci il nome del modello, quindi diodo ideale.

E poi un'altra keyword d che identifica che quello che sta seguendo è la descrizione di un modello per un diodo, OK, sì, è qua.

A questo punto devo andare a mettere i parametri del mio diodo? Beh, i parametri più o meno se il diodo è abbastanza semplice sono quelli che grosso modo conosciamo.

Ad esempio corrente di saturazione, corrente di saturazione sicuramente è un parametro importante, possiamo mettere uno e -15. OK, potrei direttamente fermarmi qui.

Se ci sono altri parametri da inserire, Spies li andrà ad assumere utilizzando dei parametri di default, OK?

O se non sono richiesti, magari assumere a zero no, ad esempio la corrente inspice.

In realtà scusate la relazione corrente tensione in Spies.

È un qualcosa di questo genere i con d è uguale alla i con S esponenziale di V con d diviso NVT -1, dove questo n prende il nome di coefficiente di emissione, e se io l'ho tipicamente va da uno a due tiene conto di tutta una serie di effetti di secondo ordine del del dispositivo eccetera.

Però se io non lo specifico spaes ha già il suo valore di default che è pari a uno.

Va bene, quindi noi in prima istanza, in prima approssimazione, possiamo tranquillamente fermarci a questo tipo di di circuito. Va bene?

Ci sono domande? OK, allora vi suggerisco di provare questa simulazione.

Dopodiché fate andate a mettere una bella punto DC.

OP per visualizzare il punto di lavoro di quest'affare.

Va bene. Professore, mi scusi, può ripetere cosa fa il comando. Model?

Il comando. Model descrive un modello.

Va bene io.

Il Dio non è un elemento ideale come la resistenza. La resistenza è ideale, nel senso che fa la legge di Ohm, punto OK.

Però in realtà esistono anche resistenze reali, dove la resistenza può variare con la temperatura, dove la resistenza può essere scritta da un parametro di resistività e quindi io posso descrivere la larghezza e la lunghezza del dispositivo eccetera.

Il Diodo non ha un elemento ideale, perché comunque nel diodo io devo comunque dargli almeno il valore di icon esse.

OK allora questi parametri oppure di n oppure se vi ricordate avevate la capacità di Giunzione no?

Che era una CJ zero fratto uno meno VD fratto CJ elevato ad MJ.

Anche qua qui ho tutta una serie di parametri che Spice deve conoscere, sono CJ zero questo, FJ questo MJ questo n questi con S.

Eccetera, e sono parametri che dipendono da come è fatto fisicamente il dispositivo. OK, tutto questo lo descrivo nel punto model, va bene, tanto per farvi vedere come in realtà un diodo viene descritto.

Vediamo se dunque troviamo documenti didattica.

Dove sono corsi, laurea, laboratorio o K no?

Allora, tanto per farvi vedere qualche modello di diodo, ecco qua, ci sono alcuni modelli.

Vi ricordate quei diodi D1N4001? No, che avevamo visto l'altra volta avevamo visto il datasheet. OKE, questo è un modello.

Per quel diodo, questa è la riga di comando okquindiuna. model.de, poi avete questo a seguire.

Va bene?

Questa è una riga di comando proprio che descrive un diodo ad uso commerciale, ed era quello di.

Questo datasheet se vi ricordate che abbiamo visto l'altra volta no o K bene, quest'affare è esattamente descritto da questa riga di comando, anzi in maniera un po' più precisa, la riga di comando è questa più questa qui.

Allora sostanzialmente io posso definire qui ho tutta una serie di dispositivi no uno n 4001 fino a uno n 4007.

Allora questo è il modello che descrive l'uno n 4001.

La differenza tra questi dispositivi è semplicemente nella tensione finale di breakdown. Ok che possono avere, possono avere tensioni abbastanza diverse.

Quindi io posso definire il modello del d'uno n 4001 cioè del primo di questi qua ed ha questi parametri e poi definire il modello del d'uno n 4007 o degli altri con questa keyword ACO, cioè va a prendere quello del modello 2001 ma con un breakdown voltage di 1005 OK.

Quindi sto andando a aggiornare sostanzialmente il mio il mio modellino OKE sostanzialmente ho un modello di questo tipo abbastanza complicato, se vedete qua avete icon S che è lo stesso che sto mettendo io n coefficiente di emissione, una resistenza serie.

E tutta una serie di altri parametri CJ0MVJ che è quel questo.

Questo FGB V è la tensione di Breakdown TT è il tempo di transito che mi serve per il calcolo della capacità di diffusione.

Ricordatevi che la capacità di diffusione era un tempo di transito tau con F per poi era la corrente c su VT.

Ok, bene questo tempo di transito, anche questo qua è un parametro del processo tecnologico.

Verrà descritto nel punto model. Ok, professore, mi scusi, domanda, in idquandoleiscriveideugualeai. se C per elevato AVD su NBTO è e elevato AVD su NBT? Ok, sì, sì, appunto, mentre CJ cos'è che mi rappresenta?

CJ è la capacità di Giunzione, OK.

Ok, e CD è la capacità di diffusione.

Bene OK, vi ricordo sempre che io faccio le lezioni, poi non è che le dovete studiare a ridosso dell'esame, man mano dovreste almeno leggervele OK, perché altrimenti non ci capiamo più.

Va bene, allora questo è il nostro dispositivo diodo, almeno il nostro circuito, la descrizione Spice del nostro circuito.

In questo caso io sto usando un modello del diodo ideale che sto inventando io.

È giusto per tra virgolette vedere che cosa succede. Ok, potrei benissimo utilizzare un modello un po' più reale, ad esempio posso mettergli direttamente il D uno n 4001, quindi al posto di questa keyword ideale e mi vado a copiare direttamente questa riga di comando la stessa cosa?

Capite bene che copiare questa riga di comando io dovrei passarvela in qualche modo con la con la chat, perché sicuramente sbagliate qualcosa, mentre questa potete scriverla tra virgolette in maniera abbastanza immediata. Va bene, domande professore, io ho scritto quello che ha scritto lei qui soltanto che mi dice missing model for diodo.

Allora forse non vuole l'underscore, proviamo a metterglielo col meno stessa cosa e se gli ridiamo il meno provo subito identico.

Allora aspetta un secondo, scusate se mi intrometto Mac.

Perché a me su Windows funziona, quindi mi sa che non è Spice, è tipo il bug dell'altra volta? No, questo, non questo è il bug l'altra volta no.

Nel senso che l'altra volta c'era il bug che su Mac non funzionava mentre su Windows sì.

Magari su Windows il meno il_ funziona, su Mac no.

Eh, ma mi pare strano un bug di questo genere, cioè non a me funziona anche senza il_ scusate io Mac a me funziona così come l'ha scritto lei, professore, proprio così, copiato uguale col_ Sì, sì, copiato uguale identico.

Cosa ce l'ha scritto lei e mi funziona il titolo? Lei l'ha messo, ha scritto. Model.

Model Diodo ora gli ho rimesso il_ ideale e ho fatto tutto. Io lo provo a fare così.

OK Perfetto ora ora funziona ora ho deciso che funziona ho dopo un paio di tentativi va bene?

Allora facciamo con un bel courier che è un bel carattere.

Di quella larghezza fissa da listato va bene OK ora se faccio pure io questa la netlist vediamo file New New masky file lo scrivo pure io così vediamo che cosa succede. File vabbè qua il solito errore.

Ogni tanto c'è qualche problema nel salvare il primo file, il primo documento, quindi questo può essere qualche bug c'è in questo senso.

In questo caso salvate quello che potete salvare. Riaprite.

Allora facciamo folder elettronica 2021.

Io di 0 1 OK infatti qua non me lo fa partire me lo devo riaprire con LT Spies elettronica 2021 Dio di zero perfetto ora non lo fa partire magnifico allora avete questo diodo?

Se voi fate control l quindi o vi aprite in qualche modo il vostro log file OK?

Lui vi dà i vari valori, va bene e quindi vi sta dando il modello dell'ideale, quindi cioè il modello.

Questo l'avete scritto voi.

Ovviamente il DO ideale questa è la vostra keyword e vi dice che avete un elemento di uno va bene che è descritto dal modello modello di o ideale e su questo dispositivo stanno transitando 9. 29.

Per 10 alla -4 ampere quindi sono 929 micro ampere, quasi un milliampere no?

Come avevamo previsto ne avevamo previsto 0 94 milliampere qua sono 0 93 circa OK, quindi non ci discostiamo di molto, vuol dire che qui abbiamo circa 0 7 di cadute del Dio e infatti la VD ai capi del Diodo è 0,713 OK.

La resistenza equivalente REQ è la resistenza di piccolo segnale se non mi sbaglio, e quindi questo qua dovrebbe essere esattamente la ID su VT, difatti se fate 929 e -6. 0 26 diviso alla -1.

Esatto, vi dà 27. Cocci home. Scusi, questa diciamo tabella di dati l'ha ottenuta da Spice. Questa viene da Spice, deve dare il comando punto P ed è nel file di log.

Spice genera un file log che vede qua.

Dopo che fa la simulazione, tira fuori due file, un log e un rog log.

Contiene tutta una serie di dati descrittivi che sono visualizzabili attraverso un editor di testo husky.

Se ha Windows Control l se ha Mac mela Comando meta Command l Ok che io chiamo mela perché all'epoca c'era una mela disegnata, va bene OK, quindi è il log esatto, il log file OK grazie va bene.

R equivalente appunto è la resistenza di piccolo segnale.

Vi ricordate la resistenza di piccolo segnale era descritta voi avevate.

Era l'abbiamo definita RD R del del diodo ed era dunque VT tensione termica fratto la corrente OK del diodo va bene, quindi nel nostro caso sono 0. 026 millivolt.

Poi Spies c'ha un numero 1 po' più preciso, è 0259 eccetera diviso la corrente, la corrente è esattamente questa, 9,29.

Quindi sono 0,929, posso mettere 0, 929 Milli OK, se fate questa divisione vi torna esattamente 27. 99.

Circa sono va bene e quindi grosso modo torna con questi 20 78OKO K poi avete la capacità.

La capacità del Diodo però è zero in questa situazione. Perché?

Perché non ho descritto nessun nel mio modello nel mio punto model.

Non ho assolutamente inserito nessun elemento che dia sparsi informazioni su come valutare questa capacità.

Ok se inserite ad esempio a seguire la keyword TT 100 nano che è il tempo di transito, bene già Spa e si va a calcolare anche la capacità.

Infatti qua avete 3. 59 nano fara OK chiaro e la capacità Spice se la va a valutare moltiplicando il vostro TT per IC su VT.

Dove se andate a verificare i conti ritorna tranquillamente, quindi qui possiamo andare a mettere anche se vogliamo manonestrettamentenecessario. it uguale 100 NA ad esempio OK quindi come vedete avete.

Questo modello poi a seguire avete questo è il bug di dispice di spessore Windows, comunque la tensione a nodo V uno che è 10 volt OK e poi vi calcola la tensione a nodo V due che è appunto 0, 71 27 eccetera OK la corrente attraverso D1R1EV1 ovviamente è sempre la stessa no?

Ed è questa qua per tutti e tre gli elementi OK.

Ci siete?

Quindi la cosa diciamo importante in Spice per istanziare un diodo è questa, io posso scrivere tranquillamente la descrizione del Diodo OK, quindi di uno nodo positivo, nodo negativo e poi devo però farlo seguire dal nome di un modello OK e dalla descrizione di questo modello che da qualche parte deve esserci.

Va bene, in questo caso io ho chiamato Dio ideale, ma potevo usare benissimo anche un diodo reale. OK, domande, ci siete? Va bene.

Andiamo a vedere dunque qualche altra simulazione.

Possiamo andare a fare sempre uno dei circuiti che abbiamo visto. Professore, mi scusi, nel file che c'ha lei, quello lì dove c'è scritto proprio il circuito, tutti quei commenti in verde.

Questo è un'altro file che sto ottenendo per riferimento.

Pensavo ci fosse un modo per avere tipo quella leggenda nei nostri file.

Io ve lo posso, ve lo posso copiare.

Non voglio farvi però confusione.

Allora questo è dunque un'altro tipo, un'altro circuito. Va bene?

Questo è un esempio che potete.

Andarvi ad analizzare tranquillamente questo è, ma grossomodo è lo stesso circuito, però vi sta dicendo qui come potete costruirvi un modello Spice del Dio in maniera un po' più raffinata no?

E qua vedete IS corrente sono tutti commenti.

Quindi IS corrente di saturazione OK?

Quindi è questa qua?

CJ zero è la capacità di giunzione a polarizzazione nulla.

Quando il valore di RARA è uno, quindi è questa qua CCJ0RS è la resistenza seria, potete metterla qua.

Questo è descritto a quattro parametri, quindi qui avete la ISCJ0, quindi tiene conto di una capacità di giunzione, tiene conto di un tempo di transito, quindi vi valuterà la capacità di diffusione e poi avete anche bizzù breakdown voltage 5 volt OK.

Se volete possiamo simulare anche questo e qua vi fa vedere ad esempio anche come funziona il Breakdown.

Per vedere il Breakdown io devo fare una trans caratteristica, va bene, quindi possiamo andare a vedere per valutare il Breakdown devo tracciare o dire a spicy di tracciarmi qualche cosa in funzione della D con d.

Applicata e quindi io mi dovrei trovare il mio aspetto di trovare qualcosa di questo genere.

Questo che sale in questa maniera è questo che scende così almeno 5 volte che qui sarà circa 0.7 va bene?

Allora per tracciare questa roba io vado a dare.

A, beh, questa è la caratteristica del diodo, va bene?

Diciamo io sto inserendo il mio diodo in realtà all'interno di questo circuito.

Ora noi il modello dello zaino l'abbiamo fatto. No, l'abbiamo fatto.

Vabbè diciamo in questo momento è un po'?

Un po' più complicato però immaginatevi che il circuito ha una roba di questo tipo in polarizzazione diretta.

Io avevo visto che qui ho tre regioni OK una che è la polarizzazione diretta dove per me questo dispositivo è una batteria da 0 7 volt OKE quindi io avrò 10 volt resistenza e qua c'ho la batteria. 0 7 va bene e sono qui in questa regione uno poi c'ho la regione due che è questa qua dove il dispositivo è un circuito aperto OKE quindi avrò una roba di questo tipo e infine dove questo qua è 10 volte e infine ho la regione tre scusate non è qua 10 volte questa è V uno perché V uno sta variando?

E infine una regione tre dove il dispositivo si comporta in questa maniera come uno zener.

Io non sto specificando nulla, lo zener può essere considerato così come qua avete 0 7 volt è abbastanza intuitivo capire che qua avete -5 volt ci siete, poi lo vedremo un po' più in dettaglio e quindi avete una batteria messa al contrario così di 5 volte.

OK questa tensione la sto facendo variare da -10 a 5 volt va bene?

Quindi facendo variare questa tensione io dovrei ottenere tre circuiti?

Ok con queste tre resistenze cosa mi aspetto che quando la tensione supera? 0 7 qui ho un andamento, questo si ferma e l'andamento è solo dato alla resistenza quindi dovrei avere una roba di questo tipo oltre 0 7 qua sono 0 7 sotto 0 7 ho sicuramente un circuito aperto quindi non ho corrente.

Sopra a 0 7 la corrente è questa tensione a -0 7 diviso RE quindi mi dovrebbe crescere linearmente OK sotto poi devo raggiungere I -5 volt e ai -5 volt fino a 5 volt sarà zero.

Anche questa qua mi dovrebbe crescere in maniera così lineare, quindi il mio circuito dovrebbe fare una cosa di questo genere in funzione della corrente di maglia. Va beh, l'analisi diciamo l'ho fatta velocemente, potete, se volete verificarla basta andare a sostituire i vari modelli e ipotizzando che con le conseguenti ipotesi no, in questo caso la corrente deve essere.

Positiva, quindi questa i deve essere maggiore di zero. Questa è la relazione.

In questo caso questa tensione è VD, quindi il dispositivo mi deve funzionare tra 0 7 e -5 volt, deve essere compresa tra -5 volt e 0. 7 volt.

E in questo caso, se mi trovo in questa situazione la corrente deve essere negativa, cioè questa corrente qua i deve essere minore di zero.

Quindi queste sono le condizioni di validità del mio circuito. OK, ci siete troppo veloce.

Mi ha dato un feedback?

Si ma quindi teoricamente se analizziamo con un con un genere di tensione che lo facciamo variare, diciamo tra più di -5, cioè meno di -5 e più di 0 7, dovremmo trovare quella, ma qualunque modello mettiamo comunque se cambiamo il modello ci discostiamo aditanto ovviamente senza cambiare la la tensione di bershka.

No, no, allora non vi discosterete di molto perché grossomodo tutti i diodi hanno una soglia che è circa 0706 eccetera, cioè vi cambierà più o meno questa soglia.

Questa questa qua è 0 7 e dipende poi dalla dalla tensione di breakdown.

In questo caso io sto fissando tramite perché qua il è scritto no, sto mettendo esplicitamente che la tensione di breakdown deve essere il 5 volte.

E quindi lui si comporterà in questa maniera, con questa tensione di breakdown di 5 volte?

Ovviamente il mio modellino carta e penna prevede una semplificazione molto drastica, perché di questa curva che è abbastanza complessa, che è fatta da un esponenziale, da un'altra eccetera e che spesso fa simulare tutta no, io carta e penna sto prendendo solo, diciamo solo i pezzi.

Lineare a tratti, cioè per me il diodo sarà questa che sale, questa che è costante e questa che scende.

Ok, per me il dispositivo è fatto da tre linee che sono linee, poi il simulatore andrà a trattarlo nella maniera più completa e ipotizzando quelle tre linee bene che sto mettendo lì.

I tre modelli possibili sono questi qua, 1 1 generatore di tensione costante a 0 7 e questo ce l'ho quando la corrente è positiva OK ed è il primo circuito, il secondo va bene, è un circuito aperto, cioè corrente nulla, e questo ce l'ho quando la tensione del diodo è tra 0 7 e -5.

Ok, il terzo è una tensione costante negativa pari A -5 o se volete quella batteria invertita pari a 5 volte quando la corrente presa positiva sempre nel nello stesso verso è minore di zero, OK, ci siete?

E io queste tre analisi le riesco a fare facendo spazzolare le tensioni da -10 a un a un volt in continua giusto?

Perché dc sì è in dc se le voglio vedere devo scendere.

Chiaramente le devo mettere sotto I -5 volt e sopra 0 7 no sì sì certo, cioè praticamente da -10 A -5 avrò costante quella cosa? Perché comunque?

Allora fate prima a fare la simulazione.

Esatto, cioè piuttosto che pensarci a mente. Sì, effettivamente i parametri diciamo che potete mettere nel modello.

Io l'ho chiamato My daiod, però potete tranquillamente mettere solo la icon. se la breakdown voltage e gli altri sono inutili. Se fate una un'analisi in DC.

E quello che ottenete poi alla fine sarà una roba di questo tipo.

E quello che voglio andare a visualizzare la corrente no?

Oppure la corrente dice sì?

Vabbè la corrente diciamo sulla sulla resistenza ed è esattamente questa.

In questo caso i passi sono da un millivolt, giusto? Sì, messo un Milli qua avete la griglia.

Poi potete andare chiaramente a raffinare, perché se voi andate a vedere se cliccate sul nome della forma d'onda voi avete dei cursori no, che vi potete tranquillamente spostare, quindi potete andare a vedere anche più o meno dov'è il ginocchio.

Ok e qua vedete che avete un ginocchio?

Io ho specificato 5 volte, poi Spice se lo valuta perché c'ha tutta una serie, i suoi algoritmi interni eccetera.

In realtà me lo trovo a -5.25, quindi un po' è un po' differente questo ginocchio. Ok, però questo dipende anche da come Spice va a descrivere questo circuito e io su questo non ho ulteriori.

Dettagli che vi posso che vi posso fornire. Va bene, però capite bene che intanto il breakdown è descrivibile OK.

La pendenza della curva poi è fissata ed è sempre la stessa e sarà pari al valore della della resistenza.

La pendenza della curva la posso vedere con i due cursori.

Se cliccate due volte su questo, sul nome della vostra, della vostra variabile, vediamo un momento le tracce così le alla griglia. OK, voi avete due cursori, quindi avete un cursore 1E1E1 cursore due e qua avete la differenza orizzontale, verticale e anche lo slot che è esattamente la pendenza.

Ora se andate a vedere il valore di questa pendenza, l'inverso è praticamente il valore di quella resistenza, perché avete 9. 92 e -5 che alla -1 fa 10. 081 K quindi vi torna con quel valore sia da un lato che dall'altro.

Ok, ci sono ovviamente piccole differenze dovute a cosa dovute al fatto che io sto lavorando con un diciamo modellino semplice di questo tipo OK, quindi molto lineari a tratti in realtà man mano che quest'affare sale che questa corrente sale un po' la bicondia aumenta.

È la stessa cosa anche qui, man mano che la corrente scende un po' la V di breakdown mi aumenta. Va bene, però un poco. Ok, ci siete domande.

Professore, a me non è chiara la la questione quando ha sostituito le batterie, cioè ha messo a posto il tiro della batteria e allora io sto praticamente utilizzando.

Beh allora sulla prima batteria non dovrebbe avere un problema particolare perché è proprio quello che abbiamo fatto a lezione, no? Il modello, quello CVD OK OK ora questa batteria perché così come metto questa batteria che descrive sostanzialmente questo ramo di curva.

Va bene, cioè qui ho un circuito aperto, in questo tratto va bene.

Dopodiché quando si alza e ho la curva esponenziale sto dicendo metto una batteria perché metto una batteria?

Perché nel nel mio piano tensione corrente quello che vedevate è elettrotecnica? No, quando io ho una roba di questo genere.

Questa è tensione fissa qualunque sia la corrente e questo è un generatore di tensione costante.

Ok ecco perché metto la batteria da 0 7 volt va bene.

Poi chiaramente questo non mi prosegue per tutto l'asse ma ce l'ho solo per correnti positive e quindi devo vincolarlo a dire OK però solo quando le correnti positive bene e quindi devo avere una condizione OK.

Dall'altro lato io che cosa ho?

Ho una curva che sto descrivendo in questa maniera perché è l'effetto del dello zener. Va bene?

Lo zener mi dà una corrente che diciamo va nella direzione negativa.

Quando una tensione negativa molto alta al di là di un certo valore è lo zero, quindi è descritto nel nel piano corrente tensione è descritto in questa maniera OKE quindi questo qua cos'è al solito come questo si trovava a 0 7 questo si trova almeno 5 volte.

Va bene quando questa corrente è una corrente però negativa e quindi qua avrò una i.

Minore di zero chiaro.

Ora la corrente ha sempre la sto prendendo sempre con lo stesso verso, quindi questa e questa la tensione qui è 0 7 positiva da questo lato qui per fare la tensione negativa sto invertendo questo e lo sto mettendo da questo lato.

In alternativa potevo benissimo mettergli anche una cosa di questo genere e mettere -5 qua era la stessa cosa.

Non cambiava nulla. Va bene?

Cioè o inverto il generatore e gli do un valore 5 volte, oppure lascio il generatore così e gli do un valore, -5 è uguale. Ok, la corrente la sto mantenendo nella stessa direzione e quindi la condizione mi si mantiene sempre i minori di zero OK, è chiaro.

In questo momento io non ho studiato il modello, il diodo Zen, ma sarà qualcosa di simile.

Va bene quindi così come un pezzo di curva fatto in questa maniera lo descrivo da un generatore costante pari a 0 7 volte un pezzo di curva.

Fatto così per me è un generatore costante pari A -5. OK, mi cambia la condizione, in un caso ce l'ho con correnti positive e nell'altro concorrenti negative.

OK professore, ma dunque avremo tre alla n Stati in questo caso?

Cioè nel senso perché dovendo il numero di diodi e ogni volta che io devo devo capire com'è un più o meno la corrente con questo modello e come dire come più o meno la tensione del del Diodo, devo fare tutti e tre i casi per ognuno dei diodi?

Io dove specificato come zenere in teoria sì. Ah OK vabbè però non si può, cioè non si bagni prima di piovere no?

Cioè va bene, stia, stia sereno, non gliele faccio fare a ste cose, OK?

Cioè ad un certo punto poi uno si mette al simulatore e vede un pochettino che cosa? Cosa sta succedendo va bene.

Quindi questo è quello che descrive la regione uno, questo qua è quello che descrive la regione due, e questo qua è quello che descrive la regione tre, va bene, OK, va bene, andiamo avanti con è, è chiaro, questo esempio si è riusciti a farlo.

La parte dei commenti inutile che ve la copiate, però la insomma la la la lascio qua vabbè qua poi c'erano applicate anche delle cose tipo AC uno sinuso cosa succedeva con una sinusoide eccetera se li volete provare potete dargli, potete dargli un'occhiata.

Bene però sostanzialmente ci si andava a muovere dunque zero con 5 volti ampiezza.

Vuol dire che mi stavo muovendo da questo punto fino a 5 volte che e quindi di fatto mi andavo a prendere solo le semi onde positive con una certa pendenza.

Ma insomma lascia un po' il tempo che trovo a questo livello di cose. Va bene.

Andiamo a vedere qualche altra cosa, forse un po' più interessante allora, sempre nei circuiti a Dio di.

Avevamo visto dunque l'analisi di questi circuiti qua e c'era questo che potevamo fare.

Che era un circuito che ci aveva fatto un po' penare per per l'analisi no, perché avevamo visto. Beh, qua può essere, in teoria c'ho tostati, andiamo a vedere com'è e così via.

E allora proviamo a disegnarcelo.

E a, vedere cosa mi dà Spice come come simulatore OK, dunque qui possiamo il disegno può essere.

Vediamo se riusciamo a copiare questo foglio, la copia bellissimo, allora il mio circuito potrebbe essere.

Una roba di questo tipo, quindi questo possiamo chiamarlo ad esempio V2V1EV3 OK, e quindi la mia, il mio modellino potrebbe essere una roba di questo genere allora?

Circuito circuito a.

Come lo facciamo?

Ok dunque di uno mettiamo possiamo mettere i nodi.

Quindi come nomi ai nodi ci possiamo.

Vabbè, qua già c'è ABC.

Qui possiamo mettere d anzi no, no, mettiamo lì i numerici, no 123, anzi uno è lì, va bene due qua tre qua 4, 5 e sei.

Va bene dunque V uno tra uno e zero V 10 volt V due.

Tra due qua tra 2 0 d 20-20 volt EV tre tra tre e zero D -10 volt OK, poi abbiamo R due R uno tra uno e 5 d 10 K R due.

Tradueequattrodieci. kr tre tra sei e tre D 10 KE poi io il D uno tra il nodo 5 e il nodo quattro attenzione qua non sbagliare con le cose e ci mettiamo il modello my diod OKD23 nodo 5 e sei sempre modello my diod.

ED33I nodi zero e sei sempre my diold OK poi punto model my dial DDS uguale 1-15.

OP dovrebbe funzionare.

Ce lo facciamo vedere le estensioni?

Okay Ran, cos'è che non conosce?

Non mi piace il copia incolla va.

Non ho capito, facciamo così, vabbè.

Lui non vuole questo.

Mi pare strano installare il titolo. OK, vabbè c'era qualche cosa in forma. OK, questo è partito al solito, io ho dato la punto p quindi la mia uscita sarà.

Sarà qui? No?

Sarà nel nel log file ci siete?

Siete riusciti a farlo o KE se vedete questo è il mio punto di lavoro e alla fine.

Mi trovo che il diodo di 3D2D1D1ED2D3ED2 hanno delle correnti nell'ordine 146 per 10 alla -3 quindi sta passando una corrente OK Milliampere 1.46, nell'altro stanno passando 9 e 29 quindi sono circa un milliampere OKE di due invece è spento perché far passare una corrente di 10 alla -12 vuol dire che è spento.

OK le tensioni VD del del diodo, quelli in conduzione diretta in forward sono circa 0707131 e l'altro 07 125 ED due invece correttamente ha una tensione inversa di tre e 92, quindi circa 4 4 volte sostanzialmente perché ha una corrente e appunto negativa.

Ok quindi come vedete.

Mi scusi, lei ha detto che è spento, perché?

Perché alla -12 perché passa una corrente alla -12 che sarebbe tipo Eh OK, no, dico, quindi è come se non bastasse corrente, no?

Quindi è come se fosse circuito aperto.

Eh sì, però non c'è zero perché ovviamente è un'approssimazione sì, però da un punto di vista pratico è zero.

Sì, certo, OK, no dico, mi doveva tornare quello zero?

Da qualche parte dico abbiamo approssimato quello a zero.

Chiaro, chiaro, chiaro.

Cioè io sono in una scala, se lo vado a visualizzare in scala lineare no, lì ho correnti del milliampere che una corrente del è un miliardesimo di volte più piccola questa corrente.

Ok perché da -3 a -12 c'è un fattore 10 alla 10 alla 9. Chiaro?

Quindi per me è zero.

E se andiamo a vedere cosa avevo ottenuto analizzando il mio circuito a Dio di no e dove ottengo più o meno le stesse cose, cioè non mi va da discostare molto, dalla analisi, dall'analisi carta e penna che tutto sommato mi ero andato a fare. No, avevo dove erano qui.

Alla fine questo è ottenevo, questo è il circuito finale, ottenevo uno e 47 nel iodo d'uno e 0 94 nel iodo d tre giusto e andiamo a vedere cosa otteniamo con il nostro, con il nostro Spice che è qua.

Ottengo 0 93, novan 929229 e l'altro uno è 46. Bene.

Quindi torna molto bene con quella che è stata la simulazione. Ok, domande.

Professore, ci stavamo chiedendo relativamente alla questione prima dello zener, ma nel caso avessi la il fenomeno di rottura a cascata come cos?

Cioè come dovrei farlo a scrivere perché prima con lo zener penso sia riferito alla rottura al fenomeno zener e a valanga?

Diciamo cioè si viene chiamato Diodo Zener.

Vi ricordo però un diodo viene chiamato zener semplicemente per il fatto che è costruito per funzionare in quella regione di funzionamento.

Viene chiamato Diodo zener anche un diodo che ha una rottura a valanga, basta che sia fatto per funzionare in quella in quella regione, OK.

Poi il la funzionano più o meno alla stessa maniera, l'unica differenza è solo un comportamento in temperatura, per cui da un punto di vista esterno del modello o circuitale non me ne accorgo OK e da un punto di vista esterno circuitale Spice mi permette di inserire la Breakdown Voltage, un'eventuale resistenza serie.

E immagino che ci sia anche la possibilità di inserire un coefficiente di temperatura con cui varia questa Breakdown voltage. Ok, se il coefficiente di temperatura poi è positivo, avrò un tipo di sto descrivendo il la, la, la la valanga.

Se il coefficiente di temperatura è negativo, sto descrivendo lo Zen. Ok, OK, chiaro.

E diciamo OO Viceversa.

Ora me lo sto ricordando.

Però il concetto è questo, va bene?

Cioè questi sono modelli e sono modelli circuitali matematici che prescindono un po' da quello che può essere il funzionamento fisico del dispositivo. Ok, io poi trovo poi cosa, cosa andrò a fare?

Chi va a fare?

Chi lavora sui dispositivi elettronici è spesso anche chi va a fornire i modelli circuitali di simulazione circuitale al progettista dei circuiti. Va bene, quindi sarà lui che si occupa come scrivere il modello di modo che torni con le misure sperimentali.

OK, io quando costruisco un diodo, poi faccio tutta una batteria di misure sperimentali in funzione della tensione della corrente, della temperatura, dei tempi di commutazione, dei tempi di transito a piccolo segnale eccetera e man mano costruisco con questi con queste misure che ho ricavato mi vado a trovare dei parametri del modello OK con delle operazioni di FITTING va bene?

A me circuitista, cioè se io poi lavoro con i circuiti, nel senso che io assemblo dispositivi per fare dei circuiti, quindi prendi mattoni per fare la casa.

Sostanzialmente è questo, ma poco mi interessa di cosa, di qual è la fisica del dispositivo che sta sotto il dispositivo che a me interessa il modello matematico.

Ok, per me la realtà in quel momento è il simulatore. Va bene.

Poi quando vado a fare le misure sperimentali nelle misure sperimentali mi aspetto di trovare le stesse cose che ho ottenuto in simulazione.

Ovviamente devo già sapere che il circuito reale ha delle deviazioni.

Statistiche rispetto al modello di simulazione che è un modello fisso.

Va bene, chiaro? Ok OK, va bene. Oh, a questo punto quello che volevo fare con voi era andare su qualcosa di un po' più interessante e vediamo i circuiti Rettificanti no, visto che abbiamo fatto questa.

Questa cosa quindi ieri abbiamo visto questi circuiti qua.

Per farlo questo qua possiamo anche pensare di utilizzare il MODELLINO del Diodo, quello l'uno n anche il primo questo 117 riuscite ad averlo? Aspettate, magari ve Lo Passo.

In chat, se non avete a disposizione OK, è questo qua.

E allora quello che voglio andare a provare a fare è una cosa di questo genere, dunque.

Noi immaginiamo di avere di partire, partiamo direttamente con un secondario di un trasformatore, OK?

Quindi per me avrò una roba di questo tipo, una sinusoide che descrive l'uscita del secondario di un trasformatore.

Questa sinusoide sarà ad esempio facciamo 12 volt OK per il seno.

Di OMEGA T bene questa la voglio raddrizzare e quindi qua andrò a mettere il mio diodo di con uno.

Questa qua sarà la mia attenzione di conin e questa tensione la vado a buttare su un carico, un carico che possiamo immaginare di 108 OK.

Quindi andiamo a vedere come questo diodo intanto va a raddrizzare la tensione. OK, questa tensione cosa mi aspetto di trovare su questo carico di 100 ohm?

Su questo carico di 100 ohm io so che dovrò trovare se questa è la mia sinusoide bene di 12 volt.

Io dovrò trovare solo le semi onde positive e in particolare dovrò trovare una roba di questo tipo.

In questo caso, professore, niente ripple, perché non ci sta il capacitore no, il condensatore lo aggiungiamo dopo menzioniamo dopo in funzione del ripple.

Così vediamo anche un'equazione di progetto. Va bene?

Quindi questo per me sarà il nodo uno, questo sarà il nodo due e il MODELLINO del diodo può essere benissimo quel d'uno n qual era. 1N40014001, okay, quindi ci mettiamo in una condizione abbastanza reale, allora vediamo qua con Spice, quindi per me qui facciamo sei VAS? 0 tre.

Cir circuito raddrizzatore e quindi abbiamo una bin la bin sarà tra nodo uno e nodo zero. Possiamo mettere?

Possiamo mettere zero volte, ma questo qua poco importa, l'importante è che poi descriviamo con una sinusoide e la sinusoide deve essere zero volt. Poi abbiamo l'ampiezza, 12 volt e dopodiché la frequenza.

Il ricordo che la frequenza è 50 Hz perché è quella imposta dalla rete.

Ok poi abbiamo diodo uno tra il nodo uno e il nodo due e questo qua il modello sarà D1N4001.

La resistenza RL resistenza di carico tra 2 0 e i 100 ohm e poi il modello del diodo, modello del diodo che era qua, anzi vado a prendere direttamente dal file.

Che avevo qui okay?

Facciamo un po' di pulizia o KOK e dopodiché devo dare.

Voglio andare a vedere un'analisi in transitorio.

Va bene quindi quello che voglio vedere è un'analisi almeno di 2 5 periodi di sinusoide va bene quindi quanti che finestra temporale dovrei utilizzare per vedere 5 periodi di sinusoide 100 millisecondi 100 millisecondi va bene che ho una sinusoide è 20 millisecondi quindi posso fare punto? Tram 100 Milli.

Okay, ci siete?

Allora lancio la simulazione, questa sarà la mia finestra, è quello che devo andare a visualizzare.

Ricordatevi, quando fate un'analisi in transitorio, visualizzate sempre l'ingresso insieme all'uscita.

Ovviamente quindi questo sarà il vostro ingresso e questa sarà la vostra uscita, che come vedete è.

La vostra tensione Raddrizzata OK, la differenza.

Diciamo che avete allora non avete proprio uno shift.

Perché non avete uno shift di questa forma d'onda?

Perché ovviamente io ho assunto che il Diodo abbia una tensione costante.

Però in realtà la tensione che state applicando una tensione comunque crescente, quando voi avete tensione zero ai capi del una tensione una corrente poco sopra lo zero ai capi del Diodo non è che avete immediatamente 0 7 avete qualcosa che vi varia esponenzialmente per cui però tutto sommato se vedete non ho una grossa differenza Eh rispetto a quello che è la parte reale.

A questo punto devo applicare un condensatore?

Ok, allora supponiamo di volere sì, ma quindi questo modello di in è il modello CVD? No, no, io questo è quello.

Questo è un modello reale, questa è la descrizione di un modello reale. Ok, ma dico è più simile al CVD perché io vedo che c'abbiamo quel cioè non è 12 volte, è tipo 11 e qualcosa quella lì che ci passa.

Beh questo è un modello reale.

Attenzione però è ovvio, si è ovvio che il CVD come vi dicevo, approssima molto bene comunque questo tipo di di descrizione, cioè se io vado a mettere qui allora possiamo fare 111 diciamo esperimento, mettiamo due commenti qua che giusto per capire, riscriviamoci la punto model no con un modello.

Anche più semplice. Ok, uno è -15, poi quello che usavo prima non è che cambia molto. Ok, ci siamo.

Quindi come vedete la io posso avere dei modelli molto, molto complessi.

Nel nella iscrizione ma è il simulatore che se li valuta a me un modello CVD va più che bene OK se io vado a valutare la differenza tra V1EV2 ad esempio mi metto o faccio uno zoom OK qui e mi metto V 1 1 cursore.

EV due vediamo l'altro cursore, OKE me li vado a piazzare in questo modo ad esempio 25 ml vediamo lo prende così, aspetta vediamo, finto OK, vado a piazzare più o meno intorno al massimo OK tutte e due.

La differenza di queste due tensioni?

Differenza verticale? No, qua c'è qualche cosa che non va, no differenza verticale però aspetta, sono V due V due allora uno devo mettere AV1OK, quindi questa vede la tensione V due, questa vede la tensione V uno. Ok, la differenza verticale è 820 millivolt va bene.

Quindi io sto avendo una caduta massima nel diodo di circa 820 millivolt Ok Ah ma come non era 0 6? Sì io posso mettere 0 6, posso mettere anche 0 7 forse un po' più corretto poi magari arrivo a 0 8 ma non c'è tutta questa grande differenza quando lavora 12 volt OK, tenete presente anche che questo dispositivo.

Ha anche una RS, una resistenza seria e scritta che c'è, che esiste, e questa fa un po' di caduta, soprattutto se sono correnti comunque non basse. Va bene? OK, allora quello che voglio fare con voi adesso è dimensionare il condensatore.

Che condensatore devo andare a mettere secondo voi?

Per avere l'un percento di ripple.

Quindi io ho una tensione che è circa massima 11 volt OK questo vuol dire che perché la la leggo qua no è V due vedete qua 11 facciamo anche 12 volt.

Avere l'un percento di ripple vuol dire che il mio ripple, cioè l'oscillazione tra il massimo e il minimo di questa di questa curva, deve essere inferiore a 120 millivolt. OK, riuscite a calcolare il condensatore?

Dai vi lascio da soli 5 minuti, fate sto conto e ci buttate lì in parallelo un bel condensatore.

Ci vediamo fra un po'.

Professore, l'avete fatto? Sì, ma ha detto l'un percento di ripple perché è così.

Era una capacità mostruosa quanto 220 millifaranto.

A me è venuto 20 Milli però ho sbagliato 1 0.

Però l'esempio professore io ho fatto 20 millivolt poi l'ho provato sul su Spice e la differenza tra praticamente praticamente il ripple è 292 millivolt allora l'equazione quindi voi avete preso dove siamo il circuito Dio di.

Ta ta, dunque l'equazione di progetto, come abbiamo visto ieri del ripple è questa qua o K quindi il videl ripple è.

DP meno bion quindi se faccio V ripple diviso VP Meno Bion già direttamente ho la la percentuale e avete t Fratto RC okay quindi abbiamo dove siamo qua allora V di ripple diviso V in.

Menovoneuguale.at Fratto RC OK, questo è sostanzialmente il vostro errore percentuale OK, che deve essere un centesimo. Va bene, scusate, questo qua è vin non è vin è VP perché quella di picco ok quindi proprio chiamiamola così, OK?

Dunque questo qua vi dice che la vostra c deve essere t fratto R per un centesimo OKE, quindi questo qua deve essere i vostri 20 milli secondi fratto R sono 100 ohm diviso un centesimo.

Va bene e quindi sono 20 millifarat, OK, questo resta il valore di capacità.

Va bene, quindi qua ci vanno 20 millifat Eh, io ve l'ho detto che era grosso, siamo qua. Serve andare a sostituire? C, chiamiamolo uno.

Due e 0 20 Milli e quello che ottenete è questo. Ok professore, mi scusi, non sono arrivato a scrivere la simulazione di questo circuito raddrizzatore e l'ha mandata da qualche parte per caso? No, diciamo la la la può copiare se vuole.

Va bene, grazie.

Il punto model l'ho mandato in chat, va bene allora di questo devo andare a vedere il il Ripple, come faccio a vederlo? Allora?

La prima cosa che devo fare è chiaramente avere uno zoom che è della della forma donna.

Il problema ce l'ho essenzialmente qua e.

E il ripple è proprio questa questa differenza.

Quindi mi posso mettere sulla V due e mi metto qui nel punto di massimo che il grosso modo è qua e poi con un'altro cursore mi metto magari qui dove c'ho il punto di minimo OK?

E la differenza il Delta sono circa -150 millivolt sono parenti con il 120 va bene OK?

Ci siete domande? Oh, chiaramente, come vedete, quando fate un progetto, voi avete delle equazioni di progetto che sono estremamente semplificate.

Attenzione, le applicate e ottenete un valore di progettazione giusto della vostra capacità che è ventimilli farad.

Questo 20 millifarad vi da alla fine vi sta dando alla fine un ripple che è di 150 millivolt mi sembra ottenete tutti più o meno questo valore giusto?

Questo risultato l'avete simulato si professore, alla fine quando ho detto quel colore di 150 cioè di due di 250 era perché prendevo non proprio.

Diciamo le punte delle le creste del del ripo, quindi diciamo spostando un poco già cambia tantissimo il milione.

Mi preoccupo perché se prendo qualcos'altro, cioè da da dove lo sto prendendo? No, io ho fatto il da B due, ho preso II cursori, solo che non li ho messi, praticamente quello sotto l'ho messo più più giù, cioè non so come spiegarlo.

E non lo so perché più giù non ci può andare, cioè non non ci va più eh più giù di tutti, cioè deve rendere il punto più alto e il punto più basso che si trovano qui, perché qua dove si alzano dal punto minimo al punto massimo, OK, cioè deve essere in questo punto esattamente viene 285 però scritto identico, cioè non so come posso venire a 285.

Me lo fa vedere il circuito, mi condivido, lo schermo sì, OK.

Strano Eh sì, questo qui è il primo periodo, vero Rocco, Ah no se ha preso il primo periodo no devo andare a reggere Ah Ok ecco perché no, giusto ok, primo, magari più esatto, più a Reggina va bene, un po' più addirittura più avanti.

Il ripple è di un poco meno di 100 Milli volte.

Ah va beh, quindi ci siamo, va bene, mi serve, vorrei prendere questi qua, va bene, va bene, sì, sì, sì, giustamente pensavo già fosse al secondo e che in realtà non era il prima e il secondo però no, allora se noi vogliamo vedere effettivamente cosa succede, possiamo fare la diciamo in maniera un po' più precisa, vogliamo essere sicuri di metterci a regime, possiamo mettere qua il la punto tram a quattro parametri, mettiamo un millisecondo come tempo di step, 100 millisecondi.

No, facciamo ad esempio 200 millisecondi come tempo finale, gli diciamo di scartare i primi 100 millisecondi. Ok, così siamo sicuri che siamo a regime. Sì, scusi, però non stiamo vedendo più la condivisione, perché? Ha ragione, devo condividere? Ok, state venendo qua?

Sì, sì.

Ok allora faccio questo run.

A questo punto io ho sempre una simulazione da zero a 100 millisecondi però lui ha ne ha simulati 200 e i primi 100 li ha scartati OK e a questo punto io mi trovo mi dovrei trovare a questo punto dovrei veramente essere nelle specifiche?

E sì, addirittura 100 Milli. Va bene, ci siamo, OK, ci siamo, va bene, OK, se foste andate andati fuori dalle specifiche, ovviamente l'equazione di progetto a cosa serve?

L'equazione di progetto diventa importante perché vi dice.

Quali sono le leve su cui dovete agire per fare in modo che il circuito vada in una certa direzione? No, il discorso che vi stavo facendo prima, cioè può capitare benissimo di avere degli errori.

In questo caso abbiamo un errore perché noi ci aspettavamo circa era stato progettato per l'un percento, quindi partivamo da 11 volt e cocci.

Dovevo avere quindi l'un per 100, sono circa 110, l'errore qua addirittura 101. Ok, il che mi va bene, è meglio perché è più piccolo. Sì, siamo intorno ai 101, quindi sono circa 10 millivolt in meno.

Però chiaramente anche in questo caso non mi torna esattamente con con la mia equazione di progetto OK.

Allora qua va bene perché sono in una situazione dove sono oltre le specifiche, ma potrei avere avuto una situazione dove ero non oltre le specifiche ma fuori dalle specifiche. OK anche di poco.

In quel caso è obbligatorio rientrare dentro le specifiche che sono imposte dal sistema o dal committente.

OKE, quindi devo ovviare al problema, come farlo?

E in questo caso l'equazione di progetto mi dà un'indicazione, se io voglio ridurre il Ripple devo aumentare la capacità, quindi bastava aumentare di un poco la capacità e risolvere il mio problema.

OK professore, mi scusi, i primi due parametri del punto del comando di di tram ti tram?

Potrebbe ricordare che cosa rappresentasse io posso dare 1 1 comando.

Tran diciamo in due modi, o una versione short che è quella di LT Spice. Tran tempo finale OK, che è quella che abbiamo usato prima, va bene, oppure una versione più lunga dove posso dare fino a quattro parametri e sono dunque il.

Tran e c'è un t step che in realtà non serve a nulla se non a fare dei grafici eccetera, ma era un comando vecchio che si utilizzava senza solo solo per la stampa.

Del Tabellare OK è un t sep di stampa tabellare dove lui mi stampa ogni tot intervalli di tempo i valori di una forma d'onda.

Poi avete il T Stop tempo finale della Sinusoide ed è questo che voi potete utilizzare quando usate quando avete un punto tram T stop stop. Vabbè va.

Tram T STOP.

Questa è la versione solo LT Spies la versione short poi avete potete aggiungere ulteriormente un t start.

Ok, che è quello che ho aggiunto io e questo dice parti la simulazione a partire da questo t Stuff. Però attenzione, lui deve simulare sempre da zero OK, quindi è semplicemente un modo per dirgli OK, se c'è un transitorio buttalo va bene.

E poi avete eventualmente un Max step, OK, è fatta in questa maniera sostanzialmente.

Cioè, se utilizzate un solo parametro, LT Spice lo interpreta correttamente solo col T STOP.

Se utilizzate la versione Spice compatibile con altre versioni di Spice, allora è obbligatorio mettere un t step.

È obbligatorio mettere un t STOP e gli altri vanno a seguire.

È ovvio che se volete indicare un t START va bene, dovete necessariamente utilizzare questa seconda.

Espressione quindi se volete dire scarta il transitorio e quindi dovete descriverlo in questa maniera OKOK quindi praticamente io qua gli ho detto che vabbè ti step, è un millisecondo, ti stop, è il periodo gli ho detto fino a 200 millisecondi.

Però i primi 100 milli me li butta perché lui sta facendo una simulazione in questa maniera da zero perché parte sempre da zero fino a un t START che è 100.

Millisecondi e si ferma a un ti stop che è di 200 millisecondi. Ok, però quello che mi fa visualizzare è 0 100 millisecondi, cioè solo questo questo l'ha simulato ma l'ha buttato. Ok, chiaro, perfetto.

E infatti non ho più il transitorio, va bene? Ok?

Professore, domanda tra virgolette ******* quando lei si è andato a calcolare il la capacità, lei ha preso una parte di frazione, cioè una parte di formula e ha detto, questo vale un centesimo, perché quello lì è il ripple in percentuale, giusto?

Cioè quella frazione lì, frazione fratto sottrazione, cioè VR fratto sottrazione, è un è direttamente ripple in percentuale.

Lei non ha sostituito i valori, no?

Quello è il è proprio è la definizione di ripple in percentuale, perché il ripple, quindi il il Delta che io devo avere diviso il picco massimo che però è VP Meno V on, sì sì esatto, OK, perfetto era giusto per capire perché non mi spiegavo ho detto ma da dove li hai presi i valori? Poi ho detto Ah, ma ha sostituito direttamente, OK, quello è l'errore, proprio il ripple esatto, cioè praticamente lì non abbiamo mai bisogno effettivamente di andarci a mettere i valori. La formula è strabanale, esatto.

Che poi allora però se uno non la vede poi da un punto di vista pratico gli sembra chissà che va bene, no?

Perché io pensavo all'inizio mi cerco VP, mi cerco veon, poi ho detto Ma chi non lo fa fare tanto vale no? Cioè già già ce l'ho così, esatto, esatto giusto va bene OK, poi abbiamo vediamo qui, vi volevo far vedere qualcos'altro.

Ed erano ad esempio le correnti, no?

Vi ricordate quando abbiamo parlato di ciò che abbiamo qui?

Il problema delle correnti correnti, corrente iniziale, corrente di picco ripetitiva, corrente di picco non ripetitiva.

Quindi questo grafico qua.

Allora per vedere questo voglio farvi visualizzare la corrente che scorre nel dietro. Però a questo punto dobbiamo, siccome ci serve la corrente iniziale, anche ripristiniamola. TRAN.

Considerando anche il valore iniziale quindi punto tram di 100 Milli OK quindi sarà questa e in questo grafico io voglio andare a inserire la corrente nel Diodo.

Eccola qua ci siete?

Se volete qua possiamo anche.

Aggiungere un pannello plot e su questo pannello posso andare a spostare la corrente, però basta semplicemente trascinarla. OK, cosa leggiamo qua e qua?

Leggiamo quello che vi ho detto prima, dove abbiamo ovviamente assunto e in maniera molto approssimata se volete no la nostra corrente.

Come? Con una forma d'onda triangolare.

Così in realtà non è.

Però vediamo quanto ci discostiamo dalla dalla trattazione teorica. Ok, qui voi avete una corrente, diciamo iniziale che è di circa 60 ampere e poi una corrente di picco ripetitiva che possiamo vederla sull'ultimo periodo, così siamo un po' più precisi di circa tre ampere.

Ok, quindi avete 60 con tre OK.

Andiamo a vedere se da qualche equazione di progetto riusciamo a riscontrare questi questi valori. Ok, allora qui avete voi un Delta t andiamo a vedere qui la corrente di picco era questa OK, quella ripetitiva.

Quindi voi avete una corrente IDC che è circa quei 10 volt qua potete lavorare allora quindi avete IPIDC fratto due t su Delta T quindi?

Allora corrente di picco è IDC2T fratto il vostro Delta TE il vostro Delta t era dov'era era qua ed è uno su Omega radice di due VR su VP OK.

Ci siete allora anche qua approssimiamo un po' uno su Omega, Omega e due p greca F.

Quindi qui avete due p greca ed F qui potete avere potete scriverlo t radice, due VR su VPVR su VP.

Grosso modo è un centesimo.

OK, non mi faccio altri calcoli aggiuntivi, quindi questo qua grosso modo siete sui 20 millisecondi, OK Fratto 6.28 per 10, ci siete?

Allora se io voglio vabbè, posso anche non calcolarmi in effetti, perché poi se lo metto quasi a semplificare la corrente di picco quindi sarà la IDC, la IDC è grossomodo VP fratto R va bene per e qua avete due t fratto il mio Delta t, il Delta T abbiamo detto che è T.

E poi qua avete un'altro due p greca e qua avete per 10 OK quindi TET si possono semplificare.

VP su R sono circa facciamo 10 volte tanto, mi interessa un ordine di grandezza 10 volt su 100 e qui avete qua.

Però per sei e 28 4 per 6,28 okay, per 10 è giusto, è quattro per tre e 14 scusate quattro per. 3, 14 vabbè quindi sono sei e 28 circa circa 12 e ora vediamo cosa viene dunque ah no c'è ancora un per 10 OK?

Quindi questo siamo, vabbè 1010100 vabbè questo qua fa circa 12.

Mi aspetterei una corrente di picco ripetitive di 12 ampere, sono tre.

Vabbè evidentemente c'è un Delta T che è più grande rispetto a quello che sto stimando io perché io lo sto stimando di Ah no, qua là c'è 1 2.

Okay faccio in due, vabbè va facciamoci sto conto, quindi questo qua sono due non è sei e 28 infatti era più grande quindi sono 20 millisecondi no?

Dunque 6. 28 allora due su radice di 102 su 100 sono 100, 0,14 OK sono 20 oh.

Va bene quindi questo qua sono 350 e -6 e -3. OK, questi qua sono 450 micro secondi.

OK, va bene a questo punto qua, facciamolo, facciamolo. Giusto.

Quindi qui abbiamo VP, Fratto RE, qui abbiamo due per 20, Milly, Fratto, 0. 45, Milly, OK, quindi sono VP.

Abbiamo detto facciamo vabbè dai 12, 100.

Per 20 sono 40 0.45 allora 12 100/40. 45 diviso per vabbè sono circa 10.

Una decina di Android va bene, io ottengo tre.

È giusto sto coso? Sì, più o meno. Vabbè, vabbè, io tengo tre e ovviamente anche lì si tratta di un ordine di grandezza.

Tre non è proprio 10, ma teniamo conto che io ho ipotizzato una forma d'onda completamente triangolare, OK in un periodo di tempo estremamente ristretto.

Bene che doveva essere tipo 0 45 millisecondi, qua evidentemente è un po' un tempo che è un po' maggiore, OK, e infatti siete uno e 34 millisecondi, quindi considerate che è la carica che dovete trasferire.

Quindi vuol dire che dovete trasferire la corrente.

Deve essere alta 10 ampere se quella finestra temporale in cui avete la vostra corrente è di circa mezzo millisecondo.

Se la finestra temporale però si estende ed è circa un millisecondo e mezzo, la carica che dovete andare a trasferire, quindi è tre volte più grande.

La finestra temporale.

A parità di cariche che dovete trasferire la il picco della corrente massima deve essere minore.

E di fatti sono tre, con 10 va bene, quindi anche qui le equazioni più o meno tornano.

Però abbiamo esagerato con la semplificazione del modello. OK, quindi devo sapere che lavoro in maniera conservativa.

Cioè se io trovo un valore dall'equazione di 10 ampere va bene, mi vado a prendere un dietro di 10 ampere, ma sono sicuro.

Che i tre ampere riesce a reggerli tranquillamente. Ok professore, infatti ad esempio io notavo che nel modello che abbiamo fatto noi, noi prendevamo un triangolo rettangolo in poche parole quindi esatto, infatti qui c'è c'è anche un margine anche a sinistra di di far trasferire carica quindi.

Cioè quello che è sicuro è che l'integrale che è sotteso a questa curva è esattamente la carica che si sta trasferendo.

La carica che si sta trasferendo più o meno, anzi in maniera molto precisa, sarà VPOVP meno Beyond, se volete, fratto R, che è la corrente più o meno continua, che sta andando nella resistenza e diviso il tempo, che sono i 20 millisecondi.

Ok, cioè questa equazione è estremamente precisa.

Bene quindi la carica che sta andando che sta uscendo dal condensatore OK, e sarebbe la IDC fratto il tempo T bene, quindi più o meno è VP fratto R per uno sul tempo T OK più o meno è questa qua.

Su questo avete un grande margine di precisioneperchevpovpmenovonsiamosiamoli. at.

Se gli levate il piccolo Delta t anche lì siamo lì.

Non è che state commettendo un grosso errore? Va bene.

Poi però sul Delta t State commettendo un grosso errore, perché voi lo valutate.

Approssimando questo questo andamento triangolare per la corrente OK?

E quindi vi state trovando un Delta T che è fatto in un certo modo?

Che e di conseguenza avete il picco che è fatto in un'altro modo e questo integrale ovviamente deve essere uguale a questa carica. Ok, quello che vi state trovando cos'è è una roba di questo tipo, dove grosso modo questo è 1 3 Delta TE questo qua.

Se questo qua è il vostro picco di corrente che calcolate qua deve essere IP fratto tre e quindi mi torna.

Io avevo valutato che questo era 0 45 carta e penna e quindi questo qua doveva essere circa 10 qua in realtà da una misura grossolana mi torna uno e 5 Milli 0 45 Milli ovviamente quindi tre volte e questo qua è circa tre. Okay, ci siete?

Sì, sì.

Quindi errore maggiore in Delta T perché abbiamo visto un triangolo piccolo.

Cioè avete degli errori in Delta T?

Va bene, mi mi danno delle stime, OK?

Cioè ricordiamoci sempre che avete dei modelli molto semplificati e io voglio utilizzare dei modelli molto semplificati per descrivere in maniera immediata una realtà complessa, OK?

Perché questi modelli mi devono andare, mi devono dare una direzione su cui lavorare. Va bene, poi vado al simulatore e avendo già un'idea di cosa deve succedere, io controllo il simulatore. OK, mi trovo tre ampère bene, posso rilassare le specifiche del mio diodo? OK, lo faccio in simulazione.

Poi vi posso chiedere perché mi trovo tre ampere e ne calcolavo 10 e allora vado a vedere ah guarda, il Delta T è più grande, va bene, ci sta, è compatibile? OK, domande, ci siete?

Va bene, vi invito a vedere, diciamo già siamo un po' fuori, vi invito a vedere, se riuscite a valutarlo, la corrispondenza tra il picco della prima corrente, che è di 60 ampere, e la l'equazione che poi viene viene dopo qui quindi dovrebbe essere più o meno quello torna, vero? Va bene, OK, quindi almeno perché qua non non non avete l'errore sul Delta t, che magari è più critico.

OKEE andate a verificare anche gli altri parametri tipo se questo piv, cioè la tensione che avete ai capi del diodo, questa la potete andare a vedere facendo graficare.

Il diodo si trova tra uno e due, quindi V uno Meno V due o se volete V 1, 2 ed è questa qua bene quindi qua se vedete avete la tensione positiva e qua la tensione inversa del.

Il vostro dispositivo diodo che nel valore minimo è 22 volt va bene e quindi è proprio circa il -2 VPOK vabbè poi Power Dissipation eccetera o potete verificare se una volta che avete questo circuito.

Andate a verificare se non se avete dei dubbi o non vi convincono molto gli altri circuiti che abbiamo fatto.

Provate a verificare cosa succede nel rettificatore a mezza semionda per produrre onde negative. Ok, per produrre tensioni negative va bene.

E se riuscite anche in questo qui questo potete farlo.

Se voi mettete generatori controllati li abbiamo fatti.

Spice no mi sembra di no niente vabbè allora poi lo vediamo magari la prossima volta dai cioè potete mettere se volete due sinusoi qua vabbè tanto sono uguali, mettete due sinusoi una così una così e vi simulate che siano uguali e vi simulate l'uscita di questo di quest'affare e vedete cosa succede con la doppia semiaonda va bene OK?

Se non ci sono domande, io ho concluso e sperando di sopravvivere al al temporale ci vediamo lunedì, no, martedì no, martedì c'ho voi, martedì ho voi. Va bene, OK?
