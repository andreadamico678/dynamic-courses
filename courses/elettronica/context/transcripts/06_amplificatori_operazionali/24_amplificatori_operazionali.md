# 24 Amplificatori operazionali-it-IT

Va bene, state tranquilli, da casa non ve lo chiederò mai di attivare la telecamera.

Vi voglio vedere allora dove dove eravamo arrivati qua all'edge triggered the flip flop.

Ovviamente se cercate di montare una roba di questo genere con con Spice suicidio cioè non funziona manco proprio, nel senso che no, questo magari sì, diciamo.

Se cercate di montare una cosa dov'è qua, ecco questo professore, si può condividere lo schermo?

Non l'ho condiviso ancora. Ah ecco, mancava qua. Grazie sì.

Senti il mio faccione, allora se cercate di montare una roba di questo tipo o questa oppure questa qua diciamo che è la versione con le porten end che abbiamo visto.

Poi l'altra volta le porten end EE scusate le porten end e qua le porte nord giusto? Questo qua è quello che abbiamo.

Simulato però come flip flop SR, non c'è il key con la due, con le due retrazioni sì, però aldilà diciamo dei trancistor una roba di questo genere è molto difficile farla stare in piedi per un problema molto semplice che è quello del che vi accennavo.

Prima della Reserund condition, perché nei fatti torniamo a un momento qua, questo flip flop ha un problema di reserround OK, cioè questo nodo torni immediatamente qua dietro, questo nodo torni immediatamente qua dietro.

Quindi per far funzionare bene quest'affare voi gli date un clock molto breve, molto shock, quindi quasi quasi un impulso di modo che.

Questi segnali si trasferiscono qui, va bene, ma non hanno il tempo di ripropagarsi immediatamente all'uscita. Ok.

D'altronde se voi mettete qua uno e uno, lui dovrebbe aver la configurazione tog OK e quindi in teoria dovrebbe fare commutare continuamente, no?

Se non vi date nulla, quindi il tog deve essere veramente molto.

Molto breve, però se è troppo breve non riesce a prenderlo, se è troppo lungo avete il problema dell'aria.

Quindi è un circuito abbastanza credibile nella realtà.

Tipicamente questi affari vengono fatti appunto con la tecnica master slave. OK, quindi si prende per fare un JK master slave, però dovete prendere un SR master slave.

Quindi una roba di questo genere OKE la retroazione va fatta retrozionando questi due bene, quindi sarà questo che torna più indietro e questo ritorna più indietro.

Qua ci saranno due porte, due porte end a due ingressi, le fate a tre ingressi e li mette là dentro. Va bene, va beh, diciamo cos'è il clock no Palace.

Una pulse pulse proprio pulse vi da un'onda quadra ok no se vai PV doppia l in caso era no no PV doppia l dovete farla sì vabbè dove dovete farla molto dovete darvi molti punti quindi non conviene il clock che ho dato entrate pulse e questo e lui vi ripete quella forma d'onda quadra diciamo all'infinito e quindi non non avete problemi va beh questo per dirvi che insomma.

I circuiti funzionano bene in teoria, poi però nella pratica hanno necessità di qualche accorgimenti in più.

Questo funziona un po' meglio, però può capitare che questo Delta T diciamo è molto piccolo e quindi anche in questo caso non riesce a funzionare perché come abbiamo visto l'altra volta, questo circuito si basa sul fatto che in questo Delta t io devo avere un istante dove.

Il segnale in SE in R diventa funzione di JKE delle retroazioni, perché altrimenti questi SR si trovano sempre a zero. Ok, questo avviene se questo Delta t è abbastanza è sufficientemente ampio, OK, ovviamente anche in questo caso non deve essere troppo ampio, perché altrimenti continuate ad avere il problema della RSRAN. Va bene?

Va bene, OK, poi questo l'avevamo visto, eccetera. Ok, ora andiamo sulle strutture un po' più, diciamo consistenti.

Una di queste qua sono i registri, così più registri ha condiviso un registro, è un oggetto che memorizza bit.

Anzi, il registro è un oggetto che memorizza byte, quindi sono più oggetti che memorizzano bit messi, diciamo accorpati tra di loro.

Questi registri possono essere tipicamente si fanno 81632 o 64 bit, quindi dipende un po' dalle dalle dalle dimensioni che abbiamo e ovviamente necessita un flip flop per ogni bit che si intende.

Scrivere o registrare?

Abbiamo diversi tipi di modi di accedere a questi registri, sia in scrittura che in lettura.

Un registro deve essere possibile ovviamente sia scriverlo che leggere, e allora un modo può essere quello di entrare in parallelo, cioè di fare una scrittura in parallelo e similmente di fare una lettura in parallelo.

Ok, cosa comporta questo?

Questo comporta ovviamente una velocità di scrittura o di lettura che è nettamente superiore ad altri tipi di accesso, come quello seriale che vedremo fra poco.

Di contro comporta un numero di connessioni che parla del numero di accessi che sto utilizzando.

Se avete un registro a 32 bit è ovvio che avete bisogno di 32 linee di dati, OK?

Questo può non essere un problema fintanto che il registro comunica con l'interno del vostro processore, perché lì potete portarmi in giro grosso modo, numero di linee che volete può diventare un problema quando dovete uscire all'esterno. Perché?

Perché all'esterno avete un chip, il chip ha un numero di piedini illimitato, OK.

Va bene e quindi dovete cercare di distribuirli in in maniera ottimale.

Un modo per ovviare al all'inconveniente del numero dei piedini può essere quello di avere un registro dove l'accesso è seriale, quindi voi scrivete in serie e leggete ovviamente in serie.

Quindi l'operazione di scrittura richiede la scrittura di un bit nel primo film flop.

Quando scrivete il secondo bit avete uno shift, cioè uno spostamento.

Uno infatti si chiama registri esponimenti.

Anche per questo avete uno spostamento dei vostri del vostro bit nella cella accanto.

Quindi il bit che era memorizzato nella prima cella va nella seconda e il nuovo bit entra nella prima cella e così via.

Quando scrivete il secondo e il terzo voi voi scrivete sempre esatto nel primo bit sì che è l'm SD.

E man mano questi qua si vanno a spostare poi lì.

Dipende dalla Convenzione che volete utilizzare.

Nulla vieta che potete scrivere, cioè questo dovete saperlo voi.

Qual è il ms.de? Qual è l'L SD OK, in maniera simile fate la lettura OK, cioè per la lettura voi fate uscire.

Il bit che si trova sulla destra della vostra struttura e man mano ovviamente questi qua vanno a shiftare. Ok, l'inconveniente? Qual è?

Che quando leggete state distruggendo l'informazione? Va bene, cosa che non avveniva quando facevate una lettura in parallelo. Ok, perché potevate lasciarli immagazzinato e andavate sufficienti a leggere mentre qua distruggete l'informazione.

Quindi voi leggete, dovete già sapere.

Che quella quella roba viene va bene, poi va bene.

All'interno dei microprocessori questi registri permettono di fare operazioni di diverso tipo.

Ovviamente ci sono anche strutture un po' più complicate, roba che fa sommatore eccetera.

Operazioni matematiche, però questa è la base.

Ecco poter memorizzare, poter leggere e gli shift devono tipicamente poi sono possibili sia a destra che a sinistra nei microprocessori.

Vi faccio notare che uno shift a destra equivale diciamo da questo lato equivale anche una divisione per 2 1 shift a sinistra vuol dire inserire anche 1 0 inserendo 1 0 vuol dire una moltiplicazione per due.

Quindi diciamo sono operazioni che si fanno anche abbastanza facilmente.

Comunque se ci limitiamo a questa, a questo tipo di struttura dove abbiamo un certo numero n di flip flop che possiamo scrivere e leggere a seconda degli accessi possiamo identificare dei tipi di registri come parla, dell'input, parla dell'output o anche tipo SERIAL l'input, serial, altus, ossiso, tipo e viso, ovviamente con ovvio significato dei vari tempi OK.

Andiamo a vedere come possiamo farli.

Tipicamente vengono utilizzati flip flop di tipo D OK e questi vengono sincronizzati tramite il glock, cioè il clock è il segnale che abilita la scrittura.

Del del dispositivo. Quindi, se tipicamente per essere più precisi, si dà un rock su uno dei fronti, o fronte di salita o fronte di discesa, in questo caso avete dei Flip trop che lavorano sul fronte di salita. Insomma, è abbastanza relativa la cosa sì.

In questo caso però Ah che c'è scritto niente Eh appunto, parallelo input fare sì questo è un bit perché se fosse stato seriale ora lo vediamo, dovevano comunicare tra cosa dopo questo qua diciamo avete un accesso in ovviamente in parallelo no?

Quindi avete quattro questo in quattro bit, avete quattro linee D3B2B1ED0E ovviamente i le uscite Q sono Q3Q2Q1EQ0 quindi avete.

Anche questi sì, ma non c'è anche un'ulteriore segnale che dice quando vai in lettura e vai in scrittura quando devo rilasciare?

Allora a questo livello il registro non è necessario.

Poi è chiaro che se questi bit di dati condividono la stessa linea, allora linea ho bisogno OK.

Quindi ci sarà diciamo cioè ci deve essere un multiplexer che qui dice se sto se sono iscritto una lettura non c'è problema però superato questo multiplex e io entro da qua oppure esco da qua bene poi ovviamente questi qua magari condivideranno un bust dati e quello stesso bust dati viene usato in maniera più direzionale OKE quindi devo attaccare un bust dati o?

Gli ingressi o di uno d tre o di zero d tre o le uscite Q zero q tre. Va bene, però è uno step successivo, diciamo OK, va bene, questo dovrebbe essere abbastanza chiaro, questo è lo shift register invece fatto in in questa maniera con una struttura fiso OK.

E basta collegare i vari Q con con DE.

Quindi avete un unico ingresso dati e un'unica uscita dati messa messa d quindi quando il clock è attivo voi state scrivendo questo bit di dati sul primo, ma attenzione, all'uscita di questo si trasferisce sul secondo, l'uscita del secondo un terzo e così via.

E contestualmente peraltro sto uscendo.

Bene quindi la lettura o la scrittura di fatto avviene sostanzialmente facendo muovere il clock. Ok, questo è una struttura ovviamente serial input, parallelo output.

Banalmente invece di far uscire solo questo big data, mi prendo questi e faccio che posso comunque leggerli, quindi automaticamente.

Io potrei se ho a disposizione delle linee posso ovviamente andare a leggere direttamente i miei bit e devo vedere invece un po' più complessa e il circuito di scrittura parallela e lettura in serie, OK?

Perché scrittura parallela, lettura in serie?

Vuol dire che devo poter collegare i piedini D va bene o ha un bus dati esterno, quindi di 0D1D3OKO al Q del dispositivo precedente?

Cioè questo mi permette di fare la scrittura sia parallela che sia no, questo mi fa, allora questo è fatto.

Poi anche altre cose, diciamo di più, però questo qua è il modo con cui posso fare l'uscita, la lettura seriale e la scrittura parallela, OK.

Quindi se devo fare scrittura parallela i vari d devono essere collegati a questi DI vari d dei flip flop devono essere collegati al bus dati d zero d tre OK.

Se devo fare la lettura seriale OK e viene fatto in quattro cicli di clock.

Ovviamente i vari ID dei flip flock devono essere collegati al Q precedente.

Allora per fare questo utilizzo una struttura che si chiama Multiplexer che è un affare di questo genere.

Una volta che si indica in questa maniera e a seconda del valore di questo bit di selezione lui fa uscire OAOB all'uscita Y bene, la funzione logica è abbastanza semplice, a per Sel più B per Sel negato va bene, quindi se Sel è uno esce a ovviamente se Sel è zero esce B sì.

Ma quando io effettivamente vado a fare una lettura seriale, considerando che avviene lo shift, non è come se allo stesso momento stessi scrivendo in serie.

Nel senso che quello che al beat prima va al beat dopo, perché c'è lo shift.

Quindi è come quando io scrivo in in seriale appunto. Sì, questo dipende poi da dove vado, da dove vado a collegare questo terminale qui.

Ok, in questo momento questo terminale, se vedi qui al Multiplex dove ogni Q no è collegato al successivo tramite questo, OK, questo è collegato a questo, questo è collegato a questo.

Contestualmente sto prendendo questo QE visto che tanto non mi interessa andare a scrivere in in serie lo sto retracciando qua dentro, quindi questo qua avrà sempre lo stesso dato, però nulla mi vieta di staccare questo mettere qui e fare sì.

Diciamo sto attivando gli ingressi di carico e con shift invece quando?

Quindi quando questo qua è uno vuol dire questo simbolo vuol dire load diciamo indica esatto quando invece zero sto collegando questo DA questo Q?

E così di retrazione questo d ha questo Q, questo scusate questo Q, questo D questo Q questo è d va bene viene fatto in in questa.

Poi chiaramente questi sono schemi di principio eccetera, ma come avete visto a seconda dell'utilizzo può può essere sono circuiti che sono facilmente modificati.

Va bene, l'importante è che uno capito come è possibile farlo, poi può adattare o customizzare questi circuiti al al proprio utilizzo.

Va bene se io ho necessità in questo circuito, come ha detto il vostro collega di fare anche un ingresso di tipo seriale, stacco questo e lo vado ad attaccare.

Chiaramente un ingresso seriale va benissimo. OK, è la stessa cosa anche qua, cioè non è che c'è molta differenza.

Tra la configurazione di questo siso o questo sito c'è io potrei avere benissimo un sito e poi leggo semplicemente Q Zero e mi torna il circuito precedente.

Quindi la la distinzione ecco, è piuttosto può può essere o può diventare piuttosto sfumata?

Dipende alla fine dall'utilizzo.

Va bene, ma niente di strano che uno stesso circuito può avere più usi o dei mix di queste configurazioni va bene.

Non dimentichiamo poi che nella realtà ad esempio questi registri consentono sia lo scorrimento da un lato ma anche lo scorrimento dall'altro lato esatto quindi devo devo fare in modo se voglio fare lo scorrimento anche dall'altro lato, magari mi servono degli altri multiplex che mi permette di fare lo scorrimento alla cioè.

Diventa voglio dire, no, non è non è difficile da da fare o da realizzare.

Tenere presente che è talmente semplice che anche un computer riesce a sintetizzare questa rete semplicemente da una descrizione comportamentale.

Vi ricordo che poi alla fine questi circuiti non li stiamo andando a vedere.

Più per scopo didattico. Poi nella realtà, quando io devo fare un circuito di questo genere esatto, digito semplicemente qual è il comportamento che deve fare?

Il che deve avere il mio circuito e sarà poi il programma di sintesi che mi tira fuori una rete a porte logiche o addirittura una rete a livello transistor va bene e quindi è chiaro che poi sta se io.

Come nella programmazione.

D'altronde se io voglio ottimizzare EO mi trovo dei percorsi critici, più a basso livello andate e più siete efficienti. Va bene.

Io mi ricordo che spesso si programmava.

Io diciamo vengo dalla programmazione dello ZX spectrum che era l'oggettino.

Quello là piccolino lo lo ho un computer, quello che si attaccava alla televisione.

Della della voi non avete idea di cosa stiamo parlando, però è un oggettino simpatico, è un microprocessore molto interessante che era lo 0 80, questo coso di programma in basic più o meno faccio l'emulatore se volete poi ve lo faccio vedere.

Comunque c'è questo 0 80 che è un processore 8 bit anche parecchio potente.

Per per l'epoca funzionava 4 MHz, questo appare e si riusciva a indirizzare 64 K di di RAM.

Comunque si programmava in basic.

Una cosa lentissima no proprio, però se uno voleva poi aveva delle routine, però il basic chiaramente era un linguaggio alto livello quindi permette di fare roba abbastanza complessa, ma se uno voleva cercare di ottimizzare al massimo poi doveva fare delle sacre routine di linguaggio macchina OKO in assemble diciamo così.

Indubbiamente però diciamo era proprio non mi ricordo, c'erano questi editor dove c'era il codice Assemble con il codice macchina anche a fianco in in SL cinema.

Comunque vabbè c'erano queste, però diciamo è l'analogo che c'è oggi, no?

Nel senso che se volete fare qualcosa di molto veloce ma non efficiente in programmazione, magari utilizzate un programma tipo Python o qualcosa molto ad alto livello che sono sostanzialmente linguaggi interpretati. Poi sono veloci perché?

Perché vedete i processori che sono delle bestie.

Però se volete ottimizzare e al al massimo il vostro algoritmo, magari ci possono essere delle piccole parti che conviene fare con i programmini C OK, ecco la stessa cosa qui, anche qua, se volete lasciar fare al sintetizzatore, magari lui realizzerà la funzione che gli avete chiesto, forse in maniera non ottimale. Ok, se avete però bisogno di spingere al massimo la velocità.

Delle del vostro oggetto probabilmente conviene che una roba di questo genere ve la facciate in maniera customizzata OKE, poi dite al circuito OK valle valle a sistemare, tenendo conto che questo pezzo l'ho fatto io ed è questo qui.

Va bene il metodo di di di lavoro è molto simile poi alla fine con quello che si fa nella.

Videogiochi, c'era un video? No, i videogiochi erano tutti fatti in assente, diciamo sui programmatori, con era questo sì, il commor 64 common l'avete perfetto.

Lo spectrum era, diciamo le le il, come dire, l'antagonista del commodore.

Infatti all'epoca c'erano i sinceristi e i commotoristi, io ero i sinceristi.

Poi è arrivato no, vabbè, ma questi erano.

Però questi permettevano anche di essere programmati, no?

Quindi alla fine io non è che ci giocavo però interessante, mi ricordo che all'epoca ci avevo fatto poi quando non lo usavo più, poi alla fine già avevo cominciato a smettere su il PC no e quindi avevo comprato 1 1 amstrad.

No portatile portabile, una strada portabile, che se andate in dipartimento al al quinto piano no girate a destra, vi trovate una teca? Sì, mi troviamo a destra al dietro, qua, qua sopra al 10, no, no qua al 10 là non c'è il quinto piano, stanno al quinto piano.

Attenzione che è pericoloso, questo non c'è.

Però girate a destra, vi trovate una teca di quel, un armadietto eccetera. Benissimo, là dentro c'è una specie di coso grigio lungo così che è proprio questo computer qua, un amstrad che all'epoca si si apriva così, e quindi uno c'aveva, una tastiera piena a 102 tasti che era molto bella. La tastiera, uno schermo a quattro colori finti ovviamente, anzi è qua, dicevo in bianco e nero a quattro colori finti, perché la grafica era strana, era fatto con due pixel così.

Quindi i quattro colori erano tutti e due spenti, era un colore, un colore un pixel a Cesare, un'altro colore l'altro pixel a Cesare era l'altro colore, due pixel a Cesare era il quarto colore, quindi una cosa pazzesca. Grafica CGA, scheda grafica ECGA la cosa interessante di questo affare è che ci aveva integrato un modem da 2400 bout.

Non vi dico le bollette che arrivano a casa però.

Però era divertente perché non c'era Internet, c'erano i Bullet Rimbor System IBDS, quindi uno si andava a collegare, cioè scambio di messaggi, informazioni, robe di questo genere molto carino.

Va bene, due flop, disk da sì, quelli da da da 3, 1 da 03:30, quelli piccoli, quelli piccoli da 03:30.

Le baud sono segnali per secondo tipo bit per secondo OK, però in realtà c'è una leggera differenza tra il baud e il bit, perché il baud è il cambiamento di segnale e non è detto che al cambiamento di segnale corrisponde al cambiamento di bit. Però la velocità sì, ma la connessione era punto punto.

Cioè io mi potevo non entravo in una rete, io mi collegavo con un'altro punto singolarmente.

Allora per potersi collegare c'erano dei computer che erano dei server che facevano da centro stella, bene.

Quindi tutti si collegavano con la linea telefonica a questo.

Chiaramente se io occupavo la linea telefonica e stavo in collegamento con questo qua, nessun altro poteva entrare con la linea, cioè nessun altro.

Quindi era una cosa dove tu entravi, lasciavi i tuoi messaggi là e dopo di che uscivi.

Poi rientrava un'altro utente e si scaricava c'erano proprio le le zone di messaggio, quindi si scaricavano lì tutte le cose, i messaggi e si sconnetteva e permetteva agli altri utenti di collegarli poi questi cosi questi grossi computer si collegavano anche tra di loro di notte.

Li a spese di quel poveretto che era il benefattore.

L'umanità che aveva creato questa BBS si chiamava questo server.

BBS quindi si collegavano tra di loro.

Per cui questi messaggi invece che stare in locale che c'era una a Catania, un'altra era anche Radio Deejay, c'aveva la sua c'era una Radio Deejay, una quindi a Milano 0 2 è stato già prefisso per urbana, un'altra era a Mestre.

Questi qua poi si collegavano tra di loro, inoltre, e si scambiavano i messaggi per.

Quindi io in giro di due giorni riuscivo ad avere le risposte di quelli da Milano che si collegavano con quelli da fuori, eccetera.

Se non volevo collegarmi dico fantascienza. Poi è arrivato, poi è arrivato qua Internet, qua, qua abbiamo qua abbiamo scaricato la prima versione di Linux, la 0 99, dal dipartimento di matematica.

Col figlio del professore Paxia nottetempo, quando all'epoca si poteva, si poteva entrare. Va bene, c'era malgeri che faceva il programmatore di del del sistema informatico eccetera.

Usava password banalissima per router ragazzi. Cioè proprio no, no, aveva usato miseria.

No, no, mageri è più grande. No, mageri già era credo giovane ricercatore comunque, insomma.

Cioè mageri ha fatto materia a me.

Più grande, insomma. Ma già 5 anni fanno, perché 5 anni è quella cosa che tu hai finito il dottorato e sei, va bene, va bene, dai, andiamo qua.

Andiamo avanti, un po' di storia, sentiamo chiacchierata, andiamo, allora andiamo a vedere i contatori, adesso i contatori servono, appunto, lo dice la parola stessa, a contare.

Ora questo è un argomento, io non so perché, però, cioè voi siete informatici, giusto?

Quindi con questa roba dovreste dovrebbe essere il pane quotidiano. Sì, dovrebbe essere facile tutta la parte digitale, cioè, oh, quando chiedi i contatori.

Una strage è inspiegabile, una strage.

Allora il contatore conta e conta ovviamente il binario, quindi deve fare 000001010011 eccetera.

Va bene come viene fatto, viene fatto, utilizza i flip flop i tipo T, però attenzione, il flip flop i tipo T deve essere ed triggered negativo, perché se non ha queste caratteristiche non funzionano.

OK, cioè vi deve commutare nel fronte di discesa del clock. Questo è fondamentale.

Che tutti diciamo dice sì, film flop T metto il film flop TE Ah vediamo, non lo metto né distriggere né tantomeno negativo e ovviamente non ci funziona.

Eh ora vediamo perché ora vi faccio vedere che funziona no?

Come lo collego lo collego così quando voglio che conti questo qua il l'ingresso T deve andare a uno OK e quando l'ingresso T va a uno è in configurazione di togl va bene quindi ogni volta che il clock va nel fronte negativo questi commutano e vi faccio notare che questo commuta col clock.

Ma quelli successivi commutano con l'uscita precedente, okquindiionondevoattaccareqatq. at eccetera. Attenzione, devo attaccare Q al clock, Q al clock e così via. Va bene, lo so che è ovvio, però poi agli esami non lo so.

Non lo so perché cioè c'è uno Stato il reset? Non ho idea.

Allora andiamo a vedere come funziona, quindi come si costruisce.

Questo è il diagramma temporale che fa due cose, spiega come funziona, ma soprattutto, cosa più importante per voi all'esame fa capire a me che voi avete capito, OK, quindi occhio a questo diagramma temporale, dovete farlo bene. Va bene?

Allora questo è ad esempio il ploc che io sto andando a mettere, quindi mi conviene?

Tirarvi delle linee in questa maniera e identificare gli istanti del blocco.

Anzi prima disegnate il blocco partite da 00101E, cioè vi conviene farne un certo numero, se partite a 0 7 fate 8 3 B il contrario, tutti i block OK.

Poi su questo block andate ad identificare immediatamente i fronti in discesa perché questo video ha una grossa mano.

Allora questo è il fronte in discesa.

Questo è il fronti discesa, il fronti di discesa, eccetera.

Va bene a questo punto. Q zero che cos'è?

Q zero è l'uscita di un film floppy tipo T che commuta perché è in configurazione di togl ogni fronte di discesa.

Questo è il comportamento di questo oggetto.

Di conseguenza ogni fronte discesa questo parte da zero, come ta ta ta.

Tanto e Ciao OK, ci siete benissimo disegnato q zero, quindi questi vanno disegnati in questa sequenza. OK, prima il clock, tirate queste linee, ogni fronte di discesa q zero è pilotato da dal clock. Siete in questo click clock.

Ogni fronte di discesa del suo ingresso di glock, lui conta il secondo flip flock come commuta. L'ingresso di Glock è q zero, quindi lui commuterà ogni fronte di discesa dei Q zero.

Allora identifico i fronti di discesa di q zero, prendo q uno con la matita e parto da zero. Parto da zero prima.

Questo è un fronte in salita.

Non conta frontisce, se questo conta frontisce se questo conta frontisce se questo conta frontisce se questo conta.

OK l'altro segnale. Terzo flip flop, questo qui.

Q due commuta perché siamo sempre in configurazione di topoli.

Questo è uno ogni fronte di discesa di q uno, quindi vado ad identificare i fronti di discesa di Q uno. Parto con q due a zero, va bene.

Questo è un fronte di salita non commuta, questo è un fronte di discesa, commuta qua e lo lascia uno OK fino a che non incontro l'altro fronte di discesa, questo qua torna a zero. OK, cosa sta facendo? E vedete, sta contando.

Il conteggio è questo, su Q0Q1Q2 ovviamente Q zero avete il bit meno significativo, va bene, e il più significativo è in q due, quindi qua avete 000100. 01010110001 eccetera. Certo, qua vorrei estenderlo, questo è un contatore a tre bit, qua se gliene mettete 64 partite come?

Okay, okay, ieri mi sono visto finish.

Le prime erano quelle di asimov, l'altra è se mi succede qualcosa badoo al cane, vabbè ci siete domande OK, vabbè facciamo una pausa, poi andiamo all'altro argomento, facciamo areare il locale.

Fate entrare i pinguini, l'orso bianco.

Ciao.

Allora riprendiamo. Dunque, abbiamo finito la parte di digitale, come no?

Va bene, allora andiamo a vedere gli operazionali, e allora?

Un po' già l'abbiamo fatta. Vabbè, qua c'è un po' tutta la storia, la brividi operazionale, il blocco base, l'elettronica logica eccetera.

Il nome origina dal fatto che si utilizzava per fare le operazioni perché permette di fare somme, sottrazioni, robe di questo genere e qualcuno qualche pazzo.

Lo uso anche per dei computer analogici no?

Che facevano operazioni di tipo analogico eccetera o cose assolute secondo me in digitale.

Da questo punto di vista ovviamente funziona nettamente meno.

Ed è anche pubblico.

I primi amplificatori operazionali vennero fatti con utilizzando circuiti discreti, anche tutti a vuoto, poi successivamente transitoria e resistoria.

Quindi diciamo l'idea non era non non non fu nuova.

Con con il transistor, ma diciamo era già presente anche con componentistica abbastanza vecchia.

Il breakthrough, cioè il diciamo il punto di svolta avvenne avvenne nel quando si cominciò a produrre il primo avvio operazionale al CD integrale OK, quindi c'era la possibilità di avere in un singolo ciclo un singolo.

Integrato un oggetto di questo tipo che ovviamente permetteva di fare delle operazioni anche abbastanza complesse.

Ovviamente aveva caratteristiche poco scadenti, il prezzo era alto eccetera.

Come tutte le cose all'inizio, anche quando comprate se vuoi, paragonate il primo iPhone che è uscito a quello, a quello veramente faceva ridere.

Era anche abbastanza rimpo, va bene.

Questo è sostanzialmente l'idea principale dell'amplificatore operazionale cosa fa?

È un dispositivo a tre ingressi, quindi avete un ingresso non invertente, un ingresso invertente denominati rispettivamente con indicati rispettivamente con più e meno e avete un'uscita OK io.

Questo circuito tipicamente viene alimentato da due alimentazioni. OK, avete un'alimentazione positiva?

Quindi positiva rispetto alla massa è un'alimentazione negativa, ovviamente rispetto anche questa rispetto alla massa a oggi.

OK in questa poi tipicamente queste alimentazioni diciamo noi le ignoreremo, nel senso che OK, è alimentato, sta funzionando fintanto che.

Questa VO si mantiene lontana dall'alimentazione positiva o l'alimentazione negativa perché ovviamente non può superare questi valori.

Cioè queste due alimentazioni fanno una barriera.

Se io alimento questo circuito a 10 volt l'uscita non può scavalcare 10 volt.

OK dall'alimento a qui a -5.

L'uscita non può andare sotto -5 ovviamente, anzi.

Vi dirò che questi muri sono un po' più bassi qua dipende dal tipo di amplificatore operazionale però tipicamente uno o due volte glieli dovete levare, quindi se voi alimentate 10 volte tipicamente potete arrivare al massimo a 8, se voi siete almeno 10 tipicamente scendete non più di -8.

Dipende però sempre dall'amplificatore, ci sono amplificatori che riescono ad arrivare anche molto vicino all'alimentazione.

Che quindi dovete capire qual è il vostro dispositivo, però di questo diciamo questo in prima analisi possiamo totalmente ignorarlo e poi eventualmente, una volta che capiamo come deve funzionare il nostro operazionale e quindi qual è il range di.

Diciamo tensione che mi posso aspettare in uscita posso andare a scegliere l'operazionale che più mi serve o che meglio fa il il lavoro e adattare di conseguenza le tensioni di alimentazione?

Cioè questo è un passo che tipicamente viene fatto in un secondo momento.

L'uscita è funzione ovviamente dei due ingressi, in particolar modo della differenza dei due ingressi secondo un guadagno detto AE questo guadagno ha la proprietà di essere infinito o comunque molto alto e quando dico molto alto intendo qualcosa in ordine di 100.000 di 100.000 OK, tipicamente in Amplificatori operazionali ad uso commerciale.

Cioè se voi andate al negozio a comprare un amplificatore operazionale niente è strano che questo guadagno è di questo ordine a questo ordine 50. 000 5000% va bene, quindi si riesce a raggiungere un guadagno estremamente? Sì, ma è la parte delle memorie l'ha.

Ah, ecco, lo facciamo la prossima volta.

La parte cosa? La parte digitale. No, c'è memoria, questo ascoltare.

Allora ormai ho partito con questo.

Io non volevo fare, ragazzi.

Allora memoria questo.

E poi c'è la parte al singolo transistor che però non ci sono, slides non le fa.

Ogni anno dico, ora le faccio, le faccio, non le faccio. Vabbè allora?

Come funziona appunto vi dicevo, questo amplificatore operazionale beh tipicamente funziona in questa maniera.

Questa è la trans caratteristica tipica di un amplificatore operazionale che tiene conto di due non indialità.

La prima è quella appunto. Vi dicevo, avete delle tensioni di alimentazione finite e quindi l'uscita, quindi quello che avete nell'asse.

Y non può certamente superare il range delle tensioni di alimentazione, per cui quando l'uscita se questo è diventato tra +10 e -10 volte sicuramente a +10 saturerà a -10 saturerà OK, quindi avrà questo tipo di andamento.

Altra cosa, se vedete questa curva dovrebbe in teoria passare per il punto 0 0 OK.

Questo per imperfezioni costruttive dell'amplificatore operazionale può non essere vero.

Ok quindi è possibile che ad una tensione nulla di ingresso?

Dove con BD come tensione di ingresso si intende la differenza tra B più EB meno io abbia una tensione di uscita finita?

Ok, questo viene chiamato offset.

Bene, ed è uno shift.

Sostanzialmente la mia pensione in uscita è sempre presente, può essere minimizzato, ma essendo un fenomeno statistico OK che dipende dalla dalle imprecisioni con cui sono realizzati i componenti interni e statistiche non posso ridurlo a zero.

Tuttavia degli Amplificatori Operazionali OK mi permettono tramite un piedino esterno.

Di poterlo compensare bene, nel senso che hanno la possibilità di prendere questa curva e shiptarla ad esempio verso sinistra o verso destra OKA seconda della della tensione che vado ad applicare a questo a questo filino capite bene che se shifto questa curva verso sinistra quest'affare mi passerà esattamente per lo zero e quindi riesco ad eliminare l'osso ovviamente.

Qual è lo svantaggio che uno posso eliminare per un amplificatore operazionale se per caso smonto quell'amplificatore operazionale gliene metto un'altro, anche se è costruito alla stessa casa, anche se è fatto nella stessa volta eccetera avrà un'ospite ovviamente diverso e quindi devo rifare questa taratura del dispositivo. Sì no, è il singolo, è il singolo.

Eccetera quindi c'è un tutta una serie di seccature quindi diciamo dovrei anche eventualmente regolare una roba di questo tipo?

Tipicamente poi dipende anche dall'applicazione.

Allora se l'applicazione deve essere necessariamente offset insensitive, cioè insensibile all'offset, ci sono delle tecniche che poi magari si vedono nei corsi più avanzati dove io non utilizzo.

Ad esempio sono tecniche che vengono utilizzate all'interno dei circuiti integrati.

All'interno dei circuiti integrati io non utilizzo resistenze.

Ma emulo una resistenza con condensatori e interruttori, gli interruttori li faccio molto bene con i Mos perché il Mos è un interruttore, basta dirlo col gate e il condensatore è appunto il condensatore.

Allora collegando in maniera opportuna interruttori e condensatori io riesco a fare delle resistenze perché do della carica carico il condensatore e poi lo scarico carico e scarico eccetera e quindi in media sta passando della corrente e quindi in media sta facendo da resistenza.

OK, allora se lavoro in questa maniera lavoro con un clock che mi regola l'accensione degli interruttori e quindi c'ho una fase di carica e una fase di scarica.

Ho due fasi e in particolare una fase di ad esempio campionamento, una fase di processamento eccetera.

Ora ci sono delle tecniche particolari per cui?

Con questi interruttori condensatori posso durante una fase leggere l'offset dell'operazionale e durante l'altra fase glielo sottraggo invertendo sostanzialmente la capacità. Va bene, non sto a entrare nei dettagli però ad esempio ci sono con queste tecniche capite bene o almeno intuite che l'offset può non diventare un problema perché riesco comunque ad eliminarlo, però il gioco ne deve valere la candela OK cioè?

Se il diciamo il circuito che sto facendo se sto lavorando 10 volte l'offset è 10. 000 volte è abbastanza inutile OK va bene OKE in questo caso.

Va bene, quando avete 1 1 trans caratteristiche di questo tipo, ricordatevi sempre che il guadagno è sempre definito come un guadagno di piccolo segnale, il che vuol dire come variazione dell'ingresso rispetto alle anzi variazione dell'uscita rispetto alle variazioni dell'ingresso, cioè il guadagno viene definito come un'indicazione di quanto varia l'uscita.

Rispetto a quanto varia l'ingresso?

Quindi un sempre un Delta VO su Delta VO Come derivato.

Se volete una roba di questo tipo va bene, va fatto al punto di lavoro, ovviamente calcolate attorno al punto di lavoro. Ok, va bene e questo è.

Quello che voi avete voi alla fine quando avete un un'amplificazione di segnale, no.

Se avete una roba di questo tipo e vi state muovendo, questo è il vostro punto di lavoro, no?

Se vedete ad esempio piazzate un volto OKE su un volto, state andando a muovere una sinusolide in questa maniera. OK, quello che ottienete in uscita è che in uscita vi trovate qui.

Ad esempio avete la sinusolide che si sta muovendo in questa maniera.

OK, vi faccio notare che il guadagno va a correlare l'ampiezza di questa sinusoide rispetto all'ampiezza di questa sinusoide e non va assolutamente a correlare invece i punti in continua, i valori in continua perché sono affetti dall'offset. OK.

Cioè questo valore in continuo.

Questo uno non è correlato col guadagno rispetto a questo quant'è 445 va bene, OK, ci siete.

Quindi voi potete avere un valore in continuo in ingresso, un valore in continua in uscita. Ok, e i segnali che sovrapponete sono invece correlati da un guadagno.

Che è diverso. Esatto, ma non è detto manco che sia se ho un guadagno due non è detto manco che sia un ingresso e due in uscita. Capito? Esatto, perché il guadagno.

Cioè se ho un guadagno due.

Ok, il guadagno va a correlare l'ampiezza di una sinusoide in ingresso rispetto all'ampiezza della sinusoide in uscita.

Non va a correlare il valore in continuo in ingresso con il valore in continuo in uscita che dipendono da altro, dipendono dall'ofse, cioè da come si piazza questa trans caratteristica. Però all'ofse 7 0 sì.

Poi allora tenete presente che poi l'offset può essere causato da diverse da da da diverse cose.

In questo caso è abbastanza grande e quindi potrebbe esserci anche un cosiddetto shift di livello.

Va bene nel nel mio amplificata l'operazione, però questo bisognerebbe, bisognerebbe entrare nel dettaglio di come è realizzato questo amplificatore.

Ok, potrei anche darglielo io.

Volutamente questo offset va bene, mettete il caso e voi dovete amplificare un segnale che viene da un microfono.

Il segnale che viene da un microfono è un segnale che varia attorno ad una ad un segnale in continuo.

Annullo OK in uscita però io ho bisogno di interfacciarmi con un'altro circuito.

Ok e questo circuito richiede che ci sia una tensione continua di 5 volte rispetto alla quale oscilla il segnale e quindi io c'ho zero in continuo in ingresso 5 volte in continua in uscita.

Ok quindi avete uno shift di livello voluto OK che è un offset voluto ma che sto introducendo io perché l'applicazione richiede quello OK.

Poi avete un guadagno 10, il guadagno 10 vuol dire che se voi avete un'escursione del segnale in ingresso di 10 millivolt in uscita avete 100 millivolt di escursione.

Però i primi 10 millivolt sono, diciamo si muovono attorno allo zero, gli altri 100 millivolt si muovono attorno al 5. OK, va bene.

Quindi dipende dall'applicazione che dovete fare.

Però l'importante è che sappiate il guadagno è la pendenza, va bene?

OK se il sì.

Quindi in teoria il guadagno dovrebbe essere tipo verticale, perché non dovrebbe essere infinito? Sì, se il guadagno è infinito dovrebbe essere verticale.

Perché qua sto facendo una trattazione generale per capire.

Ok per inquadrare le cose va bene cioè questo, poi alla fine poi messo così magari il guadagno del circuito che è retroazionato OK cioè questa è proprio la trattazione più generica degli amplificatori.

Ok un cosa potete avere anche in un amplificatore di questo tipo potete avere distorsione perché?

Perché l'amplificatore è fatto con in maniera non lineare?

E quindi potete avere anche una distorsione del vostro seminale, ora tipicamente una distorsione quando operate con un applicatore operazionale.

Siccome lo utilizzate in configurazione retroazionata, la retroazione vi mitiga moltissimo gli effetti della distorsione.

Però vi continua a permanere quell'eventuale distorsione se voi avvicinate il vostro livello del segnale troppo alle tensioni di alimentazione e qua ad esempio in figura vi sta facendo vedere come il vostro segnale può essere distorto se si avvicina troppo alla linea alla alla tensione di alimentazione OK.

Cioè voi avete un'attenzione massima di 10 volt che è la vostra alimentazione.

Se la vostra sinusoria in uscita ha necessità di superare quei 10 volt, perché magari è questa qua più grande, non lo può fare, verrà tagliata sì.

E quando lei dice tensione di alimentazione nominandone una sola, perché supponiamo che quella meno sia messa a zero, no, quella meno è messa tipicamente messa a un valore uguale.

Quindi se uno è +10 l'altro è meno 10. Ok, e in quel caso la tensione di alimentazione sarebbe 20. Sì, avete 20 volte di alimentazione, però attenzione.

E avete +10-10 la vostra SIM solida, se è centrata su zero può andare da +10 alle 10. Sì, vabbè qua in questo caso un rail to Rain per cui proprio +10 riuscite a raggiungerle, -10 evidentemente riuscite a raggiungerle.

Ok sì, ma se adesso abbiamo detto che il guadagno è molto alto, tipo 100.000.

Ok, sto qua, non sto lavorando con un guadagno, no le tensioni, no le tensioni.

Allora nell'amplificatore operazionale quando il guadagno è così alto, io non lo uso a catena aperta, cioè non lo uso pilotando direttamente quei diciamo quei terminali.

L'abbiamo visto all'inizio del corso, quello va retroazionato, no, quello è sempre retroazione.

Vabbè, qua stiamo parlando di cose più sì sì, qua stiamo parlando diciamo OK, come si compone, come si può comportare un amplificatore generico in funzione delle tensioni di alimentazione, come possiamo definire il guadagno, eccetera. Va bene.

Esiste anche un concetto di distorsione che è la Total Harmonic dissocia che già abbiamo visto mi pare no nelle prime, esatto, nel primo blocco di slide eccetera, quando abbiamo fatto la parte introduttiva e così via. Quindi non sì, esatto, allora io c'ho io ho questa, ho questa qua che è quasi piatta, no?

Che vedete questa questa qui che è di ID uno.

OKE questa qua siccome c'è un obset va bene, vi dà una sinusolide che ha una questa DO uno che ha un'amplificazione OK l'amplificazione è il rapporto tra questa ampiezza massimo con massimo e il massimo, il massimo con minimo e il massimo con minimo di questa qua che è molto piccolo.

Va bene, però avrà una certa cosa.

Di di uno non è tipo costante. No, non lo vedi perché è un fattore di scala, non è un assegno solide, molto piccola vero vero.

Allora perché si avvicina allo zero?

Esatto, va bene, esatto.

Poi per me attenzione, questa c'è, c'è un offset sto vedendo qua un offset no, perché se vedete qui è centrata su questi 5 volte, no?

Ora se invece mettete la DD due che è un po' più ampia.

Va bene, avete la stessa Amplificazione, OK, quindi la sinusione di uscita tenderebbe ad tendere ad essere molto più grande, però arrivare a 10 volte si deve toccare.

Avete sempre un offset sotto? No?

Perché avete l'offset parte da qua.

Quindi lui riesce a scendere e stare entro i 10 volte, ma non riesce a salire perché sta partendo da un offset alto.

No, no, l'offset è indipendente, io potrei anche se riuscissi a regolare l'offset, cioè se se riuscissi a shiftare questa trans caratteristica verso sinistra queste curve scenderebbero.

Ok, certo, quindi magari questi taglierebbe sotto questa, questa arriverebbe a zero, ma se taglio sotto taglio sicuramente anche sopra.

Quindi avrei due tagli delle della testa sopra e della testa sotto. Ok, no, non è in zero e probabilmente perché sono sta facendo lo stesso graffio di qua, no?

Cioè?

Sono qua da da uno, sto mettendo uno in ingresso e qua c'ho quattro OK? Cioè penso, io li ho presi al libro questi, questi graffi, quindi penso che mi stia facendo un discorso coerente, nel senso che mi sta facendo vedere cosa cosa va successo. Ok, va bene.

OK, andiamo a vedere come descrivere quindi un modo per descriverlo.

Per fare un modellino semplice del dell'amplificatore operazionale un qualunque amplificatore di tipo differenziale, una roba di questo genere, due ingressi di più e di -1 corrente in piucheentraquiecadepercorrereunaresistenzaadingressodifferenzialer.be una corrente di meno.

Metto sempre entrate, ma in realtà possiamo decisi che queste saranno le stesse con consegne opposte.

Ovviamente questo produce qui una tensione di ID.

Qui ho in uscita un'equivalente di tevening che è equivalente di tevening che viene fatto tramite un generatore di tensione pilotato da questatensioned.de, una resistenza R zero che rappresenta la resistenza di uscita del mio.

Amplificatore operazionale OK, diciamo questo è il MODELLINO tipico che può essere utilizzato.

Ovviamente questo è un MODELLINO abbastanza sembra semplice, ma in realtà è piuttosto complicato andare a fare i calcoli con questo, quindi spesso si semplifica ulteriormente.

Andiamo a vedere però se volessi fare una tipica applicazione di questo circuito, no, come posso utilizzarlo?

Una tipica applicazione, questo amplificatore verrebbe collegato o pilotato da un circuito descritto tramite anche lui un'equivalente in termini andare quindi da un V con IE da una R go.

E collegato in uscita ad un carico.

Questa attenzione non è l'amplificatore operazionale ma è un amplificatore differenziale, cioè un amplificatore che fa semplicemente la differenza tra questi due segnali e a in questo caso non è infinita OK quindi a è proprio il guadagno di uscita di questa amplificatore.

In questa situazione io ovviamente la VB dipende da questo partitore di tensione quindi è facilmente ricavabile.

Una volta che avete la VB moltiplicate tutto per AE poi ottenete questa uscita e poi dovete fare un'altro partitore di tensione tra queste due resistenze bene quindi avete un partitore per a per un'altro partitore OK?

E questo dipende.

Il guadagno finale dipenderà anche da quanto buoni sono questi partitori, perché idealmente vorrei RID molto più grandi di RI ed RL molto più grandi di R zero. Ok, se questo è verificato, cioè le resistenze che stanno a valle sono più grandi e le resistenze che stanno a Monte le partizioni tendono a uno.

E quindi il guadagno finale sarà proprio a altrimenti perdo qualcosa, che è il motivo per cui cosa non posso rappresentare il massimo della tensione?

Immigrazione? No, no, quello è un'altro motivo, no, quella sarebbe la pendenza in carcere, quello mi influisce sulla pendenza, non sul valore massimo, OK?

Va bene, andiamo a vedere quali sono le caratteristiche ideali dell'amplificatore operazionale ideale allora?

L'amplificatore operazionale ideale è un particolare amplificatore differenziale, quindi lavora sempre sulla differenza di due segnali, cioè tra di più evidenti.

Però se questo è il modello generico dell'AMPLIFICATORE differenziale lui ha tre caratteristiche importanti, la resistenza di ingresso è infinita, la resistenza di uscite è zero e il guadagno è infinita.

Ok, quindi l'amplificatore operazionale ideale è un circuito che ha queste tre caratteristiche.

In realtà ce n'è una quarta, la banda passante è infinita, OK.

Bene, però con un circuito così ideale devo capire cosa fare allora abbiamo già visto che questo circuito è inutilizzabile in questa maniera, cioè a catena aperta.

Nel senso io non posso direttamente collegare un ingresso ai suoi terminali, ma deve essere utilizzato tramite una retroazione negativa, quindi devo comunque leggere il segnale di uscita.

E riportarli in qualche modo al piedino.

Il perdente. Ok, in automatico avete fatto la detrazione?

Si vabbè c'avete a c'avete beta indietro va bene, però io è esattamente quello il concetto, cioè io prendo una parte della tensione di uscita.

E la riporto in ingresso. Va bene.

E per fare una parte della tensione di uscita vuol dire che devo metterci un partitore di tensione. OK, quindi il modo più semplice per realizzare una roba di questo tipo è questa qua, qua mettiamoci meno, mettiamoci più prendo l'uscita, faccio un partitore.

Di tensione con due resistenze e questa porzione dell'uscita la riporta in ingresso al piedino meno, quindi questa sarà VOR2R1E.

Qui voi avete VO per R uno diviso R uno più R due. OK, fate una cosa di questo tipo.

Va bene, questo vi permette di far stare in piedi il circuito OK, cioè questo ve lo stabilizza.

Questa configurazione e stabilizzare il circuito vuol dire portare VO ad un valore finito OK, quindi questo stabilizza il circuito.

Allora il feedback negativo stabilizzi il circuito.

Questo implica VO minore infinito.

Ma attenzione, io ho sempre.

VO Uguale, AV più meno, V meno con a che tende a infinito OK e di conseguenza V più meno, V meno è uguale AVO fratto AE quindi questo qua se ne tende a zero.

Ok, quindi attenzione, questo circuito non può date le sue tre caratteristiche e in particolare il guadagno infinito non può funzionare se non con retrazione negativa.

Quando la retrazione del circuito negativamente, la tensione di uscita si stabilizza.

E diventa minore di più infinito.

Quindi assume un valore finito.

Ma se la tensione in uscita assume un valore finito, siccome il guadagno è sempre infinito, perché ora la sto toccando?

La conseguenza sarà quella di avere la differenza di potenziale tra i nodi di più e di meno pari a zero e quindi il potenziale al nodo più diventa uguale al potenziale al nodo bene.

Ok, questa è la proprietà fondamentale da cui si deve partire per analizzare tutti i circuiti che vedono un amplificatore operazionale in configurazione di retroazione negativa, quindi questo significherebbe che VO è R uno tra R1ER2 c'è la tensione del partito da zero e intende e quindi significa che se VO è finito e non è zero è R uno fatto R uno più R due che fa il lavoro no oppure no?

In questa situazione io non c'ho opset, questo è zero.

Queste due sono uguali quindi OK e quindi la pensione di uscita è zero.

Io sto dicendo che V zero è minore di infinito, quindi può essere zero.

Ok in questo caso è zero.

D'altronde non sto mettendo nessun segnale. Ok, va bene.

Se io qui invece di mettere massa mi stimo su un volt, questo è un volt, questo è un volt e questo è un volt.

Quindi qua mi cadeva un volt, mettiamo che le due resistenze sono uguali, qua cadeva un volt, qua cadeva pure un volt perchè la corrente è la stessa, qua aveva due volt quindi nelle uscire uguale uguali esatto.

Cioè il discorso deve essere questo, la retrazione pone la il discorso da un punto di vista logico, cioè ricordatevi la logica che ci sta dietro da un punto di vista logico io retrazione negativamente l'uscita è finita, vio vio è finita.

Il guadagno è infinito, il legame tra ingresso e uscita è sempre VO uguale AV più meno V meno VO diviso a.

Al limite per a che tende a infinito, oppure buttate via tende a infinito punto, quindi uno diviso infinito fa zero.

Questo di tende a zero, quindi V più diventa uguale alla fine OK.

Conclusione, se il circuito opera con una retroazione negativa, la tensione positiva non lo positiva, è uguale alla tensione non lo negativa OK.

Ci siete?

Ma io poi ho messo il nodo così l'ho messo a Massa tanto per oppure il mio ingresso, che potrebbe essere gli ingressi.

A questo punto io posso metterli in due posti diversi, o qua o qua. OK come?

Però la rete rimane questa e al di là di dove entro la rete è questa che stabilizzo il C qui in teoria potrei avere un ingresso all'alimentazione.

Voglio analizzare come funziona il rumore che viene, che ci metto l'ingresso negli studi CP 15 va bene? Ok, va bene poi.

L'altra conseguenza importante l'altra considerazione importante per l'analisi di questi circuiti è questa, se la resistenza visto che la residenza d'ingresso è infinita, no, non ho correnti, quindi più e meno sono sempre zero, va bene RID.

Abbiamo letto una delle tre proprietà era RID infinita.

Ok, visto che la resistenza è infinita, queste due correnti sono zero. Attenzione, in realtà vi devo dire anche se RID è finita, se vale il concetto che si chiama di cortocircuito virtuale, non osceno, ma che viene utilizzato per cui di più è uguale a di meno.

Anche se RID è finita, le due correnti sono nuclei OK perché non ho differenza di tensione. Va bene, quindi avere RID infinita rafforza ulteriormente questo. Però poi attenzione, non ci sarà mai un RID infinita, non ci sarà mai un d più esattamente uguale a di meno.

Però sono due fenomeni concorrenti che fanno ancora più vera questa affermazione per cui le correnti d'ingresso sono nulle.

OKE questa la possiamo chiamare.

La prima veniva definita qua assunzione uno se vedete qua cioè il fatto di avere d più uguale AD meno.

E viene anche chiamata come corto circuito virtuale. Va bene però. Esatto, attenzione a usare queste parole.

E la seconda è l'assunzione due che vi sta dicendo, non potete avere correnti in ingresso al vostro amplificatore operazionale, cioè le correnti in ingresso sono nulle, OK.

Va bene?

Beh a questo punto il vostro circuito amplificatore operazionale ideale potete rappresentarlo con un circuito di questo tipo.

Questo è il bidino invertente corrente invertente quello almeno la corrente sarà nulla.

Questo è il bidino non invertente anche questo con corrente nulla.

Qua avete direttamente un generatore di tensione pilotato AV due meno V uno con questa a infinita, il che vuol dire che se poi l'ho retrazionato l'ho retrazionate quello che ottenete che questa tensione diventa uguale a questa e qua avete la vostrauscitaoutputsenzaalcunaresistenza. ro di uscita ma B1EB2 sono quindi tipo lo stesso generatore?

Così lo sto pilotando a catene aperta.

E quindi non posso dire che B uno uguale AB due sì, quello col meno viene inviato piedino invertente, perché da qua, rispetto all'uscita è un'inversione di segno. OK, questo qua viene inviato piedino, non invertente, perché da qua, rispetto all'uscita, c'ho un.

Esatto, perché d'altronde qua no?

Se V due è uguale a zero io c'ho meno AV uno e quindi inverno.

Se V uno uguale a zero c'ho AV due e non inverte OK.

E queste sono le quattro caratteristiche, dell'operazionale, guadagno infinito, impedenza di ingresso infinito, impedenza di uscita zero, banda infinito.

Vada infine vuol dire amplifica qualunque segnale da 0 Hz fino a oltre oltre i terahertz.

Quello che volevo ovviamente non è così, però quando ci saranno segnali molto alti mi regoleremo.

Gli hertz sono la frequenza che abbiamo visto prima del punto di lavoro che non sono legate.

Beh allora ogni questo circuito in realtà come tutti i circuiti elettronici è sempre descrivibile con come una sorta di passa basso, quindi amplifica o ha un'amplificazione costante di un certo livello.

Dopodiché come nei circuiti RC ha un polo un po' più fori no?

Quindi poi se ne scende di almeno 20 libri.

Per Decker comunque non riuscirà più ad amplificare adeguatamente oltre una certa frequenza.

Va bene per cui cosa vuol dire banda passante infinita?

L'amplificatore avrà un limite di banda?

Devo utilizzarlo sotto i limiti di banda?

OK vabbè andiamo a vedere un po'.

Beh qua storie racconti cosa?

No, no, non ve lo chiederò mai quello vabbè no.

E poi, per dare anche l'impressione.

No yes, no yes.

Però diciamo che per dare l'impressione dice, Ah, saltiamo una slide.

In realtà è una presa in giro.

È come quando uno in piscina un po' di anni a questa parte.

C'è la giornata dello scarico? No?

La giornata dello scarico è quando uno fa no no fa no no, si fa l'allenamento, tipicamente un allenamento abbastanza, però ogni tanto a periodi tipo una volta ogni due settimane ce l'ho. Non lo so.

Questo qua se la vede l'allenatore, io seguo solo gli ordini.

Questa cosa fa una giornata dove l'allenamento è più morbido.

Che si chiama giornata di scarico più morbido, dice lui, poi come me mi sembra lo stesso, non è la stessa cosa, io sto prendendo in giro, vi faccio vedere, dice vabbè, questa la saltiamo così fai una slide in meno, va bene, diciamo ho messo una slide in più per darvi l'impressione che ci faccio una slide. Ecco, mettiamola così, esatto.

Va bene allora questo è un amplificatore invertente e la prima configurazione questa già l'abbiamo vista in realtà OK, però andiamo a rianalizzare perché già diciamo potete vederla anche con occhi diversi visto che abbiamo superato abbondantemente credo la metà del corso.

In questa configurazione voi avete il piedino positivo.

Quindi in vertenza a Massa e state applicando l'ingresso alla resistenza R uno della vostra retrazione.

Ok vi faccio notare, io prima vi ho fatto la retrazione in questa maniera, ma è esattamente questo qui, quindi questo qua sarà il vostro R due.

Questo qua è il vostro R uno, questo piedino positivo e piedino negativo.

Ma se andate a vedere esattamente questo circuito dove questa è la vostra V con II due circuiti sono esattamente equivalenti.

OK, basta ruotarli un po', ma se vedete sono gli stessi. OK, avete un'uscita.

Dove R due è collegata tra il nodo di uscita e il nodo invertente, e la stessa cosa ce l'avete lì, va bene il la residenza R uno è collegata tra il nodo invertente e l'ingresso, è la stessa cosa ce l'avete là e il piedino non invertente è collegato a Massa, quindi è solo un modo diverso, diciamo di trascrivere la stessa identica, ma in questo modo che abbiamo che B più deve essere uguale a bineo.

Esatto, tutti e due coincidono sul valore di VO, tutte e due coincidono sul valore di zero.

Attenzione, il valore V non è collegato al nodo V il valore V è collegato a questo capo della resistenza. No, è collegato a quel capo della resistenza.

Ok che è diverso, questo nodo non è collegato AV io vino lo sto inserendo al nodo invertente, io V lo sto applicando all'altro capo della resistenza che è collegato a noi invertente.

OK, esatto.

Allora come si studia questo circuito, questo circuito si studia in questo modo?

O una retrazione negativa? Sì, la retrazione negativa impone che il terminale V più sia uguale al terminale V meno almeno il potenziale V più è uguale al potenziale V meno. Ok, quindi voi avete per il cortocircuito virtuale, V più che è uguale, AV meno.

E che è uguale a zero perché di più è a Massa.

OK allora qui a questo punto dovete scrivere due leggi di ohm e una legge di kirkoff e risolvete il problema.

Dovete scrivere la legge IOM che regola la corrente su R uno.

C'è la legge di ohm che regola la corrente su R due, quindi dovete scrivere cos'è i uno, cos'è i due e poi fare la legge di che può fare questo nodo a questo nodo un nodo avete dove si incrociano tutte le correnti.

OK quindi l'equazione fondamentale diciamo da risolvere sarà i uno è uguale ai due più la corrente i meno.

Però attenzione, i meno è zero perché abbiamo detto che non entra corrente nel vostro operazione, quindi avrete semplicemente i uno uguale ai due.

Andiamo ad esplicitare che diavolo ci scriviamo, quindi i uno uguale, i due più i meno, quindi uno uguale ai due.

La vostra i uno è uguale a cosa la legge, IOV meno di meno fratto R uno che è uguale AV fratto R uno OK i due.

Non si può lavorare così.

B due è questa corrente presa con questo verso, quindi anche in questo caso tensione da un lato, meno tensione all'altro lato OK, quindi è V meno meno VOB meno meno VO fratto R due, cioè meno VO fratto R due okay.

Andate a conglobare tutte queste tre, quindi quello che ottenete è V fratto R uno uguale a meno VO Fratto R due, il che vuol dire il vostro guadagno VO su V è uguale a meno R due su R uno a.

No, attenzione, io non voglio utilizzare quest'affare per avere un guadagno infinito che me ne faccio?

Io voglio realizzo un oggetto che ha un guadagno molto grande e anche molto impreciso.

OK ed è il mio circuito integrale.

Operazionale fatto in un circuito integrale e grazie a questo oggetto che ha un guadagno molto alto, riesco a realizzare un guadagno.

Non alto, finito, piccolo, ma molto preciso, perché questo dipende da due elementi passivi. C'è qui dentro il guadagno a no, no.

L'unica caratteristica di avere quel guadagno a è che deve essere alto.

Poi se è 100.000, se è 50.000, se è 10. 000 non me ne frega niente.

Non entra in gioco quindi a è come se fosse una sorta di guadagno nominale che mi rende AA è un guadagno, ma non ho necessità di avere una precisione di quel guadagno. Esatto, deve fare solo questo lavoro, rendere di più più o meno simile a chi meno. Certo, però uno è un guadagno aperto.

Open loop a.

Questo è il guadagno ad averlo chiuso closed loop. E se il circuito è questo?

No, in questo circuito se V è zero, VOV è zero. OK, d'altronde ce l'ho qua, no?

VO è uguale a meno R due su R uno per V.

Ok, vabbè qua avete questa slide vi fa vedere esattamente l'analisi che abbiamo appena visto? Ok, il circuito come si studia?

Sfruttando le due assunzioni dell'AMPLIFICATORE operazionale assunzione uno avete 1 1 retroazione negativa sì.

Quindi di meno uguale AD più uguale a zero assunzione OK, scrivete le correnti su resi story di uno uguale V meno di meno fratto R uno che è B su RRI2E di meno meno Bo su R due uguale meno Bo su R due OK attenzione, io ho scelto gli uno in questa direzione e i due in queste direzioni.

Ok che quelle che secondo me sono più convenienti. Potete però.

Invertire questa corrente. Ma attenzione, se invertite il disegno, dovete invertire l'equazione. OK, quindi se ad esempio due fosse stato al contrario, poi qua avreste scritto VO Meno V meno su R due e quindi sarebbe venuto VO su R due.

OK, però attenzione, questa legge di Mirko sarebbe cambiata.

Perché avreste avuto due correnti entranti e quindi avreste avuto di uno uguale meno di due e quindi poi vi tornava tutto egualmente. Va bene, quindi lo studio di questo circuito è totalmente indipendente da come mettete queste due correnti. Ok, io preferisco metterle in sequenza.

Perché?

Perché già so che questa corrente è uguale a questa.

OK, visto che qua dentro non può entrare corrente e allora me le scelgo in questa maniera ed evito di lavorare con dei segni negativi.

Ma il circuito vi funzionerà lo stesso anche se il segno o il riferimento di queste correnti, a patto di utilizzare in maniera coerente l'equazione.

Diciamo la la le le equazioni legge di om e legge ID OK questa è la prima considerazione. Poi vabbè ce n'è un'altra, me la sono scordata vabbè questo qua.

Ah, ecco, sì, l'altra era questa.

Non scrivete le equazioni senza aver prima fatto un disegno e senza aver prima messo i riferimenti di tensione e corrente, perché non ha senso. Ok, se voi mi disegnate questo circuito ma non mi indicate il verso di queste frecce, queste equazioni non hanno senso, chiaro?

Anzi, a me danno un'informazione che ha senso, che voi non avete capito, OK, va bene, OK.

Però non stabilizza, destabilizza per il caso del feedback negativo che destabilizza. Va bene.

Quindi occhio.

Disegno il circuito riferimenti di corrente.

Scrivere leggi di OMO o leggi mirkof solo dopo aver tracciato le i versi delle correnti. Va bene, altrimenti sto discutendo sul nulla e si capisce che avete imparato la lezione a memoria. Ok, non voglio sapere niente, va bene.

OK, andiamo a vedere la resistenza di ingresso.

Cos'è la resistenza di ingresso allora?

La resistenza.

Ogni circuito deve essere sempre caratterizzato da quattro costi, guadagno, resistenza di ingresso, resistenza di uscita e banda passante. OK, allora il guadagno l'abbiamo visto VO globale rispetto AV globale, resistenza in ingresso. Cosa vede da qui?

Cosa vedo da qui?

È il rapporto tra la corrente i uno e la tensione che sto applicando. OK, la resistenza a questo no si sto vedendo questo circuito quindi la residenza d'ingresso per me è quello che c'è oltre B uno, oltre il generatore di B uno.

Cioè cosa vede V uno V? Scusate, cosa vede questo V?

Va bene?

Come la valutate questa resistenza?

Dovete applicare un generatore di test e vedere la corrente di test.

Ma chi sta già facendo il generatore di test e la corrente i uno è già la corrente di test che già ho calcolato.

Però va bene.

E se andate a prendere il valore della vostra corrente i uno vi trovate che era esattamente V su R uno.

Bene, se fate questo rapporto trovate che la resistenza ingresso è esattamente la resistenza R uno OK, come si spiega questo?

Si spiega molto facilmente questo nodo è come se fosse a Massa potenziale nullo, quindi di fatto il generatore gli sta vedendo solo R uno con questo collegato a zero, quindi da un punto di vista circuitale potete ricordarvelo.

Anche in maniera molto semplice.

La differenza qual è?

Che questa corrente poi non se ne andrà verso massa, ma prosegue e mi crea una caduta su R due producendo l'uscita. OK, andiamo a vedere la resistenza di uscita.

Sì che però Vallo a fare senza, perché se tu colleghi due resistenze non è che puoi ottenere un guadagno, è un circuito passivo, quindi puoi ottenere solo attenuazioni.

Ok, cioè l'unico modo per ottenere un guadagno, cioè sopraelevare la tensione e anche dare potenza poi al al circuito e utilizzare un qualcosa di attivo, e questo qualcosa di attivo sta facendo questo lavoro.

E un oggetto oscuro del desiderio lo scoprire della magistrale. Vabbè, cosa c'è dentro? Io devo farvi vedere, basta cambiare su questo corso e vi faccio vedere.

Ad esempio cosa? Cosa c'è dentro?

No vabbè non vi voglio, non vi voglio traumatizzare dai, non vi voglio traumatizzare cosa no ragazzi, il corso è in inglese, io parlo inglese in inglese, ma ormai sì, cosa? Cosa? Questo corso.

Io mi sono detto non si sa mai, dovesse andare fuori che qualcuno mi chiede di fare qualche lezione all'estero eccetera, già c'è il proprio giusto.

Ma perchè avete avete difficoltà con queste slide in inglese? No, spero.

Cioè ragazzi spero di no.

Anzi anzi vi abituo un po' a al all'inglese tecnico.

Cioè voi state facendo un non è che state facendo lettere? Sì, sì, no dico ah vabbè OK, è diciamo un modo per pungolarvi al al al all'inglese è lo studio della lingua inglese, perché purtroppo purtroppo.

Quest'ambito, l'ambito ingegneristico dell'ingegneria dell'informazione non può non conoscere qualunque informazione vogliate reperire.

È in inglese, oggi su Internet trovate tutto e se volete però il tutto aggiornato è in inglese.

Se lo trovate in italiano già è vecchio.

Ok, anche Wikipedia, cioè Wikipedia.

Ma arriviamo all'inglese, trovate 10 volte il materiale che trovate nella pagina italiana. Ok quindi OK, pertanto non lo so può essere va bene, ci siete OK allora stavamo vedendo la resistenza di uscite allora.

Per trovare la resistenza di uscita cosa dobbiamo fare?

Annulliamo tutti i generatori del mio circuito, quindi sostanzialmente quella che è la V la mettiamo a zero che la colleghiamo a Massa. Applichiamo un generatore di test, una VX, anzi una icon X applichiamo un generatore di corrente che è più comodo al al nostro ingresso, è quello che dobbiamo andare a leggere, la V con X La resistenza di uscita quindi sarà il rapporto.

Tra la corrente che sto inserendo dentro e la pensione che vado a leggere OK, quindi devo fare questo processo.

L'analisi quindi conviene farla girando queste due correnti così tanto?

Stessa cosa, basta che poi scrivo delle cose accordate in in questa maniera. Ok cosa così?

Abbastanza inutile. Allora.

Anche in questo caso il circuito continua a funzionare secondo seguendo le due assunzioni, quindi l'assunzione uno e l'assunzione due OK e di conseguenza qui continuate poi ad avere che l'attenzione al modo negativo è uguale alla tensione al modo positivo.

Che anzi invertente è uguale a quello del non non invertente.

Quindi questa tensione sarà zero. Bene, qui avete zero al terminale meno all'altro capo della resistenza, avete zero perché lo state volendo a Massa la corrente i uno è nulla. OK, allora qua avete una corrente nulla.

La corrente di meno è nulla, anche la corrente i due è nulla.

OK, ci serve bene, ma se la corrente due è nulla, la caduta di tensione su R due è nulla.

Qua avete corrente zero, giusto?

La legge Yom cosa vi dice questa tensione?

Almeno questa tensione è uguale Ari giusto? Ma se la corrente è zero.

Questa tensione è uguale a questa edizione e quindi anche questa edizione zero. Questo è zero. Qua vede zero, qua vede zero, questo è zero, questo è il nulla.

Perché non entra legge il Girico, questo è zero, OK, ma se questo è zero, la caduta è zero, quindi questa tensione è uguale a questa tensione, allora V con X zero.

Ok, va bene. Oh, ricordatevi sempre.

A me non me ne frega niente che voi che vi chiedo, alla resistenza di uscire mi dite Ah, è zero perché è bravo, perché?

Perché quello che stiamo facendo qua non è imparare le cose a memoria, è studiare un metodo di analisi.

Va bene a prendere un metodo di analisi perché sto valutando la resistenza di uscita, OK, allora quando valuto la resistenza a un nodo in un circuito devo annullare tutti i generatori indipendente?

La corrente viene assorbita.

Va bene, ci siete? Allora vediamo.

Ho un'altro circuito.

Questo circuito è un circuito di trans resistenza.

Trans resistenza vuol dire che ha un guadagno, che dimensionalmente è una resistenza.

Va bene.

E quindi è un guadagno, diciamo, di tensione su corrente, quindi l'ingresso di questo circuito è una corrente, cioè questo.

Ma non scappa di un pezzo di allarme, giorno quattro, festeggiamo i cinquant'anni della facoltà dell'ingegneria. Vediamo se ci arriva, vediamo se quest'edificio ci arriva, OK?

Va bene, ma per lo meno qua cemento armato flessibile cose dovrebbe resistere?

Allora andiamo a vedere qua.

Quindi nel questo è l'amplificatore sempre invertente, il feedback è questo qua.

Cosa sto facendo?

Sto iniettando della corrente qui dentro, OK?

Inietto della corrente qui dentro e siccome questo nodo è sempre posto a Massa a zero grazie al corpo tributo virtuale o alle potenzialità di nodi positivo e negativo, quello che voi avete è che questa corrente i uno viene pulsata ad essere uguale alla corrente i due o KE.

Vi faccio notare che è esattamente.

Questo circuito la differenza qual è?

Che qua V uno è V fratto R uno.

Cioè prendete questo, questo pezzo qua gli stanno facendo esattamente lo stesso lavoro.

Allora qua voi avete questa corrente che viene buttato su questo OKE, già c'avete questa corrente V.

Questo nodo si trova allo stesso potenziale di questo sono sono lo stesso potenziale e questa corrente i uno OK, può andare o verso R due o entrare qua dentro, ma lì dentro non ci può entrare perché la corrente è nulla e quindi quella corrente è forzata ad andare su R due. Va bene, OK.

Questo io potrei ottenerlo, cioè anche se no l'amplifica della parizionale ottengo questa cosa qua no cioè c'ho sta corrente la compro la butto su una resistenza e poi questa corrente si forza su quella resistenza va bene, quindi non è che cambi, ci siamo molto diversi, però cos'è che fa questi in più questo circuito mi sta mantenendo questo nodo da zero, OK allora se mi mantiene questo nodo da zero.

Vado a scrivere la legge IOM ai capi del resistore R due e ciò zero meno VO è uguale ai due.

Per R due questa è la stessa. Esatto, io devo scrivere esattamente le stesse, le stesse relazioni.

Di prima la relazione che mi manca qual è quella di di con i fratto R uno perché già c'ho II quella è ma non cambia nulla quindi potrò scrivere zero, anzi scriviamola dov'è qua di meno meno VO Fratto R due.

È uguale ai due? Ok.

Poi avete che i due è uguale ai con IE avete anche che la vostra V meno è uguale AV più che è uguale a zero OK.

Combinate queste tre e quello che ottenete è che VO Fratto.

I con i è uguale a meno R due OK, esattamente lo stesso circuito di prima.

Questa è un'amplificazione attenzione, non amplificazione di trans resistenza va bene.

Come può essere utilizzato questo circuito? E vi ricordate il Fotodiodo?

Il fotodioro che faceva era un diodo dove se veniva illuminato questo qua veniva descritto come un generatore di corrente che dipendeva dall'illuminazione va bene, glielo metto qua, ci metto un fotodiodo qua questo circuito sta perfettamente intero, metto qua un fotodiodo.

Quando questo fotodiodo viene illuminato spara della corrente verso il basso.

E quindi questa attenzione qua dipende dalla voce OK, quindi può essere un rilevatore di corrente attraverso un fotodiode, no?

Se se spara verso il basso no, il guadagno è sempre lo stesso.

No diciamo allora il guadagno è no se la se la corrente verso il basso mi cambiasse, cioè una corrente verso il basso mi tira su questo, una corrente verso l'alto come questo me lo tira giù.

Quindi c'è un modello per cui è una mitigazione negativa OKE quindi lo cioè lo utilizzo come.

Mi fate amplificare il segnale luminoso perché mi dice quanta luce mi dà un'uscita proporzionata alla luce che arriva nel fotodiodo. Sì, vabbè, ma anche se non sparo verso l'alto mi dà la luce che arriva nel fotodiodo. E vabbè, c'è un segnale negativo che vuol dire?

Cioè quello.

Poi dipende come lo interpreto io.

Va bene, non è che cambi molto.

Cioè la cosa importante esatta è che sta trasformando resistenza, intenzione, scusa, scusate corrente, intenzione va bene, voglio dire che è quello che io posso fare buttando una corrente su una resistenza. Però attenzione, quando butto, no?

Non è che dissi quando butto una corrente su una resistenza, la tensione è una tensione che produco.

È una tensione differenziale.

Cioè devo andare a leggere i due capi della resistenza, no?

Qua invece leggo questo.

Non solo amplifico rendo questo nodo indipendente o K.

Perché la resistenza?

Se se collego questo a una resistenza, se questo generatore di corrente è un generatore ideale di corrente, cambia poco, ma tipicamente quello ci avrà una sua resistenza interna, no?

Quindi io lo collego a un'altra resistenza lo lo lo vado ad alterare la resistenza complessiva.

Va bene, qui invece è una situazione estremamente ideale e la situazione estremamente ideale la vedo dalle due resistenze, cioè un gioco, perché la resistenza d'ingresso R in è zero, la R in come la valuto e la tensione ai capi di questo generatore.

Ok, diviso questo generatore di test, ma la tensione di capire questo generatore di zero perché esatto le 2, 9 e zero va bene quindi la R in zero la R alt e metto un generatore di test qui OK, annullando questo generatore qua, quindi questo lo devo levare, ma ho praticamente esattamente questo circuito qua, anzi addirittura con R uno che tende a infinito.

Ma è lo stesso perché questo modo è zero e qua non categorie, quindi questo è zero.

Quindi la stessa analisi mi potete fare OK, quindi anche la resistenza di uscite è zero, ma se avessimodettocherinezeropercher. in è uguale ad R uno, ma R uno insieme a un generatore di corrente è la stessa cosa, no, lì è zero.

Che tipo è? Massa? Perché?

No se ci metto se io, no se io ci metto una R uno qua la resistenza è R uno.

Però siccome se lo pilota con un generatore di corrente, al generatore di corrente non gliene frega niente del CR uno, ma la resistenza è R uno, il problema non è una resistenza in serie, il problema è se ci fosse una resistenza in parallelo.

Va bene, OK, va bene.

Quindi questo diciamo fa è un circuito che può servire da convertitore corrente?

Tensione? Sì, le volevo chiedere, non l'ho più sentita bene.

Vorrei dire per la R aut, cioè la r. in è chiaro che poi è zero la R aut e pure zero perché avete l'analisi esattamente di questo circuito.

Ok con R uno che va infinito, ma non cambia nulla perché comunque vi continuerà a valere la relazione per cui i con uno è uguale a zero, quindi con due anche quello è uguale a zero.

Continua a valere il fatto che V meno è uguale AV più ed è uguale a zero ai capi di R due non scorre corrente EVX è uguale a zero.

Ok, certo, ci rifacciamo a questo qui. Ok, va bene, grazie dalle stesse equazioni di questo circuito. Va bene? Sì, sì, va bene, grazie. Ok, questo è un'altro circuito.

Ora, non mi ricordo.

Nelle slide precedenti c'era però.

Ma quanti? Ce ne sono no bizzeffe, o l'operazione è spiacevole, va beh, non li finiremo. Sì, sì, questo questo è l'altro circuito dove prendo l'ingresso.

Vi ricordate quando abbiamo fatto la retroazione? No, vi ho detto abbiamo due ingressi, OK esatto invertente non invertente, questo è quello, l'ingresso non invertente va bene, quindi prendo.

La mia uscita la retrozione sempre all'invertente OK tramite R2R1E.

L'ingresso invece di metterlo a questo piedino lo metto direttamente qua.

Certo si utilizza la retroazione positiva si utilizza.

In quel caso però il mio circuito sto facendo un'altro lavoro, lavoro in maniera non lineare e mi lavora tra le alimentazioni per non iscriversi per iscriversi.

Così interessante.

La programmazione è facile, è banale, qua ci sono le cose divertenti allora dunque vediamo come funziona questo amplificatore, allora per lo studio di questo amplificatore conviene, ma anche qui è una Convenzione.

Poi se scrivete l'equazione in maniera accordata va benissimo lo stesso ribaltare queste due correnti.

Ok, ma giusto per evitare di lavorare con dei disegni negativi, va bene allora in questo caso voi cosa avete?

Stiamo prendendo questa come corrente i uno e questa in questa direzione in maniera accordata con le correnti due già so che i due sarà uguale agli uno.

Il perchè la legge mirkoff a questo nodo mi dice che la i due dovrebbe essere uguale alla i uno più la corrente che entra qua dentro. Certo che vale sempre, ma questa la corrente che entra qua dentro è praticamente nulla.

Per cui posso dire che i due è uguale agli 1. Sì, dipende se c'ho un solo ramo.

Ah, OKOK va bene, va bene però cioè sì, questo sì, infatti OK, quindi i due è uguale a uno.

A questo punto dobbiamo scrivere le leggi di home su R due e su R uno. Ok, avendo però presente che il nodo meno è sempre uguale al nodo più, ma questa volta il nodo più è V OK, quindi dove trovo V meno ci devo mettere V?

Ok, quindi V meno è uguale Ave allora su R due scriverò VO Meno V fratto R due è uguale AV meno, cioè V -0 fratto R due.

OK, questa è i due, questa è i due.

Va bene, prendiamo tutto quello che c'ho con viola, lo mettiamo a sinistra.

Tutto quello che ho con i lo buttiamo a destra, che è quello che otteniamo.

Alla fine sarà VO su R due è uguale AV uno su R 1+1 su R due.

Cioè VO su V è uguale ad uno più R due su R uno. Questo è il mio guadagno.

Guadagno che a differenza della configurazione invertente a parte positivo ma non può essere minore di uno.

Nella configurazione invertente poteva avere anche un guadagno negativo ma attenuato tipo 0-0 5 qua sotto uno non posso scegliere io OK ci siete?

Vabbè e qua c'è poi come si analizza questo circuito, ma è sostanzialmente quello che abbiamo detto. Ipotesi uno, assunzione uno V meno uguale AD più uguale AV scrivo le due correnti.

Ipotesi due i meno è uguale a zero e quindi uno è uguale a due e vi trovate automaticamente il risultato finale OK.

Anche in questa situazione è abbastanza facile andare a ricavare, in questa configurazione, le resistenze di ingresso e di uscita.

La resistenza di ingresso è quella che vede il generatore di.

Il generatore V non è attaccato V al terminale V più qual è la resistenza al terminale V più infinito e quindi è infinito. Non devo fare nessun incontro.

Ma perchè l'assunzione diciamo del Ah è una proprietà? Niente da dire OK, resistenza di uscita.

È sempre la residenza a questo modo.

Ma attenzione, quando cortocircuito questo qua, questo generatore, il circuito che devo andare a analizzare, ad analizzare è esattamente quello lì, perché la rete è la stessa.

Io ho cambiato tra la configurazione invertente e la configurazione non invertente.

Io ho semplicemente cambiato la posizione del generatore di ingresso quando vado a valutare la resistenza al modo di uscita.

Il generatore ingresso va cortocircuitato e quindi la rete mi torna a essere la stessa OK, e quindi avete già la conoscete ed è zero OK, quindi una cosa in meno però sì, la uscire è sempre zero, c'è quel nodo sempre zero.

Ho 1 1 circuito particolare, un caso particolare di questa configurazione non invertente è il partner, cioè il circuito che guadagna uno e che in realtà serve a disaccoppiare, diciamo un.

Come dire due circuiti tra di loro. Ok, può fare da disaccoppiatore di imperenze se volete.

Dunque per far guadagnare uno questo affare se vi ricordate il voi dovete avere uno più R due su R uno e quindi dovrei avere R 2 0 ed R uno la metto infinito cioè non la metto.

Quindi ottenete automaticamente OK, ce l'avete qua? Inseguitore Unit Game but, cioè buffer al guadagno unitario o voltage Follower inseguitore di tensione perché la tensione in uscita insegue all'ingresso il valore di R uno e infinito è il valore di R 2 0 e quindi ottenete questo circuito qua.

Questo è un circuito estremamente ideale.

La resistenza di ingresso infinita resistenze di uscita nulla disaccoppiare che vuol dire e si no, non diciamo supponete che voi avete di avere questo il vostro segnale qua avete una resistenza di d'ingresso questo qua quindi è il vostro circuito. OKE, volete attaccarlo?

A un carico ora se voi fate direttamente questa connessione qua la vostra tensione di uscita.

VOE vi diventa il partitore, quindi sarà RL diviso RI più RL per vigon IOKE se RL è piccola.

Se RL è minore di RI, non avete un buon trasferimento.

Ok, pensate un po' alle cuffiette col cavo del vostro lettore audio, no?

Magari queste cuffiette all'uscita del del vostro lettore audio ha una bassa, ha un'alta impedenza, OK.

E queste cuffiette sono ad esempio un'impedenza più bassa. Va bene?

Ora mi pare che questo l'uscita di un affare di questo genere sono tipo 32 ohm.

Se provate ad attaccare questo qua alla cassa, una cassa abbastanza banale di un di un amplificatore eccetera, magari sono 8 ohm, sei ohm eccetera.

È chiaro che avete un abbattimento del guadagno.

Va bene perché avete sei ohm della cassa finale e diviso 6+32.

Che quindi avete sicuramente una perdita notevole di efficienza. OK, non parliamo del trasferimento di potenza, però parliamo proprio del trasferimento di tensione.

Se va bene allora come faccio a trasferire la tensione totale in questo circuito mettendo un circuito di questo genere che disaccoppia questo circuito che magari ha un'impedenza alta rispetto a questo circuito che ha un'impedenza bassa e quindi ho una roba di questo tipo?

Questo è il mio R i questo sarà il mio V con i qua faccio un circuito in questa maniera e vado a pilotare RL bene in questo caso.

Vigon I si trasferisce interamente qua EVO è esattamente uguale a vigon i senza alcuna partizione. Okay, qui non entra corrente, quindi l'intera vigon i da vigon i non scorre corrente. Ok, allora la vigon I.

E di ce l'ho direttamente al PIEDINO positivo. Cortocircuito virtuale, dico i ce l'ho qua questa cosa tra le poche cose che ci hanno insegnato, diretto debito, ci avevano detto che si poteva realizzare con un questa è satira politica, con un trasformatore da un guadagno unitario. È la stessa identica cosa, giusto?

No, il trasformatore è un qualcosa che comunque ha una sua impedenza intera, nel senso potete diciamo no, il trasformatore comunque ce l'ha un'impedenza, no, il trasformatore ha un'impedenza di uscita.

No, no, no. Se io se io guardo no, allora se voi qua mettete un trasformatore da questo lato, voi vedete una resistenza che dipende da quella come è fatto il trasformatore da quello che c'è, quando cioè qua l'impedenza che vedete zero OK, cioè voi state caricando questo con un'impedenza infinita e qua avete un generatore di tensione pilotato con resistenza nulla che sta pilotando RL.

Va bene dai, ci penso io a farvi diventare ingegneri, non ti preoccupare.

Va bene? Oh, qua ci sono un po' diciamo un quadro di riepilogo dei vari amplificatori.

Questo è l'invertente, questo è un invertente guadagno di tensione, resistenza di ingresso e resistenza di di uscita.

Bene delle configurazioni che abbiamo appena visto sì, allora posso fare 1 1 buffer di tipo.

Invertente se faccio R due uguale R uno il guadagno è unitario, però attenzione, l'impedenza d'ingresso è R uno OK, per cui potrei comunque utilizzarlo per tra virgolette disaccoppiare però mi devo scegliere un R uno che è più grande ovviamente di questa di questa RI OK.

Quindi non è preciso e comunque otterrei un qualcosa che è un'inversione di segni.

Va bene? OK, Oh, vediamo cosa possiamo fare un'ulteriore applicazione di questi amplificatori.

Quanto manca?

Vabbè qua niente ve la faccio, ve la faccio intuire vai ora sto andando.

Intuire così, giusto per no, non dovrebbe saltare la registrazione.

Allora avete presente i mixer, il mixer, il mixer, quelli là IDJ eccetera che fanno il canale eccetera? Eh, ma che fai il mixer vi prende diverse fonti sonore.

E no, e le va a convogliare le somme e le va a convogliare tutte un'unica uscita.

Non solo io posso regolare quale fonte sonora posso variare e a seconda della resistenza eccetera.

Benissimo io mi sono sempre chiesto ma come fanno ste cose?

Cioè poi finalmente elettronica capi come li facevano più o meno diciamo qual è lo schemi questo? Ok, questo è un mixer a due ingressi, questo è un canale.

Questo è il C g uno, questo è il CG due.

Va bene.

Credo poi che queste resistenze siano delle resistenze logaritmiche, perché l'orecchio ascolta in maniera logaritmica. Ecco questo questo dettaglio, vi confesso.

Una cosa però il principio è quello, allora quest'affare vi fa.

Si può studiare tramite la sovrapposizione degli effetti. Ok, perché il circuito è lineare, quindi sovrapposizione degli effetti.

Teorema dell'ELETTROTECNICA, allora fate agire, fate agire, fate agire B uno e cotta circuitate degli due. Ok, ora, attenzione, quando fate questo lavoro però la resistensione due, continuate ad averla, no?

E quindi com'è che R due non vi rompe le scatole?

E perché guardate se questa R due sarà collegata tra questo nodo che è abbassa e quest'altro nodo che è abbassa?

Quindi mi dovete dire quest'affare OK non me lo potete saltare questo passaggio quando lo spiegate quindi va bene.

Quindi quando porto circuito p due R due si trova tra massa e massa e quindi non entra in gioco, la sua corrente sarà sempre zero.

Allora questo circuito si riduce al circuito che abbiamo visto prima.

No al circuito invertente il cui guadagno è meno R tre su R uno OK, quando faccio il giro EV due corto circuito V uno, la R uno è tra massa e massa e non entra in gioco, la sua corrente sarà nulla.

E il circuito questo qua diventa il circuito invertente.

Con guadagno meno R tre su R due basta questo, due canali, tre canali, tutti buttate tutte. L'unico nodo, quello questo si chiama nodo sommatorio perchè sta facendo mutamento la somma che è.

Sì, quello è quello, è esattamente solo che lui, Arena, che fa?

Si tira un filo che non si sa bene chi filo è, lo mette in un cerchietto dove ci mette più OK, benissimo, io che cosa devo fare?

Invece devo prendere questa pensione convertirla in corrente tramite questa resistenza, perché di fatto questo qua converte corrente, questo converte corrente, questo converte corrente e questo è un nodo sommatore dove?

Dovete venire alla magistrale di elettronica? Domande.

Sono le stesse? Sono le stesse.

Infatti allora queste sono le mettiamo al massimo.

In realtà poi questo richiederebbe un'alimentazione duale.

Questo tipo 10+10 volte -10 volte, ma ci sono operazionali che io potrei farvi funzionare tra zero e 10 volte.

In questo caso però queste tre masse non possono essere zero.

Perché altrimenti non avrei la possibilità di avere segnali negativi.

Allora gli devo mettere qua una massa così detta massa analogica, cioè il di di mezzi.

Quindi metto ad esempio 5 volte, 5 volte, 5 volte.

Sposto tutto esatto in modo che l'escursione del mio segnale è centrata su 5 e si muove tra 10 e zero.

Faccio solo uno shift esattamente verso l'alto e di tutto, di tutte le tensioni del circuito singola.

La massa.

La massa logica è la massa è intesa la massa attraverso la quale si muove il segnale, non la massa vera e propria del circuito.

Va bene, c'è il grande OK, vabbè, questo poi lo vediamo.

Un po' più in dettaglio. Va bene, ci sono domande? OK, va bene, ci vediamo OK domani, domani alle 8, mi raccomando.

Come sempre.
