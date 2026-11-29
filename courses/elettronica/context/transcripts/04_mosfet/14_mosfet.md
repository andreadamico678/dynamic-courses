# 14 MOSFET-it-IT

Buongiorno da casa ci siete si professore?

Okay allora vabbè, ringrazio così la telecamera, c'era una mano alzata, chi era, ferro o no?

Vabbè se se dovete chiedermi qualcosa ragazzi, io non guardo, non riesco a guardare la chat contemporaneamente, quindi interrompetemi usate direttamente il microfono. OK, è più facile, va bene.

Allora ci sono domande per quanto riguarda la le cose fatte in precedenza.

Va bene?

Allora andiamo su questo argomento.

Il comportamento dinamico del diodo quando usato come switch come interruttore il diodo, soprattutto in in ambito di elettronica di potenza, può essere utilizzato come switch come interruttore ora.

Il Dio da 1 1 problema ha degli effetti capacitivi come sappiamo, e di conseguenza la tensione sui capi non può variare istantaneamente. Ok, per capire come si comporta un diodo quando è commutato da on ad hof e da olf ad on.

Va bene, la cosa più conveniente è farsi aiutare da un circuito di tipo Spice.

Quindi noi possiamo implementare su Spice una roba di questo genere, mettere un generatore di con uno che ha una tensione che va da un volto e mezzo +1 volto e mezzo e applicare questo su un diodo OK a regime. Ok, questi sono due gradini.

Quando noi applichiamo un volto e mezzo, a regime avremo una caduta di circa 0 7 sul diodo. Va bene?

Siccome qui avete state applicando un volto e mezzo sul generatore, vuol dire che sulla resistenza voi avrete gli altri 0 8, i rimanenti 0 8.

OKE questo, anzi noi se facciamo che 0 75 cadono il diodo avete 0 75 anche nella resistenza così è la metà la resistenza è giusto giusto da 750 ohm e quindi la corrente lì sarà umiliante.

Così semplifichiamo il calcolo va bene tanto l'ordine di grandezza ci interessa.

Quando invece applicate una tensione inversa quindi il vostro deacon uno se ne va almeno un volte e mezzo.

Ok, quello che ottenete è che caduta ai capi della resistenza non ne avete perché non sta scorrendo corrente e questo -1 volto e mezzo sarà applicato tutto ai capi del Dio. Va bene? A regime.

Sappiamo quindi come funziona questo dispositivo, cioè lontano dagli istanti di commutazione.

Dobbiamo capire cosa succede negli istanti di commutazione.

Allora nel primo istante di commutazione quindi se vedete voi qui avete una situazione iniziale voi partite da in realtà qua sta partendo da zero volt, OK partite da zero volt e vi state quindi io l'ho spento sostanzialmente vi state portando a un volt e mezzo istantaneamente OK.

Bene, in questa situazione il diodo ha dentro di sé un elemento capacitivo, quindi la sua tensione non può istantaneamente variare, per cui all'istante t uguale zero più la tensione ai capi del diodo sarà zero e tutta la tensione di 1. 5 volt deve cadere ai capi della resistenza OK.

Se voi avete ai capi di V 1 0 volt 1 1 l'uno. 5 volt di V uno cade tutto ai capi della resistenza va bene questo solo all'inizio, però all'inizio vuol dire che questa corrente deve partire da due milliampere o K e se vedete qui avete proprio il grafico della vostra corrente.

Qui sulla destra, qui avete due grafici, uno vi fa vi riporta la tensione di input e la tensione ai capi del diodo va bene e l'altro vi riporta invece quello accanto, la corrente.

E difatti la corrente inizialmente sta partendo proprio da due milliampere. OK, inizialmente voi avete un picchetto, lì l'input voltage si trova un volta e mezzo e il diodo si accende.

Si accende però molto velocemente OK, la capacità non è grandissima, quindi se vedete avete un transiente di tarnon di accensione che questo è piccolino è un tempo molto breve in cui il diodo si porta a quegli 07075 quello che è beh sì sia proprio 0 7 OK e la corrente di conseguenza si di conseguenza si va ad assestare.

Al a quel millivolt subito va bene, quindi l'accensione del diodo è molto veloce, chiaro, sì, avete un picco di corrente, perché?

Ma anche lì se mettete un condensatore diciamo avete la la la corrente istantaneamente, quella è la resistenza, no?

Data la resistenza, poi col condensatore chiaramente poi non avrete più corrente, se ne va a zero, il Dio è un misto resistenza condensatore, il Condensatore un parallelo o resistenza condensatore, strana resistenza non lineare.

Quando li avete in parallelo, il condensatore all'inizio è carico a zero. Va bene, la sua tensione non può cambiare istantaneamente.

OK, so che deve arrivare a una tensione finale, i 0 7 ci va con una sorta di esponenziale e difatti se andate a vedere qua qui avete un andamento molto qualitativo eh formule non non non mi interessano in maniera qualitativa.

Se vedete qua vi sta salendo con il famoso uno meno esponenziale in meno t su tau per raggiungere il valore finale a raggiungere il valore finale questo questo piccolino.

Ok cioè i giochi diciamo li sto facendo solo vediamo se qua riusciamo a connetterci.

La troverà la tavoletta? Okay, allora i giochi si svolgono in questo piccolo istante. I tempi.

Va bene, questo è il tempo di turn on OK, dove il Dio, se vedete questo, è il Dio dei Voltage, OK va da zero, la tensione dell'io da 0 7 va subito che è molto veloce, è molto immediato e dove la corrente subito si porta da quei due milliampere iniziali, dove siamo?

Siamo qua fino al valore in corrente.

Va beh, qua assume proprio 0 7, quindi il valore finale sarà 1. 1 milliampere.

OK sono 0 7 di caduta quindi si porta da 2000 ampere a 1.1, quindi il il tempo di accensione è esattamente questo, cioè inizia da zero e finisce qua, anche qua inizia da zero e finisce qua sia per la tensione che per la corrente si si stabilizza subito, cioè è molto piccolo. OK professore, prego, mi scusi.

Quindi quando noi andiamo a accendere il diodo abbiamo che è ID di turnon sarebbe quella che abbiamo sopra?

La corrente che passa dal forno è ID.

Quando accendiamo il diodo? Sì, quando accendiamo il diodo inizialmente ho una corrente molto alta di due, cioè molto alta, un po' più alta di due milliampere in questo caso e poi si assesta al valore di regime. OK, siamo.

Cioè la corrente devo valutarla all'istante più uguale zero più.

Come faccio a valutare questa corrente imponendo che ai capi del iodo dove c'è un condensatore ci sia zero volte, cioè la stessa tensione che ho a zero meno va bene?

Se faccio quest'imposizione mi trovo subito qual è la corrente della maglio OK iniziale, poi mi valuto quella a regime OK e poi in tutti e: cioè non è che ci vuole molto, ma la due deve arrivare a uno a uno, come ci va?

Avete imparato che ci vanno sempre esponenzialmente, tirate una curva e ci arrivate OK, o ci facciamo l'equazione oppure lavoriamo così. Ecco, perfetto, vi siete convinti che è meglio non passare all'equazione OK, quindi avete il punto iniziale, il punto finale in qualche modo ci deve arrivare e attirate la linea.

OK dritta no esponenziale un disegno, una cosa che avete capito che più o meno OK perfetto la sinusoide non può essere due ne avete no la sinusoide dritta esponenziale cioè esponenziale va bene magnifico OKE quindi poi arriva quindi questa qua sarà la corrente iniziale qua avete il grafico scusate il abbiamo il solito bug.

Dov'era? Ok, qui avete il valore della corrente iniziale su come si calcola quindi l'overshoot di corrente, quindi il surplus di corrente che avete all'inizio si valuta con la l'attenzione ai capi del resistore.

Ok fratto la resistenza, allora da un lato avete d'uno, dall'altro avete zero, al tempo d uguale zero più bene, quindi avete d 1-0 fratto la resistenza uno è 5-0 fratto 7 e 50 fa 2003 OKE questo è quello che avete al tempo t zero poi decresce questo valore e raggiunge il valore finale il valore di regime.

Il valore di regime sarà d'uno meno Pd fratto R uno stivi stage due di regime.

Ok, quindi avete 1.5-0 7, Fratto 7 e 51. 1 Milliampere. Va bene? OK, comincio a arriva, tirate la linea esponenziale.

Certo potrebbe essere 0 8, potrebbe essere 0 75, potrebbe essere anche minore 0 6.

Allora è sicuro che parte con questo circuito, qualunque sia il diodo, parte da due milliampere. Ok, poi se questa tensione di carnon è 0 8 vuol dire che si attesta a un po' meno di un milliampere. Cambia solo questo.

Come ci va? Tirate la linea esponenziale.

Punto va bene, stiamo andando in maniera qualitativa OK con valori chimici va bene.

OK, allora il Tar non time la conseguenza qual è il Tar non time?

Quindi il tempo di accensione è è veloce ed è determinato dalla carica della capacità di svuotamento attraverso la senza interna RS.

Vabbè questo qua ce lo possiamo fare comunque è veloce l'accensione problema allora cosa succede quando vado da off on?

Allora quando vado da old Phone voi avete una capacità di diffusione?

Ora la capacità di diffusione è fatta da delle cariche che si accumulano non nella regione svuotata, ma nelle regioni quasi inertre.

E questa carica è parecchia, è notevole.

Ok, ed è quella che vi dà la capacità di diffusione. Il problema qual è?

Che prima che il Diodo diciamo si vada.

Vado a invertire la sua attenzione. OK, devo svuotare questa carica. OKE, per far svuotare questa carica, quindi spegnere il diodo, occorre un po' di tempo.

Questa carica è immagazzinata appena io inverto la mia tensione, quindi vi porto con la tensione d'ingresso almeno un volto e mezzo.

Inizierò istantaneamente ad avere una corrente che si inverte.

Va bene, ma questa corrente che si inverte comincia a svuotare la carica.

Però anche se ho questa corrente invertita, la tensione capire il Diodo continua a permanere a 0 7 fintanto che questa carica non si svuota. Ok, quindi questa è una piccola differenza di cui bisogna tenere conto, OK, cioè io ho bisogno di svuotare questa carica che si trova lì dentro.

La tensione continua a permanere quindi circa 0 7 volt, cioè non cambia finché non l'ho svuotata tutta.

OK allora se io qui ho la mia commutazione vedete un volto e mezzo, osservate il quadro, il voltage se ne va almeno 01:30, ma la tensione ai capi del diodo.

Rimane per un bel lasso di tempo, che è molto più grande del Tarnon Transit Transit di Taron è molto piccolo.

Questo lasso di tempo invece è molto più grande. Lo vedete anche alla figura? No?

E si chiama storage time. OK, perché proprio il tempo con cui devo far uscire questa carica che era stata raccolta lì dentro durante l'accensione?

Quindi questo storage time è abbastanza grande e in questo storage time cosa succede? Avete un Dio da 0 7, una tensione che ha -1 volto e mezzo e quant'è la tensione ai capi della resistenza, un volto e mezzo -1 volto e mezzo -0 7 quindi ai capi della resistenza avete.

Per tutto quel tempo dello storage time una tensione che è minore di meno, 01:30 OK quindi quando andate da on ad off OK la tensione di con uno vi ho detto che è -1 volto e mezzo.

La tensione ai capi del tiro non se ne va direttamente a zero ma continua a permanere a 0 7 e quindi ai capi della resistenza.

Attenzione che la tensione ai capi della resistenza è quella che comanda la corrente.

OK è 0 7 quindi avete meno 01:30 -0 7 e questo fa fa fa 2.2 giusto?

Quindi avete -2.2 volte, il che vuol dire che ho una corrente invertita.

Bene che sta girando al contrario nella maglia e che il modulo è 2.2/759 e fa 2-2. 9 milliampere e questo ce l'avete per tutto questo periodo di storage Fire, professore, mi scusi, perché adesso AV uno abbiamo presa negativa?

Perché la corrente sta invertendo?

La corrente sta invertendo, certo, okay.

No, V uno è no. Scusi, V uno è negativa perché sto appli è quello che sto applicando io qual è?

Ho un gradino, lo vede +1 qua a destra +1 all'istante va uno e 5, poi a 7. 5 nanosecondi c'è scritto là va a -1.5.

Quindi io sto valutando quello che succede immediatamente dopo i 7. 5 nanosecondi e quindi +1 è -1 e 5.

Ok però in questo istante, cioè vorrebbe dire a 7. 5 nanosecondi più leggermente a destra di questi 7.5 non solo di uno è -1 e 5, ma il diodo continua a permanere a 0 7 OK quindi da questo lato qui c'è -1 e 5 qui a 0 7.

OKE, la corrente le viene negativa, cioè la corrente viene tirata dalla resistenza. Va bene, ci siete.

Quindi voi dovete sempre considerare in in in queste valutazioni voi dovete considerare sempre cosa succede immediatamente dopo lo scatto.

Va bene dopo la commutazione del dell'ingresso e lì la tensione del diodo chiaramente non cambia e quindi vi potete valutare facilmente qual è la corrente.

Poi valutate la corrente a regime e inculchiate in qualche modo la cosa.

Qui dovete fare attenzione perché quando avete l'off c'è questo tempo di scarica dove per un certo periodo la tensione continua a rimanere a 0 7 ed è un tempo abbastanza lungo. Va bene?

Perché è dato allo svuotamento di carica.

Poi vabbè, si può dimostrare che questa corrente IR che permane costante per il tempo in cui questa corrente IR rimane così è esattamente uguale alla carica che è immagazzinata là dentro. Vabbè, ma questo è l'integrale. OK, non potrebbe, no, no, no. Cioè con questi livelli no, io non.

Ok, ci siamo professore, ma nel grafico, cioè non so se sono i però nel grafico dopo, cioè nel momento in cui si arriva che IR dovrebbe essere costante, non sembra proprio costante, cioè è una mia impressione oppure c'è una motivazione per la quale cioè non è non è dritta la cioè non è perfettamente orizzontale, la retta cioè credo sale, sale leggermente. Sto dicendo?

E perché? Cioè perché cioè meno, cioè si sta scaricando, cioè la cioè meno carica, sì, un po' un po' si scarica, un po' si modifica, eccetera.

Noi lavoriamo con un modellino estremamente ideale, il simulatore poi c'ha tutti i conti OK, cioè ormai se la tensione è costante, anche se la tensione è costante, però appunto dipende da quello sì, sì, sì, la tensione è più o meno, la tensione è più o meno costante, la corrente IR è più o meno costante.

Ok, la cosa importante è quello che è da considerare che in questo ho un tempo molto lungo dove devo scaricare il diodo di quella carica che sarà accumulata.

Va bene? Ok OK, va bene, grazie.

Periodo la tensione del diodo rimane a 0 7 e la corrente si inverte.

Per trovare la corrente devo imporre che il diodo sia si permanga a 0 7 e risolvermi l'equazione di maglia OK, questo è un po' l'obiettivo, va bene?

Dopo questo tempo, che dipenderà da quanta carica si è accumulata, però c'è. Ok, io devo tornare alla situazione di regime.

La situazione di regime.

Qual è la situazione di regime?

Che ai capi del Dio ci deve andare un volto e mezzo -1 volto e mezzo, anzi, perché è la stessa che ho messo in input e la corrente deve andare a zero. Ok, e quindi devo partire.

Da questo punto nel caso della tensione e da questo punto nel caso della corrente, è arrivare al valore a regime finale qui e qua, giusto? E vabbè, qua tiro la mia solita linea che ho capito essere più o meno esponenziale.

Va bene, ci siete?

Quindi la cosa importante in questa in questo blocco di slide è questo, il video si accende molto velocemente.

Ma si spegne con un tempo morto.

OK aggiuntivo va bene che è questo storage tan più o meno il qua.

Vabbè i tempi si chiamano Transit, recovery, Transit, Tar non Transit.

Quindi diciamo il tempo di recupero.

Il recovery recovery time è quello di spegnimento, il Tar non è quello di accensione e lo storage time.

Tempo di carica diciamo è quello morto che che ho più o meno il recovery time e il turn on time sono simili, OK, sono abbastanza veloci.

Lo storage time è quello che diventa, può diventare critico in questi in questi titoli, OK?

Sì, sì, questo qua, questo che scende o questo qua che sa, no, non si stabilizza l'icon F perché la la tensione la sto mantenendo almeno un volta e mezzo.

Quindi la corrente zero? Certo, no, no, no, l'input è questo. No, l'input è questo, zero parte da zero, va 01:30 e poi va a meno 01:30, da là non si muove.

Quindi io questo qua l'ho OK, cioè abbiate sempre come riferimento il vostro OK, va bene, allora il problema è questo.

E se vedete vabbè, qua vi racconto quella cosa una volta che la carica immagazzinata è stata rimossa, anzi, vi raccontiamo comunque lo storage time, OK, allora qua avete lo storage time.

Dunque nel allora la corrente si inverte molto rapidamente. Nei Dio sì, sebbene il diodo rimane in condizioni di forward buyer.

Questa è la caratteristica della giunsione. Quindi avete una cosa strana, c'è un tempo dove il Dio è polarizzato direttamente, ma la corrente si inverte, OK, e accade solo per questo periodo di transitorio. Questo periodo è chiaro, storage time.

Questo è il picco di di corrente.

Lo storage time è determinato dal tempo di transito del diodo, quindi una caratteristica, e dalla forward reverse card delle due correnti forward reverse tau t questo tempo di transito del Diodo diciamo tiene l'informazione in quanta carica alla fine c'è immagazzinata là dentro, OK.

E questi forward e reverse indicano, sono indicazioni di quanta gliene ho messa e di come gliela sto tirando fuori.

Sì, sì, esatto.

Infatti è legata alla camicia, OK, poi come si ricava questa equazione?

Non ce ne frega niente, va bene, non mi interessa molto nemmeno che diciamo, sappiate questa equazione, OK, però l'importante è che avete una carica dentro i magazzini che è cascato.

No, non è il computer. Va bene? OK, va bene una volta che la carica è stata rimossa, quindi ciò della carica rimane 0 1 volta che la rimuovo, il Diodo si può rilassare di OK ora posso andare in inversa, quindi inverte la sua tensione e la corrente chiaramente mi va mi andrà a zecca. Va bene quindi l'attenzione.

Andrà dentro quel questa scarica levata, questa carica che era là dentro, al valore finale, almeno un volto e mezzo e la corrente se ne va a zero. Come diciamo, mi aspetto che sia nella situazione a regime l'individuo polarizzarlo inversamente. Ok Recovery Time, quindi questo tempo finale è veloce, OK quindi i tempi veloci sono il turn on e il recovery, lo storage time è quello lento.

Va bene, La conseguenza è che le giunzioni PN non si spengono velocemente. Ok, va bene qua due slide, giusto per sapere.

Ok, esistono ci sono un fotodiodo che diavolo è un fotodiodo, un fotodiodo e una giunzione PN nella giunzione PN.

Io in questa giunzione del PM io posso creare delle coppie elettroni lacuna e un'agenzia del cliente particolare semplicemente illuminando la regione svuotata.

Cioè prendo questa regione svuotata la illumino e lì creo delle coppie elettroni lacuna se il dispositivo è polarizzato inversamente e normalmente non condurrebbe corrente.

Va bene, ma se io gli creo delle coppie elettrone e lacuna, lì c'è un campo elettrico, e se coppie elettrone e lacuna mi crea una corrente l'elettrone se ne va da un lato, la lacuna se ne va dall'altro lato.

La corrente ha tutta la direzione delle lacune e quindi creo una corrente OK, quindi funziona. È sostanzialmente così, difatti la caratteristica diciamo di un diodo.

Di un siffatto, quindi di un fotodiodo se vedete e questa in figura se siete in condizione di non illuminazione.

Il fotodiodo ha una corrente inversa zero e poi ha la solita corrente diretta.

Va bene quando è polarizzato direttamente Stefano, siete in condizioni di illuminazione.

No, quando il Diodo è polarizzato inversa, ha osservato una corrente che è dovuta dalla generazione di queste coppie elettroni.

Allora come si usa il fotodiodo?

Lo polarizzo in inversa e lo mantengo polarizzato in inversa.

Quindi il mio punto di lavoro sarà in questa zona OK, quando accende la luce passa alla corrente OK e quindi riesco a leggere la mia corrente sì.

Perché in diretta se lo devo sfruttare in diretta su Dio normale che me la faccio, cioè oltretutto sono sono indistinguibili qua no questo attenzione è il grafico con non illuminazione e sì illuminazione, ma qua vuol dire sto illuminando con un certo valore.

Se illumina di più sta curva scende.

Bene quindi questa curva qua è tra virgolette mobile e funzione di della quantità di illuminazione che sta arrivando. Ok, una cosa importante che il tutto è un fenomeno quantistico.

Quindi è importante che l'energia dei fotoni incidenti OK energia che è legata alla frequenza.

Fenomeni quantistici, avete l'energia EH New, OK, h, costante, y, Planck e New e cifre 8 landa.

Quindi potete ricavarvi la vostra lunghezza d'onda o la frequenza diciamo della radiazione luminosa deve essere maggiore del gap. Perché?

Perché state illuminare il materiale.

Creare coppie di elettroni lacuna vuol dire che state fornendo dell'energia tale.

Per consentire agli elettroni che sono in banda di valenza di saltarsela in banda di conduzione OKE.

Quindi per saltare dalla banda di valenza alla banda di conduzione c'è un'energia di gap che devono superare, si dice uno e 12 e devono dovete dargli almeno questa energia, altrimenti il gradino non lo passano.

Sì, no, quello è un conta no, non sono sono sono estremamente si, si parla di decine di milioni, non non influisco assolutamente su sì, sì, su un abbassamento, assolutamente.

Vi dirò di più il il qua sto parlando di fotodiodi, assumendo che sia al silicio, non si fanno in silicio queste cose?

Il silicio da un punto di vista ottico fa schifo? Ok, quindi si fanno con semiconduttori che hanno proprietà ottiche OK.

Il silicio non ha la possibilità di far saltare direttamente un elettrone dalla banda di conduzione dalla banda di valenza alla banda di conduzione OK, perché un cosiddetto semiconduttore ha ben in diretta, ha necessità di oltre ad avere scambio di energia, anche avere scambio di quantità di moto, come avviene nell'urto delle palline.

Per cui ci sono fenomeni che non però altri materiali ti passione regali o cose con fosforo, indio e robe di questo genere si fanno giunzioni PN attenzione quindi va beh sempre giunzioni PN però partendo da altri materiali che hanno proprietà ottiche ben diverse OK.

E perché nel Diodo zener la corrente fanno due cose diverse?

Qui è una corrente che funziona della quantità di luce che ci sta arrivando, quindi ho un sensore no?

Cioè chiaro ma sempre di correnti inverse si tratta, ma dipende di che cosa voglio fare.

OK per altro, per altro attenzione.

Questo indipendentemente dalla dal punto di polarizzazione che scelgo, cioè io proprio sto scelto di polarizzare -0, 5-1 eccetera. E lui, comunque esatto, comunque alla a parità di illuminazione mi darà una scelta corrente, OK, perché diventa una sorta di generatore di corrente se vedete questa retta è parallela all'asse delle delle correnti.

Quindi vi dà la stessa corrente, scusate la stella di tensione, quindi vi dà la stessa corrente qualunque sia la tensione inversa applicata. OK, quindi fa da generatore di corrente.

Uno zener è un generatore di tensione perché è parallela all'alto asse Eh.

Per fare quel circuito là eccetera. Sì, si potrebbe realizzare.

Bisogna connettere in maniera particolare.

Non so se è il modo più efficiente per farlo. OK, qual è il MODELLINO equivalente?

Il MODELLINO equivalente è una roba di questo genere.

Allora l'assorbimento di un fotone crea una corrente aggiuntiva. OK di fatto.

Al mio diodo, e quindi potrei descrivere il mio circuito come è.

Se vedete un generatore di corrente proprio perché è una retta che è parallela all'asse X, va bene, quindi non è un generatore di tensione, quindi questa corrente aggiuntiva diventa una corrente idi foton che è funzione della quantità di luce che sta che sta arrivando che si può mettere in parallelo al medio o K.

In in questa modo, di conseguenza, quando il Dio che è polarizzato inversamente, ad esempio in questa situazione, quindi il MODELLINO è così OK, poi se lo polarizzate inversamente vuol dire lo state ribaltando, lo state mettendo così, quindi anche questa treccia va ad essere modificata e questo vi diventa il vostro photodiodi.

Quando siete in presenza di non illuminazione, questo è polarizzato inversamente e quindi avete corrente nulla. OK, la tensione d'oro è uguale alla tensione GB, lo vedete?

Questo è polarizzato in versamenti.

Forse un diodo normale su quest'affare non scorrerebbe corrente giusto se non scorre corrente.

La caduta ai cavi DR Zero bio è uguale AVB va bene ok, andiamo ad applicare questo MODELLINO, OK, questo coso cosa rappresenta?

Rappresenta un generatore che è controllato dalla quantità di luce.

Se non avete luce questo non c'è, se avete luce questo c'è.

E quando questo c'è che sta facendo?

Si sta tirando della corrente alla resistenza e quindi il BIO si abbassa OK e quindi avete.

Trasformato.

Avete fatto un sensore perché riuscite a trasformare la quantità di luce che arriva su questo oggetto in una tensione o K va bene, quindi voi avete una roba di questo genere. Bo è uguale, ABB meno R per la corrente che passa attraverso il fotodiodo.

La direzione deve essere questa, perché fisicamente io lo sto polarizzando inversamente, il dispositivo da qua qua crea un corpo di elettrone lacuna OK, gli elettroni se andranno in direzione positiva, le lacune se ne andranno in direzione negativa.

La corrente segue l'inversione dellacune, quindi scende OK.

Sì.

Attenzione positive, la regione di funzionamento normale è sempre una funzione pn questa Eh?

Diciamo è al contrario. Però attenzione, ho la somma di questa che è costante, va bene e più la normale con S per elevato esponenziale OK, cioè io ho se se il MODELLINO è questo giusto, io ho una.

Dunque la mia corrente del Diodo in questocasosaraunaicona. se elevato AVD su VT -1 OK meno la i di foto, la IPA OK, che è esattamente questa, è la corrente del diodo, quindi la ID è uguale a questa.

Almeno questa qua. OK, quando quando l'applico in inversa io devo avere quindi diciamo e come sto prendendo la curva originale?

La risposta alle domande è questa, devo prendere la curva originale e shiftarla verso il basso?

Perché è un fenomeno additivo e l'addizione è qua, no?

Cioè è un qualcosa che sto creando in più, quindi è additivo OK, OK cella solare.

E questo è il contrario del foto.

Il fotocosto no, avete la possibilità, sotto un'illuminazione costante, di creare anche in questo caso una corrente OKPH ora.

Una cella solare funziona sostanzialmente in questa, in questa maniera è un qualcosa dove voi potete prelevare, quindi avete voi un vostro fotodiodo e se lo illuminate state creando questa corrente qua che potete prendere.

Potete prelevare. Va bene?

Ora la caratteristica di questo circuito è questa, sostanzialmente io prendo questa BC.

E andiamo al momento ad analizzare il punto 0 0. Se lo vedete si trova qui OK, quindi zero tensione e zero corrente.

Se voi state illuminando avete questa situazione o siete in open Circuit va bene.

E allora quando siete circuito aperto questa corrente che sta degenerando nella cella solare?

Sta facendo sto giro e quindi la tensione che andate a leggere no sarà quei famosi 0 7 OK 0 7 però la corrente di uscita nulla e quindi il punto che dovete segnare è questo qua, questa è la VOC quindi V passa da questo punto. Ok, è tensione a circuito aperto.

Va bene se invece la cortocircuitate, cioè altra condizione estrema, la tensione è zero, OKE la corrente sarà il PHE, quindi avrete a questo punto ID shock si OK, ci siete quindi la caratteristica di questo circuito?

Che è un diodo con questa corrente?

Che è una corrente costante? No, che dipende dall'illuminazione che proprio ti tiro direttamente fuori.

Questa caratteristica è una roba che deve passare da questi: e fa in questa maniera.

Ok, ora vi faccio notare una cosa quant'è, la potenza che viene data al carico, il ghiaccio che è esterno.

In questi: in questo punto e in questo punto è zero perché in questo punto avete la massima corrente ma la tensione è zero e quindi corrente per tensione fa zero.

In questo punto avete la massima tensione ma la corrente è zero e quindi sempre zero. State state fornendo? OK, sì, prendiamo la cella solare e immettiamo questi fili e vado a leggere la corrente.

Gli SC è uguale agli a? Sì, va bene Eh, ho capito a.

No, io devo no. Il punto è questo, io devo far lavorare.

Siccome qua ho un punto dove erogo potenza nulla, qua ho un punto dove erogo potenza nulla.

Va bene Eh, ma la mia curva si muoverà in questa maniera. OK, il mio circuito dove la potenza è non nulla, io devo far lavorare il mio circuito in un punto che sta qua in mezzo.

Dove la potenza che sto fornendo al al all'esterno è la massima e sto punto si troverà da qualche parte in ginocchio a sinistra ISC vuol dire che la corrente non sta uscendo, sta entrando ok, quindi diciamo non ci posso lavorare.

Va bene?

OK allora il quindi l'obiettivo attenzione è tirare fuori potenza da questa cella. OK, ce l'avete qua la caratteristica IV, voi ce l'avete disegnate in questa maniera di questa cella qua.

Ricordatevi che è sempre un diodo congelatore attaccato qui OK?

ISC è la massima corrente che è disponibile alla cella questa descritta alla questa BH quindi forse dovrei cambiare questo SCEBC invece l'attenzione che avete quando voi avete il circuito aperto.

Cioè tutta questa corrente mi sta girando in Dio bene e mi produce questa questa d con c OK per fornire corrente al carico, cioè all'esterno, il pro BC per BC deve essere massimo.

E deve stare su questa curva. OK, ora faccio a potenza zero, quo a potenza zero e lì c'è un puntino che si chiama T Max. Va bene?

Quindi il problema delle celle solari è fare un circuitino che in funzione delle caratteristiche del carico, mi fa lavorare la mia cella sempre in quel punto, OK?

OK, un'altro circuito che sfrutta le proprietà ottiche dei semiconduttori è il LED, e il LED funziona sostanzialmente al contrario un po' di fotodieri nei fotodieri. Voi cosa avete?

Avete l'illuminazione create con più elettrone lacuna OK nel Led invece.

Voi state eliminando, state facendo ricombinare coppia elettrone e lacuna.

Sostanzialmente cosa avete?

Avete l'elettrone che dalla dalla zona di conduzione se ne scende in zona di valenza, quindi ha un salto energetico negativo e quindi emette un fotone, un Delta e avete un Delta e che si trasforma in un fotone.

Il valore di questa Delta e è esattamente la lunghezza d'onda di luce che ottenete OK e quindi potete variando il materiale.

Vi fate tutti i colori?

Questo modo va bene, verde, blu, rosa ok, tipicamente non usate ovviamente il silicio anche in questo caso.

E vengono usati composti dell'arsenuro di gallio oppure materiali ternali tipo Gallio Indie, Arzenico. OK, quindi combinazione di questi qua eccetera.

Però per capire come diavolo funzionano ste cose bisognerebbe fare un po' di evitiamo. Esatto.

E quindi la teoria, cioè voi dovete sapere il linguaggio di queste cose.

A me interessa che voi sappiate che questa roba esiste. Ok, vabbè, OK, abbiamo finito qua con il video e andiamo sui transistor.

Allora transistor.

Dunque dobbiamo vedere un po' di roba.

Caratteristiche del transistor emos esistono due tipi di transistor, ennemos e pimos, il simbolo circuitale del mosfe.

Cos'è la tecnologia o il processo di fabbricazione di questi dispositivi mos?

Cos'è la in particolare la cimos Technology che permette di avere nella stessa fetta di silicio, nella stessa piastrina di silicio, sia transistoria di tipo n sia transistoria di tipo B vabbè, condensatore di capacità palestinese Mos.

Modello Spice effettua il secondo ordine, alcune limitazioni, il layout come viene fabbricato e come si polarizza un transistore.

Quindi diciamo è abbastanza corposo, non lo completeremo ovviamente in quest'ora cominciamo ad introdurre allora il Mos si basa su una struttura che è il condensatore metallo ossido semiconduttore OK.

Questo è il cuore del della struttura Mosca. Questo è un metallo metallo.

In realtà ne va un po' dopo, perché prima era fatto in alluminio, oggi viene realizzato in silicio in polisilicio, che è un silicio policristallino, nel senso che è agrumi di cristallo.

È fortemente drogato, che ha caratteristiche molto simili a quelle dell'Italia.

Il metallo ha una concidità maggiore rispetto al Polisilicio, però usiamo il polisilicio perché riesco a controllarne meglio le geometrie OK, quindi riesco a farlo più piccolo rispetto alla OK e quindi diciamo dei vantaggi in dimensione, ma d'altronde ricordiamoci che.

Diciamo le la velocità di un circuito dipende sempre in questi circuiti, soprattutto in digitale, da costanti di tempo che sono resistenze e condensatori.

Allora è vero che l'alluminio ha una resistenza più piccola rispetto al polisilicio, ma se il polisilicio riesco a farlo più piccolo la capacità è ridotta.

Quindi il prodotto RC nel prodotto RC che la costante di tempo vince il Polisilicio OK.

Silicio policristallino fortemente drogato? Ok, diciamo un silicio fortemente drogato ma drogato. Tipo 10 alla 20, roba di questo genere? Esatto, no, 10 alla 22, il massimo 5 per 10 alla 22 sono gli atomi.

Di silicio io trovo dice quindi diciamo il massimo, però lì sostituisco il materiale, ovviamente metto 5 per 10 € quindi diciamo esatto, è il massimo quasi ammissibile.

Infatti proprio silicio del genere.

Degenere, nel senso che quell'unico livello energetico che avevo, il livello famoso con V oppure con V addirittura, entra dentro la banda di conduzione, si trasforma in una fascia, in una banda a roba del genere. Esatto, cose no, cose brutte no, perché le uso a mio vantaggio.

Però diciamo ha caratteristiche quasi metalliche, OK.

Vabbè non me ne frega niente.

Dai silicio si usava il metallo, oggi c'è il polisilicio. Ah.

Ah materiale pignoli, manco gli elettronici, questo lo so.

Infatti io ambisco ad avere informatici al corso di magistrale elettronica, quindi sappiate che già l'anno scorso ne ho fregati due.

Due anni fa altri due stiamo andando.

Per me due sono importanti, sono un corso di 20 persone, sono il 10%.

No vabbè ora non lo diciamo così ad alta voce però esatto e sono e sono tuttora, non lo so. Quindi questo poi.

Anche voi potreste trovare hanno trovato l'illuminazione? Ecco, diciamo la anche voi potreste. Esatto, anche voi potreste trovare l'illuminazione. Esatto, va bene allora il top, dunque l'elettrodo top.

Questo qua è appunto si chiama Gate ed è formato da un materiale a bassa resistività alluminio o su poli, silicio, silicio, Policlinico.

Il body che è l'altro piatto, questo qua è 1 1 semiconduttore che può essere di tipo PO, di tipo n, debolmente drogato.

Nel nostro caso lo faremo di tipo PE, lo studieremo in questa maniera col tipo n tu a e poi avete un isolante che è qua che viene fatto in ossido di silicio.

E questo è un grande vantaggio, perché io riesco.

Il silicio ha una caratteristica dove è facile realizzare sul silicio un ossido di silicio, che invece è 1 1 eccellente isolante.

Perché lo stesso meccanismo con cui prendete un pezzo di ferro e gli fate crescere la ruggine che è ossido di ferro?

Esattamente, diciamo un meccanismo analogo.

Quindi io prendo prendo il silicio.

Lo arrugginisco tra virgolette e mi cresce un bellissimo isolante, che poi l'ossido di silicio è vetro o KE io sto anche a controllarlo molto bene, quindi riesco a controllarne lo spessore, che è importante perché dallo spessore e dall'area dipende l'effetto capacitivo.

OK, ora l'area è tutto ciò che è in superficie, io lo scelgo in un secondo momento.

Ma tutto quello che è in verticale è un parametro di processo tecnologico.

Va bene OK la regione che si trova all'interfaccia tra l'ossido e il silicio sottostante, quindi questa identificato alla freccia sotto si chiama superficie del dispositivo MOS OK ed è lì che si fanno i giochi. Bene quindi questa.

Questa regione qua, questo punto di contatto dal lato ovviamente del del semiconduttore OK, si chiama superficie Surface OK va bene, andiamo a vedere cosa succede allora se io polarizzo in maniera.

Diciamo metti il palco questa struttura a un condensatore, metto il il substrato, questa regione si chiama palco substrato, OK, questo è il gate, quindi gate e substrato la parte sotto la parte diciamo la il piatto P OK si chiama substrato, il substrato lo metto a Massa va bene, quindi l'unica tensione sarà di fatto la tensione di gate.

Se la tensione di gate è negativa, OK.

E in realtà deve essere è minore di un'attenzione che viene data tensione di soglia. Però immaginiamo negativa.

Sul piatto superiore avrò una carica, un accumulo di carica negativa.

Ora lì c'ho qualcosa che è molto simile a un metallo.

Sta carica negativa si accumula tutta sulla superficie del metallo.

Quindi si accumula sulla parte o sullo stato metallico, ma molto vicino all'ossido, cioè attaccato all'ossido. Va bene.

Se dall'altro lato invece qui devo avere una carica positiva, OK, ora come la faccio la carica positiva?

In un semiconduttore di tipo P le cariche positive sono due, o ioni positivi o la Q.

Gli ioni positivi ne ho? No, perché gli ioni positivi dovevano essere drogati di quelli c'ho tante lacune però OK, e allora le lacune sono carica mobile?

Benissimo, si comporta come un metallo, anche queste qua si incucchiano alla superficie OK, quindi ho esattamente la stessa situazione o comunque molto simile di un condensatore a facce piano e parallelo va bene?

Dove sopra ho cariche negative tutte addossate.

Sul diciamo sul mio ossido e sotto cariche possibili di tutto è lo stato del mio ossido. OK, bene, questa regione di funzionamento viene detta regione di accumulazione proprio perché le lacune quindi qui o un accumulo di carica in superficie.

Ricordate che la superficie è l'interfaccia.

Che ho tra il silicio e l'os. Va bene?

Allora vediamo nella slide cosa c'è per una tensione negativa al gate rispetto al substrato.

Il Mos si trova in condizioni di accumulazione in Regione e accumulazione.

La carica negativa sul piatto metallico viene bilanciata da una carica positiva che è fatta da lacune che vengono attratte alla superficie.

La superficie vuol dire l'interfaccia SIE6O2.

Ok, e formano un sottile foglio di carica.

Va bene la densità di lacune alla superficie, quindi il numero di lacune qua per centimetro cubo è aumentato rispetto alle lacune che sono nel silicio profondo.

Ovviamente se si accumulano ovvio che andiamo di più. Ok, e la superficie viene detta che sta operando in regioni di accumulazione.

Va bene, sì, gradiente di che sì, certo, genere un gradiente di no.

Non c'è corrente perché la corrente da qua non può passare.

Va bene cioè nel senso che.

Poi c'ho uno magari dello spostamento di carico che comunque mi crea una situazione di equilibrio eccetera.

Non ho una quindi istantaneamente magari ho qualche spostamento poi però si blocca.

Certo, certo sì.

Infatti Moss appena lei tocca qua, professore.

Mi scusi, quindi abbiamo 1 1 carica negativa che sta sulla superficie che è bilanciata da un'altra carica positiva che si trova sotto al gate. Mi scusi, attenzione a usare la parola superficie, perché con superficie io intendo questa regione qua. Allora qua. Vabbè, mi rotto un po' le scatole, scusi, dunque come la superficie del Mos?

Ok, tecnicamente si intende questa interfaccia va bene, quindi io ho una carica negativa sul piatto superiore che è metallico, è una carica positiva nel piatto inferiore che è un semiconduttore.

Siccome il semiconduttore di tipo P è un alto numero di lacune, questa carica positiva è fatta da lacune che si accumula anche loro nella superficie a ridosso del dielettrico.

Sì, sì, arrivano dallo Stato inferiore?

Sì, ma c'è un circuito che è attaccato alla batteria, no? Quindi poi vengo da là. Ok, va bene, ci sono domande da casa, dubbi?

Ok.

Ok fatemi fare una cosa perché qua sto riaprendo OneNote?

Perché mi sta dando troppe volte sto problema no ragazzi abbiamo due ore.

Che cosa dovete fare allora?

Anche perché siamo insieme, indietrissimi dai voi, voi continuate a fare domande, io vi rispondo, le pause sono durante le domande no, questo quando voi fate Eh, pause.

Allora andiamo a vedere invece cosa succede se applico una tensione positiva, allora se applico una tensione positiva al gate, però piccolina sul piatto di gate o della carica positiva.

Va bene la carica positiva su un piatto metallico si fa facilmente, così come faccio la negativa?

Faccio la positiva, ma non è un problema, si crea e si dispone, diciamo a ridosso del dielettrico come nei come nei piatti metallici.

Nel semiconduttore devo formare carica negativa?

E come la faccio la carica negativa in un semiconduttore di tipo?

Elettroni, ne ho pochissimi, non ci bastano.

L'unico modo è avere degli ioni negativi, quindi vengono respinti, gli vengono respinte le lacune.

C'è una repulsione di lacune dalla superficie e queste lacune lasciano dietro di sé una carica negativa. OK.

Il punto qual è però questa carica negativa?

Siccome è fatta da palline fisse, non è che si accumula tutta la superficie, non si può muovere e quindi ce l'ho, è estesa in profondità nella regione, quindi a differenza di un condensatore affacce piane e parallele, no, dove le cariche sono tutte accumulate come se fossero due Delta di Dirac, no, la la densità di carica è fatta da due Delta di Dirac.

Sono tutte accumulate ai borghi del dielettrico.

In questa situazione che è una situazione un po' strana, la carica qui sul piatto metallico è accumulata tutta a, diciamo a ridosso del Dielettrico.

Ma nel semiconduttore? No, nel semiconduttore si estende in profondità all'interno del semiconduttore OK, proprio perché è fatta da cariche negative.

Ok, allora ho una regione sotto l'ossido che viene svuotata da portatori liberi, quindi si svuota delle delle lacune.

È la stessa regione svuotata che avevo nel Dio va bene, la giunzione è piena, quindi questo si svuota in lacune e avete ioni negativi. Carica fissa, la carica positiva nell'elettrodo di gate è bilanciata dalla carica negativa.

E questa carica negativa si estende per una regione finita di spazio che chiamo V doppio d OK, questa condizione viene chiamata condizione di svuotamento depression, tant'è che questa qua è una regione svuotata bene, quindi abbiamo accumulazione, accumulazione quando accumulo la cuna alla superficie.

Deflation allontano le lacune e crea una carica negativa che però si estende al di sotto del secondo tono.

OK ci siete bene OK quando comincio ad aumentare la mia di con g se questa prima questo accadeva quando di con g era positiva ma piccolina se adesso di con g comincia a diventare grande OK e supera.

Una tensione critica, definita tensione di soglia, non solo una repulsione di lacune, ma si cominciano a creare anche degli elettroni.

OKE questi elettroni siccome sono cariche libere si accumulano alla superficie.

Quindi questa volta la carica oltre una certa riduzione di soglia non è solo fatta.

La carica negativa nel segno substrato non è solo fatta da.

Cariche positive che si sono allontanate hanno lasciato dei milioni negativi.

Ma comincia ad essere fatta anche da elettroni, e questi elettroni possono diventare addirittura con una concentrazione superiore alla concentrazione di lacune preesistenti. Ok, bene, quindi paradossalmente riesco ad ottenere uno strato qui gli elettroni.

Che ha una concentrazione di elettroni superiore alla concentrazione di lacune qui sotto.

Cioè sto creando artificialmente, mediante l'applicazione di una tensione, un piccolo strato, come se fosse drogato il DVN dentro un semiconduttore IDVP OK.

E in poche parole, sto invertendo il tipo di semiconduttore, cioè da tipo B la sto facendo diventare il tipo n solo su una piccola regione di spazio su una sottile lamina di spazio al di sotto del dielettrico. Ok, questa regione viene chiamata regione di inversione.

La tensione oltre la quale accade questo fenomeno viene chiamata tensione di soglia trenshone voltage.

Ok, quindi abbiamo tre ragioni di funzionamento, accumulazione, la tensione DG è molto negativa. Ok, allora carica negativa sopra, carica positiva qua fatta da lacune che si accumula in superficie.

Seconda regione, svuotamento tensione DG positiva ma sotto la soglia.

Carica positiva qua, carica negativa qua che è fatta da lacune che si allontanano dalla superficie e crea una carica negativa fissa.

Ok regione inversione se sono con una VG più grande della soglia qui ho una grande carica positiva.

La carica negativa comincia ad essere, oltre che composta da glioni negativi, anche da elettroni che si avvicinano alla superficie essendo cariche libere.

E se questa tensione di g è abbastanza grande e supera questa soglia, il numero di elettroni che ho in superficie diventa maggiore del numero di lacune che ho nel sevizio profondo.

Questa definisce la regione di inversione.

OK, ci siete benissimo, che me ne faccio di questo fenomeno fisico molto interessante?

No, questa la saltiamo, questo questo condensatore mostro la capacità del mostro.

Che ci faccio di questa cosa molto interessante? Ci faccio un mostro, c'è un transistore Moss.

Come è fatto il Transistore Moss?

Il Transistore Moss è fatto in questa maniera. Faccio questa.

Genialata e dico guarda un po' io qua ho un condensatore Moss, Beh lo vedete qui, guardate la figura a destra che è la sezione va bene quindi questa io in questo Condensatore Moss abbiamo visto che se il balc immaginate la massa OKE la BG connessa a una tensione di dire ai lati di questo Condensatore Mos io creo due regioni.

Ok, due regioni chiamate regioni diffuse, una sacca ne più e una sacca ne più va bene all'interno di un semiconduttore che è di tipo p quindi qui dentro queste due regioni sono sconnesse tra di loro.

In condizioni normali una la chiamo source e una la chiamo drain.

Il source e il drain sono due regioni che sono elettricamente sconnesse tra di loro.

Perché avete NPN avete due iodi contrapposti, due iodi back to back si dice OKE, due iodi back to back non conducono corrente né in un lato né nell'altro dall'altro. Va bene, la corrente dal drain al source non può arrivare perché qua avete un diodo in inversa e la corrente dal source al drain non può arrivare perché qua avete un diodo in inverso. OK, qui avete proprio NPE poi PEN.

Bene vi dico vedete due iodi in configurazione del back back OK però se aumento la tensione di gate no e vado oltre la soglia cosa si crea sotto in dielettrico un bel canale conduttivo è tipo ente.

Questo attacca la regione di treni con la regione di Soros e permette il passaggio ricorrente.

Ok, tutto chiaro siete bravissimi ragazzi, ho fatto capire il Mosfet in 5 minuti, posso usarlo come interruttore?

Posso usarlo come dispositivo di amplificazione?

Perché questo diventa così?

È un resistore controllato in tensione OK?

Perché più aumento la tensione di gate, più grosso diventi il canale e più diminuisce la resistenza, quindi diciamo diventi un resistore contro la più intenzione, ma sotto certe condizioni addirittura la corrente che influisce tra drain e source arriva un valore massimo e da quella non si muove più e quindi diventa un generatore di corrente pilotato dalla tensione di gate.

Eh no, poi si li ora vediamo, ma io intanto ve l'ho detto in maniera qualitativa, OK ora ora ci andiamo in maniera quantitativa, però vi interessa intanto che capiate la fisica che ci sta sopra?

Cioè qual è il senso di questo oggetto?

No, in linea di massima io qua c'ho queste due regioni che sono sconnesse tra di loro.

Però io so che se aumento la tensione di gate ho la possibilità di formare qua in mezzo un canale conduttivo di tipo n, uno Stato invertito che diventa di tipo n, che mi connette le due regioni e quindi mi fa una resistenza di tipo N va bene questo intanto è quello che succede.

Qualità di Hart OK?

Da un punto di vista sì.

Fortemente drogato? Ah, sì, no, no, no, no. Quelle cose sono drogate. No, no, quelli sono drogati.

Cioè le le realizzo così.

Anzi quello che faccio io è proprio mettere l'ossido, coprire e poi tutto con esatto maschere, photorist eccetera. Faccio due buchi, vado a drogare il materiale, rimuovo tutto e mi trovo ste cose qua così. Esatto, quello che puoi.

No, ci lavoriamo esattamente esattamente lì.

Avrei avuto pnp qua, però attenzione in quel caso.

La regione di accumulazione io ce l'ho con tensioni. TG negative.

Esatto e aspetto perché così qui accumulo carica negativa, qui carica positiva.

Il no scusa.

Al contrario va bene VGE OK VGE positiva la regione di accumulazione del VG positiva, qua carica positiva e qua carica negativa.

Il semiconduttore è il DVN la carica positiva la la carica negativa che c'ho qua era l'accumulo in lacune e quindi accumulazione OK.

Se la VG diventava negativa, invece qui deve avere carica positiva, inizialmente si respingono gli elettroni.

E la carica positiva è uno strato svuotato di elettroni fatto da ioni positivi. OK, se di g scende al ridotto di un certo valore critico, che è la soglia che è un valore, un valore negativo, tipicamente riesco ad avere uno strato invertito di lacune all'interno di un conduttore di tipo di tipo ente. Va bene, quindi è esattamente duale la situazione OK.

Va bene e anche in questo caso ovviamente il transistore, questo si chiama Transistore ennemos, quindi il substrato di tipo P va dominiamo queste regioni quindi si chiama Ennemos perché il canale Conduttivo di tipo N il transistore attuale si chiama EN tipo Pinos perché cliccare conduttivi che si forma in tutti OK, quindi il nome non deriva dal substrato, deriva dal tipo di canale CONDUTTIVO che riesco a fare.

Ok allora in questo caso quindi realizzo un n mosfet.

N mosso vuol dire VN mostro vuol dire metallo ossido semiconduttore fet vuol dire field Effect transistor, cioè transistore a effetto di campo perché è grazie a un campo elettrico il quale riescono ad attirare gli elettroni per formare il canale OK.

Quindi aggiungo due regioni fortemente derogati, tipo n.

Queste forniscono dei serbatoi per gli elettroni che si possono muovere sotto il gate.

Il lo strato di inversione viene dichiarato canale questo che si creerà qua sotto e viene controllato essenzialmente dal 10.

Le dimensioni del dispositivo le dimensioni sono queste, questa è la lunghezza di canale.

Ed è quella che sentite quando passate definite un nodo tecnologico.

Questo processore è fatto con una tecnologia da 90 nanometri.

Questo è la dimensione minima che riesca a fare questo danaro oggi a quanto siamo? 28 forse anche -14 5 9 Perfetto 5 9 OK con tutto la 6.

Cosa allora a livello di digitale, siccome il digitale funziona sempre? No, non è non è tra virgolette, un problema particolare, nel senso che in digitale quest'affare deve funzionare.

L'interruttore adumato ha studiato quindi?

Punto per cui è è è facile, no?

Cioè se metto questo questa tensione alta qua c'è un canale conduttivo e qua conduce, se la metto bassa questo qua non conduce e sono staccati. OK, il problema ce l'ho in. Anzi, ridurre le dimensioni vuol dire ridurre gli effetti di capacità parassita, OK, e ridurre gli effetti di capacità parassita vuol dire aumentare la velocità.

Tenete conto che ogni riduzione che fate, passando da un nodo tecnologico al successivo, avete sempre 1 1 variazione di radice di due. Se ci avete mai fatto caso, ad esempio siete passati da 90 nanometri a 65, c'è un fattore circa radice di due e poi a 40 45 circa OK, e c'è un fattore tra 45 e 90 c'è proprio due, poi da 45 siete passati tipo a 28.

Poi ti torventi perché radice di due, perché questa è radice di due.

In maniera simile anche la dimensione di doppio no che è questa qua.

La whit è varia con un radice di due.

Guardate un po' la superficie del nostro condensatore è questa, OK?

Quindi è proprio la larghezza del dispositivo, questa blu doppio qua che avete indicato qui, che è questa.

Questo è V doppio la larghezza del del vostro dispositivo ed è l se riducete LV doppia di radice di due, l'area è ridotta di due e quindi la capacità è ridotta di due e quindi la vostra velocità raddoppia o K OK, prima era 10 circa, più o meno va bene, quindi avete.

Questo schemi i problemi e i dolori dove sono i dolori sono in analogico che in analogico succede, ma certo perché in analogico questo qua non deve fare l'interruttore, deve lavorare.

Segnale un po' più articolato va bene OK, però purtroppo queste tecnologie sono estremamente spinte perché devono servire un mondo digitale dove viene fatto il 95% in elettronica il progetto installa logico, cosa fa?

Prende questi dispositivi e dice vabbè, vediamo che ci faccio con questi e cerca di arrabattarsi.

È chiaro che se ho una tecnologia da non so.

Noi stiamo utilizzando ora 1 28 nanometri che è quella più spinta che abbiamo disponibile e tipicamente analogico.

Non progettiamo mai col canale minimo.

Perché hai delle performance scadentissime, quindi tipicamente progettiamo a 50 anni, insomma almeno doppio, 60 e così via. OK, perché le performance del transistor sono un po' più, sono un po' più robuste.

Va bene? Ok, va bene.

Quindi queste sono le dimensioni dispositive.

L CE l'avete in questa direzione che tipicamente viene definita come direzione Y?

La direzione X è lungo, diciamo il il il foglio, e la dimensione Z è quella del vivo.

E se vedete qua avete i piatti di *** e risorse di trade vengono fatti con il *** di polisilicio.

I piatti di training e risorse vengono fatti in maniera con delle deposizioni metalliche, tipicamente in alluminio.

Va bene, OK.

Allora qua vabbè avete un po' quello che vi ho detto. La regione centrale, il Mos l'elettrodo superiore si chiama gate.

Le due regioni n più si chiamano source e Train e sono formate all'interno di un substrato di tipo P che è allineato con il bordo del gate. Va bene, quindi dovete avere un buon allineamento di queste di di queste regioni, cioè se il vostro gate l'allineamento così intendo.

Troppo grossa.

Se questo è il vostro SIO2OK, questo, il vostro polisilicio è questo qua, il terminale di gate va bene.

Le due regioni, idealmente, dovrebbero essere a filo.

Con con questo bordo OK cioè le vorrei esattamente a filo.

Non le faccio a filo perché se ho per caso una piccola dislocazione delle maschere no e queste due regioni non sono sovrapposte ma sono anzi separate.

Io non riesco 1 1 zona dove non formo il canale, il dispositivo non funziona allora mi metto in garanzia e quindi comunque mantengo una porzione.

Il cosiddetto overlap di sovrapposizione tra le due. Va bene, questo è piccolino.

Questo overlap poi mi creerà un effetto parassita addirittura in 10 °, per cui cerco di minimizzarlo, ma non posso ridurlo a zero. Ok?

Ed è sostanzialmente quello che è scritto qua, cioè le due regioni dovrebbero essere perfettamente allineate. Io non lo so.

Che diavolo gli sta succedendo a questo coso?

Un giorno, un giorno mi arriverà il questo qua n più, okay?

Questi giorni mi arriverà un connettore per la rete per l'altro computer e il computer nuovo e abbiamo il computer nuovo che è un po' più veloce perché questo qua poverette uni 7 non ce la fa a gestire un programma della Microsoft 16 giga di ramo pazzesco.

Hai voglia quelli della dell'Intel, Poveretti, si fanno un mazzo così per fare processori velocissimi.

E poi la velocità e la potenza di questo processore viene verificato dai progettisti di software della Microsoft.

Va bene? Ok allora gli altri terminali.

Quindi avete source and drain che praticamente vorrei allinearvi con il bordo del ***.

Il quarto terminale è il substrato.

Il substrato tipicamente deve avere un solo scopo, non rompere le scatole.

OK il Bulk e non rompere le scatole.

Vuol dire che qui avete due iodi no?

Avete una giunzione PNEPN. Benissimo, questi due iodi devono essere sempre polarizzati in inversi OK perché altrimenti io comincerei ad avere una corrente che ho fatto, ho substrato Andrei ma l'ho substrato al soft e mi.

Diciamo crea problemi OK, quindi per noi il substrato deve essere sempre al potenziale, in questo caso più basso del circuito.

Tipicamente viene messo sempre l'alimentazione negativa.

Nel caso di un timos, se avete un timos, ovviamente la giunzione PN sono ribaltata e quindi viene messa alla tensione più alta. Ok in alternativa.

Lo si può connettere al terminale risource perché al terminal risorse in questo dispositivo, se vedete risorse e drain sono perfettamente uguali.

Non c'è una differenza costruttiva geometrica tra il risource e il drain.

Chi è risource e chi è il drain lo determina esclusivamente la polarizzazione OK?

Cioè una volta che questo circuito sarà polarizzato, definisco drain.

Nel l'nnemos quindi in questo dispositivo p tra i due è un potenziale più alto OK, quindi avrete sempre Pd maggiori DBS nel nell'nnamos OK capite bene che se va con Mental source questa giunzione sarà zero e questa sarà negativa.

Ok se ho questa definizione nei gimos invece?

E il source che è un potenziale più alto nel pimos OK, dove substrato tipo NE le due regioni sono di tipo P va bene?

Quindi questo segnatevelo però diciamo è una cosa abbastanza ovvia, OK.

Quindi il potenziale di balk deve essere polarizzato alla tensione più bassa per polarizzare diversamente le due le due giunzioni piene, cioè lo scopo del balc è questo.

A questo livello, poi, OK, il dispositivo può essere visto con un dispositivo a quattro terminali.

In realtà oggi c'è qualcuno che utilizza anche il terminale di Bulk, con un'ulteriore terminale che dice ci va questo coso qua perché io non lo uso?

Ho provato a cominciare a metterci le mani e vengono fuori cose interessanti, però per i nostri scopi freghiamoci, il Bulk polarizzato, fisso eccetera.

OK allora.

Andiamo a vedere alcune considerazioni.

Comportamento qualitativo allora dal gate al ad un ossido e di conseguenza la corrental gate al terminal gate è sempre zero, quindi IG sarà zero.

Ah scusate questo è il simbolo, non ve l'ho fatto vedere il simbolo avete questo. Il simbolo è simmetrico.

Questo qua è un simbolo che viene usato molto in digitale o nei programmi di simulazione, che è un simbolo proprio simmetrico dove non c'è differenza tra source e drain.

La freccia l'ho messa io ma non fa parte del simbolo. Va bene?

E proprio perché non esiste una differenza costruttiva tra source e drain quindi io potrei anche invertirlo così poi chi risorse e chi il drain verrà determinato quando applico delle tensioni o una polarizzazione.

Questo è il gate.

Qua avete una struttura molto simile a un condensatore, quindi questo vi dà l'idea che non potete entrare con una corrente di gate.

Il palco viene fatto così e c'è una freccia.

Nell'hemos sta freccia qua sta a indicare che cosa sta a indicare che avete un substrato tipo P, quindi vi richiamo un po' la freccia del periodo.

Nell'altro transistor invece avete una freccia uscente nel virus. Sì, questo è nell'huffin al balk se invece vi trovate un simbolo con la freccia al source, perché purtroppo nei Mos non ci si è messi d'accordo sul simbolo, quindi ognuno usa un po' quello che diavolo vuole, però ci sono anche quelli dove il substrato non viene menzionato e dice vabbè, se non lo uso non lo metto.

E ne evidenziano il source e il drain.

Allora in quel caso c'è una freccia che esce dal source proprio.

Poi li vediamo perché c'è una tabella riepilogativa dei simboli.

Però basta farci un po' un po' la mano, va bene, in questa situazione il drain è un potenziale maggiore del parco, tant'è che la corrente sta scendendo dal drain. OK dunque?

Allora vi dicevo, una corrente gate è zero, no?

Oltretutto se le due giunzioni PN, quindi questa e questa sono mantenute in polarizzazione inversa tramite una fortuna polarizzazione del bac.

Ovviamente anche la corrente di bac è zero, quindi se esiste una corrente questa può scorrere solo tra tre e sorso. OK, questo è.

Sì, quella di balc è zero perché lo devo fare io, cioè devo è responsabilità mia polarizzare il balc in modo che le due giunzioni PN siano polarizzate inverse, OK?

Quindi se ho fatto le cose bene sarà zero.

Vabeneaquesto.se una corrente esiste.

Questa corrente può interessare solo drain source e per la legge di birkoff quello che entra dal drain deve uscire dal source OKO.

Viceversa allora l'analisi qualitativa è questa, se il big gate source è minore di BTN della tensione di soglia e dico che il gate source risorse non sto connettendo le risorse a Massa ribalte a Massa e il brand anche in questo caso non è più massa.

Se la pigra di sosta è minore della tensione di soglia, qui è un canale. Ok, non ho un canale conduttivo e quindi non può esistere alcuna corrente tra dramma e source.

Va bene se VGSOV Gates questo USA VGS è ancora poco sotto la soglia.

Voi avete qui sotto una regione svuotata, va bene perché è entrato in svuotamento?

OK, quindi avete la riduzione di lacune, però ancora non avete corrente perché le due regioni non sono connesse tra di loro.

Ok, se invece avete la tensione di gate, in questo caso VGS maggiore è la tensione di soglia, qui avete uno strato.

Di inversione OKE avete il drain and source connessi tra di loroaquesto. se io applico una tensione positiva dal drain and source ho una corrente che scorre in questo dispositivo, va bene?

Allora qua avete vabbè poi alcune convenzioni.

In un transistor n Moss la corrente entra al terminali drain, viaggia sotto il canale ed esce al terminale di sosta.

Ovviamente qua dovete avere una polarizzazione positiva, un canale deve essere indotto da una tensione di gate perché si attivi la connessione o altra cosa.

In questo tipo di dispositivo la tensione di gate enance cioè aumenta sostanzialmente la conducibilità del canale e quindi questo tipo di mosfet è chiamato transistor a mosfet di tipo ENANCE ad arricchimento OK.

Per chiedere il cliente?

Perché noi abbiamo ragionato in queste situazioni in maniera quasi automatica, dicendo e supponendo che il VPN, che la tensione di soglia sia positiva.

OK, se la tensione di soglia è positiva, io devo applicare una tensione di di gate superiore alla tensione di soglia positiva e superiore alla tensione di soglia per la formazione del canale?

In realtà esistono dispositivi poco usati, vi devo dire la verità, ma è bene sapere che ci sono.

Dove la tensione di soglia è negativa dispositivi ennemos con tensione di soglia negativa.

In questo caso se la tensione di gate è zero avete già il canale formato OKE, per levare il canale dovete scendere al di sotto di questa tensione di soglia.

Per esempio se la tensione di soglia è -1 OK, voi dovete scendere sotto -1.

Per avere le regioni di accumulazione o svuotamento va bene, ma già basta che la tensione gate è superiore A -1.

Avete il canale va bene e questi vengono detti i dispositivi a svuotamento deflation mode device va bene, tipicamente si lavora sempre con venance.

Nei Pimos avete la situazione opposta, nei primos la soglia è negativa normalmente e sono enance.

Se la soglia è positiva avete i depression, va bene, vabbè, però li vedremo giusto anche qua per sapere che ci sono depression, allora andiamo a vedere qua.

No vabbè a questo punto facciamo la pausa va e quindi ci vediamo la prossima settimana. Paura Eh?

No la pausa lunga e ci vediamo questa settimana. Esatto, tre giorni fa sono pause, tre giorni.

Vabbè no, perché qua si parla del c'è la corrente in regione Italia, quindi si cose bruttissime, è un orgoglio abbastanza conforto.

Quindi finora siamo andati alla leggera, in maniera qualitativa. Va bene, ci vediamo lunedì, allora alle alle 10 va bene.
