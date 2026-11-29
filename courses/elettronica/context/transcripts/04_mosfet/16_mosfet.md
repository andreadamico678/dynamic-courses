# 16 MOSFET-it-IT

Ci sono domande sulla lezione di ieri?

Allora va bene allora, proseguendo quindi con la nostra trattazione, ieri eravamo arrivati a questo punto, siamo partiti dalla dalle equazioni di grande segnale del nostro Monstrand sistor.

Ok, e dove abbiamo visto che la corrente ID, l'unica variabile sostanzialmente di uscita che ci interessa, è funzione di tre funzioni. Ok, la DGS, la GTS è nascosta nella BTN.

Nella sezione di soglia c'è anche la D source Pack, quindi la corrente ID è funzione di tre variabili.

Essendo funzioni di tre variabili, è possibile espanderla inserire in Taylor.

Bene quindi in questa maniera ovviamente è restata al primo ordine, anche perché gli ordini successivi non come ricordo come sono sviluppati nelle funzioni più invariabili cosa troviamo?

È la corrente generica quindi questa il piccolo d grande che vedete qua sotto il mouse qua il mouse è un puntino qua da qualche parte.

Ok, è uguale a quella che valuto nel punto di lavoro, quindi in un punto specifico, più le derivate della corrente rispetto alla prima, variabile della corrente rispetto alla seconda, la corrente rispetto alla terza valutate tutte quante nel punto di lavoro.

Ok quindi il punto di di lavoro, il Bias Point diventa fondamentale perché da quello si caratterizzano i parametri di piccolo segnale.

Va bene e ognuna di queste derivate è moltiplicata per la differenza tra la tensione tutta meno quella di polarizzazione, ma la tensione tutta meno quella di polarizzazione e la tensione di piccolo segnale. Ebbene, quindi questo qua sarà moltiplicato per la BGS di piccolo segnale, la BDS di piccolo segnale, la visual sport di piccolo segnale OK e quindi otteniamo in forma compatta se volete, visto che la corrente ID.

Tutta è uguale alla i di grande, più qualcosa la i di grande la portate dall'altro lato al primo membro e quindi ottenete la corrente di piccolo segnale è data da una derivata della corrente rispetto alla DGS valutata in punti di lavoro per la dg.se così via OK, cosa rappresentano questi termini da un punto di vista circuitale?

Perché questa è l'equazione.

Dobbiamo cercare di trovare un'equivalente circuitale che fa questa equazione.

Realizza questa equazione.

Questa è una corrente ed è la somma di tre pezzi che dimensionalmente sono delle correnti OK, quindi sono tre generatori di corrente, ognuno di questi pezzi a sua volta.

Se vedete, è una costante per una tensione e quindi un generatore di corrente pilotata in tensione.

OKE, queste costanti, queste derivate valutate nel punto di lavoro, sono delle transconduttanze. OK, questo nella accezione più generica, quindi posso descrivere il mio circuito in questa maniera, la somma di tre, diciamo, generatori di tensione, il primo, il secondo e il terzo.

Ok, tutte e tre contribuiscono a fare la corrente di grain e quindi li devo attaccare qui sopra per avere la corrente di grain che è entrante, quindi devono avere queste direzioni.

Ovviamente la corrente di grain è uguale alla corrente di source, quindi anche di source, li devo attaccare così e trovo il terminare di source.

Bene, gate e balk sono quei terminali che metto qui giusto per identificare le pensioni.

In questo momento non sono collegati, come d'altronde non lo sono con il terminale di drain e il terminale di source OK, quindi questo diventa il MODELLINO.

Poi su questo Modellino serve una cosa, posso fare una semplificazione perché uno di questi generatori OK è collegato tra drain e source?

Ed è pilotato dalla tensione tra drain e source. Va bene.

Ora un generatore di corrente pilotato dalla tensione sui cavi altro non è che la legge di una resistenza.

Va bene perché ricordiamoci, un transconduttore porta una corrente tra due nodi.

Questo porta la corrente tra drain e source, ma in funzione della tensione fra altri due nodi, gate e source. OK, quindi questo rimane transconduttore.

Questo qua invece è collegato tra drain e source ed è pilotato tra drain e storce, quindi la sua legge è esattamente quella di una resistenza e quindi posso sostituire questo circuito con unaresistenzachechiamorzeroorao. ro OK e si chiama Prendo il nome di resistenza intrinseca del mozzo, poi il.

La prima derivata che è valutata nel punto di lavoro la definiamo come g con ME prendo il nome di trasconduttanza e il termine principale è la trasconduttanza del mostro, quindi la derivata rispetto alla Bill Gates source.

Poi avete un secondo termine, la derivata della corrente rispetto alla resource Balk.

Ora questo termine è un termine negativo, no, la derivata.

Allora cosa faccio siccome non mi piace lavorare con termini negativi?

Definisco questa questo termine come la come la derivata con un segno meno. Ok, quindi inverto un segno e inverto questo generatore. Va bene? Sì, cosa?

Perché questa derivata se prende solo la derivata di invii rispetto alla advisorse back, la valuta nel punto di lavoro, le viene un numero negativo.

OK, allora com'è, io mi metto qua un numero meno a nel senso, ha giro il generatore e ci metto a va bene, OK, allora qui ci metto un segno meno e giro il generatore, o K.

E questo prende il nome.

È un termine minore, tipicamente il 10 20% di gigone, quindi spesso si trascura.

Però dovete sapere che c'è e prende il nome di trasconduttanza e di effetto body.

OK perché è dovuta alla differenza tra sosta e balk. Se vi ricordate, lì c'è un coefficiente gamma che è chiamato coefficiente di effetto body e quindi questa trasconduttanza.

Entra in gioco quella equazione della BTN rispetto alla BT zero e quindi prende il nome di la conduttanza e poi avete la resistenza OK che è l'ultima derivata, però la derivata è corrente su tensione, quindi dimensionalmente non la conduttanza.

Per avere la resistenza devo fare il reciproco, quindi vado ad elevare alla meno OK.

Ci siete bene a questo punto, questa è la definizione e questo sarà il modello completo.

Circuitale devo fare queste tre derivate per vedere cosa otteniamo?

Ci siete da casa?

Allora andiamo a vedere i il primo termine.

Il termine principale la transconduttanza G con m di un transistore Moss. OK, allora prendo la mia equazione della corrente trascuro per semplicità il termine uno più lambda Pds, quindi trascuro l'effetto di modulazione di lunghezza di canale, tanto è piccolino.

OK, ricordiamoci sempre che l'obiettivo è quello di ottenere delle equazioni approssimate.

Va bene, ma che mi permettono di avere dei risultati immediati. Ok, per inciso vi dico subito, ieri vi dicevo, queste equazioni non funziona, non torno che in realtà quest'equazione questa definizione che ci pone così come non torna. Cos'è però che deve rimanere?

Qual è il concetto fondamentale?

Il concetto di trasforma, qualunque sia il legame funzionale tra corrente e tensione, OK.

Un mosfet funziona sempre che aumentando la VGS mi aumenta la corrente, quindi è comunque sempre possibile, qualunque sia il modello complesso, definire una transconduttanza del transistor, che quindi esiste sempre una giung m che è definita come la derivata della corrente rispetto alla VGS valutata nel punto di lavoro. Ok, magari non ho l'equazione.

Ma poco importa solo l'andamento, so che se aumento la corrente mi aumenta il mio gigon M OK, quindi ho un'idea.

Il simulatore comunque mi ritorna questi valori di piccolo segnale, quindi mi ritorna quando vado a simulare un circuito, chi è la corrente d Ma chi è anche gigon m OK?

Quindi anche se non ho un'equazione riesco ad avere comunque un risultato numerico molto affidabile. Bene.

Ecco perché è importante lavorare con questi modelli per quanto datati. Ok, allora andiamo qui per calcolare la trasconduttanza G con M che rappresenta cosa rappresenta?

Rappresenta i cambiamenti nella corrente di grai rispetto a variazioni della GGS trascuro.

Vi dicevo una modulazione di lunghezza di canale e vado a valutare questa derivata, perché la definizione di G con m è proprio questa derivata valutata nel punto di lavoro.

Quindi devo fare la derivatarispettoadgs. dk n primo mezzi W su LVGS meno BTN al quadrato e valutarla nel punto di lavoro.

Vi faccio notare che qui, ancora prima di fare la derivata, DGS non è la DGS di polarizzazione, perché la DGS polarizzazione è un numero è fisso d grande d piccolo GS grande è ancora una variabile OK, quindi vado a derivare.

Facendo la derivata, quello che ottengo è che questo due del quadrato se ne scende sotto, si semplifica con l'altro due e quindi ottengo K primo con MWLVGS meno BTN OK.

Tipicamente non si esprime la trasconduttanza in questi termini. Perché?

Perché la polarizzazione è meglio controllata dalla corrente che non dalla tensione.

Ok, allora devo cercare di ottenere un'equazione in corrente, un modo per far spuntare la corrente anche se non è preciso, ma sarà funzionale per certe per certi altri versi è questo.

Se io prendo questa equazione qua OK e cerco di riportarla all'espressione della corrente.

Per riportarla all'espressione della corrente devo dividere per due e moltiplicare per un PGS -1 PPN.

Ok e quindi però se moltiplico devo dividere anche per la stessa quantità.

Allora se divido per due, moltiplico per due, se moltiplico per vingesti meno BTNE, divido per vingesti meno. BTN, riesco a isolare la corrente con D che è questa è quello che mi rimane due fra l'altro vingesti meno BT OK, ci siete, lo faccio.

Ci siete tutti anche da casa. Va bene, state moltiplicando e dividendo per VGS meno BTN diviso due OK, va bene questo, però allora questa equazione in realtà è molto simile all'equazione che si troverebbe per i transistori bipolari, quindi ha una ragione storica, dove?

Ai transitori bipolari avete la corrente di collettore che corrisponde alla corrente di treni fratto una tensione che è la tensione termica.

È la stessa forma che avete nei diodi? No?

Se vi ricordate nel Diodo la GD era ID fratto BT fratto tensione termica nei bipolari.

E una cosa di questo genere e qui questa ricorda più o -1 roba di questo tipo.

Solo qual è il problema?

Che il VGS meno BTN funziona nella corrente e viceversa.

Quindi è un po' fuorviante questo tipo di espressione.

OK, allora viene usata in certe applicazioni, però non è la più usata, quella più usata è quella che proprio sostituisce interamente questo DGS meno BPN. Ah scusate, vi faccio notare che qua l'ho valutata in punto di lavoro, il che vuol dire che poi l'ho usato DGS grande va bene?

Stessa cosa qua c'è il diagramma, quella che conviene utilizzare è proprio ricavare l'intera VGS meno BPN rispetto alla corrente e andarla a sostituire.

Allora se io inverto l'equazione della corrente va bene che è questa qui sopra, rispetto AVGS meno BTN, cioè ricavo VGS meno BTN dall'equazione della corrente.

Ottengo questa equazione qui sotto.

Ok, certo, prima di derivare, cioè io aspetta, io ho derivato, questo è assodato.

Io devo partire da questo, OK?

Cioè questa qua è la mia. Sto manipolando.

Una volta fatta la derivata, io sto cercando di manipolare al momento che mi prendo un mouse qua, OK?

Sto cercando di manipolare questa, va bene OK allora in questa qua cosa c'è VGS meno BTN questo lo voglio cambiare, voglio renderlo in funzione della corrente allora prendo l'equazione corrente tensione OK che mi dà corrente uguale K mezzi W su LDGS meno B tre che è scritta qua no è quella che è all'interno della deriva e la inverto quindi al primo membro cosa c'ho la corrente?

E porto KN mezzi WL al primo membro, quindi al denominatore.

Poi c'è un quadrato, il tiro alla radice quadrata viene questa qua, giusto? Ci siete?

Però ho capito, vai a fare i conti, va, mi siedo zitto, Taci.

Allora abbiamo g con m è definito come abbiamo trovato che K primo con NW su LVGS meno VTN OK.

La corrente ID va bene EKN primo mezzi W su l V cioè ma qua cosa ci vuole 1 1 i 9 di processore scusate levo levo la mia faccia ah bravo hai capito?

Vi aspettano vige sorce meno VTN al quadrato. Va bene?

Allora se inverto questa qua OK, che cosa abbiamo?

Abbiamo ID fratto K primo con n mezzi WWL no e questo qua è uguale AVGS meno BTN al quadrato.

Se tiro fuori la radice quadrata ottengo vi GS meno VTN OK, è uguale alla radice, sta rallentando di nuovo, cioè cose di pazzi bestiale.

È intelligente proprio K prima con n mezzi W su l cioè lui capisce che mi deve rallentare fino a un certo punto, quindi fa delle operazioni strane per riuscirearallentarmifinoal. in cui mi deve rompere le scatole.

Va bene se non è intelligenza artificiale questa, OK. Ah esatto, al lato oscuro di magro non ci riuscirà mai. Maledetto lui.

Cioè io qua a momenti mi compilo i programmi, mi prendo i programmi Linux per farli girare su Mac. Ah, non scherziamo, OK, sì, infatti per venire qua a insegnare informatica.

Hanno tra noi elettronici hanno detto chi è che sa usare il VI io e allora il VI lo sapete usare voi no, il VI.

Allora ragazzi cos'è?

Cioè sono più informatico io che voglio, va bene?

Allora forza VIVI l'editor di testo, quello sotto Linux perfetto.

Quello, quello, quello è una linea Maginot, no?

Distingue il programmatore dallo quello che scrive codice senza sapere perché allora a questo punto qua abbiamo, se sostituiamo questa sulla gicon M va bene, quindi questa qua la sostituiamo qui dentro.

Ok, otteniamo l'espressione finale della g con ME, quindi sarà K primo con n fratto due W su LE questo no scusate, stavo scrivendo LID in giornata e quindi avete radice di DK primo con n mezzi W su l OK.

E se andate a mettere questo qua dentro la radice, quello che ottenete è due K primo con NWLI con d OK, questa è la mia espressione finale di g con m bene che è quella lì, OK, che funzione solo dell'icon va bene.

Quindi quello che mi trovo è che avete un legame quadratico.

O con la radice quadrata, se volete, tra la transconduttanza e la corrente di grain. Bene, quindi non mi aumenta in maniera lineare.

Quindi se voglio raddoppiare la transconduttanza devo devo quadruplicare la corrente di grain.

Questo mi dice questa equazione. Ok, questa mi direbbe anche che un modo alternativo può essere quello di aumentare.

Ho avuto più di quadruplicare. WL OK, sì, questo funziona fino a un certo punto perché poi in realtà il dispositivo comincia a entrare in un'altra regione di funzionamento, che è la sotto soglia, ma questo lo vedremo dopo. Ok, va bene, quindi questa è la transcontanza dimostra.

Poi andiamo a vedere chi è GMBGMB.

Allora GFB rappresenta la variazione le variazioni di corrente rispetto a variazioni della Visual Bart della tensione di Visual Bart anche in questo caso trascuriamo il termine Plant VDS rispetto all'unità, quindi lavoriamo senza modulazioni di lunghezza di cambio e dobbiamo andare a fare questa derivata con un segno meno davanti.

Allora questa è una derivata di funzione composta.

Vi ricordate la derivata della F della g di X è uguale alla derivata della F rispetto alla g per la derivata della g rispetto alla X?

No sta cosa che da un'analisi uno non si capisce bene qua forse riusciamo a capire.

Allora devo fare la derivata di ID rispetto a visorse back va bene e quindi faccio il meno lo metto qua dentro la derivata dell'i D rispetto alla VPN perché la VPN funziona ai visors back.

Per la derivata di VTN rispetto a Resource Balt. Ok, poi le derivate si scrivono in questo modo, perché poi è facile fare le semplificazioni. Ok, sì, no, VTN, non esiste una equalizzazione del piccolo segnale, non quello non è un segnale, quello no, no, quello è una variabile, quindi lo possiamo indicare tranquillamente. Grave.

Ok, va bene, c'è una variabile di passaggio. Ok, ora la derivata di D rispetto alla VTN.

Andiamo a vedere una cosa qua.

Io ho derivato quest'affare la correnterispettoalvg.se.

Ho tenuto G con m.

Derivare rispetto AVTL se vedete nello stesso posto della VGS cambia solo un segno meno e quindi la derivata rispetto alla BTN sarà meno gi con m OK quindi questo ce la siamo levata subito.

Ecco da dove viene il segno meno va bene e quindi questo meno gi con m con un meno davanti che vi ho messo io perché ho girato il generatorequestoquasisemplificavabenequindiquestaderivatamenodeipinev.pl e subito gi con m.

OK, questa me la sono levata subito dalle scale.

A questo punto devo fare la seconda derivata.

La seconda derivata è la derivata della BPN rispetto alla business smart valutata in punto di lavoro, quindi devo andare a derivare quest'espressione qui.

In realtà in questa espressione due termini sono già vedete la somma di tre termini, i due sono costanti perché di B zero è costante, quindi derivata fa zero.

Gamma per radici è costante, il derivato fa zero, dovete derivare solo questo, OK, e solo questo vuol dire gamma.

Ve lo riportate perché è una costante e qua avete la derivata di una radice di source. Balk si trova come mezzo, la derivata di radice di X fa uno fratto due radice di x, radice di x al denominatore ovviamente e quindi avete un mezzo.

Radice vision Spark +2 F con m va bene, quindi sarà questo.

Questa è l'espressione finale di GMBGMB più o meno quant'è è piccolino ed è circa 10, il 20%, tipicamente il 20% è il gigon m è un valore tipico no, senza nulla di particolarmente scientifico.

Ok, quindi ha c'è una piccola variazione rispetto alla tensione soft punk.

Ok ora recentemente da qualche anno a questa parte qualcuno si è ideato mah però abbiamo sto balk perché lo dobbiamo lasciare connesso a Massa usiamolo e quindi si fanno si utilizza anche BMB per.

E fare degli amplificatori a bassissime tensioni.

OK tipo 0 111 amplificatore alimentato a 0 3 volte sì GM dipende dalla corrente dalla corrente di polarizzazione però tipicamente un ordine di grandezza è 10 volte la corrente.

Di polarizzazione quindi se avete una polarizzazione di 10 micro ampere circa 100 micron per su volt 10 micron per 100 micron per su volt, 10 micro per è la corrente ID di polarizzazione 10 micron 100 micron per su volt e il g con m corrispondente.

Questo come ordine di grandezza può essere 200 e cioè almeno questi sono valori tipici tra 10 20.

Sì, non mi usate Siemens om alla -1 ampere su volt di trans conduttori, perché ha un significato Siemens om alla -1 è la conducibilità di un oggetto, cioè quanto resiste quell'oggetto?

Quel tubo? No, quella, quella resistenza al passaggio di corrente.

Che un transconduttore sta generando corrente da un lato rispetta la tensione da un'altro lato, quindi sono gli ampere che genero da una parte rispetto ai volte che genero all'altra, quindi l'unità corretta di misura fisicamente è ampere su volte OK, OK, l'ultimo termine R zero, allora R zero.

Facciamo il reciproco, così facciamo direttamente la derivata, ovviamente g zero e la derivata di d rispetto alla BDS.

In questo caso devo utilizzare necessariamente il termine uno più lambda BDS perché è l'unico posto dove c'è la BDS, altrimenti sta derivata sarebbe zero e la resistenza sarebbe sempre infinita.

Però questo già mi dice che questa resistenza è grande. Ok, cioè mi aspetto una resistenza grande ovviamente.

Allora questa è la corrente.

L'espressione della corrente quando vado a derivare rispetto ABDS è tutto costante, quindi ottenete tutto questo termine costante, l'uno va via perché è zero e poi ottenete l'anda BDS, quindi ottenete solo l'anda.

Voi ottenete l'anda per questo termine OK.

Ora non lo posso trascurare perché compare solo la A quindi che trascuro OK mentre gli altri è piccolina quindi lo trascuro ora questo qua in realtà vabbè qua è proprio una raffinatezza, ma in realtà perché sarebbe l'espressione esatta.

In realtà tutto questo termine posso approssimarlo Lambda e Lambda.

Questo è CFID.

Potete passare direttamente qua Lambda ID OK va bene e quindi abbiamo che il mio R zero e uno fratto Lambda ID OK, quindi se lambda è finito, cioè piccolino, questa è una grande resistenza.

Se l'ande è zero, quindi non avete modulazione di lunghezza di canale, la resistenza è infinita, il che è buono perché vi sta dicendo che quello è un generatore di corrente molto ideale. Ok, cioè voi qui avete lasciate stare il GMB per un momento. No, trascuriamo.

Immaginiamo che il software sia messo al bar e questo non c'è.

Poi avete un generatore di corrente.

Un elemento molto ideale.

Professore prego ti devo chiedere se poteva attivare la webcam così potevamo vedere dove indicava.

Grazie ragazzi ricordatemelo perché io ogni tanto se scrivo stacco la webcam ditemelo a voce, non mi mandate chat OK proprio siete autorizzati.

Perché altrimenti io poi mi mi perdo perché non ho il monitor dove riesco a vedermi.

Io qua in questo momento vedo un quadratino nero piccolo che non mi fa vedere cosa la la il risultato della webcam perché sto condividendo lo schermo vedo un nome AGE non so chi sia OK va bene, forse lo vedete anche voi.

Quindi quello che state vedendo voi vedo io, io non mi vedo per cui sto andando alla cieca.

Per cui grazie e avvisate.

Allora vi stavo dicendo, immaginate di trascurare il vostro GMBOK perché avete il il software salvato g con MPGS è un generatore di corrente molto ideale, quindi è apprezzabile averlo OK perché riesco a fare delle cose molto interessanti.

Con un generatore di corrente pilotato in tensione R zero rompe le scatole.

Perché porta fuori questo generatore di corrente da una sua condizione di idealità. OK, quanto più grande è re zero, tanto più grande è re zero quanto migliore è il generatore di corrente, OK, d'altronde questo è verosimile ed è consistente anche con torniamo un momento sopra con questa curva.

Se vi ricordate questa curva cos'è?

Questa curva rappresenta la porta di uscita del mio transistor emos, cioè la la VDS.

Avere qui una retta piatta OK, quindi esattamente linea parallela alla all'asse X, cioè alla tensione del V dream source, vuol dire avere un generatore di corrente ideale. OK, perché avere una corrente costante non si muove rispetto all'asse Y per qualunque sia la tensione.

Applicata ai suoi capi. Ok, mettendo il termine modulazione di lunghezze canale, questa curva si alza leggermente no?

E quindi avete un effetto resistito OK, cosa? Sì, diciamo questo è un buon generatore di corrente, riesco riesco a farlo.

Poi con questo ci faccio tante cose.

OK, va bene, però è diciamo è l'elemento chiave con cui io lavoro per fare degli amplificatori OKA.

Questo punto abbiamo trovato il terzo termine. Bene, posso scrivere?

Riepilogo del MODELLINO finale, avete un transconduttore connesso tra drain e source del valore di gigonmdg. se gigon, MA quell'espressione di sopra un'altro transconduttore minore connesso tra drain e source con segno invertito, quindi avete una corrente che va verso l'alto, è pilotato da visual back.

Che è quello che va a 0 7, questo esatto.

Se è come se albalzoquestovaazerovifaccionotarechequestopoteteanchepilotarlotrabalkesourceovviamentequivb.se girare la freccia di nuovo verso il basso, va bene, è la stessa cosa. OK? Anzi, chi usa il balk per pilotare?

Come vi accennavo, questi dispositivi è interessato alla tensione di balk source, quindi questo generatore diventa esattamente uguale a questo, ma pilotato di balk source.

Vabbè noi lo lasciamo così, anzi noi la trastureremo proprio non non non lo vedremo. Ok, però quando se vi chiede il modello di piccolo segnale lo dovete sapere, dovete saperlo ricavare, dovete sapere l'equazione, non lo utilizzeremo nella pratica. Ok, perfetto, bravo.

Vabbè e poi avete R zero.

R zero è una resistenza molto grande. Ok, OK, adesso andiamo a vedere.

Abbiamo studiato l'ennemos, vediamo cosa succede col timos, perché dobbiamo manipolare anche il transistor di tipo duale?

Dobbiamo saper manipolare il transistor di tipo duale. Allora il.

Il timos, il Timos, come è fatto?

Il timos è fatto esattamente al contrario, quindi vabbè, fermo restando lo stesso polisilicio o lo stesso materiale che utilizzate per il gate.

Quindi questo qua è esattamente il gate che è condiviso con il l'ossido.

Anche questo può essere condiviso con LN perché è lo stesso.

Quindi condiviso vuol dire che riesco a farli negli stessi step di processo di di di fabbricazione. Ok, quello che avete di differenza è che avete bisogno di un substrato di tipo N OK ai bordi del quale fate crescere due regioni di tipo P bene che prendo il nome, poi risorse e Draghi.

A questo punto è tutto invertito in questo in questo dispositivo intanto notiamo che qui avete due giunzioni PN che vanno dal source al balco e dal drive al balco.

E allora qui è responsabilità del progettista, cioè dei progettisti circuiti, fare in modo che queste due regioni siano sempre polarizzate che questi due ditadi siano polarizzati il versamento.

Per fare questo il balc e il terminale di Bach deve essere la tensione più alta del circo.

Ok, quindi questo lo devo polarizzare.

Anche tipicamente può essere messa a finire la tensione dell'alimentazione, quindi il circuito alimentato da zero a 5 volt, tutti i balt degli ennemos sono a zero, tutti i balt dei Beam sono a 5 volt e questo mi garantisce il funzionamento, cioè mi garantisce che questi diodi sia degli ennemus che dei beymons non sono.

In conduzione, OK. In alternativa, negli n abbiamo visto che il balc poteva essere connesso al source perché il source era il potenziale più basso.

Va bene, e quindi il balc source era uguale a zero.

Il Dio non conduceva, e se il Drake era un potenziale più alto rispetto al source, il drain balk era polarizzato in test.

Bene.

Qui cos'è che differenzia il source dal Drake? Anche qui è il livello di tensione.

Però come qua va al front time negli anni, se il source è il potenziale più basso rispetto al Drake, nei dimos il source è il potenziale privato. OK, si può collegare, certo.

E quindi anche in questo caso il banco lo posso connettere al source.

Se vedete questo è il disegno.

Diciamo di una transistore pmos.

La differenza qual è?

Una freccia che esce dal volto? Bene, questa freccia sostanzialmente sta a indicare un pochettino.

Questi biodi se volete, se vogliamo vederla così EE se vedete io ho messo la tensione di source, cioè il terminale di source l'ho messo in atto perché le correnti scendono OK.

Quindi è buona pratica mettere il dispositivo di modo che se ho una corrente la corrente la faccio scendere.

OK, questo mi facilita anche la comprensione.

E se la corrente scende, i nodi che stanno più in alto sono un potenziale più alto di quelli che stanno più in basso. OK, quindi il source è un potenziale più alto del tre, la corrente sta scendendo, va bene. Altra cosa è questa.

Tipicamente questo dispositivo quindi come funziona?

Se metti sto a Massa questo funzionerebbe come una B gate negativa.

Sarà una B gate negativa che mi induce qui sotto il canale.

Il canale qua deve essere di lacune, quindi il quale deve avere un'attrazione di cariche positive mobili.

Se ho cariche positive mobili in questo piatto, devo avere cariche negative in questo piatto e quindi la tensione deve essere negativa. Ok, la corrente scorre in questa direzione, scorre in senso inverso e quindi questo nodo risorse deve essere a potenziale più alto del trend.

Allora se questo lo metto a Massa questo lo devo mettere. Attenzione negativo OK, capite bene che lavorare così è un macello perché devo lavorare con numeri negativi e così ci lavorano solo i dispositivisti.

Va bene, noi che facciamo circuiti dobbiamo cercare un modo un po' più veloce per poter lavorare. E il modo più veloce.

Quello che vi suggerisco io è questo, il circuito ha una vigate source che è negativa. E allora io dico vabbè, allora lavoro con visual Scape.

Va bene se voi lavorate con visual Scape.

Nel team esattamente uguale a lavorare con big source e le equazioni sono le stesse, stessa cosa invece di di dream source visorce drain, stessa cosa la corrente, basta invertirla invece che entrare al drain esce dal drain o K se fate queste operazioni la tensione di soglia è anche lì, la tensione di soglia la dovete invertire.

Ok, allora voi avete un dispositivo che a questo punto posso polarizzare in questa maniera.

Ricordatevi il source e sopra il drain e software qui avete il gate.

La tensione che controlla la presenza o meno nel canale è la visorce gate.

A questo punto OK Visorce gate che deve essere maggiore di una.

La tensione di solito è negativa, in questo caso di una meno BT.

Ok meno BT, perché se la tensione dei soldi è negativa, meno BT è un numero positivo, quindi deve essere maggiore in meno BTO.

Se volete ci mettete un valore assoluto e lavorate esattamente con come per gli enos.

Ok esattamente con le stesse equazioni.

Cioè potete scriverlo diciamo per avere il canale voi dovete avere gli SG maggiore di meno BTN oppure scusate i meno Btp in questo caso chi chiaramente n OK.

Con una VTP che è minore di zero OK, oppure VSG che è maggiore valore assoluto.

VTP che può essere anche il modo con cui forse è più comodo per lavorare, perché così veramente avete le stesse equazioni. Bene, punto però chiave qual è questo funziona, queste due funzionano bene.

Queste due equazioni sono totalmente equivalenti sia con gli diciamo con i transistori tipo enhanced OK, cioè quelli ad arricchimento.

Però come negli ennemos avete quella svuotamento, anche qua potete avere quelli a svuotamento dove la tensione di soglia del pimos invece di essere negativa è positiva.

E allora questa qua sopra funziona comunque questa sotto se ci mettete un valore assoluto non vi funziona più.

Che a questo punto la tensione di soglia è effettivamente negativa.

Però siccome noi lavoreremo sempre con gli con i transitori di arricchimento diciamo potete usare forse la seconda è più comoda, però attenzione, la seconda vale solo per i transitori di arricchimento, OK?

Anzi io lo segno qua più comoda, OK, solo arricchimento.

No, l'ordine di grandezza della tensione di soglia è molto variabile.

Perché le tensioni di soglia noi lavoriamo con le tensioni dell'ordine di un volto, per scopi didattici, eccetera.

Però nelle man mano che diciamo le tecnologie si sono ristrette, si sono abbassate anche le tensioni di alimentazione. Allora?

Prima le tensioni di alimentazione, prima i circuiti integrati erano 5 volte, poi si è passati a 3.3 OK, poi si è passati a 1.8, poi si è passati a uno.

Oggi siamo A0909 volt, soprattutto per i circuiti digitali.

È chiaro che se io mantengo 0 9 volte di alimentazione la soglia di un volta non mi funziona, cioè non come accendere il dispositivo no, le tensioni di soglia quindi sono abbassate.

Una tecnologia da 28 nanometri oggi ha almeno tre transistor di tipo n, una bassa VT, una media VT standard VTE, un'altra VTE.

Tipicamente sono 253 154 150 mm come ordine di grandezza, quindi avete soglie che possono essere oggi anche molto basse.

Ni perché in realtà sarebbe positiva se effettivamente sotto la soglia io non conduco, cioè proprio la soglia dovrebbe essere un punto hard dove sotto non conduco niente, sopra conduco secondo quella cosa quadratica in realtà non è proprio vero perché sotto soglia comincia a condurre allora se la soglia è piccolina di 0 2 volt.

E io mi trovo a 0 1 e il disposivo conduce OK è una cosa che mi trovo a 0 1 volte con una soglia di 0 2 è una cosa che mi trovo a 0 1 volt con una soglia 05A05. Se la soglia è 05A01 è spento, se la soglia è 02A01 c'ho un po' di conduzione, moltiplicate questo per un milione di transistor che ci sono dentro un chip può essere problema? Va bene.

OK, oggi qualcuno in digitale, ad esempio, utilizza il terminale di Balk per modulare la soglia durante lo Stato logico. Cioè avete soglie piccole, però se prendo il balk e lo tiro giù la soglia mi aumenta. OK, no, no, no, no, è una, no, quella è un'altra cosa, no, quello memorizza proprio.

Che qua invece vario varia la soglia per aumentare l'immunità e disturbi.

Cioè questa è una cosa dinamica, se spengono rimane memoria. OK, va bene, sì, si inventano cose strane, OK.

Detto questo, le regioni, le equazioni sono sostanzialmente le stesse. OK, cosa vi cambia?

Vi cambia intanto che nel vostro KP anche qua KP è definito come un KP primo per W su LKP prima è la mobilità del cox. co X è lo stesso Y Ox fratto lo spessore dell'ossido.

La mobilità però è la mobilità delle lacune. E capite bene, siccome la mobilità delle lacune è.

La metà o un terzo rispetto a quella degli elettroni.

Questo dispositivo è un po' meno performante.

Bene rispetto alle enmos che è più performante, però di poco.

Ok e vi devo dire che il vantaggio di poter utilizzare due di questi tutte e due i dispositivi ennemos e teams, nella stessa piastrina di silicio è fondamentale e supera di gran lunga qualunque difetto possa avere questo dispositivo.

Ok la regione di Catof come è definita la regione di Catof avete corrente nulla e questo ce l'avete per VSG minore di meno Btp oppure se volete il valore assoluto dei Btp è esattamente la stessa equazione del del dell'n MS nell'n MS elevato VGS minore o uguale della soglia.

E qua basta che la soglia interpretata come meno BT oppure valore assoluto IBT avete la stessa cosa, cut off è la regione di spenga dove non avete il canale, cioè VGS minore IVTN non avete canale quindi source e drain sono sconnessi tra di loro. Ok cosa?

Sì sì noi per ora questo questa è la realtà.

Ok, regione di dirlo, stessa identica equazione, quindi corrente di di drain EKPV era DGS meno VTN meno VDS mezzi e qua ISG meno meno VTP. Ok, o se volete meno valore assoluto, IVTP OK, sì, diciamo, se utilizzate il valore assoluto avete proprio le stesse cose, quindi meno.

Btp dovete utilizzare anche questo. Ok, meno PSD mezzi per PSB identica.

E questo quando ce l'avete, quando la vostra nell'e atmosfera, quando la tensione di di drin source era minore della VD sat e qua avete quando la VSD invece il VDS è minore.

Della BD Sat la BD Sat cos'era VSG meno BTNE qua è VGVGS meno BTNE qua è VSG meno meno Btp uguale. Esatto, questa qua è la condizione di periodo dove avete canale sia source che al drive, OK?

Anche in questo caso sì e sì.

Il pincioff l'avete sempre al drive? Sì, diciamo, la situazione è esattamente uguale.

Poi non ci non ci voglio entrare nel dettaglio, perché lì?

Diciamo andiamo proprio troppo su queste sul discorso video però diciamo è con queste informazioni se sapete dove andare a parare farvi i conti voi diventa abbastanza semplice.

OKA me interessano più i modelli matematico Circuitati OK che non puoi la fisica del dispositivo.

Regione di saturazionestessaequazionei. dk p mezzi la stessa formula VSG meno, meno BTPOK1, più lambda VSD va bene, e questo qua invece ce l'avete quando vale la duale di questa qua?

OK Trection Voltage.

Ok, e in questo caso va questo, c'è qualche cambiamento che avete una radice quadrata e quindi non potete mettere qua l'interno, il segno meno, il segno meno si trova qua fuori accettiamolo.

Per fede l'equazione è questa, mi interessa poco che sappiate questa equazione. Ok, va bene anche qua.

Nota quattro.

Nel Timos avete i trattori di arricchimento hanno una soglia negativa? e i trattori di svuotamento hanno una soglia positiva, va bene, ma lo svuotamento non ne vedremo quasi mai. Simboli circuitali e il mosfet.

E qua non ci si è messi d'accordo completamente perché ognuno si è inventato il suo simbolo circuitale, mentre sui transitorio bipolari c'è un solo simbolo e quello là è nato così e morirà.

In questa maniera, e per inciso, voi avete il transistore bipolare, non l'abbiamo fatto, ma il simbolo del transistore bipolare, una roba di questo genere.

I terminali sono simili a drain gate e source e si chiamano collettore base emettitore. OK, ed è fatto così, questo è il transistore di tipo NPNE, il transistore duale PNP.

Ha un simbolo che è fatto in questa maniera, va invertito tutto emettitore base e collettore. OK, questi sono i simboli del transistor e bipolare ODJT che sta per by Polar junction transistor.

Transistor bipolare funziona sui Mos non ci perché ve li faccio?

Perché ci sono dei dei modelli most simili? No, questi non li abbiamo fatti.

Che perché ora vi spiego perché ve li faccio perché qualcuno nei mossi ha detto dice vabbè, ma siccome è simile facciamoli come facciamoli con il bipolare.

E in realtà vi devo dire che sono più o meno quelli che io un po' preferisco usare se vedete sono questi qua, no?

Perché sono Proietti gli stessi, cioè l'ennemos.

Voi avete questo che vi rappresenta un po' il gate, poi drain e avete questa freccia qua che vi identifica il source che sostan la freccia in questo caso vi identifica il percorso della corrente. Entra il drain, esce il source, OK, ma anche il balc.

Sì, Bank il balk, perché il balk si presuppone o che è connesso, diciamo dipende dal contesto, dice. Vabbè, il balk o lo connetto al sorso oppure è connesso all'alimentazione.

In questo caso l'alimentazione è negativa, cioè è un modello che nasce più per analogia col bipolare che non per una corrispondenza precisa con il dispositivo che è a è comunque a quattro terminali.

Non solo.

In questo dispositivo, in questo disegno, io sto già identificando il source no a prescindere.

Mentre non è così perché il dispositivo è simmetrico, il source dipende dalla polarizzazione, da come è polarizzato e se io lo pre identifico in realtà commetto un'imprecisione, no.

Nel transittore bipolare invece non è così, perché il dispositivo è asimmetrico.

E deve essere utilizzato in una certa con una certa con un certo orientamento. OK.

Quindi diciamo, sono utilizzati per analogia con il bipolare.

Vengono utilizzati li utilizzerò probabilmente anche noi.

Poi qualcuno distingue e mette tipo questo queste lineette così oppure una linea continua per distinguere gli enancement dagli dai depression.

Però me lo deve dire prima qual è l'enances qual'è il depression perché altrimenti non si capisce niente, OK?

E quindi si fa spesso confusione perché uno utilizza questo per l'enance questioni di depressione questo e viceversa.

Ok, c'è ancora più confusione, un'altra cosa noi abbiamo lavorato con questi, ecco qua ad esempio le nozze di lui utilizza questa, il testo utilizza questa cosa qua rigettate, mentre il l'n MS non utilizza questa collina.

Altra cosa fare confusione è che nel Enne Moss qua nel Park la freccia entra, mentre nel enne most nel source la freccia esce.

Quindi anche sono esattamente la stessa, perché questa è ennemos e questa è enneus.

No, niente, no, non vi dico come li disegnerei in ST, guardate che in ST proprio sono minimalisti, fanno una riga e ci mettono un *** cioè manco si degna di fare questa curva così.

Cioè tirano dritto e ci disegnano il ***.

Chi te lo fa insistere?

OK quindi in questa maniera comunque questo è quello che trovate nei simulatori circuitali tipicamente no perché trovate questo?

Perché nel simulatore circuitale giustamente il drain è costruttivamente uguale al source e io devo poter fare delle operazioni di flip.

Il flip lo sapete che non è flip verticale?

Quando prendete l'immagine fate la la la state capovolgendo, devo capovolgerla e comunque il circuito mi deve funzionare.

Quindi questo qua è quello, tra virgolette prediletto, dei simulatori di civitali.

Poi c'è l'ambito digitale.

Allora nell'ambito digitale Ste freccette sono una rottura di scatole da disegnare e non si usano.

E allora si preferisce utilizzare un simbolo minimal, che è questo per senza alcuna freccia e che identifica l'n mostrando in digitale i balk sono tutti connessi all'alimentazione.

Quindi non ho balc connessi al source perché proprio mi devo semplificare al massimo il il disegno e per identificare il pimos come nelle porte logiche.

Le porte logiche le avete fatte no perfetto.

Quindi sapete la not la not la sapete che c'è il pallino che nega?

Benissimo ci metto un pallino davanti e questo è il pimos no, niente allora.

Qualunque sia il simbolo, ci mettiamo d'accordo prima e lavoriamo su quella cosa.

Va bene perché purtroppo sul simbolo non ci si è assolutamente messo il cuore.

Dipende un po' dal contesto, va bene, quindi tranquilli, poi si no, i nessttiri fanno così proprio.

Quelli tirano, ho visto dei disegni circuitali dove tirano una linea, ci mettono sto coso, questo è l'hennémos, sì no, questo è proprio il filo dove poi magari ci attacchi la la ci attacchi la resistenza ci attacchi qua un'altra cosa, un'altra resistenza e il pimos sempre in questa accezione.

Allora vi devo dire che fanno i segni che sono delle schegge, è questo diciamo il Pimos, no?

È molto nerd questo.

Esatto quello che faceva le linee, la linea.

Ah sì, ho capito, ma quelli colorati non mi ricordo. No, io pensavo la linea.

Voi siete giovani per la linea no?

C'era uno che disegnava una linea e poi ci faceva l'omino eccetera.

Faceva le pubblicità delle pentole lagostina era famosissimo.

A parte la andate a vedere su Youtube la linea la linea a la costina va bene?

Ok allora il grande successo della dei Mos a cosa è dovuto?

Il grande successo dei Mos è dovuto alla facilità con cui nella stessa piastrina di silicio io riesco a realizzare le m mosche e Linus ad altre prestazioni.

Se volessi fare la stessa cosa con un transitore bipolare?

Mi costerebbe di fatto il doppio.

Perché dovrei duplicare gli stessi step di processo con un consumo di aria notevole?

Perché un tradizione bipolare è parecchio grosso, perché si tratta di realizzare delle sacche NPN eccetera, tutte annidate tra di loro, OK. E quindi?

La prima è piccola, la seconda che deve contenere, la prima è grande, la terza che deve contenere, la seconda è la prima ancora più grande, no?

Quindi le dimensioni aumentano, mentre invece questi dispositivi sono estremamente compatti.

Allora tipicamente che si fa si parte da un substrato di tipo P va bene e si realizza l'n Moss direttamente su questo substrato di tipo P che è debolmente drogato.

Quindi qui faccio l'ossido che è questo qua grigio scuro.

Il gate lo metto qua sopra e le due regioni n più ed n più risorse e tre.

Attenzione, poi devo polarizzare anche il substrato, il substrato di tipo P per polarizzarlo devo fare una sacca p più ricordatevi che il contatto metallico posso farlo solo su regioni p più ON più altrimenti creo un dieto shock chi non è un contatto unico OK, quindi devo realizzare una sacca p più e qua ci faccio il contatto di banca che metto qui vicino, di modo che più o meno tutta questa regione si trova il potenziale che seduta qua OK.

Ci siete su questo perfetto?

Come lo faccio il Pimos, il Pimos?

A questo punto io mi posso utilizzare esattamente gli stessi passi di processo di progettazione.

L'unica cosa in più che devo mettere è una sac n well quel n well quello vuol dire pozzo bene n well OK questo.

E una sacca NUEN all'interno del substrato di tipo PE diventa un substrato locale per il primo.

Quindi gli ennemos in questa tecnologia condividono tutti lo stesso substrato OK.

I pimos hanno invece un substrato locale OK.

E una volta che faccio questa sacca poi non ne faccio una.

Vi sto faccio questa sacca, vi sto un'altra volta.

Però sono sacche che faccio tutte nello stesso processo di di nello stesso step di lavorazione.

Quindi queste sacche un milione vengono fatte tutte in parallelo. Ok, grazie alla tecnologia banale.

Una volta che faccio questa sacca gli step di lavorazione che utilizzavo per l'endemus li posso riutilizzare per il dimos.

Perché i gate è lo stesso, l'ossido è lo stesso, le sac n più che utilizzo qua per le regioni risorse e drain le posso utilizzare per polarizzare il balc delle NUL. Esatto, questo è il balc il substrato dell'n UL un vizio S perché già c'è sot quindi il Balc OK le sac p più risorse drain.

Del pimos sono esattamente uguali a quella di polarizzazione del palco e dell'ennemos bene.

Quindi questo mi consente, con pochi step di lavorazione in più, di ottenere e di avere nella stessa piastrina di silicio un transistore e il suo complementare. OK, questo è molto utile soprattutto in digitale.

OK, una considerazione su questo è questa, gli ennemos in questa situazione condividono tutti lo stesso substrato di tipo P, cioè non ho differenza e allora?

In queste situazioni il balc è costretto ad essere polarizzato alla tensione più bassa del circuito.

Cioè non ho la possibilità di mettere il balc al source.

Va bene perché sei di un transistor metti il balc al source e un'altro ha il source ha un potenziale più basso.

I due balc sono allo stesso potenziale, entrano in in conflitto, OK?

Quindi devo mettermi alla situazione, visto che il banco è condiviso tra tutti, metti il banco al potenziale più basso e i source se per caso hanno un potenziale diverso si beccano un aumento della tensione di soia si un secondo.

Qua questo perché non posso fare un contatto metallico su un substrato, i sub i substrati sono debolmente drogati, non posso contattare metallo su silicio debolmente drogato perché divento un diodoshopping.

Non non ho contatto unico OK sì.

I transistor ennemos condivido tutti lo stesso substrato.

Se faccio un'altro Ennemos duplico questa struttura OK ed enne lo stesso substrato va bene.

Allora se uno ha il soorce a zero e l'altro ce l'ha un volt no non posso connettere il substrato di uno a zero.

Il substrato e l'altro volt devo connetterli tutti e due a zero perché il substrato è lo stesso.

Ok, quindi uno avrà il substrato connesso al source uguale a zero, l'altro è il substrato connesso AA Zero, il source uguale a uno e si becca un aumento della tensione di soglia.

Pazienza.

Sì, allora questo poi è un problema geometrico di layout.

In teoria io contatto e dovrebbe distribuirsi a te, però il balk è debolmente drogato, quindi offre un'alta resistenza.

Allora se io contatto qua e c'ho del rumore che mi viene da qualche altra parte perché questi circuiti poi magari in digitale Commutano, Commutano, mi buttano sporcizia più contatti metto distribuiti di Bark OK, nella mia più stabile resta il substrato.

No, no, no, no perché se faccio combatto con una tensione, batto qua con un'altra tensione.

C'ho una resistenza qua.

Faccio della corrente che mi passa qua un po' un po' rompe le scatole, capito?

Va bene, quindi ho ho questo problema insomma nel timos invece siccome ho la possibilità di fare un substrato locale, se un Timo sta il suo substrato il banco lo posso connettere al source perché è locale.

Ok, è chiaro che se ho 10 timos nello stesso nella stessa NUL lì devo in substrato, è in comune e vale lo stesso principio.

Quindi se ce n'è uno che è connesso ABDD, tutti gli altri devono averlo connesso ABDD alla tensione più alta è il circuito.

Va bene, però se io voglio posso scegliere, occupo un po' più di aria, prendo il substrato locale, gli faccio il suo bimos e lì il varc lo connetto tranquillamente al socio e mi evito l'effetto Bolt.

Sì perché questa è una sacca m. Esatto, questa è una sacca M con questapfaun'aggiunzione.pl.

Ok, esatto. E questa aggiunzione è PN.

Se questo è alto e questo è basso, è polarizzata inversamente e quindi è isolata. Certo, più alta lo è.

Ovviamente no, va bene, ci siete.

Vabbè, questa è poi una versione un po' più moderna.

Oggi si cerca di isolare anche i dispositivi tra di loro facendo degli strati di ossido spesso di di di, di isolamento.

Quindi si fa crescere l'ossido in questa maniera, di modo che non buttano sporcizie.

Questo è un'altro disegno che vi fa vedere di finfect. Fin vuol dire Pinna, la Pinna del pesce cane no, quella là che va a male sostanzialmente se voglio ridurre le dimensioni.

Si riescono a fare geometrie anche che crescono in Altezza dove avete una piastrina.

A questo punto risorse e drain non sono più verticali, ma sono messi tipo in orizzontale come una Pinna e il gate va a circondare queste regioni, risorse e Drake.

Mi faccio questa specie di Pinna in durata n più EN, più qua dentro no.

E quindi il gate sul Mob diciamo il.

Il mio dispositivo in questa maniera?

Vabbè, sono geometrie poi strane che servono poi a ridurre, sono tecniche di riduzione estrema delle geometrie di questi dispositivi si si fanno crescite tecniche diverse abbastanza complessi.

Si oggi si oggi diciamo si riesce a lavorare.

Molto di più rispetto al passato anche nella nella terza dimensione, cioè oltre sul oltre che nel piano si riesce a lavorare anche in in profondità.

Se pensate a come oggi vengono fatte le memorie flash, oggi si riescono ad impilare credo 32 celle, 32 transistor verso il basso quindi avete.

Diciamo dove prima c'era un transistor che faceva un beat, adesso ne avete 32.

Cose pazzesche. Va bene, va bene.

Pausa dai.

Riprendiamo.

Allora andiamo a vedere adesso gli effetti capacitivi nella Transistore Mos Ok, come tutti i dispositivi, anche nei mosfet ci sono degli effetti capacitivi che limitano.

Fortemente la risposta in frequenza o la capacità, diciamo del dispositivo a rispondere a segnali veloci. OK, un condensatore.

Una capacità è sostanzialmente un condensatore.

Noi lavoriamo su una tecnologia planare.

È chiaro che il condensatore è più grande, quanto più grande la sua area, la sua superficie, quindi.

Più grande è la geometria del dispositivo, più grande è il condensatore, più lento è il sistema nel rispondere perché c'è un'inerzia al movimento della tensione. Ok.

E quindi ovvio che la diminuzione delle geometrie del dispositivo permette a questi dispositivi stessi di essere più veloci ed è quello che avviene sia nell'ambito digitale.

E delle porte logiche digitali che prima funzionavano a qualche megahertz negli anni 80, adesso funzionano gli ordini dei gigahertz, quindi avete avuto un improvement di ben tre ordini di grandezza OKE anche nel nella elettronica analogica, dove sostanzialmente le dimensioni ridotte oggi permettono di lavorare direttamente nei primi anni anche alla.

Ecco cosa ne pensate fino a qualche altro va bene, le capacità del dei transistor dipendono anche dalla regione di funzionamento, perché?

La stessa capacità fisica o lo stesso accumulo di carica che è quella determina capacità fisica ha diciamo ripercussioni differenti a seconda se il dispositivo sia in regione di trio o in regione ad esempio di saturazione.

E vedremo anche perché allora questa è un po' la sezione che voi avete.

Il vostro dispositivo Mosfet OK dove potete identificare il substrato di tipo P che è messo qua, il balc viene diciamo è connesso qua sotto, ma in realtà abbiamo capito che lavoriamo superficialmente, quindi per contenere il Balc io devo fare una regione, una sacca di tipo P accanto a source e Drake e popolarizzarlo in superficie, quindi questo è chiaramente solo uno schema di importizzazione.

Avete un piatto di gate?

Qui sopra e avete due regioni di source e drain laterali. Ora una prima capacità, che è quella probabilmente più importante, è la capacità che voi avete tra il piatto di gate e il canale Conduttivo sotto.

Quindi una capacità gate canale OK.

Perché?

Perché qui avete un accumulo di carica, è la stessa carica che avete sul piatto di gate, grosso modo ce l'avete anche sul canale CONDUTTIVO che mettete posto, no?

Per fare un canale di tipo n in cui state mettendo della carica positiva e il canale di tipo N avete la carica negativa più sotto. Va bene?

Bene quant'è il valore di questa capacità.

Il valore di questa capacità può essere stimato.

Con la capacità dell'ossido, perché il dielettrico, i due piatti, le due armature del condensatore sono separate dall'ossido, quindi avete la capacità dell'ossido.

Vi ricordo che la capacità dell'ossido è una capacità per unità di superficie ed è epsilon dell'ossido, quindi la costante elettrica dell'ossido è il diviso lo spessore dell'ossido OK, quindi è Y Ox diviso T Ox. Cosa manca, manca l'area.

Il dispositivo e l'area è V doppio per l OK.

L è la dimensione che vedete qua in questa direzione del piatto di ieri.

EV doppio è quello che entra dentro la lavagna.

Quindi questa è una capacità abbastanza semplice, abbastanza intuitiva ed è la principale, il principale effetto capacitivo che avete nel dispositivo corso.

Voi avete un'altro effetto capacitivo molto piccolo.

Che è l'effetto capacitivo di overlap.

Ora le regioni di drain e disorce dovrebbero essere esattamente allineate con il piatto di Gate.

Cioè io dovrei avere in teoria una struttura si è sconnesso vediamo.

O K come dire questo è il piatto di Gate.

Se qui avete il vostro ossido questo sarà il vostro substrato e io dovrei avere le due regioni n più ed n più esattamente allineate OK con questo piatto di Gates in realtà questo allineamento preciso non ce l'ho.

Anzi, perché ho comunque una certa tolleranza nell'allineamento di queste, di queste regioni. Ora, se le faccio troppo precise, rischio di avere un disallineamento?

Diciamo un disallineamento. Anzi, e rischio di avere questa regione n leggermente più a sinistra che rispetto al ***. Se questo accade, io ho una zona dove non posso formare il canale. Va bene? Allora per sicurezza.

Queste regioni vengono in realtà costruite Bah più che per sicurezza, anche per motivi costruttivi, OK con una estensione della regione n più al di sotto del piatto di Query, OK al di sotto dell'osso questa regione prendi il nome di Overlap, Overlap o sovrapposizione ed ha una dimensione l.

OV, OK una lunghezza viola questa questa estensione qua da tutti e due i lati?

Ovviamente sì, sì e sì, sì e sì, meglio disegnato solo un lato, ma in realtà ce l'ho. Va bene ora, se vedete.

Quindi io qui ho delle capacità perché tra questo nodo e questa regione n più e tra questo piatto di gate e questa regione n più ho dei condensatori no, perché questa porzione è il piatto superiore e questa porzione di piatto inferiore va bene?

Quindi ho dei piccoli condensatori fatti da cosa e anche qua area per Y Fratto distanza dei due piatti OK Epsilon diviso la distanza di due piatti è sempre t ox perché questo spessore dell'ossido va bene quindi qui avrò T Ox e questa qua quindi?

Epsilon su diox è la capacità dell'ossido, l'area è questo l di Overlap, quindi questa estensione per V doppio va bene e quindi avete delle capacità di overlap che sono queste qui OK, quindi avete una capacità traghetta e canale.

Va bene, è una capacità tra gate e la regione di più risource di overlap, una capacità tra gate è la Regione e di più di tre di overlab. Ok, ci siete queste, poi le vediamo.

Ok sì, il disegno diciamo l'ho preso e poi bisogna capire bene come devo farmi questa cosa. Va bene, ora ci arriviamo.

Vabbè, fate riferimento più al disegno che vi sto facendo io e certo lo vedete da qua, no? Cioè il Cox è lo stesso qui, è lo stesso qua c'avete l'intera lunghezza canale e qua avete l' OVELOV può essere sotto il 10 cioè allora.

Su un canale da 350 nanometri avete 50 nanometri di LUP, quindi un po' più del 10% va bene. OK, voi avete due capacità e sono le capacità sonoce balk e la capacità drain balk queste due capacità.

Sono le capacità di una giunzione PN polarizzata inversamente OK, quindi avranno la forma di una giunzione PN polarizzata inversamente.

Ora queste capacità le avete fatte in questo modo. Supponiamo di avere.

Questa è la vostra regione n più OK che avete qua. Va bene? Ok, e questa regione n più è immersa nel vostro substrato che è di tipo P.

Quindi qui avete la vostra regione a quiene.

Allora voi avete due effetti capacitivi.

Le dimensioni di quest'affare sono sicuramente. Questo è il vostro V doppio.

Ok, questa dimensione è l'estensione della regione di Giunzione.

Possiamo chiamarla LJE. Questo qua è.

Un'altra, un'estensione lungo un X che la una regione chiamiamola XT va bene, quindi immaginiamo che questa regione sia una sorta di parallelepipedo. Ok, io devo andare a identificare queste capacità dipendono dalle dalla superficie di contatto tra la regione NE la regione p OK.

Ora le superfici di contatto sono 5 in questo parallelepipedo, perché sono la base di sotto del parallelepipedo e le quattro facce laterali ci siede la parte di sopra esatta è sopra, quindi non fa non fa a contatto va bene, io devo vedere qual è l'interfaccia tra la della giunzione e piena cosa.

Sì, diciamo allora sono sempre collegati tra la region n, quindi ad esempio regioni source e il balk.

Però devo contare tutti questi contributi, anzi vi dico che una regione se c'ho il canale non entra in gioco perché da un lato, per esempio questo lato qua, questo lato della regione, io ho il canale Conduttivo che mi tocca questa regione, quindi questo non entrerà in gioco.

Per cui in realtà.

Le le le parti diciamo diciamo interessanti sono questa, in blu OKE queste qua, in verde questa, questa e questa.

Ok allora la capacità di una giunzione in una giunzione PN.

Tipicamente io ho la capacità in una giunzione PN è data da una capacità di giunzione zero e ci mettiamo un secondo identificando che è una capacità di giunzione per unità d'aria. Ok, poi devo moltiplicare per l'area della Giunzione e poi qua ho un termine del tipo uno più.

Questa è la tensione inversa applicata qua avete un vostro il potenziale di giunzione FJE, poi avete un coefficiente MJ, va bene?

Quindi questo è il MODELLINO che descrive la capacità di giunzione del dispositivo.

Cosa giunzione junkson?

Ok in questo su questo andatevi a rivedere diciamo come è fatta la capacità di giunzione di un dispositivo.

Questo è quindi capacità di giunzione per unità d'area per area unitaria.

La polarizzazione nulla.

La polarizzazione nulla è chiusa.

Questo è il potenziale di giunzione, okay?

E questo qua è coi gradi in coefficient.

Tipicamente poi, questi tre parametri sono i parametri di processo che vengono misurati sperimentalmente.

Va bene MJ tipicamente va tra un mezzo e un terzo cosa grading coefficient.

Fa tra un terzo e un mezzo sì, purtroppo qua va bene, a questo punto cosa devo fare?

Devo andare a vedere questi questi tre contributi? Ok?

Allora in un primo caso avete l'area è esattamente questo, W per LJ no per l'area in blu, OK.

E quindi voi avete una prima porzione che lo scrivevano in blu dove avete proprio il vostro CJ zero secondo per V, doppio per LJ perché questo è il primo contributo ed è un contributo di area.

Il secondo contributo è un contributo dovuto a questo perimetro essenzialmente e quindi sarebbe il vostro C.

Vabbè va sto andando a vedere solo la parte del numeratore va bene dai CJ zero secondo per XD OK per e qua avete il perimetro W più.

Due LJ OK, ma comunque questo qua diventa un aldilà diciamo di quello che posso avere nel perimetro questo è XD per perimetro va bene.

Ora in questa situazione io al solito preferisco separare i parametri di progetto da quelli di processo e se vedete questo termine qua dove avete questi XD è tutto un parametro di processo e diventa una capacità CJ primo zero SW di sidewall.

Cioè delle pareti laterali va bene.

Quindi voi avete i due contributi capacitivi sono dati un contributo dall'area bene quella che vedo lungo la superficie per una capacità di giunzione per unità d'area, la polarizzazione +1 contributo di perimetro per una capacità di giunzione per unità d'area.

Per unità di lunghezza, OK, che va moltiplicato per perimetro ed è come sostanzialmente vi ritrovate nella slide. Se mi appare, eccole qua, OK.

Ed ecco spiegati i due termini di contributo, cioè sono tutte e 2 2 capacità di giunzione. Va bene, però si distinguono il contributo di area e di perimetro.

Va bene, mi fa capire un po' qual è il criterio.

Ok, domande sì, questo qua.

Se il drogaggio fosse uniforme sarebbe lo stesso?

Se il drogaggio non è uniforme lei mi fa la domanda e io ci devo rispondere.

Non è più chiaro.

Questa è una regione n più giusto.

Allora se il drogaggio della regione n più e della regione n più T diciamo costante fossero uniforme, un istituto efficienti EMN sarebbero esattamente gli stessi. Ok, però in realtà io non trovo mai per motivi tecnologici eccetera con in maniera uniforme non riesco a farlo.

Anzi, ci sono delle tecniche di idrogaggio dove il drogaggio è maggiore in superficie e minore due, quindi il Drogaggio varia man mano che vado da sopra a sotto e quindi questo fa sì che la parte bassa abbia un 1 ° in coefficiente differente dalle pareti sì.

CJ zero per XD sì, processo tecnologico.

Esatto, va bene, cioè la la cosa importante è la forma, vedi un contributo di area e un contributo di perimetro. Ok, in entrambi i casi le formule hanno la stessa, devono avere la stessa forma.

Qui sopra ci va una capacità tutta imparad.

Ok, valutata polarizzazione nulla e sotto ci va il contributo della polarizzazione.

Il contributo della polarizzazione è sempre uno, più polarizzazione inversa fratto potenziale di giunzione, il tutto elevato a un coefficiente MJ che va da un mezzo a un terzo.

Questa è la formula generale.

Poi andiamo a esplicitare quello che c'ho sopra.

Il pezzo che ho sopra può dipendere dall'area?

Sottostante o dal perimetro, se dipende dall'area separo i due contributi, processo e progetto, con una capacità per unità d'area per l'area, nell'altro caso una capacità per l'unità di lunghezza per il perimetro. Le tre sì, le tre poi in realtà perché se c'ho se il dispositivo è in cut off entro anche la quarta ad esempio no, perché non ho il canale formato.

Però perimetro, lasciamolo così.

Poi il dettaglio su come valutare sto perimetro non ce ne frega, OK, però l'importante è il concetto, va bene che non conta solo l'area, conta anche il perimetro.

Questo non era vero quando avevate tecnologie molto grandi. No, perché la tecnologia è molto grande, l'area era molto più estesa rispetto alla profondità.

OK, oggi invece paradossalmente o il contrario, cioè ho delle geometrie superficiali che sono estremamente ridotte e paradossalmente invece non ho avuto la stessa decrescita nelle profondità. Ok, non ho avuto la stessa riduzione di geometria nella profondità. Va bene, quindi ho il perimetro.

Oggi conta parecchio, se un tempo contava l'un percento, oggi comincia a contare anche il 20, 30%.

Ok, va bene. E quindi queste due capacità, siccome sono capacità di giunzione e voi avete due giunzioni, si trovano tra source e balk e tra drain e balc hanno la stessa forma.

Ovviamente cosa cambia?

Cambia la V con R perché in un caso la V con R è la tensione di source Balk inversa, nell'altro è la drain balk.

Va bene?

OK quindi AEP sono l'area del perimetro della giunzione CJ Zero para del centimetro quadro, CJ zero Inside World sono para del centigradi sono le capacità a zero bias di debolizzazione di nulla per unità d'area e di perimetro, rispettivamente V con RE la tensione inversa di Giunzione, CJ il potenziale di building MJ ed MJ di Cycle sono i coefficienti gradi di pendenza.

Ok il grado in cui ufficio va bene.

È un mezzo perchè nei diodi lavoriamo con un drogaggio costante e giunzione brusca.

Si può dimostrare che se lavora invece che come giunzione brusca, che è quella che abbiamo fatto con una giunzione lineare dove il drogaggio passa linearmente in maniera cioè proprio la l'esatto opposto, quasi no, poi la realtà sta in mezzo no tra la giunzione brusca e la la giunzione lineare questa MG diventa un terzo.

Resta solo questo.

E si scompaiono. Ma attenzione, questo CJ zero, questo CJ zero Inside vuol dipende dal drogato, cioè lei la domanda me l'ha fatta, dice, ma perché questi invece sono diversi?

OK però se torniamo un momento qua, io qua ho barato no perché gli ho detto dice Ok io qua ho utilizzato lo stesso CJ zero secondo Eh?

Ma anche questi due CJ zero secondo sono diversi per lo stesso motivo.

Se il drogaggio non è uniforme bene.

Quindi è vero che qua la forma sarà un CJ zero secondo diverso da questo per x.de.

Quindi poi mi fa un CJ zero residuo.

Va bene se dobbiamo essere poco pericolosi.

Anche quei due termini sono diversi.

E se il drogaggio non è uniforme no, così come non sono diversi.

Quei due MJ, anche questi due CJ zero secondo sono diversi? Sì, sì, va beh, diciamo.

Io ho messo i grafici per utilizzare questa notazione del testo, che è una notazione che secondo me non mi piace, però adesso la uso.

Va bene, allora andiamo a vedere.

Adesso abbiamo identificato, quindi noi abbiamo tre contributi capacitivi o almeno tre tipi di capacità, una gate canale, una capacità di overlap e una capacità di giunzione. Ok, dobbiamo capire a questo punto queste tre capacità fisiche come si comportano rispetto ai terminali del dispositivo.

Bene, e quindi devo associare ai terminali gate source, Train Balk eccetera il tipo la tipologia di capacità?

Allora qua distinguiamo due casi regione di periodo, allora la difficoltà principale sta nella capacità gate canale, perché la capacità gate canale interessa un terminale, il gate, e mi va bene, e il canale il canale a quale terminale associato.

Io mica posso connettere se ho un macro modello circuitale come quello là di piccolo segnale la capacità tra il gate e il il canale non non è a nessun terminale e quindi devo cercare di trovare un modellino che mi renda la capacità che il canale associabile tra gate è uno dei terminali source drain O'Buch OK.

Allora si fa un'approssimazione un po' drastica e si dice vabbè in trio lo chiamo il canale uniforme no collega sia source che drain e quindi faccio metà e metà, mezza gate canale l'associo al drain mezza gate canale l'associo al source va bene, quindi io avrò una CGS che è mezzo contributo della capacità gate canale più l'overlap.

E una c. *** Train che è mezzo contributo della gate, canale più roverla OK a questo punto il secondo modo che avete qui di esprimerequestaequazioneecomespicevaatrattarequestecapacitaespicevaatrattarequestecapacitacg.se Chicken Train.

Tenendo conto di C ox perché in Spice io posso dare lo spessore dell'ossido e dallo spessore dell'ossido lui si calcola C ox e poi avete CGSOECGDO che sono due parametri proprio Spice e identifica il prodotto di C ox per LOB me ne serve per calcolare proprio le capacità di overlap, ma io gli posso fornire anche queste due.

Cioè noi.

Poi tipicamente chi fa la tecnologia mi dà il modello. No, non è che mi devo smazzare e creare con il modello, io devo fare i circuiti 1000 modelli, va bene.

Cioè noi cercheremo di combinare un po' tutte e due le cose. Però OK, bene in regione di saturazione.

Invece in regione di saturazione avete una situazione differente, perché il canale?

Non è più tra i source e Rain, ma vede il pincioff.

OK quindi la capacità tra che il canale.

A chi l'associo stavolta?

Allora conviene associarla al source perché conviene associarla al software, perché se vi ricordate, ai capi del canale cade comunque la VD Sat.

Facciamo una tensione piccolina rispetto a quella che può essere tutta la VDS.

Ieri avevo fatto l'esempio, immaginate che V disatte 0 5 volte.

Immaginate che la VDS è 5 volte, vuol dire che mezzo volt sta accadendo e capire il canale e gli altri 4. 5 stanno valendo tra il punto di VDS.

Quindi l'intero canale è più equipotenziale rispetto al source che non rispetta il drain, OK?

Allora si fanno due cose, la capacità che il canale si associa tutto al source e questa è la prima.

E un'altra cosa.

Questo viene da dei conti, noi lo accettiamo per fede c'è 1, 2 terzi, per cui bisogna moltiplicare questa capacità, che è il canale che tiene conto del fatto che il canale ha una forma triangolare.

Ok fino al punto di più Giorgio.

Vabeneeun'approssimazionemafunzionamoltobenequindiaveteunacapacitagetcanalechediventadueterzi.co X secondo il doppio per LE.

Questa viene tutta associata tra gate e source e quindi la vostra CGS sarà questa, c gate canale rimodulata +1 overla.

La c *** trend a questo punto non presenta la capacità get canale e presenta solo il contributo di overlap.

E quindi come vedete tra triodo e saturazione il contributo capacitivo cambia dove al si modifica il canale più o meno è questo.

Chiaramente sono modelli estremamente approssimati ah cioè questi modelli qua non valgono più, però mi dà 1 1 ordine di grandezza.

Un'idea me li danno.

E anche in maniera abbastanza affidabile.

Ok, domande, diciamo.

Quello che deve rimanere da qua è questo.

La CGS è molto grande ed è fatta da questo contributo.

Principalmente la CGI grandi è molto piccolo, deve solo muoverla.

Ok, in regione di cut off invece non avete capacità di canale, perché il canale non c'è e quello che avete è semplicemente una capacità di overlap tra cgate source, una capacità di overlap tra cgate trade.

Ok, avete anche una capacità.

Tra KE il Balco il substrato.

Qui però questa capacità tipicamente piccola inspice veramente giusto perché c'è la la dicitura in Spice è data da 1CGIBO per n per la lunghezza di canale, ma di fatto la possiamo quasi sempre trascurare. Ok, in qualunque regione di funzionamento comunque avete sempre le vostre.

Capacità di giunzione e quindi avrete una C SOS Balk, ovviamente con tutta la l'espressione della capacità di giunzione adattata alla giunzione source Balk.

Quindi qui avrete l'area tra source and balk, il perimetro tra source and balk, qui avete l'area tra training e balk e il perimetro della terra.

Tutti questi parametri, CJ0QJ eccetera e così via sono chiaramente parametri che vengono.

Associati vengono determinati tipicamente sperimentalmente. Ok, Ah, sempre per lo stesso motivo per cui MJ è diverso da MJ.

Sideworld qua non l'ho specificato, ma in realtà anche il TJE, il contributo di area, può essere diverso dal TJ il contributo di perimetro a sì.

Ok, sempre per lo stesso motivo, perché uno tiene conto della della base dove magari è un drogaggio, l'altro è le pareti dove il drogaggio è è variabile. Ok, va bene, tutto questo si riflette al modello Spice.

Allora qual è il modello Spice di un mosfet? Il modello Spice di un mosfet?

Intanto andiamo a vedere la sintassi.

La sintassi è questa, m.

Si parte con lettera M, alla quale poi associate il nome del dispositivo, quindi M1M2MPO quello che volete voi, dopodiché mettete i nodi nell'ordine.

Devono essere messi con questo ordine, drain gate source back.

Quindi partite dal drain e andate a fare un giro OK.

Sono drain gate source back OK.

Poi dovete potete non specificare nulla perché il resto chiaramente Spice ha dei suoi valori di default.

Il problema qual è?

Che il valore di default per V doppia e de L credo che sia 100 micron, quindi se non mettete nulla state facendo un campo da calcio.

Ok perché l'equivalente di microelettrone e allora almeno V doppia El vi dovete specificare va bene e quindi mettete V.

Quale tot potete mettere 10 M 10 Ue, quindi sarà 10 micron l 0 35 U, cioè pure un micron, quello che volete voi, cioè quello che dipende un po' dalla tecnologiaecceteraperovannospecificatipoidovetemettereadasp.de DS. Cosa sono queste?

Queste sono le aree di training e risorse e il perimetro di training risorse, sostanzialmente quelle che abbiamo definito che abbiamo visto qua.

No, se io conosco LJ va bene.

L'area sarà V doppio per LJE il perimetro sarà invece due LJE più V doppio o K quindi avete questo tipo di di poi tipicamente magari se uno vuole essere un po'?

Vuole avere 1 ° di precisione altri ecco, se se non mettete nulla di queste qua va bene lo stesso, il dispositivo funziona ma non verranno descritte.

Avrete delle capacità AC tre in banca EC Sors Bank che sono pari a zero che perché non ve le descriverà quindi almeno l'area se avete necessità di doverla descrivere bene e poi avete un coefficiente M che prende il nome di coefficiente di moltiplicazione.

Quindi mettere normalmente se non mettete nulla AM è uguale a uno, cioè avete solo un dispositivo, se mettete m uguale a due uguale a tre eccetera, avete questo dispositivo in parallelo m volte.

Quindi il che vuol dire tutti i generatori di corrente pilotati avete g con m questo g con m viene moltiplicato per M avete delle capacità?

Queste capacità vengono moltiplicate per m avete le resistenze sono in parallelo, vengono divise per m.

Ok, perché sono in parallelo, va bene e così via.

Quindi questo è il modo con cui ad esempio distanziare il Mosfet OK Mosfet M11230.

Nome del modello il nome del modello poi deve riferirsi a un modello esistente che deve essere INSPIRE da qualche altra parte.

Quindi qua c'è ad esempio il modello my n most.

Wdoppioventimicronlduemicronadaspdp. se non vuole che questo invece è il modello di infinus, ma il peamus.

Anche in questo caso avrete training gate source vaut i modelli come possono essere?

Questo è un modello molto semplice.

Che vi descrive e già si può riconoscere qualche cosa.

Il Mos è un modello che viene chiamato level uno, quindi la classe è questa.

Model nome del modello, che sarà quello che poi andrete a richiamare. E poi avete una parola chiave, n mosse, descrive il modello per un n.

Poi l'hermos può essere descritto da tantissimi modelli, c'è il modello per la terra che è quello che usiamo noi nei conti Carta e penna, proprio un modello quadratico eccetera che che prende il nome il le 21, cioè proprio il primo livello, quello per lavorato.

Quei principianti va bene.

Poi ci sono modelli di tipo superiore, ogni numero corrisponde un modello sempre più avanzato, OK?

Io credo che in il numero del modello visin tre vi tre, che è una delle versioni non recentissime ma abbastanza recenti è 47 1 cosa di questo però non sono sicuro che ogni numero ci sia, può essere che qualcuno è salvato però così, ma e a secondo a seconda del tipo di modello che date.

Spice si interpreta poi i parametri che seguo e utilizza delle equazioni appropriate contro i parametri. Va bene, ora voi ci sono alcuni parametri che sono obbligatori se non potete anche non mettere nulla Spice utilizzate dei parametri di default, però magari sapere cosa è cosa sono sarebbe dovuto qua identificate avete un BTO tensione di soglia 0 8 KP.

Lui lo chiama K sia che n non sia IP, non lo chiama KP.

Non mi chiedete perché ci mette la pperovorròdirequalcosaltroevidentementemaquestoquaepropriounnewonen.co XE questo in questo caso è il 45 micro avverso box quadro.

Poi avete il vostro Lambda coefficiente di effetto body 0,02, poi avete Gad scusate coefficiente di modulazione lunghezze carate l'effetto body è questo gamma 0 3 sì.

Ma K lo dovrebbe riprendere anche da W e no lui lo chiama K questo qua di Spice e perché il primo come glielo faccio? KP, questo qua è solo New ciox va bene.

Poi avete gamma, poi avete fi p è il due volte fi con F.

Va bene quindi il potenziale due volte il potenziale, quello che si usa nel coefficiente di effetto body quando avete radice PSP +2 F con F questo qui io spessore è l'ossido, questo potete anche non metterlo, però avremo una capacità che il canale nulla OK perché chiaramente lui ha già KP, quindi per la corrente lui è a posto.

Se a questo utilizzare anche la poi avete l'overlab avete l'overlab.

Qua avete CJ capacità di funzione OKE lui se la calcolerà solo con questo CJ si calcolerà quella dovuta all'area va bene è la stessa cosa per il modello ennax va bene quindi poi il modello lo potete complicare perché ogni tanto ad esempio potreste anche non mettere KP mettere t ox e c'è un parametro mew quindi gli date il mew quindi date la mobilità T Ox e lui ha mew c ox e il KP se lo valuta lui.

OK, sì cosa gamma?

È il coefficiente di effetto body, quello che trovate nella VTN uguale VT zero più più gamma eccetera o questo è il MODELLINO Spice completo? No, ad esempio per grande segnale ovviamente di di leve l'uno, quindi quello proprio terra terra.

Qua avete il trasportatore generale, la dose ID OK tra drain terminale interno di grano e il terminale interno di source che non sono direttamente collegati ai terminali esterni di Grain and source, perché Spice prevede anche la possibilità che ci sia un percorso resistivo tra il terminale vero e il terminale interno OK descritto da r.de qua descritto da RS.

Va bene però se queste due non ci sono, questi determinati training e questi determinali risorse.

Qui avete questo generatori corrente in DEID prenderà questa espressione, questa in triodo, questa in saturazione OK, quella in saturazione la riconosciamo che è il kpmezziwltgsmenoun. pt del quadrato e uno più lambda BDS. Ok, anche il periodo viene moltiplicato per uno più lambda BDS.

Perché?

Perché così avete una funzione continua, altrimenti avreste il ramo di parabola e poi avete uno stacco brusco di pendenza.

In questo modo si mantiene la stessa cosa.

Sì, però diciamo è più per continuare.

Poi faccio un fitting e mi trovo i parametri lo stesso un fitting.

Prendo delle misure sperimentali, dei dati sperimentali per punti OK e poi li butto in pasto a matlab o qualche altro programma di simulazione.

Gli dico bene, trovami data questa equazione trovami i parametri KPBT landa OK che mi seguono questi punti e lui ta ta ta ta ta, mi minimizza le cose, norme cose eccetera e mi trova questi, è bellissimo, fantastico.

Esatto, va bene.

E stessa cosa la trashvenitevalutatacosigammaradicepsppiupmenoradice.it.

Quindi queste qua sono esattamente le equazioni Spice. Ok, level uno, sì, essenzialmente questo qua per continuità, però.

Noi tanto non lo useremo né qua né qua.

Ok, qua ci sono alcuni parametri, no quello che abbiamo come li abbiamo descritti noi nel testo e come li tratta.

Spice. Ok, allora se vedete l'autore di Trasforluttanza per noierak. no P Spice lo chiama sempre KP sì EN moschetti bus BTOEBTO.

Due FI con F spesso lo chiamo t gamba, lo chiama gamba lamba lo chiama lamb eccetera.

Voi avete altri parametri correlati al processo e possono essere spessore dell'ossido T Ox avete la possibilità di dare anche la mobilità. Vi dicevo no, magari non date KP gli date T ox e mobilità e lui se la valuta automaticamente mobilità Y ox fratto T ox.

In due pezzi differenti no, cioè questo certo OK e addirittura potete dargli anche il drogato in substrato.

Senti, ti do il drogaggio del substrato e se gli dte il drogaggio del substrato B se lo calcola lui dal drogaggio OK sì va bene.

Cioè potete andare da una descrizione tra virgolette un po' più biediural no comportamentale o eliminare qualcuno di questi e dire va bene io c'ho i parametri fisici OK Calcolateli tu.

Sì, ce ne sono tanti altri. Ah, poi io qua vi ho messo un po' i principali, giusto per curiosità.

Però ad esempio fi questo, anzi questo piccolo fi è di T Logaritmo drogaggio in substrato Fratto NI OK Spice, l'equazione di NI ce l'ha l'equazione di VT ce l'ha che dipendono dalla temperatura se gli dai il substrato.

Questo qua non non glielo, non c'è bisogno che glielo date voi se lo calcola lui.

Ok, in maniera più rispondente alla realtà.

Poi se avete fretta usate questo.

Noi avremo sempre fretta. Va bene? Beh, fare una Netflix magari sì dice va bene, fai una Netflix Spice.

Eh ragazzi, se non ve le chiedo, non ve le fate, no?

Cioè lei viene qua a scrivere codice, si scrive qua a scrivere codice perché siete avanti al codice, è bello scrivere codice. Va bene allora.

Allora il comportamento in IC chiaramente è dato da questi parametri KPBTOP gamma e lambler.

Quindi questo qua poi lo descrive il comportamento in IC.

Gli altri parametri possono essere.

Questi parametri possono anche essere computati da Spice se vengono dati dei parametri proprio di processo, tipo n, substrato, T, OCS eccetera.

OK però attenzione se voi specificate questi.

Vengono sovrascritti, va bene?

Cioè Spice utilizza un metodo preferenziale.

Questi invece sono dei parametri per la valutazione delle capacità. OK, allora iox viene utilizzato per la valutazione della capacità, che è il Canale Oh, non vi chiederò mai chiaramente.

Perché è impossibile, diciamo utilizzate queste due slide sono messe qua, stiamo facendo una pausa.

Curiosità, OK, come fa estratte le cose, se vi dovesse servire, avete un week reference dove diciamo mi ricordo che il professore ce l'ha spiegato che erano lì in quelle slide e mi avevate riprendere. No, questo questo dettaglio no. Ok, questo dettaglio diciamo no.

No, cioè proprio no.

Però ecco avere un'idea, cioè che sappiate questa sintassi, sì.

Bene che sappiate diciamo prima o poi magari potete non non ricordarvi più o meno come si posizionano le cose eccetera, però ecco che dovete dargli il nome del modello che fa con M è poi un nome a piacere che dovete specificare in quattro nodi che ci dovete mettere V doppia l aree risorse area perimetro risorse area perimetro di trend.

Cioè anche raccontato così non lo potete fare, no? Esatto.

Siamo siamo molto fessi?

A me interessa che ci sappiate.

Allora a me interessa che voi ci sappiate mettere le mani e questo si vede.

Cioè se uno si vede, se uno studente non sa un'informazione ma sa dove andarsela a cercare perché ha capito la materia, oppure se brancola totalmente nel buio, si vede bene.

OK poi avete capacità di over l'APP e quindi in questo caso quello che abbiamo usato nel testo sono questi parametri.

Spies utilizza queste parole chiave poi per le capacità di giunzione voi avete due possibilità, o gli date gli direttamente il prodotto CG Zero per le aree, quindi questi qua sono proprio espressi in parte.

Quindi gli date queste qui pump vi butta direttamente là la capacità OK?

In modoshort. com oppure gliele fate calcolare blu, quindi gli date la capacità per unità a dare il grado in coefficiente è il building potential. Bene il FJE, stessa cosa per il Cycle e il Cycle.

Va bene per le capacità laterali, quelle per il che diventano al pellimetro va bene, quindi lui si prenderà questi due parametri sui gesti calcola quello dovuto all'aria, questi due parametri sui gesti, calcola quelli dovuti al peli, che è un metodo un po' più fisico no, per valutare se sono.

D'altronde se faccio un circuito integrato mi interessa lavorare con queste perché W doppie DL li scelgo io se magari dovete scrivere un mosfet comprato al negozio che è quello.

E inizio questi due.

E perché poi il mosfet preso al negozio è ovvio che c'ha una capacità bark dramefist eccetera.

Attenzione sono a zero bias quindi queste due sono solo questo pezzo.

Poi devo dividere per il il pezzettino esatto.

Decisione da alcune cose sono queste.

E poi quando vista di campo fa volendo da Netflix dobbiamo aggiungere ad esempio doppia V due LE pensandoci sovrasticono l'aria no, no, l'aria è solo l'aria è data solo da questa, l'aria è data solo da questa.

No perché in quell'area del modello c'è solo W non c'è questella c'è LJ si no, non è un'incongruenza perché in quel caso diciamo no qua allora credo che nel caso di mosfet discreti probabilmente posso specificare l'area anche qua dentro.

Però credo V doppia L Posso specificarli però credo Eh questo non ne sono sicuro però non ho mai lavorato devo dire con modelli posso di scrivere va bene no?

Ma questo per farvi capire anche comunque Spice è molto flessibile da questo punto di vista.

Allora la descrizione delle cose, quindi la capacità che il canale, allora la capacità che il canale richiede tiox.

Va bene, quindi se voi gli date il T ox lui si calcola la gate canale.

Le capacità di overlap richiedono CGS0ECGD0, quindi se date questi qua lui li moltiplica.

Per WE si trova le capacità di overl.

Le training possono essere valutate o con queste due equazioni bene che sono quelle semplici, oppure se definite CJCSV, eccetera, con queste due equazioni qua bene che sostanzialmente vi dicono come vengono utilizzati.

I parametri della slide precedente poi avete altri parametri? Non so, potete avere icons, volete fare i raffinati?

Avete le giunzioni di PN, le giunzioni di PN sono polarizzate inversamente, ma sono giunzioni di PN ce l'hanno una corrente inversa di saturazione? No, se volete scrivere anche sta corrente inversa di saturazione.

Si da icon S oppure il jicon. se lui si calcola la questa corrente di di assorbimento che sarà piccola il tavolo.

Avete la possibilità di dargli anche il Regno di terrestre resistenza ottica di grandi social? No, una serie di esatto di cose.

I modelli sono belli, tosti, abbastanza complicati.

Va bene quanto manca?

C'è poco tempo per fare qualunque cosa meno vabbè dai questo ve la ve la racconto, dai, queste qua sono quelle cose che della serie è bene sapere che è bene sapere che ci sono.

Allora una di queste è la frequenza di cut off.

Del dispositivo.

Cos'è sta frequenza di cut off è la più alta frequenza operativa del transistor a cui può lavorare questo transistor.

Questa frequenza si trova che è pari a gigon n fratto la capacità del canale grosso modo. OK, se voi andate a vedere qui un modo per scrivere questa frequenza gigon M.

Eranew. co XWLV gestione BTN era proprio la prima espressione.

No questo non si usa mai per la G con m cioè invece la usiamo messa qua e che il canale.co XV doppio per m.

Ora se semplificate qualche cosa avete quest'affare qui cosa?

Questo sì, sì, esatto sì.

Questa è campagna significa diviso ciox è V doppia LOK Perchè Cox si semplifica va bene, V doppio si semplifica ritorna AL allora questo cosa vi dice?

Questo è un termine di gate source meno BTN bene se io riduco.

La la la la tensione di soglia questo mi permette di ridurre anche la BGS, ma questo qua è un termine anche abbastanza costante, non varia moltissimo.

Ok tipicamente nel nel mio mosfet questo qua la mantengo 0 1 e poi la BD sat corrisponde ma è 01E02 difficilmente in ambito di elettronica analogica quest'affare diventa più grande di 0 4 di 0 4 volte.

E non è cambiato nel corso dei secoli.

Va bene decenni nei decenni che sono secoli. Gli elettroni OK, la mobilità, la mobilità è sempre quella per gli elettroni sarà 1000, le lacune sarà insomma 405 100.

Ma non è che è cambiata di nuovo?

LL è cambiata drasticamente.

I primi transistor avevano un l di 10 micro, oggi siamo a due nane.

Ok e quindi questo vi farò vedere visto che c'è questa dipendenza quadratica come la frequenza di transizione, che la massima frequenza operativa di un transistor sia drasticamente aumentata perché varia con questa geometria, OK quindi ridurre le dimensioni del transistor mi permette di aumentare la velocità.

Ok, e questo è il primo concetto.

Poi altra considerazione, voi avete e questo vi spiega perché. Ok, abbiamo fatto delle equazioni bellissime e non funzionano perché voi avete un canale conduttivo che è connesso tra drain source.

Va bene la tensione Pds, mettiamoci in una tecnologia moderna.

Un voto questo l'ordine.

Sapete un'alimentazione, un voto, un voto un canale conduttivo 28 nanometri?

Ok, facciamo anche un po' di più.

Vabbè comunque quello è l'ordine di grandezza.

Il campo elettrico qual è il campo elettrico laterale che si genera laterale vuol dire sotto il canale che avete EVDS fratto l il campo elettrico è misurato in volto su lunghezza volto a centimetri va bene, quindi se voi fate VDS fratto l'avete proprio 1 1 stima del campo elettrico che avete sotto il canale OK, ed è quel campo elettrico che muove gli elettroni.

Bene, l'elettrone si muove sotto il canale con un tiro di boss per legge di Home OK, quindi J uguale SIGMA per e questa è la legge con cui si va a muovere fisicamente quella particella OK, però il campo elettrico è estremamente elevato e si trova che se.

Avete fatevi proprio questo conto.

DDS diviso, facciamo anche 100 nanometri, 100 nanometri, 100 per 10.

Alla -9 devo portarli in centimetri e quindi potete fare 100 per 10, alla -7 me lo fate uno fratto 100 per 10, alla -7 quanto fa 10 alla 7 10 alla 5 fa 10 alla 5 volte a centimetri.

Quindi avete un campo elettrico con 100 nanoalisi.

Di 10 alla 5 volte al centimetro ora si ma c'avete i 100 nanometri sotto OK 10 alla 10 alla 7 al numeratore diviso 110 alla 5 va bene ora esatto.

Ragazzi miei figli stanno facendo ste cose.

No no vabbè Epson VDS Vds fratto l no quindi avete un volt su 100 nano metri OK?

Quindi sono un volt fratto 100 per 10 alla 7 alla -7 Ops questo qua è volt, questi qua sono centimetri, fa 10 alla 5 volt al centimetro.

Ora vi ricordate cosa succedeva alla velocità?

Voi avevamo un grafico campo elettrico e questa qua era la velocità degli elettroni.

No, e questo era inizialmente costante e questa pendenza era la mobilità. Ok.

Poi però arrivati a un certo punto sto coso saturava no, e arrivava ad una velocità di saturazione e questa saturazione l'avevate circa per 10 alla quattro volte al centimetro. Ok, quindi voi dove siete quando lavorate sotto i cani? Andiamo qua.

Allora tutte quelle belle equazioni che abbiamo visto prima non funziona più niente? No, perché avete una velocità saturata dei vostri portatori e noi non abbiamo considerato questo perché avevamo New.

Il campo elettrico è bellissimo, tutto OK, non c'è più? No?

Allora avete degli altri campi elettrici.

Va bene e ne avete 2, 1 è quello verticale che è questo scusate quello laterale che è questo qua, va bene questo secondo quello e l'altro è quello verticale.

Allora vediamo cosa succede e questo viene.

Avete dei campi che sono lordi 10 alla 5 volte 1 cm e quindi avete una velocità saturata?

La velocità massima è circa 10 alla 7 cm al secondo, OK.

L'altro effetto è quello invece di alti campi elettrici verticali ed è il campo che genera è quello tra gate e balk.

Quindi voi avete un campo laterale tra dream e source e un campo verticale tra gate e balk. Perché?

Perché avete un ossido che è molto sottile. Bene, questo campo laterale invece va ad alterare la mobilità del transistor, OK.

Per effetti che diciamo ci sono, ma non entriamo più in città.

La conseguenza qual è?

Avete una corrente ID che è data grosso modo dalla carica nel canale per la velocità, ma questa velocità è saturata, poveretta a questo punto e di conseguenza la vostra ID no avrà un'espressione che è grossomodo di questo tipo.

Dovequiavete. co XC sempre con WL di fatto non c'è perché non c'è l perché l nascosta qua dentro, questo dovrebbe essere la velocità.

Dovrebbe essere New per VDS. Fratto LOK.

Giusto cioè per campo elettrico, ma miuver VDS Fratto l tutto questo termine viene conglobato da una costante, quindi non avete più l, non avete più BDS, cioè non avete più la seconda potenzia molto unica e quello che ottenete è quindi una corrente che non è più quadraticamente dipendente da VGS meno BTM ma comincia a dipendere linearmente.

Ok, è una un'espressione anche questa molto approssimata, ma vi fa capire quali, quali sono i fenomeni in gioco e perché quelle equazioni molto belle, quadratiche eccetera non valgono più. Ok, si possono ricavare le espressioni un po' più precise, questo è giusto per darvi una informazione.

Quelle valgono allora quelle là sono equazioni.

Che corrisponde allo Spice level uno, Spice level uno funziona Save the l tipo superiore a due micron, cioè oggi mai.

Va bene infatti quando voi mettete in Spice tipo L è uguale a 0 35, il simulatore di simula vi dà un warning quanto una casa. Attenzione, state andando sotto la dimensione minima consentite per avere un'affidabilità del modello Spice.

Ma siccome a noi serve a livello didattico, a noi va benissimo. Sì, nel passato funzionavano, cioè nel passato per carità, ma nel passato io avevo anche i computer che erano.

Ancora in modelli a testa il mouse non c'era eccetera. Quindi diciamo, per me avere un simulatore era uno strumento perché mi permetteva di poter vedere in prima approssimazione che cosa succedeva quando incucchiavo quattro transistor va bene, quindi diventava fondamentale.

OK, un'altro effetto c'abbiamo il tempo, pochissimo. un'altro effetto di secondo ordine è questo, la corrente sotto soglia.

Noi prima abbiamo detto, OK, sopra la soglia ho il canale, sotto la soglia non ho il canale, va bene.

In realtà le cose non sono così drastiche, così hard, ma c'è una gradualità.

Nella creazione di questo canale e questo fa sì che la soglia sia un concetto abbastanza sfumato e fa sì anche che c'è una corrente nella regione di sotto soglia.

Il meccanismo di trasporto di questa corrente non è più con legge di ohm, quindi J uguale SIGMA e ma è con legge diffusiva, quindi dipende dalla derivata della concentrazione di elettroni rispetto AX.

Ok, al di là di questo ci interessa poco il meccanismo.

Dovete sapere che esiste una corrente sotto soglio e che ha un andamento.

Questa è l'equazione un po' più precisa, ma sostanzialmente quella che mi interessa di più è questa, c'è sempre una proporzionalità con WL, cioè una costante che non fa mai male metterla per qualche cosa dovrà essere moltiplicata e avete soprattutto un esponenziale della V game Source OK, quindi dipende esponenzialmente dalla VGS.

E sotto avete NBTN è un coefficiente che vi trovate tutti questi parametri qua un po' strani tipicamente 1E41E51 cosa del genere BT è la tensione termica, non è la tensione dei soldi.

Attenzione quindi questa è KT sul OK e se andate a fare una simulazione oppure le misure sperimentali del Mos, questa linea rappresenta la vostra soglia.

Siete in scala semi logaritmica.

Bene quindi qua avete la VGS, l'asse XE la corrente di scala logaritmica sull'asse Y, avere una tensione di soglia e dire OK, sotto la tensione di soglia la corrente è nulla vorrebbe dire che questa corrente se ne dovrebbe scendere con un asintoto verticale perché corrente zero è almeno infinito.

Ok, quindi questa curva dovrebbe scendere qua con un asintoto verticale e crollare rapidamente in questa maniera.

In realtà quello che si osservi che questo asintoto non c'è e qui avete un andamento lineare lineare in scala logaritmica, vuol dire che sta andando con un esponenziale. Ok, va bene questo perché dovete sapere che c'è per tutta una serie di motivi.

Non ultimo perché è possibile fare dei circuiti che lavorano in zona sotto soglia?

Perché è una zona a bassa dissipazione, a basso consumo, quindi molto molto utile.

Per certi versi va bene. Domande sì.

B T questa attenzione termina KT su Q.

Okay, qua cosa manca? Layout va bene, ci vediamo giovedì, facciamo un po' di giovedì. Sì. Spice, se non se ne crolla il cielo, qua vediamo come.
