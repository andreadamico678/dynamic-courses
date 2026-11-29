# 03 LTspice-it-IT

Allora bentrovati, dunque oggi facciamo un po' di introduzione a questo ambiente di simulazione circuitale, cioè il simulatore Spies.

Spice è un simulatore che è stato sviluppato inizialmente all'università di Berkeley.

Poi sono venute fuori da questo Spice diverse versioni di tipo commerciale, anche a pagamento.

Uno era quello della microsim.

E altre versioni varie.

Quindi diciamo ottenere Spies non era banale, se non vabbè ora sto registrando quindi non mi va di dire come si poteva ottenere.

E però avete capito benissimo, poi qualche anno fa.

C'è stato la LT Spice, la linear Technology successivamente acquisita dalla Analog Devices, che hanno ben pensato di fare un simulatore Spice a livello professionale.

Perché? Perché ovviamente questa casa, diciamo quest'azienda, questa fabbrica fabbrica dispositivi.

Integrati, quindi fabbricano circuiti integrati e danno il simulatore con i modelli dei loro dispositivi.

Un'operazione commerciale molto furba che ovviamente consente a chi si vuole comprare o chi vuole provare, diciamo a montare un circuito della della nave devices di avere già un simulatore per fare delle prove, degli esperimenti eccetera.

Evitare di montare una basetta, comunque con costi.

Ritardi di produzione? E di conseguenza, siccome ti forniscono già i modelli, si è anche invogliati a comprare quei loro componenti perché già in simulazione perlomeno funziona.

E quando una cosa funziona in simulazione ci sono buone speranze che funzioni anche nella nella realtà.

In tutto questo noi ci abbiamo guadagnato come università il fatto che gli studenti hanno a disposizione un ottimo simulatore Spice gratis.

Ok, il che non è male.

Le prime versioni le versioni diciamo che erano praticamente commerciali inspice si potevano scaricare, però avevano un limite di 10 componenti attivi, nel senso che non si poteva mettere più di 10 transistor, che andava benissimo per un corso di elettronica, uno non andava più bene già per un corso di elettronica un po' più avanzato.

Questo invece è uno Spice molto comodo, molto semplice utilizzare per altro multipiattaforma perché lo trovate?

Su Mac lo trovate su su Windows, su Linux gestito non ho però diciamo c'è il modo per installarlo con un po' di fatica anche su su una versione Linux eccetera.

Allora noi ci occuperemo di capire come si usa questo simulatore. Per due motivi, forse anche tre.

Uno è quello chiaramente che fa parte del corso, quindi vi do un delle informazioni e delle nozioni e delle competenze che vi permettono anche di testare quello che effettivamente state facendo, eccetera.

L'altro è chiaramente 1 1, qualcosa da un punto di vista pratico.

Il terzo motivo forse un po' meno.

È evidente, se non avete fatto elettrotecniche e volete evitare di scimunire o volete avere un conforto dice ma sto facendo le cose giuste.

Ma funziona benissimo anche tutti i circuiti, elettrotecnica, reti cose eccetera, e quindi potete sbizzarrirvi a simulare qualunque circuito di elettrotecniche, perché di fatto ci sono già tutti i componenti. Sì, non sento niente, cosa sì?

Scusi, Eh già ho fatto tre ore di lezione prima per altri inglesi, quindi mi sono abbastanza devastato.

Allora vabbè, comunque il discorso era AAA, questo livello ancora introduttivo mi stavo rilassando. Ecco, mettiamola così.

Andiamo allora un po' più nel vivo.

Simulatore Spice il simulatore vabbè, è stato sviluppato, questo già ve l'ho raccontato, è disponibile qua, ma già vi ho dato il link, immagino che l'abbiate già già scaricato.

Come funziona il simulatore Spice?

Spice è un motore di simulazione, quindi è questo pezzo che sta sostanzialmente al centro no di questa di questa slide e lui per simulare ha bisogno di un file di testo.

In questo file di testo c'è la descrizione del vostro circuito tramite Ance no di cui si tratta di capire. Ok, come faccio a descrivere un circuito che normalmente disegno con in modalità testo?

C'è una tecnica anche abbastanza semplice e quindi quello che prende lui in input sarà questo circuito un nome file.

Cir con un'estensione Cir questo file.

Cir può essere generato in due modi.

O tramite un work processor hask, quindi lo generate.

Voi vi mettete lì tantattate digitate su tastiera.

LT Spice già ha un editor hasky interno che permette di scrivere questo questo file, ma altrimenti potete usare anche il block notes.

Il VA il g Edit quello che vi piace.

Oppure tramite un programma di Schematic entry.

Lo schematico è il disegno del circuito dove voi piazzati vari componenti e poi con dei collegamenti collegati in where?

Va bene, siccome noi siamo sadici, questo non lo usiamo. OKE, siccome voi siete anche informatici e vi piace digitare codice, noi partiamo da qua, va bene?

Questo mi permette anche di avere un maggiore controllo.

Sembra 1 1 fatica dice ma perché ci deve fare stressare in questa maniera per fare questa fatica in più?

Perché in realtà come accade spesso anche durante quando fate un qualcosa di programmazione Spice voi vi vi tornerà se qualcosa va a male dei messaggi di errore OK, allora spesso i messaggi di errore sono legati non a quello che disegnate ma alla netlist.

Cir allora se voi avete il pieno controllo di.

Di questo OK di questo file sapete cosa vuol dire il messaggio di errore e quindi sapete tornare indietro e sapete correggere il problema che se voi non sapete come si costruisce o come Spice costruisce automaticamente il file.

Cira andando in questa direzione non vi dà un messaggio di errore che non capite.

Va bene perché il messaggio di errore si riferisce a quello che c'è qua dentro, non a quello che disegnate, OK?

Quindi didatticamente è molto più utile andare in questa, in questa direzione.

Un'altra cosa che può ricevere Spies, OK, è un file di libreria, tipicamente con estensione. Lib, anche se punto libro. Cir, diciamo, è semplicemente un artificio.

La differenza qual è?

Da un punto di vista concettuale il punto Cir lo faccio io.

Perché la descrizione del circuito, il punto libro tipicamente contiene delle librerie di componenti che non faccio io, non scrivo io, magari mi sono state fornite da terze parti, OK, non so, voglio utilizzare un amplificatore operazionale che si chiama mio a 741.

Ne avete mai sentito parlare?

Per chi ha utilizzato un obbligatorio operazionale probabilmente sì, comunque è un operazionale commerciale che si trova al negozio.

Mi dà un mila 741, si tenga grazie. Ok, la descrizione Spice di questo mi a 741 è qua va bene, io poi posso utilizzarlo, posso istanziarlo qua qua posso parlare con un linguaggio un po' più tecnico, qui è come se ci fossero della subb routine che qualcuno ha scritto per noi.

OKE, io qui dentro vado a richiamare queste saprotin OK, che qualcuno ha già scritto per noi Sapro teen librerie quello quello del diavolo volete va bene.

Quindi sostanzialmente il concetto è molto simile a quello che nei fatti avviene nella nella programmazione Spice simula e tirerà fuori dei file.

Uno è un file di testo, anche questo può essere letto sempre con un Word processor us e questo ha estensione.

Out o punto log a seconda della versione di Spice e le d Spice ha punto log va bene quindi quando vi trovate un punto log il file in uscita e poi tira fuori anche un file binario che contiene tutte le forme d'onda di simulazione, no?

Quindi se vi chiedo di fare un diagramma di bode contiene i punti del diagramma di bode, vi chiedo di fare un diagramma temporale contiene i punti della forma donna in funzione temporale, eccetera.

Questo è estensione. Dato.

Rou rou nel caso di eletti Spice OK e questo viene visualizzato tramite un programma di post processamento grafico, ma eletti Spice già a tutto incluso.

Quindi anche questo viene visualizzato in maniera automatica da eletti Spice.

Va bene, quindi questo qua è un po' il l'ambiente, il gioco con cui dobbiamo giocare. Ok, com'è fatto il file punto ci cosa deve contenere il file punto ci deve contenere questo allora la prima riga è il titolo, questo per prevenzione, quindi attenzione che se mettendo un'istruzione nella prima riga sopra titolo quest'istruzione non verrà assolutamente elaborata o seguita dal.

Professore, e di conseguenza se un qualcosa di importante come se questo qualcosa di importante non lo saremmo dovuto, gli arriva un errore e non sapete, ok, prima riga mettete titolo mettetegli un quello che volete sarà ignorato dal simulatore. Va bene, voi avete potete mettere questo in qualunque ordine, ma io l'ho messo in ordine.

Diciamo di modo che si apre una certa logica la descrizione topologica del circuito.

Cioè come sono connessi gli elementi tra di loro, quali elementi ci sono e come sono connessi tra di loro.

E quindi dovete descrivere i nodi.

Ogni nodo va nominato che dovete dare un nome ad ogni nodo, un nome ad ogni componente elettrico.

Gli elementi, i valori degli elementi devo dire c'è una resistenza, cioè una resistenza.

Questa resistenza si chiama R Pippo.

Questa resistenza è R Pippo è collegata tra il nodo a e il nodo.be.

Il valore è un K.

Un chilo? OK, tutto questo va bene le sorgente eccetera.

Poi gli devo dire, fai dei tipi di analisi e quindi gli devo dire, OK, fai una simulazione temporale partendo dall'istante zero e finisce 10 millisecondi, OK?

Oppure fai una simulazione in AC, quindi per ottenere un diagramma di bode e Fammi vedere.

In maniera fasoriale le grandezze da 10 Hz a 10 MHz va bene e così via.

Poi ti devo dare anche le uscite.

Quali sono le variabili in uscita?

E generalmente questa è un po' obsoleta come cosa?

Perché oggi Spice salviamo tanta memoria, Spice salva tutto salvo tutto e poi te le prendi dopo.

Quando c'era poca memoria.

Questo è un programma abbastanza vecchio.

Chiaramente li si cercava di scegliere le uscite in maniera un po' più ragionevole.

Se le simulazione erano abbastanza lunghe guarda prendimi solo queste due variabili e altre buttale. Pazienza OK, quindi oggi tipicamente va salvato un po' tutto, però qualche diciamo in qualche caso bisogna comunque darle.

E poi alla fine potete mettere una punto end OK, il punto end dice OK, il file.

Sheer di fatto finisce qua.

Questo punto end potete anche evitarlo.

A cosa si può utilizzare?

Io tipicamente lo uso, metto un punto end e poi sotto magari scrivo dei commenti quello che mi pare tanto il simulatore, cioè ignorerà tutto ciò che c'è sotto il punto end quindi può essere comodo se fate un file di simulazione.

Qualche cosa di questo genere sotto potete scrivere anche un poema, lui lo ignorerà.

Come mettere i commenti* è un commento che parte all'inizio della linea, quindi se una linea comincia a un* tutta quella linea sarà commentata.

Se invece mettete un comando e volete mettere un commento a seguire sempre la stessa linea, il commento deve essere preceduto da un; va bene?

Poi Spice ragiona mettendo i comandi tutti su un'unica linea, OK, una sola linea.

Tipicamente i comandi sono abbastanza brevi, cioè le descrizioni c'è, però ci possono essere comandi lunghi OK che poi volete spezzare su più linee.

Se volete spezzare qualcosa su più linee potete andare E in più a inizio linea.

Dice a Spies che quella nuova linea che inizia col più è 1 1, prosecuzione della linea precedente, va bene, tipicamente questo non lo useremo mai, però i modelli di dei dispositivi un modello di un dispositivo complesso andrebbe su un'unica linea.

Ora se io devo scrivere su un'unica linea parto qua e finisca a Messina, no?

E quindi unicamente si divide in 50 linee che l'immaginario è abbastanza corposo va bene.

Quindi lo dovete sapere perché vi dà la legittimità.

Allora primo esempio è questo, già possiamo cominciare ovviamente a farlo. Come si fa una Netflix Spice?

La prima cosa che dovete fare, visto che non avete che non stiamo lavorando con uno schematic entry, cioè con un programma che vi piazza gli elementi in maniera grafica, è quella di farvi poi il grafico, cioè il disegno del circuito su un foglio di carta.

Allora quello che vi Consiglio di fare è prendere.

Vogliamo esaminare questo circuito?

Lo disegniamo su un foglio di carta in modo da avere un riferimento con quello che poi dobbiamo andare a scrivere.

Questo circuito ha un generatore di buyers e poi alcune resistenze connesse in questa maniera un po' strana e io voglio andare a vedere ad esempio rispetto a questo di buyers e a questo proviglio di resistenze.

Qual è la tensione al nodo tre o al modo due? Insomma le caratteristiche.

Un po' di questo di questo circuito come sta funzionando?

Questo circuito sta funzionando con una tensione continua, quindi qua ho una batteria OK, quindi non ho analisi particolari da fare se non quella di valutare il punto di lavoro di questo circuito. Ok, quindi l'analisi che dovrò dire a Spice di fare è fai il punto, calcola il punto di lavoro di questo circuito.

Va bene, quindi voglio sapere le tensioni nei nodi per fare il lavoro vuol dire tensioni ai nodi e le correnti in tutti gli elementi circuitati. Ok, bene, come lo faccio?

Allora devo assegnare nel mio, sempre nel mio grafico, intanto fare il disegno e poi associare dei nomi ai nodi.

Quindi questo sarà il nodo che chiamo uno.

In viola questo sarà il nodo lo lecchiamo due, questo sarà il nodo lo lecchiamo 3123 sono nomi OK, nelle prime versioni di Spies i nodi erano numeri e potevo andare da zero a 9999.

Non mi chiedere perché le ultime versioni di Spies hanno superato questo limite, sia numerico sia anche di.

Alfanumerici ai nodi va bene, quindi posso chiamare un nome, un nodo con Pippo Topolino quello che vuole. Ok, il nodo è riservato il nodo zero, e questo deve essere sempre presente in un circuito ed è chiamato con nodo zero ed è il nodo di massa.

Con massa, attenzione, si intende il nodo di riferimento del mio circuito, perché voi sapete, da elettrotecnica, che non esiste la il potenziale, ma esiste la differenza di potenziale, OK, quindi quando si parla di potenziale al nodo si sta implicitamente assumendo che ci sia un'altro nodo che è un potenziale di riferimento.

E quindi la tensione al nodo uno è in realtà la tensione fra il nodo uno e il nodo zero, la tensione al nodo due e la tensione fra il nodo due e il nodo zero OK.

La tensione tra uno e due può essere calcolata come differenza della tensione tra il nodo uno e il nodo zero meno la tensione tra il nodo due e il nodo zero, cioè modo uno meno nodo due OK viene fatto in questa maniera.

A questo punto andiamo a vedere. Va bene, quindi dobbiamo assegnare i nodi dei circuiti, gli elementi vanno connessi ovviamente tra i nodi, il nome dei nodi può essere sia numerico sia alfanumerico e il nodo zero è riservato per il grano. Ok, questo questa Netflix Spies già potete scriverla, quindi se voi aprite Spies.

Che sarà qua. Okay, potete qui avete more Choice start New aski file netlist OK, su Windows ci dovrebbe essere una cosa simile.

No, forse su Windows c'era una cosa che non mi permetteva di partire dalla Netflix, Madonna, ora un macello su Windows ve lo dà.

Apri una nuova netlist, un nuovo listato.

No, non c'è questa cosa.

Allora dovete fare una cosa, andate su sul vabbè create, allora create una cartella.

Ok, dove?

E lavorate lì dentro la cartella perché poi Spies chiaramente genera diversi diversi file, quindi vi conviene lavorare all'interno di una cartella dedicata.

All'interno di questa cartella con il block notes create un file vuoto che avrà estensione. TXT, poi cambiate l'estensione da TXT. Cir.

A questo.se cliccate due volte sul file.

Cir quindi ve lo aprirà con Spies o K ci siete in tutto questo procedimento che sembra semplice, avete una difficoltà, quella che Windows spesso vi nasconde, l'estensione dei file.

E quindi se voi create un file di testo con il Block notes il Txt non ve lo fa vedere. Ok, però c'è.

Allora dovete dire alle finestre di Windows nelle proprietà di visualizzare l'estensione dei file per i nomi di file conosciuti. Vediamo se riuscite a farlo.

Mi aspetto grandi cose da voglio informare.

Allora vediamo da casa. Da casa com'è?

Ci siete? Sì, sì, tutto bene.

OK, siete riusciti a aprire un file vuoto.

C'è qualcuno che ha problemi? Professore, a me non trova il file, allora me lo condivide lo schermo sì, aspetti che forse devo interrompere.

Io ho la condivisione.

Ok OK allora qua c'è il vostro collega, quindi prima punto ci allora questo qua.

Ah LT Spice Netlist lo da no, deve aprirlo.

Se ci clicca due volte sul file glielo dovrebbe dare.

Perfetto, è aperto, va bene. Perfetto, può scrivere qua, va bene.

Qualche altra problemi, professore? Sì, io l'ho, l'ho creato, ce l'ho su Mac, però non non me lo apre, mi dice.

The document con not be open ricondivido lo schermo provale sì OK e clicca due volte. Succede questo. E perché?

Dove l'ha creata questa cartella?

Sul desktop provi a cambiare il nome?

Se lo è, se lo apre con LT Spies così no, non mi succede questo.

Cioè se io vado qua non me, non me lo dà come qualcosa di apribile, no?

E allora ci deve essere qualche problema.

Cancel.

Le proprietà del file, seleziona il file e prema Command D okay, no, è giusto ELT Spice default non lo so perché strano?

Ma questo come l'ha? Come l'ha creato?

Cose questo file con con text no lei lo deve fare direttamente con l'adspice lei c'ha il Mac e l'adspice lo fa direttamente non c'è bisogno di usare text lo cancelli questo qua OKE devo devo farlo allora qui no morchois.

OK Start and New husky file OK Perfetto da qua.

Questo lo provi a mettere la prima riga titolo o K?

Quindi è questo il file può salvare?

Proviamo a salvare no file salva da file.

Menù sopra sei vaz punto c, non c'è bisogno. Eh sì, ora mi sa che OK, vabbè c'era anche qualche problema di permessi, va bene, ora glielo do. Ok, forse c'era anche qualche problema di permessi di niente.

Ci sono altri problemi.

Da casa. Okay, va bene qui in Aula, okay, allora.

Torniamo quindi a condividere il mio schermo, dunque.

Cosa dobbiamo fare allora?

Se andiamo a vedere la prima riga è il titolo, no?

Quindi la prima riga abbiamo Bridge T Circut e questa qua verrà ovviamente ignorata totalmente dal dal simulatore.

Vabbè sì qua è è un po' piccolino scritto, vediamo se c'è la possibilità di vabbè.

File sei vase, questo lo salviamo, niente Dropbox elettronica.

Okay, allora?

La prima riga, quindi abbiamo il titolo e verrà ignorata dal simulatore.

Poi abbiamo messo un commento, dopodiché cominciamo a introdurre gli altri, gli altri elementi. Come vedete, Spice utilizza questa notazione per gli elementi a due terminali, quindi per i dipoli dobbiamo inserire descrivere l'elemento.

Quindi, ad esempio bias R1R2R3R4.

Ora Spies utilizza una cosa, riconosce gli elementi, cosa sono gli elementi circuitali sulla base della prima lettera che andate a inserire.

Quindi se la prima lettera è una V, quello per lui sarà un generatore di tensione. Ok, se la prima lettera è una R, quello per lui sarà un resistore, va bene?

Quindi diventa facile andare ad inserire gli elementi.

Il resto del nome è a scelta vostra. Bene, quindi V Byas Byas l'ho scelto io, ma V sono forzato a identificare con V un generatore di tensione. Ok, qua poi abbiamo messo R1R2R3 ed R quattro.

Anche in questo caso R è obbligatorio per identificare delle resistenze. 123E4 che sono a seguire sono dei nomi totalmente arbitrari. OK, però siccome l'ho disegnato così, lo riporto alla stessa notte.

Va bene poi per gli elementi a due terminali la sintassi è la seguente, dopo il nome vanno messi i nodi dove è collegato questo elemento.

Ok, il primo nodo è sempre il nodo positivo, dove come nodo positivo si intende il riferimento positivo.

Va bene in una resistenza non ha molto senso parlare di nodo positivo o di nodo negativo. Cosa vuol dire però?

Che se io chiederò ad esempio, guardate resistenza R uno tra il nodo uno e due, quindi la resistenza R uno è collegata tra questo nodo e questo nodo?

Allora se io chiedo chiederò a Spice, Dammi la tensione che cade ai capi di R uno Spice mi darà la tensione tra il nodo uno meno la tensione al nodo due, perché questo è il positivo, va bene?

Quindi è un problema di Convenzione, OK?

In maniera simile, se io chiedo a Spies Dammi la corrente attraverso R uno, per lui la corrente sarà quella che entra in uno ed esce in due. Va bene, quindi se la corrente effettivamente va così, vi darà un numero positivo.

Se la corrente va in realtà in senso opposto, il numero sarà negativo.

Quindi attenzione, con la Convenzione, con le convenzioni e con esempi.

Ok, quindi ricordatevi che Spice ragiona sempre con terminale, nodo più nodo meno corrente che entra, nodo più corrente che esce da zero OK, quindi avrete un qualcosa di questo tipo dov'è qua mi si contatta.

Questa è la corrente nodo più, nodo meno OK.

Quindi questa qua sarà la IE questa qua sarà la D va bene OK?

Quindi V bias lo devo collegare tra uno e zero? Il terzo numero è il valore va bene?

Il valore che assume quel componente nel caso di tensione è un generatore costante, e una tensione può assumere diverse forme d'onda, addirittura eccetera.

Però se mettiamo solo un numero, lui assume e sa che quello è un generatore di tensione costante che deve avere quello 12 OK.

Automaticamente potremmo anche scrivere 12 volt 12 B, ma già Spice sa che se questo è un generatore di tensione, questo 12 non può essere altro che volt.

Quindi l'unità di misura è, diciamo pleonastica, nel senso che già è sottintesa nel nome dell'elemento CIRCUITATO R uno resistenza R uno connessa tra i nodi e uno e due.

Valore 10 rom resistenza R due connessa tra i nov due e zero, valore 10 rom R tre tra due e tre, valore 5 rom R quattro tra uno e tre, valore 5 a va bene altra riga di commento, dopodiché questa è la descrizione del mio circuito, la topologia, poi devo dire aspice file analisi.

Allora l'analisi che deve fare, abbiamo detto, è quella di valutare il punto di lavoro.

OP. Punto P è un comando.

Si chiamano comandi punto perché iniziano appunto con un punto e danno sostanzialmente a Spice tutta una serie di direttive.

Punto P è il comando specifico che dice al simulatore, Esegui il punto di lavoro e torna i risultati in un file diverso.

Va bene, ci siete?

Quindi cosa per punto di valore?

Cosa può ripetere, cosa si intende?

Punto di lavoro come punto, il punto di lavoro Spice mi ritornerà le tensioni ai nodi e le correnti negli elementi. OK, va bene, va bene.

OK, se fa una simulazione, se lo vede, quindi può lanciare la simulazione.

Così vediamo cosa otteniamo.

Allora V bias, quindi 1012 R 11210 R Spice e case insensitive, quindi maiuscole e minuscole non hanno differenza. Ok R 3235R413. 5. 12 allora se io lancio la simulazione lui mi apre una, almeno nella versione per Mac, mi apre una finestra qui che mi permette di visualizzare questi dati ma mi fa mi visualizza grafici ma non hanno senso i grafici qui dentro perché sono valori puntuali. Se voi premete.

O fate tirate fuori il log, il file di log, dunque file di log che è allora cliccate qua col destro open log file Command LO control l va bene, avete il punto di lavoro, il vostro circuito allora in questo punto di lavoro?

Sparsi ha calcolato le tensioni ai nodi come gli avevamo richiesto.

Cosa dovete cercare?

File di log log file però se volete c'è lo shortcut control LL come Livorno in Windows, comma LE Mac.

Ok il vecchio tasto con la mela, ma la simulazione, la simulazione l'avete lanciata?

Dovete lanciare la simulazione con questo vino che corre. Run.

Ok professore, io sto avendo un problema con LT Spice.

Sì, sì, sto avendo un problema con LT Spice.

L'omino che corre non non mi risulta cliccabile.

Allora deve uscire e riaprire il file.

D'accordo, riprovo.

La regola del buon informatico ragazzi, ogni tanto c'è qualche bug nel programma, tipo che quando si inizia un nuovo file non parte c'è, però è gratis.

Non è che possiamo pretendere per altro.

Devo dire questi sono bug minori perché che non hanno interesse a correggerli, perché quasi nessuno, se non a livello didattico, lavora con questo file di testo.

Va bene allora quello che notiamo cos'è?

Cerchiamo di interpretare e capire questi risultati.

La tensione al nodo uno è 12 volt questa vabbè grazie li ho messi io sono 12, cosa terra la tensione al nodo due sono 8 volte quindi questa qua al nodo tre quindi tra questo modo e massa 10 volte.

Ok vi faccio notare che il circuito ha tre nodi a parte il nodo zero, ma il nodo zero è ovvio che.

E quindi lui mi restituirà V1B2B3 la sintassi per V uno per istanziare la tensione al nodo uno la tensione al nodo due la tensione nodo tre è V tra parentesi nome del nodo OK, quindi quando volete dire a Spice Dammi la tensione a un nodo, dovete scrivere V parentesi nome del nodo.

OK, sì, cosa?

Punto PE dice a Spice di eseguire il punto di lavoro e di tornarmi ai risultati. Sì. Chi è la.

Sì, lei non c'ha niente. É un bug.

Che versione? Ah sì, dovrebbero essere in ordine.

Cos'ha il Mac? Che versione ha preso?

Allora io devo dire qua mi sta aprendo una versione estremamente vecchia che è del 2016.

Non mi chiedete perché, ma quella vecchia non aveva sto bug nelle versioni nuove.

C'è questo bug che non mi dà le tensioni nuove. Però vabbè allora sì, però male che vada ve li potete vedere da qua. Aprite questa finestra qua, questo dovrebbe funzionare, anzi fatemi vedere se funziona OK.

Allora questa vi dà le forme d'onda.

Chiaramente l'asse X non c'è perché è un solo punto, il punto di lavoro.

Se aprite questa finestra voi potete aggiungere le tracce cliccando su questo terminale ad Trace OKE.

Allora qua già Spice vi fa vedere alcune variabili, potete anche digitarle voi le variabili che volete, quindi B1B2B3 eccetera.

Cliccate su quelle che volete andare a vedere e lui ve la fa vedere come come tutte, quindi se avete qualche dubbio potete anche andarci così.

L'iniziale come l'ha aperta questa questa cosa?

Questa è appena lanciata la simulazione, lui mi dovrebbe aprire già questa finestra, però questo me lo fa su Mac, sicuramente su Windows non lo so no Windows non lo fa, va bene, ma tanto Windows non ce l'ha, non dovrebbe avere questo bug.

Cioè vi dà comunque le tensioni nodi che le dà corrette, giusto? Sì. Ok, allora non avete un problema, non sento in che senso.

Ma lei cosa sta facendo? No, lei cosa sta facendo?

Lei sta lavorando in modalità grafica, allora è un problema suo?

Io non lo voglio sapere se lo risolva, lei deve lavorare così, tutto il resto se lo vuole fare lo fa da solo. Sì. Ah grazie.

Allora su Windows credo. Siccome diciamo.

Non sono perfettamente esatte le versioni Windows e Mac.

Il Mac apre direttamente questa finestra, Windows non la apre e in realtà è corretto che non la apra perché se gli sto dicendo di fare una punto OP non ha senso vederla in maniera grafica perché darebbe linee costanti OK e quindi è sufficiente andarsi a vedere questo.

Il problema del Mac qual è?

E qui c'è un bug dove da le tensioni nelle ultime versioni da me vedete V1V2V3 in qualche Mac con le versioni credo più recenti vi da V tra parentesi e non c'è niente tra parentesi e allora col Mac Andatevela a vedere così magari cosa?

No, per vedere il grafico per raggiungere le tracce qua sopra. Ragazzi, se andate qua sopra non mi fate domande, cioè smanettate siete informatici, si smanetta l'informatica se andate qua sopra vi dà la spiegazione ad trace.

Oh, OK, benissimo.

Altra cosa che mi interessa farvi vedere da questo punto di lavoro è la seguente, allora IR4IR4 Cos'è IR quattro?

È la corrente su R quattro? Va bene, attenzione.

Questa corrente su R quattro è positiva?

OK.

La resistenza R quattro era stata definita come resistenza collegata tra il nodo uno e il nodo tre OK, quindi quella corrente positiva vuol dire che c'è effettivamente una corrente che sta scorrendo in questa direzione, che sta andando dal nodo uno al nodo tre.

OK, sì, sì, esatto.

Il problema è esattamente questo, il modo con cui inserite i nodi.

L'ordine con cui inserite i nodi vi fa cambiare i risultati.

Perché se voi mettete in questa resistenza resistenza quattro, scambiate questi nodi 3 1 e rilanciate la simulazione.

DR quattro questa volta avrà un segno meno, perché il nodo tre sarà lo interpretate.

Questo è il nodo positivo, quindi la corrente è positiva in questa direzione. Ok, la corrente però sta andando effettivamente così, va bene.

Quindi se voi assumete che la corrente di riferimento è positiva in questa direzione, il segno sarà meno OK.

Infatti la corrente su R tre no è -0 quattro.

Ora la R tre è connessa tra due e tre giusto?

Quindi la corrente è positiva entrante sul due.

Siccome lì c'è un segno meno vuol dire che sta uscendo dal due o K ora questo vi fa capire?

Perché conviene a questo livello di cose, poi magari se vi impratichite in Spice potete fare quello che volete, ma a questo livello di cercare di di di apprendimento diventa necessario lavorare in modalità testo perché avete il pieno controllo della situazione. OK, se lei lavora.

In modalità grafica leggo gli occhiali che stavo provando in modalità e mi dice come si gira la resistenza? Sì, lei mi gira la resistenza, il circuito le funziona.

Ma quando lavora con questo disegno qual è il terminale positivo e qual è il negativo? Non lo capisce più perché?

Perché la resistenza è un elemento simmetrico.

OKE Spice non ce l'ha un segnetto più sulla resistenza come avrebbe potuto fare?

E quindi quando si trova a -0 quattro corrente sulla resistenza, lei non capisce più se la corrente sta entrando o sta uscendo. Chiaro? OK.

Poi quando uno diventa diciamo, impara a usare il simulatore e capisce cosa sta facendo, può anche utilizzare la modalità grafica.

In quel caso come si fa?

Si apre il punto cire che produce Spies, si legge il punto cire e si vede qual è il terminale positivo negativo.

Va bene dallo schematico, però è un giro che si può fare solo se si sa come si scrive il punto Cire. OK, va bene. Oh, vi faccio notare anche qui, abbiamo una i di di bias.

Bene, questa corrente è negativa, è negativa, vuol dire attenzione, è positivo qua negativo qua.

Una corrente negativa vuol dire sta uscendo, va bene perché la corrente è positiva. Sì, sta uscendo. Ok, questo è come interpretare correttamente i risultati. Domande, ci siete?

Da casa tutto OK? Va bene? Allora, fatto questo primo esempio, andiamo a vedere come Spice può istanziare gli altri elementi.

Quali elementi circuitali a Spice? Allora?

Vi ricordo che il la prima lettera della Riga identifica l'elemento Circuitale che state andando a mettere.

Due li conosciamo, V voltage, genere generatore di tensione, e l'altro è R resistenza. Ok, voi ne avete tanti altri molti non li utilizzeremo mai a special device, ma insomma che diavolo è? V, forma d'onda arbitraria mai usato?

C condensatore. Questo lo useremo, quindi tutto ciò che inizia con C sarà un condensatore.

D di o di EFGH.

Questi sono i generatori pilotati OK, quindi generatore di voltage, controller di voltage source, generatore di tensione, controllo di intenzione Karen, Controller di Carent source, generatori di corrente, controllo di corrente G Voltage Controller di Carent Source Karen Controller di voltage source.

Questi sono i quattro generatori pilotati, quelli elettrotecnici.

Dobbiamo capire poi che si che sintassi hanno.

OK come istanziati i current generator, quindi qua avete generatori di tensione, i generatori di correnti JJ PET che è un particolare tipo di transistor, non lo useremo mai e il K induttori accoppiati.

Potete fare anche le cose di elettrotecnica qua ve l'ho detto l induttori.

N Transistory Mosfet questo lo useremo o lì in trasmissione con perdita Q transistori bipolari S sono switch, quindi interruttori controllati in tensione.

Io ho la possibilità di chiudere e aprire gli interruttori a determinati istanti temporali controllandoli con una tensione.

Quindi avete presente li fate i transitori, un elettrotecnico transitorio e chiudo l'interruttore, che succede?

Questo apro l'interruttore che succede esattamente questo, linee di trasmissione di tipo hostless linee RC volte generator X è un sottocircuito.

Questa è la definizione del sottocircuito.

Questo diventa interessante perché, come nella programmazione si fanno delle sacreting per evitare di ripetere sempre lo stesso codice ha la possibilità di fare dei sottocircuiti.

Va bene quindi di fare dei blocchi circuitali che poi posso istanziare ad un livello un po' più alto ad un top level OK quindi ad esempio creo un sottocircuito di un amplificatore da qualche parte su un file, può essere anche esterno e dopodiché dico al file principale di Spice, Richiamami il file esterno e istanziami con questa x quel componente.

Che avrà un suo nome, mastece prende quel pezzo di codice e lo sostituisce al posto del componente.

Questi sono generatori controllati in corrente.

Questi qua sono dei mesi che nel suo numero di calli, che sono altri tipi di transistoria va bene, quindi c'è un bel po di roba.

Allora alcuni elementi hanno una sintassi simile, gli elementi passivi ad esempio, cioè resistenze, induttori e condensatori ideali, hanno tutti la stessa sintassi.

La sintassi sarà nome dell'elemento nodo positivo, nodo negativo e valore.

Questi sono elementi costanti lineari tempo invarianti, quindi questa è l'unica sintassi.

A questo punto possiamo scrivere un resistore di 500 ohm R uno connesso tra il nodounoeduevalorecinquecentoottoo. kr tre connesso tra uno e due.

Tre chilohm posso scrivere direttamente tre K OK, per lui sarà 3000, oppure tre e tre con la notazione esponenziale. Bene, quindi ha anche Spice.

Un modo veloce per definire i numeri K vuol dire già 10 condensatore di micro farad C1561.

Il micro 10 alla -6 UOK la U è simile alla micron alla mi Ue quindi lo metto in questo Induttore I5L175M OK quindi già vi vedete anche un'altra cosa?

Come riportare dei numeri?

OKO, come scrivere i numeri?

Credo che qualcuno debba chiudere il microfono.

Allora come riportiamo i numeri?

Possiamo utilizzare qualunque notazione in floating point, in, mobile o in notazione scientifica.

Quindi Spice riconosce come numero 555. 5. 0, per lui sono tutti la stessa cosa, li riconosce tutti.

Oh come 5000 potete scrivere 5 e +3, 5 e tre 5. 0 e +3 5 punto e tre li riconosce tutti, OK?

Poi avete suffissi e le unità di misura che sono questi, ma questi vi ho detto non li usate perché già si si diciamo sono già insiti nell'elemento che state mettendo.

È chiaro che se mettete un generatore in tensione l'unità di misura sarà a volte se mettete di corrente sarà ampere eccetera, quindi potete metterli ma semplicemente per 1 1 forma di leggibilità ma è inutile.

E poi avete i suffissi di scala, questi sono invece importantissimi perché vi permettono.

Di evitare queste scomode notazioni scientifiche e di leggere immediatamente un valore in maniera veloce.

Allora qui qualcuno l'abbiamo già visto, U sta per micron quindi corrisponde a 10 alla -6 OK o uno è -6 va bene m attenzione, sta per mille e corrisponde a uno.

Per 10 alla -3, cioè per 10 alla -3.

Attenzione, Spice non fa distinzione tra maiuscole e minuscole, quindi M maiuscola o minuscola è Milly, non è mega.

Se volete scrivere mega dovete scrivere Meg. OK, questo è un errore tipico che si fa uno scrive tutto in maiuscolo.

Vuole scrivere 10 mega di resistenza e scrive 10 mega di resistenza, cioè un abisso tra le due e si trova che deve cadere un volt in quella resistenza e gli cade microvolt OK ma perché non sta funzionando? Per questo un plus va bene, quindi qua avete 100 FP CO p mano micro con la UM con la MK Meg Giga e Teramo?

Ok, sono tutti suffissi di scala che Spies riconosce. Va bene, OK, poi abbiamo un'altra cosa che potete fare, anzi mi dovete conoscere, sono i comandi.

Punto cosa sono i comandi. 1. 1 paio già li abbiamo visti, uno è il punto end e un comando punto che dice qua tu dici il file e un'altro è punto p.

E dice A Spice, Tornami il punto operativo va bene, fai un'analisi in DCE, Dammi il punto operativo e scrivilo su un file log OK di questo circuito e sono vabbè qua vi dà un po' il punto p cosa fa?

Fa un trova la soluzione del punto operativo in DC?

E quindi questo vuol dire che se ci sono condensatori lui li tratterà con i circuiti aperti, se ci sono induttori per lui.

Sarà mai ricordo ai circuiti OK, tipicamente Spice o gli date il punto PO non glielo date lui il punto di lavoro se la calcola sempre, quindi in realtà il punto P è semplicemente scrive i risultati va bene, ma già lui se lo calcola perché il punto p serve anche ad altri tipi di analisi.

O una cosa interessante, ci sono dei circuiti che possono avere più stati stabili? No, ad esempio no.

E allora se io gli do un semplice punto p Spice a caso, convergerà verso un punto di lavoro stabile.

Va bene se io voglio forzare la convergenza verso un'altro punto di lavoro stabile.

Posso dare a Spice un'altro comando punto che è punto nodset.

Nodeset attenzione vuol dire setta, la tensione è un nodo eh.

La sintassi poi è tensione a un certo nodo uguale valore.

Questo attenzione non vuol dire che nella soluzione finale l'attenzione a questo nodo sarà questo valore.

Ma sta dicendo a Spice?

Caro Spice, nel tuo algoritmo di ricerca del punto di lavoro No dove Spice parte da un punto iniziale, OK, cortesemente parti come punto iniziale da questo qua. Va bene, vi faccio un esempio, un flip flop che è un elemento che non sa chissà cos'è un flip flop assunto.

Ma manco la curiosità. Cioè io, io a 14 anni che cavolo è un flip trop?

Niente.

Allora un flip trop è un elemento che può avere O1O0E che memorizza o uno o zero.

Vabbè questo è un punto di vista logico.

Da un punto di vista circuitale, se il circuito alimentato A0OA5 volt può contenere o zero o 5 volt va bene.

E il fatto con transistor c'è tutta la roba là dentro. Ok, però l'uscita diciamo è 0 5 volte.

E sono due Stati stabili equivalenti, cioè se quello è a 5 volte e io non tocco niente lui rimane a 5 volte OK, poi sistemo gli ingressi, cambio la commutazione, lo porto a zero e non tocco più niente e lui rimane a zero volte OK ora se voi mettete un film troppo quindi un elemento di questo tipo in in Spice e fate la simulazione in uscire, poter ottenere o zero o 5 volte ma a casa.

Ok, verosimilmente otterrete zero. Perché?

Perché Spice nel suo algoritmo di convergenza parte mettendo tutte le tensioni a zero.

Poi chiaramente le tensioni convergeranno verso quello che dà la soluzione al punto.

Come faccio a ottenere il 5 volte in uscita lo Stato stabile a 5 volte?

Gli devo dare un punto di partenza molto più vicina a 5 volte che non a zero.

Quindi gli dico, caro Spice, il nodo di uscita partita 10 volte.

Allora una cosa è che lui parte da zero e arriva al punto più vicino.

La cosa parte da 10, il punto più vicino è 5 OK, quindi serve semplicemente a questo.

La no va bene, OK, vabbè, questo era sostanzialmente poi l'uscita del vostro punto operativo e già l'abbiamo, l'abbiamo vista.

Oh, un'altro comando è il comando. AC.

Allora il comando. AC fa un'analisi in AC, appunto. Cos'è l'analisi in AC?

Un diagramma di botte. Avete fatto gli no, non avete fatto controlli. Mi ricordo, no, mi fa solo.

Risposta in frequenza. Che vuol dire sì, più o meno. Vabbè allora.

Ah, andiamo qua dopo aver fatto il feedback, io faccio magari.

Allora quando voi avete un circuito lineare, voi potete avere quella che sia chiama risposta in frequenza, cioè voi avete qua il vostro circuito, OK?

E questo circuito lo state diciamo pilotando con una sinusoide che sarà una vkona a anzi faccio sì vabbè vkona a seno di Omega T +1 FI di ingresso un fi con all'ingresso OK in uscita poi ottenete.

Un qualcosa che sarà ad esempio V con V per il seno dello stesso OMEGA, T +1 V con VOK e attenzione, allora voi siete sicuri, se il circuito è lineare, che questo Omega è esattamente lo stesso di quello che ottenete in uscita, anzi quello in uscita è esattamente lo stesso di quello che ottenete che che state mettendo in ingresso?

Quindi quello che cambia sostanzialmente è V con B rispetto AV con AEV con B rispetto AV con a OK, allora io posso fare una cosa di questo genere, posso andare nel mio circuito a costruirmi un grafico di questo tipo dove nell'as X metto le frequenze, OK?

E vado a calcolare per ognuna di per ognuno di questi punti di frequenza, no fissato ad esempio questo viconà e questo ficonà.

Poi tipicamente magari il viconà si metta uno e ficonà si mette a zero. OK, mi vado a valutare tutti i punti di V con B Tutti, IV con B possibili e tutti i fi con B possibili. Va bene, quindi ottengo sostanzialmente.

Una sequenza per ogni frequenza F, un V con B funzione della frequenza OK e analogamente ottengo una V con B anche questa funzione della frequenza OK quello che poi mi interessa e posso andare a vedere è il guadagno.

E quindi tipicamente sarà V con V funzione della frequenza diviso, V con AE La differenza di fase poi tipicamente V con a è ovviamente costante perché lo sto mettendo io, se è uno manco faccio la divisione, V con a è costante perché lo sto mettendo io, se è zero manco faccio la differenza.

OK bene, questa qua rappresenta la risposta in frequenza questi due grafici.

E sono due grafici che io posso vedere in modulo fase oppure parte reale e parte immaginaria a seconda di come li voglio interpretare.

Ma tipicamente vengono visti in funzione di modulo e fase.

Questo è il modulo della risposta in frequenza OKE.

Questo invece è il modulo della diciamo la risposta di fase va bene.

Giusto per darvi una un'idea senza alcuna pretesa di esaustività, allora qua avete un circuito RC, immaginate di mettere quest'affare così e voglio trovare, dico no.

OK, con la Plus Ci sapete lavorare? Sì, giusto? Perfetto.

Allora con la Plus io che la mia V con o è il partitore tra questo elemento condensatore che in realtà poi è uno su SC, un'equazione di la plus e la resistenza.

Quindi devo fare il partitore tra questi elementi e questa resistenza qua.

Allora legge il partitore uno su SC diviso R +1 su SC per dico niente va bene minimo come una multiplo multiplico tutto per SCE quindi ottengo 1 1 più SCR OK allora guardiamo un po'.

E questo qua sarà per vigon i la risposta in frequenza da cosa è data è data da vigonò su vigon i il modulo quando vado a sostituire ad S il mio J Omega perché proprio la la componente di frequenza anzi J due p greca F se vogliamo quindi devo andare a fare il grafico di questo affare uno più.

Il modulo quindi sarà radice due pi greca, FCR al quadrato. Questo sarà il modulo.

Mi auguro che non ci siano problemi a fare il modulo di questo affare. Ok, ho sostituito ad S ho sostituito.

J Omega che è uguale AJ per due YF va bene? Bene, questa è già la risposta in frequenza perché è esattamente quello che cercavo di fare.

Poi si trova che quest'affare mi darà all'inizio.

Se lo vedi in scala lineare mi deve partire da uno ovviamente perché quando sono a frequenza zero quest'affare mi parte.

E mi parte da uno e poi va a decrescere in in questa maniera. OK, in realtà poi questo non si vede mai in questo tipo di scala, ma questo si converte in decibel, quindi è una scala logaritmica.

Nell'asse YE metto anche il logaritmo delle frequenze in questo asse qua va bene? Quindi se questo qua è il lineare, scala lineare lineare.

Questo poi ve li farà il professore Arena.

Bene, se metti in scala log Log io troverò una roba di questo genere, parte da un valore e poi scende così.

Quindi trovo due pezzi tipo di retta almeno poi in realtà questo sarà un po' un po' così eccetera.

Però mi trovo una cosa di questo tipo e questo punto.

Diciamo dove comincia a scendere, che qua sarà più o meno qua è esattamente uno fratto due pi greca CR che viene chiamata costante di tempo circuito.

Va bene, questo è il diagramma di di bode, ma sostanzialmente altro non è che vedere come risponde questo circuito.

OK, quando lo vado ad eccitare con una sinusoide e vado a spazzolare la frequenza Omega o la frequenza F va bene, allora la frequenza che spazzolo Spice me la mette in quest'asse nell'asse X d'accordo?

E poi posso andare a visualizzare?

Mi fa visualizzare diciamo nell'asse y qualunque altra grandezza.

Bene quindi la tensione di uscita, un nodo interno, quello che voglio, OK, un circuito RC ad esempio, risponde in questo modo, di questo proprio ho anche l'espressione analitica, facilmente ricavabile, che è questa qui.

E questa cosa vuol dire questa qua sotto, che se io aumento man mano la frequenza, il guadagno, cioè il modulo di VOE, l'ampiezza della in uscita mi sta variando.

Con l'ampiezza e mi sta variando pur mantenendo l'ampiezza della tensione in ingresso costante e mi sta diminuendo semplicemente perché aumenta la frequenza.

OK, vuol dire questo ci siete?

Mi interessa che abbiate intuito più o meno che cosa, senza diciamo esaustività o altro. Bene, Spice non fa altro che questo tipo di analisi.

Problema, questo tipo di analisi richiede ed è possibile farla visto che utilizziamo di fatto la Place o trasformati in fourier.

Perché o fasori se volete è possibile farla esclusivamente se il circuito è lineare, quindi Spice deve linearizzare il circuito OK.

Vedremo poi cosa vuol dire il linearezzare il circuito, cioè trovare un'equivalente lineare di quel circuito che magari sarà non lineare e vi farà questo tipo di analisi sul circuito linearizzato OKA questo livello di cose poco vi importa, la cosa importante è che vi deve rimanere in testa, è quella che io sto facendo un'analisi di tipo fasoriale sul circuito lineare.

Dove la variabile X è la frequenza.

Bene quindi ciò che c'è nella variabile X è la frequenza, questa frequenza poi forse quindi il comando sarà. AC.

Questa frequenza ha una frequenza d'inizio, una frequenza di start vedo parti da qua e una frequenza di fine finisci qua e sono qua start, Frequency and Frequency.

Devo dire a Spice perché è un simulatore, quindi lui non lavora con forma continua quanti punti prendere?

Quindi qua deve identificare il numero di punti che deve prendere per costruire questo grafico.

OKE devo dire a Spice un'altra cosa se lavorare in maniera lineare, cioè se questo spazio di frequenze tra inizio e fine me lo deve prendere in maniera lineare o me lo deve prendere in una maniera logaritmica?

Tipicamente si grafica e va fatto in maniera logaritmica logaritmica.

Ho due modi per farlo, per ottave o per decade ottave lasciamo stare che cos'è per decade, quindi vuol dire che se avete una carta quadrettata ad ogni quadretto nell'asse x corrisponde una decade.

Bene quindi dove voi normalmente trovate 12345.

Troverete 10 alla uno, 10^2 10 alla 3, 10 alla 4, 10 alla 5.

Questo vuol dire andare per Decathlon OK ci deve, cioè fa variare linearmente l'esponente del 10 sì.

Sì, no, quello a questo punto io poi ora vediamo nel generatore.

Perché devo dire qual è il generatore che deve essere la forzante della C?

Perché io posso avere più generatori, posso avere 5 generatori ad esempio, ma uno solo è quello che dove metti il segnale. Ok, allora devo specificare?

Chi è il generatore di ingresso del segnale è quello in coda a quel valore, ad esempio 12 metterò una keyword che si chiama ACE, poi il valore.

Il valore cos'è? Il valore è questo, V con a mi metto qua e tipicamente si mette uno quindi si mette AC uno, che cosa a seguire potrei avere?

Il secondo valore sarà la fase ma sarebbe AC 1 0.

Perché?

Perché la frequenza è quella che si sta spazzolando lui, la frequenza è l'informazione che gli do io e quindi non c'è bisogno della frequenza. OK, ci siete tipicamente, poi se siete in scala lineare, ad esempio, fate da uno a 100 a passi di 1 Hz e allora lui farà uno, anzi da zero a 100, a passi di 1 Hz si farà 012345.

Che vi fa 100 punti va bene, anzi 101, da zero a 100.

In quali dovete mettere 101?

Se invece si vi scala di decadi, questo numero di punti è il numero di punti per decade OK, quindi come decade potete specificare 10 Hz 10 kilohertz. Ok, tipicamente si va da 10 a 10:10 e 10 e allora lui dividerà lo spazio, 10 Hz, 100 Hz, 100 Hz, un kilohertz e un kilohertz e 10 kilohertz.

Quindi avrà tre intervalli in ognuno di questi tre intervalli di decade di decade si prenderà 100 punti. OK, Equidistanziati però in maniera logaritmica, va bene, allora te li calcola lui, l'importante è questa qui. L'i, ci sono 100 punti vita. OK, va bene allora questo qua ad esempio è un circuito RLC.

L'avete visto? Diventa pazzo questa cosa.

E allora vediamo come risponde questo circuito RLC. No, questo se vi ricordate diciamo ha una frequenza di risonanza OK.

C'è un qualcosa dove c'è un picco, l'avete visto che c'era?

Ci dovrebbero essere state anche i fisica, dove si fanno ste cose qua un picco di risonanza che è un qualcosa che poi cresce se ne va proprio infinito.

L'avete visto no?

Cioè vi ricordate questa immagine in qualche in qualche libro di testo, cioè un qualcosa dove si diceva Ah, questo fa così e poi è la frequenza Omega zero, tipo se ne va così e poi ridiscende?

Un grafico di questo genere non l'avete mai visto, dove qua c'era Omega e qua c'è il valore.

Esempio della vostra VO in uscita o in uscita o grandezze in uscita.

Quello che volete la l'avete visto una cosa di questo tipo? No, sì sì diciamo mi interessa che.

Una roba di questo genere, cioè il concetto di risonanza.

Quando avete studiato il concetto di risonanza a fisica che voi avete fatto fisico finora no, o in qualche o forse non so se l'avete visto, penso anche in elettrotecnica, l'avete avete visto una cosa di questo genere? No?

Abbiate visto un grafico di questo tipo dove c'è il famoso piccolo di risonanza.

OK, se la resistenza è zero, questo coso qua se ne va infinito, se la resistenza è bassa questo qua si abbassa, questo l'avete visto. OK, sì o no?

Ieri non l'ha mai visto tutti l'avete visto?

Vabbè Oh questa è la risposta di frequenza, quello che avevo fatto prima Ah degrama di boia è questo dove ad ogni frequenza Omega sto calcolando l'uscita della della Piazzella sinusoide la trattata.

Poi c'è il picco qua cresce qua.

Questo vuol dire OK.

Sì, è semplice, poi si tratta di formalizzarlo e di farlo vedere meglio. Ma il concetto è questo, allora di questo circuito io voglio andare a vedere come si comporta in frequenze, quindi voglio provare a fare questa analisi in frequenza. Allora Netflix, Spice, Vin, Vin è questo generatore qua connesso tra 1E01E0E se vedete valore di c zero.

Tanto dice qui delinear non me ne prendo OK quindi se faccio una punto p chiaramente se faccio zero ci sarà zero anch'io e per tutto però io non voglio fare una punto p voglio fare un'analisi in AC voglio ottenere la risposta in frequenza di questo punto vado a inserire gli altri elementi l'uno questo induttore è connesso tra di noi il due e 325 miliardi cioè 0.125.

C uno condensatore tra tre E 0 1 microfarad R uno tra uno e 2 200 ohm che poi qua c'è un commento prove 53 dopodiché vado a dare a Spice il comando.

AC quindi voglio vedere la risposta in frequenza, cioè voglio un grafico di questo tipo.

OKE cosa sto dicendo a Spice allora caro Spice, spazzola le frequenze da uno a 10 chilohertz.

Questo qua per decadi con 100 punti per decadi.

Quindi lui prenderà 11010100100 1000 1000 10.004 decadi. Ok, in ognuna di queste quattro decadi prenderà 100 punti, quindi mi farà 400 punti, 401 per certezza va bene.

E vai a vedere cosa succede.

Il segnale di ingresso di questa analisi lui se lo prende da questa direttiva aggiuntiva che ho messo in coda a questo generatore AC 5 0 sta dicendo a Spice, OK, questo generatore normalmente zero, ma quando fai l'analisi in AC questo diventa un fasore di ampiezza 5 volte e di fase zero.

Ok quindi Spice cosa fa?

Inizierà frequenza 1 Hz OK e quindi stimolerà il circuito con una sinusoide di 1 Hz di frequenza. Fase zero, ampiezza 5 volte e si va a leggere e va va diciamo ad analizzare tutte le grandezze.

A quella frequenza, quindi la B uno, la B due, la B tre, le correnti eccetera.

OK, poi passa al successivo step dopo uno cosa verrà? Non lo so.

Due a 2 Hz e si fa la stessa cosa fino a 10 K per 400 punti si prende 400 punti.

OK, poi io a questo punto posso dire a Spice, OK, Fammi visualizzare cosa succede ai capi del condensatore.

E ottengo la risposta in frequenza, cioè come mi risponde il mio circuito, OK?

Allora ho scritto la mia funzione, questo lo chiudiamo, faccio partire la simulazione e lui se vedete mi apre questa finestra.

Ok che io ho allargato, questa è la finestra che mi apre automaticamente dopo aver fatto l'analisi.

Punto C.

Guardate cosa c'è nell'asse x di questa finestra.

Nell'asse x di questa finestra c'è la frequenza, quindi down hertz e equidistanziate ci sono le rechemi, quattro decreti uno e 10 Hz 10100101 K, un K 10 KE in ognuno di questi spazi lui si è calcolato 100 punti. OK, poi devo andare a visualizzare.

Le varie forme d'onda.

E allora qui posso andare a visualizzare, vediamo, aggiungiamo una traccia, la tensione ai capi del condensatore.

Cos'era? Nodo, cos'era? Tre d tre. Bene, questa è la risposta in frequenza del condensatore. Attenzione, Spice mi dà un doppio grafico, mi dà il modulo questo.

Che si legge su quest'asse quest'asse avete deciso bene, quindi è il modulo e si riferisce a questo e poi mi dà la fase la differenza di fase OK della sinuso in uscita che si legge su quest'asse va bene cosa?

Questo praticamente mi dice quant'è l'ampiezza della sinusoide in uscita quando io metto un'ampiezza di 5 volte in ingresso al variare della frequenza.

OK allora se io vado qua questo mi dà un risultato qua io posso dare anche dei dei dei dei cursori giusto?

E qui ho il valore di questo cursore.

Va bene quindi qua mi sono messo alla frequenza di uno e 6 Hz ampiezza 13 e 97 decibel 13 e 97 decibel è 5 volte.

Quindi qua vuol dire che se sono a bassa frequenza il segnale 5 volte che metto in ingresso me lo trovo, poi lo fare in uscita OK.

Quando invece mi trovo in questa frequenza, che è la frequenza di risonanza del circuito OK, l'ampiezza aumenta.

Perché è un picco di risonanza, quindi sto mettendo 5 volte e me ne trovo di più in uscita. Questo mi sto dicendo.

Sì diciamo in quel in quell'istante si stanno scambiando energia il condensatore di riduttore.

Ed è maggiore lo scambio.

Allora se io diminuisco la resistenza R uno metto 50 questo picco diventa maggiore.

Allora qua c'ho un bug per cui non mi fa l'update. Sarò qua 58.

Guardate che piccoli risonanza che ho è bello elevato.

Ok e sono da 14 DBA 35 DB, quindi sono 10 DB in più per cui magari metto 5 ore mi dovrei fare il conto in DB così uguale però capite bene che c'è una bella differenza, 20 DB sono 10 volte OK e di conseguenza qua siamo sopra i 22.

Quindi mi metto 5 volte e mi ottengo addirittura di più. Ok, c'è un bel picchetto di risonanze.

Dopodiché, passata questa frequenza di risonanze, il circuito non risponde più.

Questa è la stessa cosa.

Quando vedi il Palo, avete prendere quel palo della strada, quello là dei cartelli, eccetera, benissimo, poi lo potete muovere a bassa frequenza.

A bassa frequenza più o meno lui vi segue, no, siete qua, OK?

Se non muovete troppo veloce non vi risponde, cioè voi, cioè però questa cosa resta ferma EE siete qua.

Poi c'è quella frequenza che se la centrate e cominciate a muoverlo alla sua frequenza di risonanza, lo potete anche sradicare un palo di ferro piantato nel terreno. OK, è questa perché state agendo una frequenza tale dove le vostre minime oscillazioni.

Vengono amplificate dalla risonanza di sto palo e lo potete sradicare se continuate. OK, va bene.

Ora che vi ho insegnato a fare il danno, ci vediamo settimana prossima, va bene, arrivederci.

O K.
