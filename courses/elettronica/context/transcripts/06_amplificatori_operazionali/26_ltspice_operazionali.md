# 26 LTspice-it-IT

Vabbè, è da 20 minuti che io penso lo sto dimenticando. No, questo no, sto dimenticando qualcosa. Ok, professore, il MODELLINO che ci ha dato lei è quindi ideale o reale? Non ho capito.

Allora è un modellino.

Che emula il comportamento reale del dell'Amplificatore emula che vuol dire questi modelli tipicamente di Amplificatori operazionali non sono fatti a livello transistor, cioè dentro difficilmente troverete dei transistor, ma si chiamano macromodelli OK, perché sono diciamo dei modelli più veloci in fase di simulazione.

E permettono di descrivere in maniera comportamentale il funzionamento di questo dispositivo.

Non vengono dati modelli a livello transistore, anche per un problema di come dire brevetto.

Copyright se io ho il modello transistorent un'altro potrebbe fare la stessa cosa, no?

Quindi invece col macro modello uno continua a non sapere cosa c'è dentro ma può capire il comportamento del dispositivo. Va bene?

Quindi tipicamente un amplificatore operazionale può essere descritto a livello transistor, quindi proprio mettendo i vari mosfet collegandoli in maniera opportuna tra di loro quello che però avete e quindi tipicamente per amplificatore operazionale ad uso commerciale, cioè quelli che andate a comprare nei negozi, vengono forniti in Spies dei macromodelli circuita.

Okay, tant'è che dentro avete anche degli elementi ideali, cosa questo amplificatore invertente?

Il modello elaborazionale ti serve e questo file qua a questo punto quindi devi mettere.

Lib il nome di questo file P 4 8 2. 5 certo.

Toh è nella stessa cartella percorso intero ma mi dovete dire da quale libreria prenderla.

Professore mi scusi, dopo aver messo X uno i vari piedini, il nome di quello che devo mettere poi punto Lib. Lib è il nome del del file.

Cir attaccato tipo. Lib, spazio nome del file. Cir.

Lei pare che non l'ha programmato ma in vita sua ingegnere, e non lo so, mi sembra strano col col sottocircuito, cioè non l'ho fatto mai come li abbiamo fatti l'altra volta i sottocircuiti.

Vabbè sì era diverso, era più facile questo.

E poi ovvio che lo deve spaziare. Live, spazio e percorso del file no il nome del file se lo mette nella se le conviene lavorare in una stessa cartella. Ah OK OK.

E ci sono domande che non mi aspettano.

Gli informatici, prima i nodi e poi il nome del del Sottocircuito XX, questa è la prima lettera, poi X Pippo.

I nodi del del circuito quindi saranno.

Cosa vuole?

Prima l'invertente non invertente, quindi deve essere 03124 perché l'ordine deve essere quello lì. Ci siete, qualcuno l'ha fatto stare in transitorio, siete lenti.

Ok, torna, si segue e cosa stai visualizzando?

Allora quando si fanno questi circuiti si devi visualizzare sempre l'ingresso e l'uscita. Va bene? Ok, va bene qualcuno da casa.

Io l'ho fatto, ma a un certo punto mi dà tipo un errore, non lo so, Condividi lo schermo, vediamo, aspetti questo? Vede quello che vedo io?

Sì, la finestrella sì, vabbè sì, questi sono commenti, Eh vabbè, Eh sì, ma tutto il resto?

Eh ma tutto il resto cosa?

Cioè non ho capito questo comprende pure le resistenze o no?

No EE allora OK che non torna, non capivo.

Ah OK, allora un secondo Eh sì, però ora io non vedo più il circuito aspetti che me l'ero disegnato da qualche parte OK, ce l'ho qua, quindi win c'è già R uno.

La 5 3 è un K perfetto.

R2R233E41K1K è buono, più giusto.

E le alimentazioni?

Le alimentazioni di uno e due? Certo, con un VDD puoi mettere VDD tra uno e zero 10, EVSS tra due e 0-10.

È buono più che mi pare.

Vedi run t quattro EV quand'è V tre l'ingresso giusto? No V5VV5V5.

Ok perfetto, vabbè a parte il fatto che uno è blu su sfondo nero e fa veramente schifo.

E vabbè purtroppo.

No, io li cambio. Se vai nel martello là, cioè vicino all'omino che corre c'è il martelletto perfetto qua ci deve essere da qualche parte perfetto, qua colore allora intanto data trace suite e lo spessore della traccia lì mettigli due lì te la fa un po' più grossa.

E poi color skin sotto va bene, qua ti puoi cambiare tutti i colori che vuoi io tipicamente per farlo vedere a schermo lo metto bianco, la voglio dire, lo sfondo, sì, lo sfondo bianco.

Poi cambi i colori, tutte le curve c'ho tutta una e lo sfondo.

Se devi cliccare sullo sfondo sotto c'è il Select High background e metti i colori e lo sfondo. Esatto va bene, OK.

Font size, metti 16 font size che è qui allarga bravo così puoi fare la tesi già bravo.

Ah finalmente ora così si vede alloraiointantomimettovd.de VSS.

L'alimentazione l'hai messa? Vabbè, riprendo qua a condividere. Sì, sì.

Ok, qualcun altro vuole condividere, avete fatto tutti, va bene.

Una cosa che possiamo vedere qui è ci siete tutti, l'avete fatto tutti, vi torna, va bene. Vediamo la punto. TF, la punto TF vi ricordo che vi dà la transfer function.

Che è del vostro circuito.

Quindi cancellatela.

Tram e attivate invece questo questa linea di comando. TF.

TF dovete specificare il nodo di uscita e un generatore in ingresso, quindi sarà il nodo di uscita V quattro.

Il generatore in ingresso è esattamente quello che avete chiamato V in OK.

Vi restituisce tre cose, il guadagno tra uscita e ingresso, attenzione che il guadagno ve lo restituisce in continua, cioè a frequenza, praticamente nulla.

Quindi un guadagno di piccolo segnale a frequenza quasi nulla.

Poi vi restituisce la vi torna la resistenza di uscita, che idealmente abbiamo valutato a lezione essere esattamente zero. Ok.

È la resistenza in ingresso che per questo circuito abbiamo valutato essere pari ad R uno, cioè un chilo. Ok, OK, se andate a fare questa simulazione dovreste ritrovarvi questi valori.

I valori ve li ritrovate per chi ha qua.

Ora viene trattato in maniera differente tra Mac EPC nel PC ve la trovate sul file di log, quindi dovete aprire il file di log.

Leggete direttamente questi valori numerici sul Mac, non mi chiedete perché vi apre il grafico e poi dovete aggiungere delle tracce come se stesse aggiungendo delle diciamo delle figure vi dà dei valori di traccia costante di cui uno è il guadagno, un'altro è.

La resistenza in ingresso un'altra resistenza in uscita.

OK qui vi conviene poi splittarli in tre curve no io vabbè avevo preparato già delle cose ieri dov'è qua inverting opamp è una roba di questo tipo e se faccio la punto TF il Mac vi dà questo se aggiungete le tracce.

Potete aggiungere i tre pezzi, ovviamente lui ve li dà tutti nella stessa riga, quindi non si capisce molto bene.

Potete fare un add plot panel.

OKE splittarvi i tre pezzi, basta spostarli nei vari plot panel differenti, quindi la funzione di trasferimento.

Se vedete potete leggerla efficacemente con un cursore.

E questo è 999.9 Milli.

E questo è il guadagno, praticamente uno OK ed è 1 1 con un errore, dunque della sostanzialmente quarta cifra decimale.

Quindi questo è compatibile col fatto.

Se vi ricordate l'errore era proporzionale a uno su t che è il vostro Y va bene.

Quindi qua avete un errore di 100 microvolt OK, cioè 100 per 10 alla -6, quindi 10 alla -4 che è più o meno compatibile con un uno su t dove t è circa il vostro 20.000 OK.

Poi in realtà avete qui un beta di un mezzo, quindi è esattamente 10.000, quindi torna molto bene.

Poi avete la resistenza di ingresso e questa qua anche questa è molto simile o molto prossima no, questa è l'uscita scusate resistenza di ingresso l'avete qua e questa qua è molto prossima di un chilom.

I 45 che vi vedete qui sotto sono trascurabili e dipendono anche quelli dal guadagno d'anello finito.

Ok dal vostro guadagno dell'AMPLIFICATORE è finito.

E infine la resistenza di uscita e come vedete questa qua sono 23 million. Ok, quindi 23 million è estremamente ridotto.

Anche questo calcolo l'abbiamo fatto quando il guadagno era finito.

E se vi ricordate la vostra R zero sostanzialmente diviso uno più t bene quindi è la vostra R 0/10.000.

Circa. OK, se andate a vedere il datasheet, grossomodo la resistenza di uscita di questo operazionale si trova intorno ad anello aperto, si trova intorno ai 200 ohm, e se fate 200 ohm diviso questi 10. 000 cocci vi trovate esattamente questo valore qua. Va bene, quindi torna più o meno tutto OK, possiamo passare all'altro, sì.

Ti puoi ripetere dove? Cioè noi la la r. at abbiamo detto che ci verrebbe la nostra RAC qua ad anello aperto. Sì, la r. at è la R ad anello aperto OK quindi quella che è proprio del del nostro amplificatore se riuscissi a polarizzarlo ad averlo ad anello aperto OK, questo è un valore tipico ovviamente perché dipende dal è circa 200, dipende dal dai componenti attivi OK.

La R out è praticamente circa R zero in open loop fratto uno più beta per il guadagno di tensione OK, la R zero è grosso modo sui 200 ohm, lo posso leggere al datasheet se ben ricordo, e questo qua è circa 1+10. 000 OK Beta in questa configurazione è un mezzo.

Perché di quanto sto riportando in retrazione il mio segnale di ingresso è il partitore tra R uno ed R due fa un mezzo e se vi ricordate la con V era circa intorno ai 20. 000 OKE quindi quando fate questo qua voi avete il vostro 200 quindi 1234 OK home.

Che fanno circa 20 million OK quindi noi generale R zero, cioè per sapere che 200 lo vediamo dal la PDF che ci ha inviato dove lo dovremmo vedere?

Se dal PDF che vi ho inviato lasciatelo così, ci sono ci sono le tecniche per per vederlo, per fare la la tra virgolette misura nel.

Col simulatore però andiamo oltre OKOK grazie va bene OK sì, prima di fare il circuito dopo abbiamo detto intanto, anzi fate un'altra cosa, rimanete sempre su questo circuito, mettete.

Alla vostra R due mettete il valore di 10 KE quindi facciamo un'amplificazione di 10 quindi come l'ha fatto prima non amplificava praticamente cioè era un sì diciamo avevate il guadagno pari a uno OK che poi era 0 99 infatti uno faceva l'inversione di sempre ma la punto C non serve.

La punta CE infatti poi avevo dimenticato anche e facciamo anche la punta C OK OK, a posto cosa? Allora non è un filtro, quella è la banda passante finita.

E l'amplificatore operazionale va bene, nel senso che se volete.

Si comporta da filtro ovviamente, però se volessi fare un filtro dovrei essere più preciso, no?

Quella dipende poi dai parametri interni e l'amplificatore, un filtro.

Io devo essere sicuro che il filtro a quella frequenza no, a quella frequenza più o meno il 50% va bene no no, però giusto per farvi vedere cosa cosa succede?

Allora io posso visualizzare qual è la punta c, la tensione nodo quattro e se vedete ad esempio qua ho il mio guadagno che è 20 DB, ben 19996, ma sono 20.

E poi la mia banda OK che è qui. Va bene, la banda è dove da 20 io scendo di tre DB.

Quindi posso andarlo a calcolare andando a spostare il cursore quando mi trovo oppure mettendo due cursori se volete che forse è la cosa migliore, quindi ne metto uno al centro banda.

Il secondo cursore me lo sposto qua e vado a leggere quando la differenza.

Quindi questo numero che trovate qui sotto è -3 o tre, quindi siete qua e di conseguenza la banda di questo circuito è 338 kilohertz.

Perché è il cursore, uno che si trova qua va bene, ci siete.

Il primo in questo caso è quello a destra e lo leggo da qua no, perché questo è più grande di questo.

Quindi il primo è quello là a destra, cioè devo devo leggere poi il primo, questa è la differenza, la differenza mi serve solo per vedere quando c'ho diciamo I -3 DB rispetto alla continua OK.

Allora questo circuito vi faccio notare che sta guadagnando 10 ed ha una banda di 338 OK.

Se vi ricordate nel Datasheet c'era 4 MHz no?

Quindi questa banda in realtà è quasi un decimo anche di quella.

Andiamo a vedere invece qual è la banda.

Del circuito se lo sto facendo lavorare da buffer o da buffer invertente, quindi se avete proprio 1KE1K no scusa da buffer se avete da un amplificatore impertente va bene quindi ritornando a non avere un'amplificazione pari a 10 ma un'amplificazione pari a uno OK allora in questo caso devo.

Mettermi qua visualizzo V quattro ovviamente parte da zero decibel, OK perché il guadagno è unitario.

Sposto il cursore al solito dove sono a -3 DB e siamo più o meno qua e se vedete qua invece sono quasi a 2 MHz.

Ok allora qua avete un fenomeno strano che è tipico dei circuiti retroazionati e lo vedremo nelle non quando parliamo delle non idealità del vostro amplificatore, però ricordatevi per la prossima lezione quando ne parleremo di questo amplificatore operazionale.

Che in configurazione invertente, stessa configurazione con un guadagno pari a -1 aveva 2 MHz di banda con un guadagno pari a -10, invece ne aveva 388, insomma 320 chilohertz eccetera.

Quindi sostanzialmente tra 03E04 megahertz va bene.

La prossima lezione capiremo perché, OK?

Ora tornate sempre su questo circuito e vediamo un'altra cosa, mettete sempre un'amplificazione di 10, quindi riportate R 2 10 K, rifacciamo sempre l'analisi in transitorio e qua mettete un volto di ampiezza.

Sto guadagnando 10 quindi metto un volti di ampiezza e questo vuol dire che questo circuito dovrebbe amplificare 10 volte, quindi in uscita io dovrei ottenere una tensione o una sinusoide invertita rispetto a quella originale ma di 10 volte di ampiezza.

Però già so che non la non la otterrò perché l'alimentazione è tra +10-10 quindi verrà tagliata sicuramente OK.

Andiamo a vedere cosa succede e quindi visualizziamo l'ingresso V 5 e l'uscita AV quattro. Cosa no, non c'è un offset no, il problema è che taglia perché l'alimentazione è a 10 volt, io sto alimentando a +10 volte, quindi quando lui sale verso i 10 volt ad un certo punto non ci arriva più, viene uno.

In teoria dovrebbe arrivare 10 volte, però sono troppo vicino all'alimentazione.

Gli ho detto all'alimentazione non ci arriverà mai.

Allora ci sono degli amplificatori operazionali che riescono ad arrivare molto vicino, tipo 100. 000 volte di differenza, 50.000 eccetera.

Si chiamano rail to rail, nel senso che è possibile.

Lì la massima escursione è la V questo non è un amplificatore di questo tipo, non è rail to rail.

OKE, avete dei muri no?

Leggermente sotto la VDD, cioè sotto quei 10 volt e leggermente sopra la VSS. Va bene?

Se prendete il cursore potete vedere qual è il massimo valore e allora ad esempio qua sopra io non riesco ad andare sopra 9. 1.

Quindi rispetto alla VDD avete un volt che vi dovete sempre lasciare?

Ok, e analogamente rispetto alla VSS anche qua è simmetrico, 9. 1 avete quasi un volte che gli dovete sempre lasciare, va bene?

Quindi se vuoi ad esempio mettete invece una sinusoide di 0.8, lui arriverà tranquillamente a più o -8 volte e vi farà la vostra sinusoide completa. Ok e questo lo cambiate in 0.8.

Probabilmente anche zero. 8. Ok, la sinusolide ve la fa molto buona.

Poi quanto buona si può andare a vedere con una analisi di distorsione armonica una punto fourier e vi dà misura e contezza di quanto è buona questa sinusoide. Ok, ci siete, va bene.

Oh andiamo a vedere poi vabbè questo amplificatore non invertente quindi basta cambiare, girare un po' di nodi e riusciamo a fare quest'altro tipo di amplificatore.

Qua mettiamo anche un carico, ad esempio un chilo, questo guadagnerà due messo così perché avete uno più rapporti resistenza R due su R uno.

Sì, sì, l'alimentazione è la stessa.

Non ho messo le alimentazioni, ma sono le stesse, dovete metterle sempre quello, dovete cambiare solo le disposizioni dei nodi. Va.

Che c'è qualche pazzo che si vuole iscrivere alla magistratura elettronica?

Ah ah c'è qualcuno ah bene Ah qualche ma c'è più di uno.

Ce n'è più di uno questi iscarioti.

Voi niente che siete qua sempre presenti.

Comodo automazione ma automazione vergogna.

Altri chi è per telecomunicazioni?

Nessuno telecomunicazioni, zero dice no.

Troppo complicato. Facciamo un sondaggio, chi è per informatica rimane qua un informatico.

Pure Madonna, tu usi sempre il ca, cioè devi scrivere informatica, devi fare il percorso giusto per quello di informatica no, elettronica me lo do per ultima.

Che vuoi fare?

Automazione a Torino?

E quindi gli incontri col professore Rizzo, col professore Rizzo di Catania, vabbè.

Basta.

E se volete fare l'elettronica me ne andate a Torino, non dovete andare.

E rispetto a Torino sì, fate il codice se andate nel sito.

Ci sono il corso di elettronica, tre docenti che sono il top ranking del del delle riviste di pubblicazioni scientifiche, è l'unico corso di laurea che ha altri tre docenti, due sono gli stessi 3, 3 docenti che sono i triplo e fellow ora avere la fellowship nel triplo euro vuol dire che insomma hanno realizzato delle cose abbastanza.

Piuttosto che hanno dato un contributo notevole alla comunità scientifica.

Quindi cioè poi il taglio che diamo noi è diverso da quello che dà un elettronica a Torino? No, noi siamo molto, ma per forza di cose c'è, abbiamo l'SD qua e quindi c'è diciamo è un'elettronica molto orientata, più orientata verso il circuito integrato e quindi la fabbricazione, la costruzione di circuiti integrati.

In altre parti d'Italia fanno molto dispositivi, in altre parti d'Italia fanno digitale e così via.

Torino chiaramente ha un'azienda automotive molto forte e quindi c'è un elettronica molto orientata verso l'automotive.

Allora è molto si, è sicuramente molto settorializzato.

Però devo dire che il tessuto industriale del Nord è anche quello, è molto settorializzato, per cui iper specializzarsi al Nord diciamo, secondo me è sempre uno svantaggio, ma uno il lavoro lo trova iper specializzarsi al sud rischia e poi va a fare fotocopie. Ecco.

Va bene se vuole rimanere al sud. Ah, attenzione, poi però OK, l'avete fatto sto coso funziona Eh?

Da casa ci siete, ok, lo dovrebbe amplificare voi dovreste ottenere. Professore, io l'ho fatto, il guadagno mi viene due e dovrebbe tornare.

L'unica, l'unica cosa. No, no, non c'è un però in realtà glielo dovevo dire prima, quando prima abbiamo cambiato R due da Unkadiecikandandoafarel'analisi. it F quindi della funzione trasferimento non mi ricordo quale delle due aspetti che glielo dico.

La l'impedenza di uscita veniva aumentata di un ordine di grandezza.

Che è quella che dovrebbe essere zero, solo che se sono 23 Milli è zero, se sono 230 milli non lo so.

Cambiando il guadagno giusto?

Cambiando il guadagno sì, cambiando R due mettendolo da un Ka 10 K perché anche quella dipende da questo.

La R zero che è costante 200 ohm circa e poi vi cambia beta V cioè vi cambia beta.

Quando le due resistenze sono uguali, il beta è un mezzo OK.

Quando le due resistenze sono 1 10 volte rispetto all'altra, questo beta è un undicesimo OK, perché beta è sempre R uno fratto R uno più R due. Esatto, sì, sì, certo, sì, sì, chiaro.

E quindi l'undicesimo è parente di un decimo.

Il che vuol dire invece di avere 20 million ce ne ho 200 million eh, ma non non è tanto approssimabile a zero, penso. Cosa va bene?

Va bene lo stesso che vado a mettere se vado a mettergli come carico 100 home, cioè OK, Ah ma io sono un ******* cioè a me viene il guadagno due, ma io non ho messo il carico.

Vabbè, ma il carico non cambierà molto no dico non mi cambia sul guadagno però dico io non l'ho messo così, ma non cambierà molto nemmeno va bene, vi dovrebbe tornare quindi una roba di questo tipo qua nemmeno io l'avevo messo il carico. RL, cos'è tra 4E01KOKE quindi abbiamo la vostra V5EV4 TAC, avete questo?

Dovreste ottenere qualcosa di questo tipo giusto?

Ci siete? Ok, vi faccio notare una cosa, se abbassate molto la vostra resistenza, ad esempio vediamo con 100 ohm no scusate questo no un K va bene.

Mettiamo qua facciamo un volt di ampiezza di segnale e la resistenza di carico 100 ohm.

OK allora con 100 ohm di resistenza di carica ad esempio, e am aumentando l'ampiezza del vostro segnale a un volt, voi dovreste ottenere una tensione di uscita di due volt.

Normalmente l'amplificatore operazionale dovrebbe riuscire a dare questi due volt OK, però questo circuito sta emulando un amplificatore operazionale reale.

E in questo amplificatore operazionale reale vediamo che avete un taglio della vostra tensione.

Questo taglio della tensione non è dovuto al fatto che il segnale sta arrivando all'alimentazione perché siete circa un volto OK l'alimentazione 10 quindi non è quello il problema.

Il problema è che l'amplificatore operazionale non riesce ad erogare più di una certa corrente, quindi avete un limite nella corrente in uscita, OK?

Avete 100 ohm vi state fermando circa a un volt il che vuol dire che la massima corrente è circa un volt su 100 ohm OKE un volt su 100 ohm quanto fa un centesimo?

Quindi sono 10 milliampere giusto?

Perfetto, questo amplificatore operazionale non riesce ad erogare più di 10 milliampere penso di sì, andiamo a vedere circa no.

Se vado a vedere della Sheet short Circuit limit ecco qua.

Guardate limite di corrente di corto circuito cioè?

Massima vuol dire metto un corto circuito in uscita, qual è la corrente massima che proprio riesce a erogare nella condizione ideale dove sto corto circuito l'uscita 10 milliampere è qua, va bene, quindi l'ordine di grandezza è quello OK?

E di questo un progettista ne deve tenere conto, no?

Se il circuito è in grado di erogare quella massima corrente o no? Ok.

Sì, è una corrente che allora per lavorare segnale sicuramente va benissimo.

Se devo trasferire potenza a delle cuffiette, magari scelgo delle casse, una piccola cassa, un o altra roba di questo genere, magari scelgo qualcos'altro che sto coso o Tom, non me li pilota bene con la massima escursione. OK, ci siete.

Va bene, poi andiamo a vedere il buffer.

Professore, quei 10 milliampere sono un volt diviso i 100 m di carico, giusto? Esatto, un volt che è quello lì che noi diamo in input, cioè il no.

Un volt è quello il massimo che sto raggiungendo nella curva verde, sono in uscita, è l'uscita, la V quattro, la curva verde che sta tagliando circa un volt un po' meno.

Ok, e perché il taglio si ottiene se noi mettiamo un volte nel nella Bean?

E perché la corrente massima è 10 milliampere? Ok, OK, OK, cioè così si sta sparando tutta la corrente che può 10 milliampere su 100 home.

Quanto fa 10 milliampere su 100 home? Sì, sì, sì, OK, quello.

Sì, io voglio non taglia proprio a un volt, ma taglia vicino perché c'è sempre la cosa che è reale. Sì, certo, sarà un po' di meno, ma è peraltro è anche asimmetrico, no?

Perché ad esempio verso l'alto tagli in un modo, verso il basso tagli in un'altro modo.

In che senso Eh?

Verso l'alto sta tagliando sotto un volto, perché il basso invece arriva a erogare un po' più corrente, nel senso negativo cioè?

Sì sì sì è vero, è vero, posso buttare zero, riesco a buttare circa 9 milliampere in uscita ma riesco a tirarne circa 11 dalla resistenza dalla stessa resistenza.

Ma questo è normale perché i dispositivi comunque sono hanno questa simmetria.

Ok vabbè per questo sempre perché lui non sta amplificando, cioè non riesce ad amplificare.

Io sto lavorando con un modello reale.

Di amplificatore operazionale OKE quindi tutte le limitazioni del dell'AMPLIFICATORE operazionale 482 sono descritte qui all'interno perché sennò lui sarebbe arrivato a due se se io conosco però le limitazioni posso scegliere un amplificatore operazionale che per la mia applicazione queste limitazioni non le raggiungerà mai e quindi il componente diventa come se fosse ideale.

Ok OK OK, ma dico lui sarebbe arrivato a due?

No perché il guadagno è due. Certo, se io abbasso la due sì, se io abbasso la alzo la resistenza di uscita ad esempio gli metto un K no su RL lui a due ci arriva perché a questo punto per ottenere due volt su una resistenza di un K io non ho bisogno di. 20 milliampere ho bisogno di due milliampere e due milliampere me li tira fuori carico piccolo per avere escursioni di tensione richiede più corrente OK. 10 non ancora più basso chiaro.

Beh quello poi dissiperare, cioè dipende che cosa devo fare, va bene?

Allora vi invito facciamo una cosa, vediamo qua.

Vabbè dai il buffer fatelo voi. Ok, e qua c'è praticamente diciamo quello che vi ho fatto vedere qua nel buffer c'era OK, fate variare la resistenza RL dicendo Oh, ma sostanzialmente il discorso è lo stesso che abbiamo già visto prima.

Diciamo Montatevi questi circuiti e provate a variare, vediamo che succede.

Se aumento la tensione, vediamo che succede, se diminuisco vario la resistenza, fate queste prove, cercando però attenzione, non le fate in maniera passiva, cercando di prevedere sulla base di quello che conoscete quale può essere il risultato oppure viceversa, cercando di capire perché il dispositivo si sta comportando in un determinato modo.

Va bene.

Se trovate qualcosa di discorno questo è il sommatore circuito sommatore con amplificatore operazionale OKE quindi sto andando vado a sommare tre tensioni V1V2V3 mettete questo circuito qua così giusto per fare per giocare lo stiamo facendo lavorare in questa maniera.

Il guadagno di ogni ingresso è lo stesso perché sarà RF su R uno, RF su R2ERF su R tre e date a ogni sinusoide a ogni segnale di ingresso, quindi B1EB2B3I valori che avete lì in figura, quindi V uno avrà 1. 273 ed è una sinusoide di un chilo, l'altro è.

Tre di un kilohertz, l'altro è di tre kilohertz e l'altro è di 5 kilohertz con quei valori di ampiezza 1. 273 04240255.

Queste cosa sono queste sono le ampiezze no di che devono avere delle sinusoidi del tipo n volte una fondamentale per ottenere una forma d'onda quadra secondo la scomposizione di fourier.

Okay, se voi avete una forma d'onda quadra, OK, tipo questa qua va bene che vi sta oscillando tra un credo AP, tra un meno APE, un più AP dovrebbe essere va bene con una frequenza di oscillazione che può essere questa F zero.

Ok, allora questo qua corrisponde ad una è fondamentale.

Quindi a frequenza F zero l'ampiezza sarà è data qua c'avete la formula da quattro AP fratto p greca. Ok, poi avete la frequenza due F zero sarà quattro, anzi 3F02F0E03F0E4AP.

Fratto tre p, greca e così via.

Quindi ogni frequenza ha questa formula generica. Avete il vostro KF zero, corrisponde all'ampiezza di quattro AP Fratto KT Zero KX.

A sto partendo da da meno PEAP okay 04 124 sono quattro AP lo sto mettendo uno e quindi sono 4/3 p greca cosa?

Quella è l'ultima, è la frequenza, cioè sto mettendo le tre componenti, una fondamentale, la prima armonica, la seconda armonica e la terza armonica.

Ok, quindi un kilohertz, tre kili, scusate, la prima armonica, la terza armonica e la quinta armonica, quelle di ordini e dispari va bene per comporre e sono le prime 3 1.

Ok, queste me le sono calcolate ieri con matlab, 88 anni mi sono fatto tutti i conti.

La formula è quella là che vi ho detto prima. I parametri Ah sono offset, ampiezza, frequenza offset viene sempre prima, ampiezza e frequenza non mi ricordo manco io. Ogni volta mi devo fare la prova però.

Cosa? Tutto un filo? Tutto un filo. Sì, tutto uguale. Professore, non so se ho avuto un calo di connessione io o lei, però quando ha detto, sono le armoniche che compongono una forma d'onda quadra, le prime tre armoniche.

Sì dai che cerchiamo di fare gli integratori 1000 forza allora questo è il summing amplify.

Dovresti ottenere no V uno, no Ops.

Allora abbiamo V5V6EV7, sono i tre ingressi V quattro e l'uscita.

Questo è quello che dovresti ottenere.

Bello vero? Ci puoi fare una maglietta?

Molto nerd.

Facciamo questo e qua vedete la fondamentale che è quella viola, poi avete la seconda, la terza armonica che è la verde e la quinta armonica che è la azzurra e la gialla è la somma delle tre e come vedete con molta difficoltà, ma.

Diciamo tenda un'onda quadra. OK, e che analisi ha fatto per guardare questa le stesse di sempre, cioè la transiente eccetera eccetera.

La punto, tranne l'analisi, la riconoscete da quello che c'è nell'asse X? Nell'asse X c'è il tempo? Sì, sì. Non capivo il gli stacchi, c'è il tempo e gli stacchi.

Tranne sempre di due m no due Milli.

Perché la fondamentale è di un kilohertz, c'ho un kilohertz, il periodo è un millisecondo.

Quanti periodi voglio vedere?

Cioè dovete impostare voi chiaramente la simulazione no, la finestra temporale che dovete, che volete andare a vedere siete voi che dovete impostare.

Io devo sapere che con quella fondamentale due millisecondi mi permettono di vedere due periodi. Ok, ci siete, vediamo se riusciamo il.

Allora questo è un integratore di Miller che io voglio e cerco di fare smorzato chiaramente quindi poi aggiungerò la mia la mia RF voglio che questo integratore funzioni ad una frequenza FT quindi dove devo avere un guadagno di zero decibel cioè unitario di 10 chilohertz quindi dovrò avere una.

Funzione di trasferimento che scendendo di 20 DB per decade mi attraversa questo a 10 Chilohertz OK quindi questo qua sarà la frequenza, questo qua sarà il mio game.

Va bene ovviamente qua ma hai -90 °.

Bene, per uno di questi 10 chilohertz so che questa frequenza è data da uno su RC.

Attenzione che qua avete il due p greca che va a moltiplicare OK e quindi dove RC sono questa R con IE questa C con F quindi mettiamoglielo bene questo sarà R con i.

EC con F OK poi so anche che questo circuito non mi starà mai in piedi così ma devo mettere una resistenza RFA cavallo OK altrimenti non riuscirò a vedere l'uscita e questa RF la vado a mettere 100 volte RI bene quindi avrò questo questa frequenza del polo?

La teoria mi dice che è uno fratto due p greca c con FRF OK, quindi è 100 volte più piccola, due deche di sotto e questo guadagno iniziale sarà RF su RI che essendo 100 questo qua sono 40 DB.

Quindi quello che dovrei ottenere è una funzione di trasferimento di questo tipo?

Va bene?

In questo intorno il circuito si deve comportare da integratoreokpercheeunintornocheelontanodalpolovabenepolocheaquesto.se questo è 10 chilohertz questo sarà. 100 volte meno e quindi sarà 10 a 100 100 Hz e sarà anche distante da tutta una serie di effetti di secondo ordine che poi c'ho qui OKE che sono dovuti al limite di banda dell'amplificatore e l'AMPLIFICATORE ha il suo di di banda no la Game band with product quel quel limite massimo è era 4 MHz.

Facciamo 1 MHz due decadi sotto mi devo mantenere più o meno per avere una corrispondenza va bene? Sì, questo MODELLINO che ci ha dato lei ha offset? No, perché l'offset è statistico, quindi l'offset è un qualcosa di statistico per cui viene tipicamente valutato con modelli statistico casuali e analisi Monte Carlo.

Quindi non c'è il problema che siccome il guadagno è alto magari questo coso fa ce l'avrà, ma può essere è più dovuto a un errore numerico che non all'offset vero e proprio. Ok, va bene, ora andiamo a montare questo circuito.

Quindi il calcolo.

Ve lo dovete fare, conviene farlo così vi mettete la vostra RI ad esempio a un kylom OKE, dopodiché invertite conoscete qual è la vostra FT perché è un'imposizione del progetto, quindi la C con F basta invertire la la relazione che vi deve dare questa frequenza qua e due p greco FT per RI OK, la RF la ponete a 100 volte RI quindi quella là automaticamente sono 100 kylom e vi potete tranquillamente montare il vostro circuito.

Ok allora qua ci sono alcune prove che potete fare.

Nel primo se vedete la V uno la sto dando la 5 volte 0AC1E, quindi quello vi permette di fare l'analisi in ACE.

Poi con una sinusoide centrata su 10 chilohertz cosa mi aspetto in uscita?

State mettendo in una sinusoide mi aspetto una sinusoide che è sfasata di 90 °.

Ok integrale del seno è il coseno.

Va bene, però attenzione, questo coseno il coseno normalmente parte da uno la capacità, però all'inizio all'istante t uguale zero è a zero volt, quindi l'uscita deve partire da zero, allora l'inizio la vostra cosinusoide è shiftata verso il basso.

Cioè all'istante iniziale esatto sì, però alla fine deve fare la cosa.

Inusoide voi avete questo è il vostro ingresso OK e l'uscita vi parte da qua, va bene e vi deve fare la cosa.

Inusoide quindi vi farà. 1, 1, roba di questo genere no, qua un po' sì, esatto, fa così. Ok, poi però che succede? Ad un certo punto, dopo il tempo infinito, questa qua si si ristabilizzerà così.

E come ci va qui allora? La media.

Qui avrà una media zero, qui avrà una media.

Che sarà la differenza delle ampiezze.

Benissimo, quello che avete è un andamento esponenziale che sta andando in questa maniera sovrapposto al vostro segnale.

Quindi avrete un transitorio abbastanza lungo.

E questo è il transitorio di questo andamento esponenziale.

È esattamente questo polo RFCF OK, per questo è lungo perché 100 volte.

Più grande è la costante di tempo rispetto a quelle dell'integratore.

Esatto quindi se vi fate l'analisi di questo circuito si capisce come diavolo funzionano queste cose.

No il condensatore.

Non si sa che il condensatore poi a un certo punto segue e fa veramente da integratore, però quella è la è la parte iniziale, cioè una volta che si esaurisce questo transitore che questo esponenziale non avete più problemi.

Allora io ve lo faccio vedere, diciamo qua sul circuito che già avevo preparato ed è da qualche parte c'era vi giuro che c'è Miller integrato qua OK allora questo è il vostro integratore e diamo questa sinusoide OK?

Allora qui ho messo un appunto, tranne che è 10 millisecondi.

La sinusoide di attenzione è di è di 10 kilohertz, quindi avrete parecchi periodi, avrete 100 periodi sinusolidi, quindi avrete un'immagine molto confusa e per farvi vedere come si sta assestando il circuito.

Poi ho messo un Max step di un micro, nel senso che ho detto al simulatore, guarda il prossimo passo di simulazione non te lo prendere troppo distante altrimenti la sinusole.

Mi viene una porcheria.

Allora se fate la simulazione e andate a vedere. Dunque l'ingresso qui era V5EV4, allora V 5 con V quattro.

Questo è quello che ottenete.

Allora guardate B quattro, è la vostra sinusoide che state avendo state mettendo in ingresso.

Ovviamente sono molto fitte perché ho preso un periodo molto lungo e questa è la B 5.

Scusate l'ingresso è B 5 questa qua la verde invece la B quattro, cioè l'uscita e l'uscita come vi dicevo sta partendo da zero, sta partendo bassa proprio perché il condensatore all'inizio è scarico e lui deve partire con una con sinusoide, ma non può partire da uno da un volt.

Va bene, quindi deve partire così.

Dopodiché si assesta e guardate che transitore il numero che ha OK, poi si assesta e segue normalmente il processo del vostro.

Se vado a fare uno zoom qui ho una roba di questo genere e qua vedete effettivamente lo shift di. 90 °, cioè di un quarto di periodo.

Meglio, mi sta piacendo.

A me è interessante, no?

La frequenza deve essere uguale.

Perché il circuito è lineare, quindi se metto una sinusoide è un kilohertz, risponde a un kilohertz e la metto a 10 kilohertz, risponde a 10 kilohertz punto.

Quello che cambia qua è la fase, l'ampiezza per l'uscita. Ok, l'ampiezza è più o meno simile.

Ok perché mi sto trovando nel punto di attraversamento di zero DB lo imposto io, va bene?

Quindi a quella frequenza io so che il circuito mi guadagna con un'ampiezza pari a uno.

L'ho l'ho sì, l'ho ho impostato io, il circuito l'ho fabbricato impostando RIEC con F OK tale che mi passa AA 10 chilohertz va bene e quindi me lo sono sistemato così.

Cioè la pulsazione di attraversamento è proprio data dal prodotto RIC con F.

E questo, guarda questo.

Però puoi vedere se tu riduci la frequenza, OK, avrai un'amplificazione perché sei a sinistra.

Se tu lo aumenti avrai un'attenuazione nel grafico.

Questo dipende da un fattore di scala.

Io ho zoomato qua, no?

Se faccio uno zoom mi faccio la l'analisi, allora io potrei dire a Spice scartami.

Ad esempio fai una simulazione di voglio visualizzare 10 periodi, 10 periodi sono un millisecondo, Fammi la simulazione di 10 millisecondi e scarta i primi 9.

Ok allora per fare questo?

No, per fare questo dovete usare questa.

Tran ha quattro valori, questo è il tempo finale, questo è il tempo di scarto.

E poi usate il Max step qui e lui vi dà solo la parte finale.

Ha scartato tutto il transitorio, OKE vi dà solo l'ultimo millisecondo.

Ok quindi questa è la il modo corretto per visualizzare questo tipo di forma doppia va bene?

Andiamo a vedere la punta AC.

Se vi fate la punta AC di questo circuito allora devo visualizzare V quattro.

Eccolo qua, questa è la vostra funzione di trasferimento 100 MHz magari sono un po' a si ci fermiamo a 1 MHz.

A sì è il diagramma di boia. Allora no, dunque sì, non è asintotico.

Dobbiamo riconoscere chi sono i pezzi.

Allora lui parte da prendiamo due cursori li mettiamo qua, lui parte da 40 DB.

Perché è il valore in continua che io gli sto dando con il rapporto RF su RI ed è esattamente quello là 39 e 92 OK, se vedete va bene, poi avete una frequenza a tre DB OK che è la frequenza del polo.

Allora mi metto qua a -3 qui e vado a leggere dove mi trovo e mi trovo praticamente a 100 Hz come previsto.

Ok, e questa è la frequenza con cui ho il decadimento esponenziale, va bene? 100 Hz corrisponde a 10 millisecondi? No?

Quando no, scusate, 100 Hz è sì, sì, 10 millisecondi. Ok, va bene, poi avete il.

La pulsazione di attraversamento e l'avete quando qui siete a zero decibel.

Ho spostato il cursore due a -15 millidecibel quindi sono sostanzialmente zero decibel e qua andate a leggere un po', avete esattamente 10 chilohertz di frequenza, che è come avevamo previsto e la fase che è circa 90 °.

OKE, guardate la frase.

La frase qua è 90 ° dovrebbe essere esattamente piatta perché non lo è.

Qua se ne sale perché c'è quel polo che sta rompendo le scatole e qua invece se ne scende un po' perché voi avete la parte ad alta frequenza e l'operazionale che vi sta rompendo le scatole, che non è un elemento ideale, un elemento reale.

Però grosso modo qua funziona, inizia bene, OK?

Domande e se gli do un'onda quadra che abbiamo, che abbiamo?

Se gli do un'onda quadra, se gli do un'onda quadra in ingresso, cosa abbiamo in uscita?

A visto che è integra, ragazzi siete scarsi se io ho un'onda qua, un segnale costante, un segnale costante che è una rampa giusto, quindi segnale alto, rampa alta, segnale basso, rampa bassa, quindi ho un'onda triangolare.

Ciao ragazzi, dai allora in elettronica poi tutte le informazioni che avete acquisito dà in teoria dei segnali teoriate sistemi elettrotecnica le dovete sapere. Esatto.

E sì, l'avete dato, non si sa come voi l'avete buttata.

Il problema è che poi l'avete buttata, non è che l'avete data?

Allora andiamo a vedere qua. V4EV5, onda quadra, TAC, onda triangolare, visto niente? Ok, non sta.

Allora sto prendendo il già la parte a regime.

OK, Eh no, perché quello non è un seno.

Questo è un coseno con uno shift verso il basso, perché c'è l'integrale e il coseno più l'esponenziale decrescente e risolviti l'equazione.

Di solito ti torna proprio.

Se tu ti fai i conti esattamente del dell'equazione con la Plus e imponi che quel condensatore parta da zero, ottieni un anti trasformato dove c'è la componente esponenziale decrescente e un coseno di 90 °.

Va bene l'ultima cosa ve la vedete a casa.

Poi vi ho messo un circuito.

Ok, e già direttamente in listato.

Questo è un filtro tipo, quello là che abbiamo visto lì è proprio.

Si chiama filtro di Sillen key ed è una topologia di filtro che viene fatta con due condensatori qui incastrati con queste due resistenze.

Se volete avete la pazienza e vi potreste anche trovare la funzione di trasferimento di questo filtro.

Sono quattro equazioni dei nodi, concetto di massa virtuale.

Lo potete fare tranquillamente, avete tutti gli strumenti per poterlo fare. OK, la risposta è dentro di voi, ma è sbagliata. Mi diceva quello, esatto, va bene, qua ci sono i parametri del vostro filtro e questo vi farà un filtro con 20 chilohertz di banda passante Celice.

Banda un decibel quindi nella banda fino a 20 chilihertz avrà un andamento di questo genere.

Poi usciamo in questo filtro di cerviceff.

La banda tipicamente non è definita A -3 DB, è definita quando esco dal DB OK, quindi è definita a un DB se grippoleund. be quando esco dalla fascia di un DB OK quindi se non vi torna qualcosa su questo qua è per questo.

Va bene professore, ma qui praticamente abbiamo la retroazione anche sul nodo invertente, la retroazione è sul nodo invertente, cioè OK, è anche cioè è strano, non lo so, no, no, no, questo è un buffer, questo circuito, questo amplificatore operazionale.

Non sto facendo altro che prendere la tensione al nodo tre, OK e Portarmela senza caricare però il nodo tre al nodo C uno, perché questo qua fa da battere unitario.

Cioè io qua posso mettere dietamente un triangolino amplificatore uno dentro OK è un disaccoppiatore semplicemente OK OK ho capito OK questo è un po' è il voltage buffer che avete visto prima, né più né meno, quindi l'analisi potete farla tenendo conto di questo, cioè il circuito alla fine.

Che potete andare a studiare se lo volete fare una roba di questo, di questo tipo, questo è VE questo qua VO va bene e.

Questo se vi fate la funzione di trasferimento in maniera simbolica in funzione di R1R2C1EC2, vi dà una funzione di secondo di secondo grado senza zeri con due poli. Ok, no, tipicamente sono complessi e coniugati nei filtri.

Sono complessi e coniugati se ce l'ho reali distinti, la funzione di trasferimento è facile e quando devo farli complessi e coniugati.

Ci siete domande perché questo tipo di configurazione non vi da zero IDD?

Il nodo si chiama DD. Sì, ho chiamato il nodo DD va bene quindi tra 34DDSS.

Sì, non ho usato uno e due perché già uno e due erano presi dalla figura, per cui ho detto vabbè, li chiamo in un'altro modo come li chiamo 40 50, non mi piaceva, ho messo va bene, voi potete prendere questo qua, prendere copia e incolla, usate i parametri, li potete sbizzarrire.

Va bene, spero che sia stato interessante la lezione, OK, va bene se non ci sono domande.

Chiuderei qua.
