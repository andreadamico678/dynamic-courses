# 30 Amplificatore Common Source-it-IT

Quindi ancora più lento dei geni, ancora più lento i poveri 7.

Abbiamo questo questo povero i 7 che oltre a gestire teams, a gestire la scrittura col pennino su cose del genere deve pure crittografare fa dei geni proprio vabbè vabbè dai andiamo va allora l'altra volta avevamo visto.

Avevamo accennato la struttura dell'amplificatore a source comune, quindi l'idea è quella di usare un circuito di questo genere connesso con il source appunto in comune, cioè vuol dire il source connesso a Massa.

OK, l'ingresso viene applicato al gate, l'uscita viene.

Prelevata al drain. L'idea qual è?

Questa è la transcaratteristica, se vi ricordate nera di un circuito di questo tipo che sostanzialmente è un inverter. L'abbiamo visto diverse volte, sia nella parte ad oggi quando abbiamo cominciato a fare la particolarizzazione, sia nella parte digitale.

Quindi avete una trans caratteristica di questo tipo nella zona centrale.

Il transistor si trova in saturazione, quindi ha una pendenza molto molto ripida.

OK, l'idea è quindi farlo lavorare in questo, in questo intorno, in questa pendenza.

Io polarizzo in questo punto Q che potete vedere qui in in rosso, identificato da unavg.se da 1VDVD. Sì, questa qua cos'è V zero quindi?

Ed è una VDS ben specifica. OK, questa qua sarà.

Quindi la mia se volete VDS che coincide poi con la mia VO di polarizzazioneaquesto.se.

Io applico un segnale alla mia VGS quindi sovrappongo un piccolo segnale.

Quindi mi nuovo a destra e a sinistra di quest'asse.

Questo punto Q si muoverà sulla curva nera sopra e sotto e mi sviluppa un segnale sinusoidale in uscita che ha quest'annamento.

Ok, come faccio a fare un circuito di questo genere?

Devo partire dal mio circuito di polarizzazione che è questo, e poi applicando sempre a quattro resistenze, applicando in maniera opportuna dei condensatori, applico il segnale, vado a prelevare il segnale in uscita, quindi lo applico in ingresso, vado a prelevare il segnale in uscita, questi si chiamano condensatori di disaccoppiamento.

Ok quindi questo qua sarà disaccoppiamento, questo qua sarà disaccoppiamento.

Ok, disaccoppiamento e prendo un'ulteriore condensatore con il quale che metto in parallelo ad RS con il quale corto circuito.

Sostanzialmente metto un corto circuito ai capi di RS, ovviamente ad alta frequenza e porto il source a Massa.

Questo qua si chiama Condensatore invece di bypass. Ok, i primi due disaccoppiamento l'altro di bypass.

Va bene? OK, cosa stanno facendo questi condensatori?

Questi condensatori si diciamo funzionano perlomeno quelli di disaccoppiamento come un filtro passa alto bene, quindi da una certa frequenza in poi al di sopra di una certa frequenza in poi si comportano come dei cortocircuiti.

Bene, il circuito equivalente di un passa alto del primo ordine è una roba di questo genere, quindi avete il vostro condensatore, la vostra resistenza che rappresenta quello che c'è poi a valle del vostro condensatore, e qui avete una diciamo 1 0 nell'origine e poi un polo piazzato su uno su RC, dove il prodotto RC è esattamente il prodotto di questi due affari di questi due oggetti.

Va bene, oltre la vostra frequenza avete un guadagno pari ad uno, quindi un guadagno unitario, un guadagno unitario.

Perché se il condensatore diventa un corto circuito, voi state semplicemente applicando la vostra V con i interamente alla resistenza. OK, ci siete.

La funzione di trasferimento è facilmente ricavabile perché è una roba di questo genere. S diviso S +1 su RC.

Ne avete lo zero nell'origine e poi il vostro. Il vostro polo va bene?

La costante di tempo deve essere uno su RC se volete.

Se la esprimete in forma di bode vi faccio notare che quando S va ad infinito, cioè diventa molto grande, questo vuol dire OK, questa funzione di trasferimento mi deve dare uno bene, quindi sono dei modi per ricavare o capire più o meno come deve funzionare la vostra funzione. Sì, bene, OK.

Va bene, a questo punto abbiamo fatto un modello di piccolo.

Una volta che abbiamo fatto la polarizzazione che abbiamo applicato a questi condensatori possiamo andare a studiare il circuito.

Lo studio del circuito va fatto a piccolo segnale, quindi dobbiamo prendere il nostro circuito, la nostra rete originale e ricondurla ad un modello di piccolo segnale.

Il modello di piccolo segnale deve essere valido oltre.

Quella frequenza dove tutti i condensatori possono essere considerati dei cortocircuiti va bene, dobbiamo capire chi è questa frequenza, però ci sarà sicuramente una frequenza oltre la quale i condensatori sono cortocircuito.

Sì la forma di bode mi dà un guadagno in continua no allora scusa, questa non è la questa non è una forma di bode.

Questa è la forma di Bose. Ok, questa diciamo è una forma comoda per scriverla, perché in questa forma io mi devo ricordare che quando è è al contrario la forma di bode, quando S va infinito mi deve dare uno se del primo ordine deve avere S ed S OK, e poi il resto viene da sé.

In che senso?

Il circuito d'altronde era polarizzato, io gli sto sommando il segnale, quei condensatori diventano i cortocircuiti e quindi lo devo lo devo studiare ipotizzando che questi condensatori siano cortocircuitati va bene, io vado i condensatori, il mio circuito nero quindi quello lui continua cambia perché tipo su RS non ci passo più e quindi io.

No, no, io ho il circuito di polarizzazione perché il circuito di polarizzazione funziona in DC. Ok, poi ho tante, il segnale sarà fatto da diverse componenti di sinusoide. Ok, benissimo, ci sarà una componente di sinusoide da uncerto. in poi dove quei condensatori possono essere assunti come dei cortocircuiti.

Ok perché?

Perché in questo tipo di funzione di trasferimento mi trovo oltre uno su RC.

Va bene, attenzione, il circuito però non viene modificato per il punto di polarizzazione il circuito è sempre questo, io devo fare uno studio di questo circuito e allora mi serve un modellino di questo, questo è il circuito originale.

Mi serve un modellino del circuito originale che vada ad analizzare questo circuito dove nella frequenza di interesse, cioè quando i condensatori sono cortocircuitati e ha piccolo segnale e allora io devo prendere questo circuito e dire.

I lo studio con i condensatori cortocircuitati e ha piccolo segnale, quindi devo sostituire il piccolo segnale mettendo ogni condensatore un cortocircuito? Sì, quella in continua è la batteria, quella in alternata può essere un segnale che viene da un'antenna e quella in continua certo che deve e certo.

Va bene, cioè nel vostro, ad esempio nel nel vostro amplificatore, nel vostro telefonino avete le cuffiette?

OK, c'è un segnale, sì, chi glielo dà?

Il lettore MP tre ad esempio non è in realtà e vi parte la musica. OK, il telefonino alimentato alla batteria, la batteria fa VDD il lettore, il programmino con convertitore digitale analogico fa la V.

Sì, no, tensione no, frequenza sì, ma frequenza circuito aperto e sono al di sotto di una certa frequenza. Ok, e io sto ipotizzando, devo, cioè lo sto dicendo dall'inizio, devo lavorare oltre una certa frequenza in poi.

Va bene?

Ok domande e infatti qua oltre una certa frequenza bene tutti i condensatori li posso assumere corto circuiti?

Poi devo capire chi è questa frequenza l'andiamo a vedere dopo va bene?

Allora il circuito come deve essere ridotto? Vi dovete.

Il mio suggerimento è quello di prendere il circuito originale, partite sempre da qua mettetegli dei nodi.

Ok, ad esempio questo l'abbiamo chiamato G, questo d questo qua potete chiamarlo se volete S qui avete un'altro nodo IE così via EE andate a collegare gli elementi tenendo conto di questi nodi.

Quindi qui partite dalla vostra V con IE avete la vostra RI. Va bene, dove ho messo questa scatoletta blu c'era il condensatore.

C con G va bene, gli ho messo 1 1 Rettangolino un quadratino blu per identificare OK, c'è il condensatore, ma è un corto circuito, va bene e siete al gate.

Al terminale di gate poi avete due resistenze, una R uno che se ne va verso massa e l'altra R due che se ne va da questo nodo verso VDD.

Attenzione a piccolo segnale VDD che è una tensione costante, è un corto circuito.

OK perché qualunque variazione di corrente.

Vi dà una variazione di tensione nulla OK, quindi qualunque corrente tensione nulla è un corto, è la definizione di corto circuito OK, quindi sia dall'angolo g avete la R uno che va verso massa e la R due che va verso massa e vi trovate al gate del transistor.

Poi avete dal gate, dovete sostituire il modello di piccolo segnale Transi Store che è questo rettangolo qui in rosso.

E allora qui avete la vostra VGS, il terminale risource.

Questo è connesso a Massa perché avete il condensatore di bypass C con SOK tra drain source, avete un generatore g con mvg.se, una resistenza interna R con d va bene?

Sono connessi così? Ok sì, l'effetto body, anche se l'avessi non ce ne frega. Ok?

Perché è trascurato? Sì, anzi, ora leviamo pure R con d guarda.

Va bene. E poi da qua, dal nodo d, avete la RD grande che se ne va verso VDD, cioè verso massa ed è questa è la R con l attraverso la vostra C con d anche qui.

In questo caso ho messo un quadratino blu che se ne va sempre verso massa. OK, ci siete la V con o si trova qui in uscita.

Questa è la vostra.

Dicono che dobbiamo andare a ricavare.

Quindi quello che dobbiamo trovare è come prima cosa il guadagno di questo circuito, cioè vicono su Vigon IOK.

Allora qui avete due pezzi.

Un primo pezzo è questo, partite dal vigon IE ricavate la VGS bene e questo è un partitore di tensione.

Che voi avete questa sarà la vostra R con IE qua se volete potete mettere direttamente R uno in parallelo ad R2OKE questa sarà la vostra VGS e quindi qui abbiamo che VGS sarà uguale ad R uno parallelo ad R due fratto R con i più R uno.

Parallelo ad R due per dicono no a questo livello no siamo non ci sono tormentatori, quindi siamo, possiamo, diciamo, possiamo lavorare.

No, le resistenze hanno sì, ma le resistenze hanno solo parte reale a questo livello, quindi non non mi interessa, OK?

O per valori tipici, se ho fatto le cose bene la RI è molto minore di R uno in parallelo ad R due. Ok, tipicamente sì, sì, va bene.

Quindi se ho fatto le cose bene.

Questo qua mi dice che la mia VGS è circa uguale AV con va bene, questa è la formula esatta e che diavolo è successo qua?

Si allora tipicamente tipicamente.

R uno parallelo ad R due è molto maggiore di RI con IOK, quindi R con i lo potete trascurare rispetto a questa somma e questo qua viene circa uno quindi avete la vg.se, anzi scusate la V con i no giusto la VGS circa uguale alla V con i sì.

Dimmi chiaramente, tipicamente vuol dire che potrebbe esserci anche l'eccezione, no?

Cioè se non avete se avete questa condizione, questa è una condizione tipica.

Se c'è questa condizione potete dire questo.

Della serie non vi fate manco il calcolo.

Va bene, è molto maggiore, vuol dire anche 10 volte più grande. Ok, basta una deca via, poi il simulatore me lo fa preciso, OK, benissimo, poi avete il secondo pezzo.

Il secondo pezzo che sembra più complicato, in realtà è abbastanza banale, il secondo pezzo è una roba di questo genere.

Voi avete un generatore messo così che è GMDGS.

OKG con m la conoscete DGS l'abbiamo ricavata ora circa uguale a biconia eccetera e che butta questa corrente sul parallelo i tre resistenze re di piccole, re di grandi del RL lo facciamo?

Ok, la RD piccolo tipicamente è molto più grande, quindi qua potete scrivere direttamente RD, quella esterna parallelo ad RL OK, ora ricordiamoci che se io ho una resistenza fatta in questo modo è la corrente che va così, no?

Qui avete V sì, RD piccolo è molto più grande di RD in parallelo. RL, okay, anche questo qua vola tipico tipica lì in questa situazione avete V uguale.

Ari va bene se voi buttate la corrente su una resistenza.

Ma se voi tirate invece la vostra corrente da una resistenza, quindi se la vostra corrente è questa, questa è la resistenza e questa è la vostra VOE, questa è la vostra V. Esatto, avete un segno meno V uguale meno R per i giusto?

Allora se vi ricordate questo grafico molto semplice, qui avete questa corrente che viene.

Tirate in questa maniera giusto e quindi in maniera molto banale avete che la vostra vigono diventa meno g con m qui potete mettere RD parallelo RL parallelo RD piccolo per VGS se andate a sostituire la vostra VGS avete alla fine il vostro V con o su V con i che è meno g con m.

L'effetto di guadagno RD parallelo RL parallelo RD piccolo il partitore R uno parallelo R due diviso RIR uno parallelo R due e questo qua è il vostro guadagno finale.

Se avete le due approssimazioni che vi ho detto prima, dopo il partitore è circa.

Dopo un'ora che scrivo, Buongiorno.

Niente allora che ho scritto VO Uguale meno?

G con MRD parallelo RRL parallelo RD per R uno parallelo ad R due diviso R con i sì, sì, questo è il guadagno.

No dai nell'ho chiuso dai nell'aperto qua siamo qua siamo dai nell'aperto questi sono circuiti tutti dai nell'aperto no vabbè se valgono quelle cose il guadagno diventa molto semplicemente g con MRD parallele RL OK, sotto le due approssimazioni tipiche OK, e questo rappresenta il nostro guadagno di tensione.

Va bene, OK, poi un'altra cosa che mi interessa di questo circuito, scusate, è la resistenza di ingressor.in.

Cos'è quella resistenza in ingresso?

Quella che vedo oltre la ri di tevenin del generatore precedente va bene, cioè questo circuito è pilotato da un generatore che descrivo con un con un'equivalente di tevenin che è vigoni RI.

Va bene quello che vede a valle, che si vede a valle bene, quindi dopo la ri no ri non la considerate perché fa parte del blocco precedente.

OK, esatto.

Quindi la vostra in modo questo devo farlo, cioè devo poter descrivere il mio circuito. Questa sarà la V con i, questa è la RI e tutto quello che ho qua deve essere la miar.in.

Quindi devo tagliare qui e vedere da qui, OK?

Io ho bisogno di sapere quattro cose in un circuito, guadagno, resistenza, ingresso, resistenza in uscita e banda.

Se ho queste quattro cose, questo circuito diventa una black box che io posso descrivere tranquillamente con un doppio bpor va bene.

La banda ancora non l'abbiamo vista di questo circuito.

Bene, l'amplifica dell'operazione l'abbiamo vista, OK, quindi devo tornare in questo circuito per piccolo segnale e la mia R in sarà quello che vedo da qua.

Ok, in maniera simile posso andare a vedere chi è LR out. Allora chi è LRA?

Ut il carico cosa rappresenta?

Il carico rappresenta l'r?

L rappresenta tutto il circuito che ho a valle va bene, quindi devo l'r out, è quello che vedo prima del RL e quindi taglio qua e devo andare a vedere questa.

Ok, e questo va fatto direttamente nel circuito di piccolo segnale. Ok, bravo, esattamente.

Tu vuoi venire in elettronica, và, vuoi venire alla magistratura?

Già sei pronto?

Li abbiamo, va bene, allora ci siete?

Quindi il vostror. in in questa situazione se lo andate a leggere da qua, dovete mettere un generatore di prova eccetera, ma l'effetto che vi dà è chiaramente il parallelo di R uno in parallelo R due. Ok, perché tutto questo resto del circuito di fatto è non dico sconnesso perché continua a funzionare, ma è totalmente ininfluente nei confronti della resistenza di Ingressoesattoquaaveteuncircuitoappuntovabenequindil'r.in si vede subito.

Che è R uno parallelo ad R OK l'r out.

Per quanto riguarda l'r out dovete andarlo a leggere da qui. Attenzione, quando andate a vedere chi è R out voi dovete annullare tutti i generatori indipendenti. Va bene esattamente, quindi se annullate V con i la VGS diventa zero.

E l'avete calcolata prima, no?

VGS funzione funzione di V con i.

Se V con i è 0VGS0 se VGS zero quel generatore non c'è e quindi avete direttamente RD piccolo parallelo, RD grande OK, avete il parallelo di RD piccolo con RD grande praticamente solo RD grande perché RD piccolo è molto più grande OK?

G con nvg. se Spengo e spengo e quindi spengo.

Sì è quello che spegne il lino. Ok, quello se fosse pilota, tant'è che in un'altra configurazione quello è attivo e mi dà un effetto resistivo OK quindi R out, Quindi Valletta.

Qui avete la vostra R con LE devo andare a leggere questa qui, questa è la vostra RA va bene?

E quindi qua vedete R aut che sarà R di piccolo parallelo R di piccolo parallelo di grande circa.

R di grano allora se se se ho il drain comune nel drain comune no configurazione proprio configurazione circuita no se ho un surf comune è questa punto va bene se il Mos è collegato in qualche altra configura.

Ok attenzione, va bene OK, domande. Oh, andiamo a vedere adesso la banda.

Allora per la banda noi abbiamo la seguente trattazione, noi abbiamo capito che sicuramente a causa di questi due condensatori c'è 1 0 nell'origine.

Va bene quindi a frequenza zero io ho un trasferimento di segnale che è zero, poi ho tre cosa, tre condensatori sì, dopodiché questi tre condensatori mi daranno una serie di poli e di zeri, ma alla fine si dovranno, la funzione di trasferimento si dovrà assestare, OK.

E si dovrà assestare a un valore che sostanzialmente è il guadagno in continua che ho calcolato prima. Va bene?

Allora potrei diciamo immaginare che la mia funzione di trasferimento sia una roba di questo tipo.

Qui ho il mio guadagno a con V.

Questo è il diagramma di bode.

Queste sono è l'asse delle frequenze, questo sarà il mio valore Ya con V dopodiché qui comincia a scendere in qualche modo e qui poi avrò diventi di B per decade magari però qui posso avere situazioni di poli zeri, bene, quindi posso avere una roba di questo tipo poco m'importa e poi ad un certo punto oltre una certa frequenza in poi no, anche qui se ne comincia a crollare.

E qua magari posso avere robe di questo tipo diverse.

Ora a me non interessa tutto fare l'analisi dettagliate di tutto questo groviglio di poli e zeri che ci sono.

Così come non interessa fare l'analisi dettagliate di tutto questo groviglio di poli e zeri che ci sono invece ad alta frequenza. Va bene, a me interessa trovare le informazioni utili, cioè la frequenza minima.

Al di sopra della quale il mio circuito si comporta con i condensatori di bypass e di disaccoppiamento cortocircuitati va bene?

E questa frequenza qua la chiamo FL frequenza di taglio inferiore.

Ok esatto e mi interessa andare a vedere quella frequenza FH frequenza di taglio superiore al di sopra della quale il circuito smette diciamo di avere.

La A con V diciamo calcolata desiderata OK che io vorrei ci siete va bene cosa dopo dopo io non li ho visti gli effetti capacitivi quali sono che me li danno però tenete presente questi sono dati da condensatori che metto io.

Questo qua.

Questi qua invece sono dati ai condensatori parassiti perché il vostro mosfet vi ricordo che è un circuito dove avete qui una c gate drame, qua una c gate source, qui avete una c source balk e qua avete una c drain balk, quindi avete questi quattro condensatori.

Che vi danno o vi possono dare comunque un effetto diciamo parassita e quindi vi fanno decadere la vostra frequenza al di sopra di una certa frequenza in poi.

Il vostro guadagno al di sopra di una certa frequenza in poi va bene.

Quindi le FL è data dai condensatori di bypass che metto io e le FA è data dai condensatori parassiti.

C'è un'enorme differenza di ordini di grandezza di questi condensatori?

Perché questi condensatori?

CDC, con SCG che vado a mettere io sono nell'ordine di uno 10 microfarad OK, se non addirittura più grandi, questi qua invece sono nell'ordine dei femtofarad OK, quindi avete.

Diciamo degli effetti molto molto distanti tra di loro.

Allora potrei dire che la mia funzione di trasferimento totale è fatta da tre parti, da tre pezzi. Bene, avete un pezzo in regione 1, 1 pezzo in una regione due e un pezzo nella regione tre e quindi la mia HDS totale.

Potrebbe essere una h low funzione di S perché comprende solo questo pezzo, solo questa parte qui.

E poi deve avere la proprietà di fare uno OK l'H DLIS deve avere la proprietà che oltre una certa frequenza in poi deve valere uno esatto.

Poi questo lo moltiplicate per a con VE poi lo moltiplicate per un HH di S questa qua invece deve fare uno al di sotto di una certa frequenza in polizza.

OK ve li scrivo qua, cioè il vostro modulo DHLDJ Omega OK deve essere pari a uno per Omega maggiore.

Di Omega LE così anche l'h h DJ Omega deve fare uno per Omega Minore di Omega h devono avere queste proprietà OK se HL.

Fosse fatta da un singolo zero nell'origine che è un singolo polo.

Quindi caso poco semplice semplice, OK la HL potrebbe essere HLI è un esempio di HLIS potrebbe essere questo qua singolo zero nell'origine singolo polo S più omega l.

Avrebbe questa forma? Esattamente no.

Questo ha un polo in Omega LE quando S se ne va infinito fa uno giusto?

Quindi diciamo soddisfa la.

Funzione l'h H di S invece potrebbe avere una forma di questo tipo.

Questa va scritta invece in forma di bode ed è uno fratto uno più S diviso Omega Omega. Maledetto h, vabbè qua abbiamo ragazzi, devo spegnere il monitor.

Lievito alla mia faccia o K questo è proprio il caso più semplice in in assoluto. Ci siete?

Non abbiamo ovviamente queste questi casi.

No perché le due funzioni sono più complicate. Ok, la h con l dipenderà da tre CONDENSATORI, quindi avrà tre poli.

E avrà anche verosimilmente c'ha 101 polo, 101 polo, Zero polo, c'ha 1 0 nelle origini sicuramente. Bene.

Poi ha altri due zeri sparsi da qualche parte e tre poli. Sì, sì.

Certamente, OK, poi avete il vostro guadagno in continua che abbiamo calcolato che è quello là meno g con MRD parallele RLE.

Poi avete la FA, va bene anche lì, avrete dei poli eccetera che se ne vanno a scendere. OK, allora a me serve una stima, però per andare a capire quale può essere l'omega LE quale può essere l'omega. H, sì, e poi andiamo.

Allora i poli devono essere a parte, altrimenti solo lo Scilla, cioè, o comunque diverge, no? Quindi sì.

Poi gli zeri possono essere a parte così a parte reale, positiva, ma qua non.

Nella Omega l Sicuramente non ce ne sono, nella Omega h ce n'è uno, ma è piccolissimo, quindi e oltre le frequenze di interessi è il macrolo. Sì, va bene, OK, domande, va bene.

Allora andiamo a vedere un metodo per determinare la nostra Omega l'una stima dell'omega LOK.

Direttamente al circuito.

Allora supponiamo e si.

Questo si chiama metodo delle costanti di tempo, metodo metodo costanti di tempo di corto circuito, di corto circuito.

OK, allora noi supponiamo di avere una HL funzione di S che possa andare a scrivere in questa maniera, quindi avremo un S +1 Omega uno, Omega Z uno, un S più omega Z due, eccetera.

Unspiuomegaz. no KE qui invece abbiamo un S più omega P uno, S più omega, p due eccetera S più Omega PNN deve essere lo stesso numeratore denominatore.

Quindi deve avere stesso numero di poli con stesso numero di zeri.

E ovviamente perché quest'affare deve avere la proprietà che quando S va infinito deve fare uno OK.

Quindi soddisfa le proprietà di una h con LDS, allora se alla fine.

No della della fiera questa parte in qualche modo c'ha magari 1 0 all'origine poli, zeri eccetera.

E poi alla fine ci deve essere un polo necessariamente, quindi deve esserci un polo che sostanzialmente raddrizza. C'è 1 0, ci sarà 1 0 finale che fa salire la funzione di trasferimento di 20 di biperdeca e poi il polo che la Riassesta OK, quindi l'elemento finale deve essere sicuramente un polo di questa funzione di trasferimento perché non ho modo per riassestare altrimenti.

Ok, e supponiamo che questo polo sia dominante.

È un'ipotesi che devo fare perché questa trattazione funzioni?

Vabbè facciamo zero e facciamo che un po'.

Facciamolo un po', facciamo lo stesso conto. Sì, sì, se faccio le cose bene adesso un po' OK, va bene, no, va bene giusto, però ti picchiamo per per come faccio il circuito, poi sarà un po' va bene.

Allora se ho un polo dominante facciamo che ho Omega +1, quindi ci mettiamo sotto l'ipotesi, supponiamo polo dominante.

E questo vuol dire che il nostro Omega P uno deve essere molto maggiore dei vari Omega P ma anche molto maggiore dei vari Omega ZI va bene, okay?

Bene, andiamo a vedere il denominatore.

Allora se io vado a vedere il denominatore di quest'affare questo sarà S elevata.

ME questo lo tengo andando a fare la moltiplicazione di S per S per S per S poi li raccolgo tutti e trovo l'elevato, poi avrò un S elevato ad N -1.

La S elevata n -1 lo ottengo moltiplicando questo S per tutti gli S Ok, tranne l'ultimo che è Omega PN OK.

Poi questo S per tutti gli S anche l'ultimo S tranne il penultimo che è Omega PN -1 OK, perché mi sto cercando i coefficienti, va bene, quindi voglio capire chi è il coefficiente di questo S elevato AN -1.

Il coefficiente è elevato di essere elevato AN oppure Omega P uno.

Per tuttiglialtri. se questo qua sarà proprio Omega P uno più Omega p due più più Omega PN OK, poi avrò più S elevato ad N -2 questo non me lo calcolo. Non vi preoccupate. Ok, il primo è semplice, beh gli altri sono.

Combinazioni, devo prendere due Omega e tutte le varie possibilità non mi interessa, va bene.

Quindi questo qua sarà un coefficiente chiamiamola con n con n questo qua sarà per a, con N -2 eccetera e così via. OKE, qua avrò invece il mio numeratore di S questo qua è il coefficiente esattamente a con n -1.

Ok, ora esiste un teorema che mi permette di calcolare in maniera esatta a con n -1 da una semplice ispezione circuitale. Ok, e questo teorema mi dice, OK, prendiamo la vostra rete, la nostra rete.

Supponiamo che qui in questa rete io ho diversi condensatori.

Quindi ora C1C2C3OK allora il mio coefficiente a con n -1, quindi quello che moltiplica, diciamo il coefficiente subito dopo di grado n -1 appunto, è dato dalla sommatoria di uno fratto.

Cycony quindi questi coefficienti AGONYI -1.

Scusa quindi di cycony quindi esattamente questi condensatori va bene per delle resistenze opportune R con i OK.

R con i se non mi sbaglio qua si metteva a zero, perché vanno valutate quando queste sono le resistenze che vengono viste dal condensatore C con i quando tutti gli altri condensatori sono cortocircuitati OK?

No, ROI sono le resistenze viste, anzi ROI è la resistenza vista dal condensatore C con i quando tutti gli altri.

Condensatori sono 8 circulicati condensatori okay, sì va bene.

Questo è un teorema, ovviamente non lo dimostriamo perché non mi interessa, però sappiate che esiste questo teorema e mi dice quel coefficiente lo posso ricavare così, quindi è facilmente ricavabile, no?

Che poi saranno anche abbastanza buoni, sì, solo AN -1, ma a me interessa quello OK, quindi io con n -1 me lo posso ricavare, prendo il primo condensatore cortocircuito, gli altri mi vado a valutare qual è la resistenza che vede col condensatore e me la conservo nel nel cassetto.

Prendo il secondo condensatore, porto il circuito, gli altri vado a valutare la resistenza e me la conservo nel cassetto.

Prendo il terzo condensatore eccetera e così via, oltre al condensatore nella mia rete.

Quindi esatto, la somma dell'inverso delle costanti di tempo mi dà questo coefficiente.

Che ci faccio con questo coefficiente?

E qui entra in gioco l'altra ipotesi, se sono col polo dominante? No, ipotesi di polo dominante.

Andate a vedere da cosa è fatto questo coefficiente, questo coefficiente Omega P uno più Omega p due più Omega POK.

Ma se c'è un polo dominante questo sarà Omega P uno, no?

Quindi questo coefficiente ha con n -1 che mi sono valutato dall'analisi circuitale grazie al teorema è praticamente uguale a al polo dominante Omega P uno.

Che coincide con LFL per calcolarmelo dall'analisi circuitale no, non è per farmelo proprio per ricavarlo io voglio sapere feill come faccio è no, non lo conosco, va bene.

Quindi io cosa ho Omega a con n?

Abbiamo a con n -1, che è uguale alla sommatoria di uno fratto C con IROR no RI Ari zero.

Questo è uguale ad Omega p uno più, Omega p due più Omega PN.

Che fa circa uguale ad Omega P uno e questo qua era la mia Omega LO circa uguale alla OMEGA l Va bene?

E quindi se andate a invertire vi trovate che la vostra FL dividete per due p greca e uno fratto due p greca, uno sommatoria i uno fratto c con IRIOE.

Questo vi dà un e vi dà un modo.

Molto efficace per valutare la vostra FL, la vostra frequenza di taglio inferiore.

OK, questo sotto l'ipotesi di polo dominante.

Se il polo non è dominante, allora se il polo non è dominante questa equazione non funziona bene.

Però mi permette comunque di lavorare in garanzia.

Cioè mi dà un qualcosa, una frequenza più alta. Ok, perché ovviamente non ci sarà solo Omega P uno e ci saranno anche OMEGA p due.

Omega. Cioè? O un qualcosa di più, di più grande rispetto al vero ultimo polo che è Omega P uno.

A me serve solo OMEGA p uno.

E dico, va bene Omega +1 lo sto confondendo con la sommatoria, ma la sommatoria è Omega +1 più altri i termini che non c'entra. OK, quindi mettiamo invece di essere Omega +1 e 90 Hz e tutti gli altri mi danno altri 10 Hz, cosa ottengo? Ottengo 100 Hz?

Va bene, però se ottengo 100 Hz io ho la certezza che oltre i 100 Hz il mio circuito funziona.

Esatto, cioè sto lavorando in maniera tra virgolette conservativa nel senso lavoro in garanzia, cioè come se stessi considerando anche una parte della mia banda diciamo passante. No, è come se diciamo lui mi sovrastima questo metodo, OK, se non ho la condizione di polo dominante mi sovrastima l'omega l vabbè meglio.

Esatto no no, perdiamo, non la perdo perché se io trovo 100 Hz OK di FL Il polo può essere più sotto, non può essere più sopra OK, quindi da 100 Hz in poi io sono sicuro che i condensatori sono cortocircuitati.

Loro intendono perdiamo un po' di banda, nel senso che potrebbe esserlo prima.

E invece sì. Allora se se è questo sì.

Però capite bene che diciamo questo mi dà 1 1 qualcosa di un'informazione in garanzia, cioè mi garantisce che quello che ottengo da questa analisi è una banda oltre la quale certamente il mio circuito mi sta funzionando già al centro banda.

La regione tra FAELFAH si chiama Centrobanca. Va bene? Ok, va bene. Oh, andiamo a vedere LFH.

Per le FH abbiamo un'altro metodo che è duale di questo e si chiama metodo delle costanti tempo di circuito aperto.

Quindi giusto per fare scusate giusto per fare un grafico, quando devo valutare la mia R la la mia resistenza R 1 0 levo c uno.

Ok, tornando un momento al discorso precedente e in tutti gli altri devo mettere dei cortocircuiti, va bene?

Quindi questa qua sarà il calcolo della R uno di cortocircuito? Ok, OK, metodo del sì, allora io voglio trovare, a me interessa Omega +1.

Va bene perché l'ultimo è quello dove poi oltre quello tu la frequenza diventa la, cioè il il guadagno diventa unitario.

Quindi a me interessa Omega +1. OK, questo metodo non mi dà solo Omega +1, mi dà Omega +1 più tutta una serie di altri poli. OK, se questi poli sono molto più piccoli di Omega +1, dico va bene, coincide circa con Omega +1, ma se mi dà un valore me lo dà certamente più grande.

Costanti sì, allora per come è fatto il circuito non può esserci.

No, perché poi io potrei andare a fare anche un'analisi dettagliata da zeri eccetera, e quindi me ne trovo una, è l'origine e gli altri che sono sicuramente minori di quel di quel polo.

Non è un calcolo però che mi interessa fare o che voglio fare.

Accettatelo per fede va bene, OK, dunque metodo delle costanti tempo di circuito aperto allora, in questa situazione invece?

La mia funzione di trasferimento devo andare AA cercare la mia h con hd.se.

Questa funzione di trasferimento se la scrivo in forma di BOT sarà uno più S Omega Z 1 1 più S Omega Z due attenzione che questo Z1EZ2 sono diversi da quelli sopra Eh.

OK cioè quelli saranno degli ZL uno questi qua ZH uno però voglio evitare di utilizzare tre pedici sì c'era no OK più e scusate per vale più uno più S fratto Omega ZN.

OKE qua avete uno più S su Omega P 1 1 più S su omega P due la tratta uno più S Omega PE qua avete.

M, anzi, se utilizziamo la notazione che viene utilizzata in automaticasopracemesotto. cn ME qua n OK, ovviamente qua n n qua maggiore di n no no qua procura maggiore ce lo possiamo mettere tranquillamente.

Sicuro scende, cioè il numero di poli.

Ovviamente maggiore è il numero di zero, ma questo non mi importa perché quest'affare deve fare uno al di sotto di una certa frequenza in poi va bene e quindi questo viene soddisfatto. OK, perché se mettete in forma in forma di se AS dato un valore molto basso o zero quest'affare fa esattamente uno OK.

Cosa mi interessa trovare al solito mi interessa trovare.

Il primo polo, cioè il polo più basso, perché l'importante è trovare la frequenza di taglio ai famosi -3 DB che di fatto mi interessa trovare questo no?

Allora supponiamo anche qui ipotesi di polo dominante, il che vuol dire c'è un polo molto più basso di tutti gli altri, OK?

Qui polo dominante si intende un polo molto più basso di tutti gli altri, cioè che interviene prima. Esatto, va bene. Quindi polo, ipotesi, attenzione.

Come diceva il professore Caponnetto, No caponnetto di automatica Caponnetto, bravo caponnetto.

Attenzione che l'estremo superiore è quello che vi pugnale alle spalle l'ipotesi di quello dominante.

Quindi avete il vostro Omega +1 è molto minore dei vari Omega p, ma anche il vostro Omega +1 sarà molto minore dei vari Omega ZI Ok, ecco.

Bravo tu hai capito? Esatto, ipotesi, il polo dominante.

Quindi Omega +1 deve essere molto minore dei vari Omega p, Omega P uno deve essere molto minore.

Dei vari Omega ZIOK, allora andiamo a vedere anche in questo caso il denominatore.

Quindi la mia h con h di S sarà una roba di questo genere.

Allora se moltiplico tutti gli 11111 ottengo uno OK, più coefficiente in S.

Il coefficiente in S lo ottengo moltiplicando S diviso Omega +1 per tutti i vari uno degli altri termini, poi avete S su Omega +1 per tutti gli uno degli altri vari termini e così S su Omega PN per tutti gli uni e gli altri vari termini.

Quindi questo qua avrà tutti i reciproci OMEGA p 1+1 su Omega p due più. +1 su Omega PNE, poi avete più S due, questo qua sarà a due eccetera o K questo cos'è?

Questo è il coefficiente a con uno teorema bravo ragazzi, conoscete.

I dettagli allora c'avete una rete con dei condensatori C uno, c due esatto, c tre, stessa cosa il coefficiente con uno.

È uguale, qua cambia un pochettino la cosa, perché è uno sommatoria invece dei C con IRI di circuito aperto che si chiama RI infinito, OK e attenzione che la sommatoria è sotto, cioè nel primo, sommate il reciproco delle costanti di tempo.

Bene, cioè sommate proprio frequenze.

Qui invece state facendo la somma delle costanti di tempo e poi fate il reciproco o K quindi in questa situazione vuol dire che voi vi andate a valutare.

Questa sarà la mia resistenza R uno infinito, mantenendo.

Questi aperti OK, se volete ricordarvi se dovete cortocircuitare o aprire, ricordatevi sempre che staccato un condensatore andate a vedere la resistenza che vedete da quel condensatore, ipotizzando che tutti gli altri condensatori stiano funzionando come se il circuito fosse al centro banda.

Mettere il circuito a centro banda vuol dire corto, circuitare quelli di bypass o di disaccoppiamento e aprire quelli parassiti bene quindi con un'unica regoletta diciamo la l'analisi viene semplice per memorizzarla meglio no dice che devo fare, devo corto circuitare io me la ricordo così perché io non mi ricordavo mi dice Ora qua che devo fare?

Gli devo corto circuitare e gliela devo aprire.

Ho scoperto sta cosa qua può essere utile per memorizzarlo bene.

Quindi quando calcolate l'f l dovete leggere la resistenza ai capi di un condensatore come se gli altri fossero al centro banda, quindi li dovete cortocircuitare nel calcolo LFH invece dovete leggere la resistenza che vede un condensatore quando gli altri sono come se lavorassero al centro banda e quindi li dovete aprire, OK?

Vabbè, chiaramente cambiano poi le equazioni.

Ora questa con uno che cos'è?

Con uno è la somma di uno su Omega +1+1, su Omega P due eccetera.

Con uno è uguale a uno su Omega +1+1, su Omega P 2+1, su Omega PNE.

Se siete sotto l'ipotesi di polo dominante, questo qua è praticamente uno su Omega p uno.

OK, ma questo è Omega H, questo è anche sì.

Questo è anche no, scusate, qua c'è una cosa che non mi torna, no, questo non è il reciproco, è esattamente questo, scusate, questo qui.

E la somma è le costantite. Va bene, va bene. Il teorema è questo, quindi.

Questo è uguale AE d'altronde qua non funzionava perché si deve moltiplicare costante una costante di tempo no?

Quindi essere sommataria costante di tempo.

Questo abbiamo detto che è uguale alla sommatoria di C con IRI infinito, e quindi trovo che la mia Omega h è uguale ad uno fratto.

E qua viene il reciproco sommatoria DC con IRI infinito va bene, e quindi la mia FH diventa uno su due p greca, uno fratto sommatoria DC con IR infinito.

Okay, ci siete?

Vabbè, facciamo una pausa, no?

Ora dobbiamo calcolare i vari R con ID zero ed R con i infinito. Eh, abbiamo questo, questo è il metodo che è generale.

Ora torniamo al common source, andiamo qua e diciamo, OK, vediamo qual è.

Cosa vede C con g quando gli altri due sono aperti?

Vediamo cosa vede il C con GE.

Vediamo cosa vede il C con S a 12:00.

Vabbè.

Io voglio vendere il 20 che uscire con il ristorante.

Va bene, allora siamo rientrati da casa.

Ci siete?

Allora a questo punto andiamo a riprendere il.

Bolzano Westeros che è?

Vabbè dai finiamo finiamo vabbè ormai siete lontani da queste cose, dai facciamo gli ingegneri avanti allora andiamo a vedere quindi come calcolare la FL, cioè la frequenza di daggio inferiore in questo circuito, quindi dobbiamo.

Andare a vedere cosa vede la il Condensatore C con g OK quando gli altri gli altri due sono circuiti aperti.

Cosa vede il condensatore sì, cosa vede il condensatore C con DE?

Cosa è il condensatore C con S OK?

Ovviamente quando gli altri due condensatori sono sempre circuiti aperti va bene allora.

Andiamo a riprendere il nostro circuito quindi ridisegniamo il caso.

Vediamo cosa vede quindi calcolo calcolo calcolo di FL che stacco di nuovo il video allora da questo lato abbiamo la resistenza R con i giusto?

Qui abbiamo il generatore di tensione che diventa un corto circuito e qua avete la vostra C con g va bene?

Da qui poi avete sto calcolando la resistenza che vede l'analisi io sto facendo attorno CGOK. Qui avete R uno, qui avete la vostra R con due.

Bene questa è la vostra più meno VGS.

Certo che devono fare i generatori.

Questo qua è g con mvg. se tutto questo è RD.

Parallelo RL, parallelo R di grande Eh, ho corto circuito, gli altri sì, ho corto.

Ho detto circuito aperto prima? No, ho corto circuito, questo sì.

Devo andare a vedere la resistenza che vede C con g, quindi devo staccare il C con g OK.

Devo mettere qui un generatore di test, un po' di prova, quindi facciamo V test e andare a cercare a leggere la la corrente i test.

Questo va bene quando tutti gli altri condensatori si trovano come se fossi a centro banda, quindi devo cortocircuitarli OK?

Sì, ho messo direttamente il parallelo RD, parallelo RL parallelo RD grande sì e certo. Poi il guadagno mi varia, ad esempio no.

Per questo a me serve la resistenza di.

Calcolare la resistenza di uscita, perché così posso fare un'equivalente in orton in uscita e quando gli applico RL Risolvo tutto tramite un partitore. No, la resistenza di uscita non è funzione di RL. La R out perché la valuto dopo RL OK.

Proprio perché RL varia, questo mi permette di vedere quali sono le caratteristiche del circuito indipendentemente da RLE.

Poi quando gli attacca RL lo posso usare OK, quindi quello che devo andare a vedere, la mia RA questo punto g zero possiamo definirla diventa il rapporto tra VTEVT.

OK, ora quando siete in un circuito di questo genere, questa è massa è collegata insieme ad R uno ed R due. Va bene, R uno ed R due vanno in parallelo e queste due, visto che questo terminale esatto è di fatto collegato con questi due, sono in serie.

Va bene, non so se riuscite a vederlo, ma il circuito diventa una roba di questo tipo.

Questa è la vostra g con TE perché ve lo faccio vedere così, questa è la vostra R con IE questo è R uno in parallelo ad R due.

Se volete, il nodo di massa è questo qua, ma è abbastanza irrilevante. Ok, ci siete?

Eh sì, ma comunque ve li mantiene sempre in serie. Non è un problema, OK?

Va beh e quindi questo mi dice OK, quindi questo qua direttamente RI più R uno parallelo R due OK e questo è il primo pezzo.

Non lo so ragazzi, qua siete voi i programmatori.

Allora avevamo fatto questo, i test.

Ragazzi vi ricordo che stiamo registrando Eh non lo so sai il Mac è molto buono da questo punto di vista, va bene OK?

Perfetto. Oh, andiamo a vedere adesso la resistenza che vede il Condensatore C con d OK quindi in questa situazione io mi trovo con un circuito che sarà fatto in questa maniera, qui avete la vostra RI, qui arrivato il generatore e questo è zero.

Qui avete poi R uno R uno parallelo ad R due e questa è la vostra VGS OK, qui avete il generatore g con MVGS RD piccolo.

R di grande.

E qua avevate la vostra C con D okay, sì, e anche qua aspetta ora.

Quindi questa è VT ad esempio potete fare girare la corrente così stessa cosa va bene?

Oh adesso siccome VGS questa è a Massa questa è a Massa EVGS ovviamente è uguale a zero, no?

Se VGS è uguale a zero questo generatore lo potete levare non c'è.

R di piccolo va in parallelo con R di grande, e visto che questo terminale è cortocircuitato così anche in questo caso avrete RL più R di piccolo parallelo R di grande, cioè il vostro circuito diventa una roba di questo genere.

Ok e quindi la vostra RD zero diventa RL più RD?

Ho già approssimato il fatto che RD piccolo è molto più grande della RD grande.

Okay, ci siete magnifico.

Andiamo a vedere cosa vediamo dalla chicon S allora dalla vostra chicon S voi vedete questo qui?

Avete la solita R con i.

Qui avete R uno in parallelo R due e questo se ne va a Massa e qua avete VGS attenzione che VGS questa volta avete una situazione di questo genere, avete la RS OK e dovete andare ad applicare qui il vostro generatore di test.

Okay, questo è gi con MVGS qui avete la resistenza R con d.

Qui avete R con D in parallelo Ah RD e avete qualche differenza, no? Esatto, RS finora non c'è mai stata.

Non solo R con D era collegata tra il drain che questo nodo.

E massa. E quindi andavo in parallelo, ARD, parallele, RLE.

Questa volta invece tra drain e source, dov'è giusto che sia va bene, quindi avete qualche lieve differenza?

Va bene, cerchiamo di semplificare un po' questo circuito per capire un po' l'essenza.

Dove DDD Train, il nuovo di Train, scusa, questo è il nuovo Didrain, questo è il nuovo di gate e questi nuove risorse? OK, allora cerchiamo di capire un po' l'essenza di questo circuito.

Possiamo semplificare molto il circuito se consideriamo RD molto grande, quindi realmente infinito. Ok, un corso in primo corso di elettronica va bene anche così, ci semplifichiamo molto il problema, quindi RD tende a infinito.

E già la possiamo eliminare ed è un problema in meno, OK?

Perché oltretutto se RD tende a infinito questo direi è un generatore di corrente, e se vedete un generatore di corrente avrebbe in serie RD parallel RLRD PARALLEL RL è come se non ci fosse, no?

Cioè lì potrei avere qualunque cosa a questo punto, OK?

E quindi il risultato sarà indipendente da questi. Altra considerazione, VGSVGS esattamente EVG bravo un'altro candidato per elettronico EVG meno VS ok ma VG è a zero.

Ok perché questo nodo si trova a zero e non c'è V quindi questo qua c'ho massa una residenza verso massa, una residenza verso massa non scorre corrente questo qua è a zero OK, e quindi è zero EVS è esattamente pari ABT ci siete?

OK allora lì avete un generatore con la freccia che va dal drain al source pilotato da G con m per meno BT girate la freccia e moltiplicate per VT elevate il segno meno, quindi il mio circuito equivalente mi diventa devo andare a analizzare solo questo e quindi avete questo è il vostro VT?

Queste più questa è i conti, qui avete R con SE qui avete questo generatore dove ho girato la freccia, attenzione va bene perché prima andava da drain a source, adesso lo sto facendo andare, anzi mettiamolo scusate.

Questo non è massa, io c'ho RD parallelo ad RL, ma sarà totalmente indipendente. Esatto, qua avete g con MG con t sì, io ve lo disegno perché chiaramente poi può spiazzare.

Va bene sia d'accordo che avete questo.

Questo è il nodo di source.

E questo il nodo, direi.

Utilizzare Spice City abitua anche a ragionare tramite nodi OK e vi semplifica questo.

Vi semplifica il problema ora avere un oggetto che vi tira una corrente g con MVP pari sostanzialmente alla tensione applicata ai suoi capi.

No, il resto non mi interessa diciamo il resto. Il resto era solo questo qua.

L'unica cosa che mi dava questo era VG uguale a zero.

Esatto che ci siamo già levati così via.

Quindi non è non è un problema se vedete io sto applicando questa tensione VT ai capi di tutto questo blocco, cioè la VT è la tensione ai capi di questo blocco e la corrente che sta entrando in questo blocco è GMVT.

Giusto.

Quindi questa è una resistenza di valore pari a uno su gi con m, perché l'equazione è quella di una resistenza. Bene, quindi quello che vedo da qua, esatto, esatto, perfetto.

Quello che vedo da qua è esattamente uno su gi con m. Ok.

E questa resistenza uno su, quindi questo circuito diventa equivalente esattamente ad una roba di questogenerevtepoiquiaveter. se qua avete una resistenza uno su g con m e quindi la mia resistenza risource zero.

Diventa RS in parallelo ad uno su g con m okay, sì, cioè quella è la corrente, giusto?

Fatti l'equazione da là dentro sta entrando g con MBT, io gli sto applicando GT, da là dentro gli sta entrando g con MBT scrivi la legge di ohm giusto?

Si scrive la leggi ohm.

Guardi dice Beh questa qua è la legge della resistenza.

Qual è il valore della resistenza?

No no no eh no, è ininfluente perché comunque in serie è un generatore di corrente che se ne frega di cosa diciamo in sé.

Le cose cambiano un po' se è consigliere RD piccolo.

Ma non ci no, no, poco, poco.

Qui c'è una formuletta che è banale, però esatto, va bene, no?

Tu devi ottenere le approssimazioni, quelle devi accettare per fede la fede nell approssimazione. Bravo, il ragionamento non si accetta per fede va bene. E quindi abbiamo questo, allora la nostra FLA, questo punto possiamo valutarla.

Molto facilmente perché diventa uno fratto c con SRS parallela uno su g con m +1 fratto c con d abbiamo detto che era RL più RD OK +1 fratto qua ci mettiamo un bel BP greco.

Uno fratto C con GE qui avevamo RI più R uno parallelo ad R due OK.

Su questo possiamo fare alcune considerazioni di carattere generale.

Se C con S è dello stesso ordine di grandezza IC con d che è dello stesso ordine di grandezza IC con g.

Ok, tipicamente uno su g con m è una resistenza molto minore di r.se, molto minore di qualunque altra capacità, no di qualunque altra resistenza, quindi DRLDR con d eccetera.

Quindi di fatto è una resistenza abbastanza piccola. Ok.

E questo vuol dire che il primo termine nel parallelo vince uno su g con m quindi mi trovo due p greca FL che diventa g con m fratto c con S +1 fratto c con DRL più RD.

E qua anche posso scrivere uno C con g qui fatemi scrivere direttamente il parallelo tra R1ER2 perché R con i abbiamo già detto che se faccio le cose bene è piccolina bene, ma in questo contributo il termine dominante se i tre condensatori sono simili per ordini di grandezza è verosimilmente quello di G con m su C con S.

Quindi il limite tipicamente si trova lì.

Ok no, R uno RI è molto più piccola di R uno parallelo R due.

Questa è una cosa che avevamo già visto quando vedevamo il guadagno va bene, quindi questa è una cosa. A parte.

Poi il concetto, qual è che questo uno su g con m è una resistenza molto piccolina, OK?

Soprattutto rispetto ai vari valori di resistenza che ci sono e che ci sono in gioco. D'altronde scusate il guadagno.

Che cos'era il guadagno era? G, con ME avevate RD parallelo. RL, OK, e se deve fare guadagno vuol dire che uno su g con m è molto più piccolo di RD parallelo RLE, quindi sarà ancora molto più piccolo.

Gli RD più RL.

Perché G con M è il termine più grande.

Aspetta, te lo faccio vedere un po' meglio.

Infatti il circuito guadagna.

Allora ricordiamoci che il guadagno con V era g con MRD parallela del RL giusto?

Quindi qui abbiamo uno su g con MOK è uguale ARD parallelo ad RL fratto il guadagno con V questo è molto più piccolo di RD parallelo ad RL, che è sicuramente minore di RD più RL OK.

Sì, diciamo è una no, qua non c'era questa spiegazione, sì, diciamo.

Però vi sto dicendo perché è così, perché se voglio guadagnare devo avere quella condizione, no?

Quindi siccome il circuito guadagna viene da lao.kr S, grossomodo è lo stesso ordine di grandezza di R con d.

Va bene quindi questo qua più o meno è verosimile e questo vuol dire anche che G con M sarà molto maggiore di scusate di uno su RD dov'è più RLE di conseguenza se queste due.

Se questi due condensatori sono dello stesso ordine di grandezza c con SEC con D, è ovvio che il termine dominante è c con m su c con S OK, R uno ed R due tipicamente sono elevatissime perché mi interessa anche fare e quindi chiaramente non ho il problema.

Il termine dominante grossomodo è quello.

Poi posso avere situazioni diverse bene dove sono magari io.

Siccome questo qua in fase di progetto io potrei dire no, cerchiamo di fare i tre termini che mi diano lo stesso contributo.

Un contributo molto simile, ma questo vorrebbe dire che C con Dec con g magari sono di un certo ordine di grandezza.

C con S deve essere molto più grande per compensare questa cosa. Ok, sì.

Sì, c'è il segno meno, ma insomma no.

Il modulo sto dicendo va, mi interessa, questo è un'amplificazione, OK?

Va bene, domande. Eh già, ora li stacco io una volta fatto no ci manca 1 3 in comune EE gate comune con perché questo è difficile.

Questo questo è più semplice, il gate comune è quello più camorrismo.

Vabbè allora andiamo a vedere calcolo di FH.

Allora nel calcolo di FH devo considerare i vari contributi capacitivi ricordiamoci sono quattro quindi avete CGS.

CGS che è grande c che è Drake che è piccolina, chiedrain balk che è collegata tra il drain e massa e cisors balk che è collegata tra il source e MAS va bene in realtà attenzione, il source è collegato già a Massa.

Bene quindi la Chisource Balk non ha non fa gioco.

A piccolo segnale il source è collegato a Massa. Va bene?

Ricordiamoci che quando inserisco queste capacità, che sono le capacità parassite e quindi voglio analizzare l'effetto delle capacità parassite, le capacità di bypass e disaccoppiamento sono certamente dei cortocircuiti. OK, quindi posso inserire solamente questa?

No? CK drain, c gate source EC green balk.

Allora il mio circuito diventa una roba di questo tipo. Questa è V con i, questa sarà la R con i qui avete R uno parallelo ad R due.

Allora intanto facciamo il circuito equivalente per piccolo segnale, poi separiamo cerchiamo i vari contributi.

Quindi qui avete la vostracg. se ai capi della CGS valutate la VGS che poi va a pilotare il generatore di corrente. OK, questo sarà il source connesso ovviamente a Massa.

Qui avete il vostro generatore g con MVGS.

E qui a cavallo avete la c gate drain, cioè questo è il gate, questo è il drain, questo è il SOS, qua avete il parallelo RD parallelo RD parallelo ad R con l sempre connesso verso massa. E qui?

Avete la C direi in bac, questo no.

Questo è un modello sempre di piccolo segnale, ma è un modello di piccolo segnale ad alta frequenza, OK, che comprende le capacità parassite.

Va bene questo qua si chiama modello.

Al alta ad alta frequenza, okay, ed è il modello completo, che poi è lo stesso modello che sostanzialmente usa sparso.

Ok, quindi i contributi capacitivi sono tre.

La source balk sarebbe tra questo nodo source e lo stesso nodo di balk che è a Massa.

Il source è collegato a Massa perché avete una capacità di bypass.

Il balk si trova a Massa perché si trova a Massa, quindi questa capacità non l'avete sicuramente. Ok, sì.

Quindi sorse balk, no, non ci sto credendo. Gigon M. Di GS.

RD parallelo RD parallelo RL Children Balk C *** DREAD ci siamo, source gate e dress OK, allora a questo punto devo andare a vedere che fatto qua.

Qua c'è un puntino che si vabbè, ma è un puntino sì, sì, ma è un puntino, niente bestiame. Ok, a questo punto devo andare a vedere cosa vede la cgs quando le altre due si trovano al centro banda, cioè sono circuiti aperti. Ok, cosa vede la C *** drain quando le altre due sono circuiti aperti?

Cosa vede la c tre imbarco quando le altre due sono circuiti aperti? Chiaro.

Va bene, andiamo a fare i circuiti equivalenti.

Quindi cosa vede la CGS?

Allora CGS si trova lì e quindi quello che avete è una roba di questo tipo, R con i R uno parallelo ad R due e a.

Questo punto qua avete la vostra CGS.

Quindi qua mettete il generatore di test e andiamo a vedere chi è questa ID test OK, il resto del circuito è totalmente irrilevante, ve lo disegno ma Eh non non farà gioco no questo qua sarà g con mvg. se questo qua sono RD parallelo, RD parallelo ad RL, gli altri due condensatori di fatto non ci sono OK, quindi il circuito rimane solo questo.

Allora la resistenza RGS di infinito si vede subito che il parallelo di queste tre resistenze bene quindi sarà RI parallelo ad R uno parallelo R due, okay?

Cosa rimane? RI praticamente sì, perché R i è il più piccolo sì.

Eh, io ho messo un generatore di test dove c'è la CGS, l'ho segnata lì in rosso, OK, le altre due le ho levate e quindi vi rimane gi con MPGS con il parallelo di quelle tre resistenze in uscita banale.

E la C dei drand è un po' più complicata.

Esatto, allora andiamo a vedere.

Poi avete la c tre in balk.

Eh, bravo.

Allora Children Balk diventa una roba di questo genere.

Avete la vostra R con i qui avete R uno parallelo ad R due, OK?

Questa è la VGS è in alta frequenza questo è g con MVGS c gate source non c'è c che non c'è.

Avete questo parallelo di resistenze RD parallelo RD grande?

Parallelo alla vostra RLE, poi avete il vostro generatore di test di T con la corrente. it che ho messo al posto della C Rein Bank vi convince?

E la tensione? Sì, sul e lì, tra il gate, il gate si trova al nodo, questo è il gate.

E il source chiaramente è massa.

Questo è il positivo, questo è il negativoesattoelaltropureamassapercheecollegatoa.ru.

Non c'è niente.

Cioè quella è la tensione di controllo del generatore pilotato che vi ho disegnato, ma è una tensione nulla.

Quindi quel generatore non c'è o KE la resistenza che vede va beh va no, non li perdiamo. È la resistenza. Esatto.

La resistenza che vede la Cidrein balk, no.

È esattamente il parallelo tra RD parallelo, RD Rande parallelo ad RLE, quindi questo qua diventa proprio RD parallelo ad RL OK?

No, 20 minuti. Non ho finito l'esame, 30, 40 minuti.

Allora ragazzi, io sto andando molto lento, ma uno bravo queste cose qua me le fai in 10 minuti. Bravo no? Voi celebrate?

All'inizio ho solo studente vibrato.

Comunque ho fatto il raid dei passaggi, ora qua non ce l'ho, però c'ho tutti i tassi dei passaggi annessi eccetera, sì, sì, i tassi no, no, no, no, no, i raid del no, dei no.

Scusate, non sono i passaggi, dico no, quelli sono bassi, no, due sono pochissimi. Vabbè, tasso di persone che si presentano rispetto alle persone che si hanno la materia, 75%, 75.

Si accende in tutto l'anno, tenuto conto, tenuto conto aspetta, tenuto conto che chi si presenta tipicamente a Febbraio, Marzo, sono quelli che hanno seguito, quelli che hanno capito la materia eccetera, quelli che sa lì è ancora più alto.

Poi dipende da come uno arriva preparato.

No?

Il problema il problema non è nel tasso di passaggio, il problema è che i vostri colleghi non si presentano.

Però io ho fatto l'anno scorso ho fatto 80 esami, 80 esami, 80 passati, quindi esami di +80.

Sono le persone che hanno dato la materia, cioè uno studia la materia, se la dà EE vi devo dire che si riesce a studiare.

Allora cheegate Train cosa certo VGS zero?

Allora andiamo a vedere la CKI drain, allora la CKI drain è la capacità più p sì, ma se non c'è.

Ma se ci fosse stato voleva dire che il circuito era retroazionato perché voleva dire che tu stai pilotando da B con D la B con d gli andava di influenzare quel ramo in uscita o che che si riportava in ingresso. Quindi c'era una retroazione.

I circuiti Retroazionati si fanno il secondo corso di elettronica.

Esatto, quindi non c'è.

Vuoi sapere come funziona un circuito retrazionato dentro cosa c'è in quel triangolino maledetto? Vieni da noi, allora vieni nel lato oscuro, allora andiamo.

Allora per analizzare questo circuito dunque la CK drain è una capacità abbastanza disgraziata, perché nonostante sia piccola ora vediamo viene amplificata del guadagno dell'amplificatore e quindi diventa grande di questo guadagno, l'amplificatore. Ora vediamo perché.

Allora io devo andare AA studiare.

Andiamo a vedere questo circuito come si comporta.

Avete una CG Rain tra i nodi gate e drain?

Va bene che gate source e che gren bark non li avete al nodo di gate?

Avete una resistenza collegata tra gate e massa, una resistenza equivalente al nodo di drain?

Avete una resistenza collegata tra drain e massa OK?

E poi avete questo generatore gi con MVGS che vi dipende dalla tensione sostanzialmente al nodo di gate. Va bene?

Allora prendiamo questo circuito, estrapoliamolo e studiamolo in una forma tra virgolette semplificata e poi applichiamo la formula che ci viene su quello che vediamo.

Quindi quello che voglio andare a studiare è una roba di questo genere.

Questo è il nodo di gate, questo è una resistenza, chiamiamola.

RG* qua avete la vostra cheegate drain che però sto mettendo come generatore di test OK, qui avete il generatore di corrente g con MVG che è questa tensione qua.

E qua avete RD* Ah sì tutto quello che avete tra il gate e massa RD* è tutto quello che avete tra il Train e massa perfetto OK.

Va bene, allora andiamo a vedere questo, lo mettiamo così qui, al solito, questi tre nodi sono ingucchiati tra di loro e quindi questa resistenza è come se andasse sostanzialmente in serie, giusto?

Quello che secondo me più cose mettiamo più è possibile che lui sì, esatto, no, no, per me è il coso proprio, è più scrivi.

Potrebbe essere, non lo sapremo mai.

Allora vediamo qua come lo possiamo fare questa e i conti. Sì, va anche lui con OneNote, ma vedi il Mac.

E allora? E allora questo?

E allora questo qua, questo qua no, facciamo così, la BT la prendiamo, la prendiamo alla tua opposto così quindi questo più e questa qua è la IT.

Ok allora.

Andiamo a vedere qui.

Dunque qui dobbiamo fare la BT e sistemata in questa maniera più e questo qua è meno, quindi questo qua sarebbe il nodo di grain.

Questo è il nodo di gate al nodo di gate avete la vostra rg* che è questa qua.

E poi avete questi due che sono collegati in questa maniera quindi qui avete la RD* e qua avete tra questo questa è come se fosse la vostra massa Eh bene che comunque va a comune tra questi due, quindi tra il nodo di drain.

E questa massa quindi in questa direzione, OK, avete il vostro g con MEV con g però attenzione, è V con g è la tensione tra questo punto e questo punto qua. OKE, questo la i con T.

Ci siete? Che cosa no, gli altri sono più o meno simili.

Ci siete? Va bene?

Allora legge di kirkoff delle tensioni a quest'unica mano. Questo è BT.

VT è uguale alla caduta sulla prima resistenza OK, più la caduta sulla seconda resistenza va bene.

La prima resistenza è attraversata dalla corrente con tequindiavete.it per RG* OK, più la corrente su questa seconda resistenza.

È la IT che sta venendo da qua più GMPG OK quindi avete RD* IT, più g con MPG mavgeesattamente.it per RG* quindivtdiventa. it RG* più ora mi spavento anche a spostarlo perché appena sposto qua piu. it per RD* che è la moltiplicazione di questidueokpiuunaltravolta.it G con m.

RD* RG* okay bene la resistenzaaquesto. aveteunqualcosaasinistradovecesolobtunqualcosaadestral'avetesolo.it.

Il trucco è questo, va bene, dividete tutto per ITE, ottenete automaticamente la vostra resistenza, quindi la resistenza che vede è la capacità gate drain, l'infinito è RG* quindi tutto quello che c'ho a un lato del condensatore giusto più tutto quello che ho dall'altro lato del condensatore.

Che è LRD* più GM per il prodotto delle due resistenze e questa è una formuletta che se vi imparate a memoria no, cioè me la dovete arrivare, però se vi imparate a memoria vi spiegate subito no? Quindi quando avete sì.

Quando vedete la vostra chigate dream che si trova a cavallo tra gate e drain, va bene quello che vede la chicate drain.

La regoletta è semplice, tutto quello che è collegato al gate verso massa, la resistenza che è collegato al drain verso massa più g con m resistenze al gate, resistenze al drain. Semplice, OK.

Benissimo quindi quello che avete collegato al gate da questo lato è il parallelo di tutte queste qua, OK RI parallelo R uno parallelo R due OK.

Quindi applicando questa formula avete RG* ERI parallelo ad R uno parallelo ad R due.

La resistenza RD* tutto quello che avete collegato al drain.

Andiamo a vedere da qua.

Quello che avete collegato al drain è il parallelo di queste 3RDRDRL.

Ok ora questa è circa RI questa è circa RD.

Parallela del RLE, di conseguenza la resistenza gate drain VNRI più RD parallela del RL più g con MRD parallela RL. Per R i OK e questo.

È il guadagno per il quale viene amplificato questo C che sì, questo si chiama anche effetto Miller Miller.

Miller, Miller Miller perché c'è un teorema che si chiama teorema di Miller, sì, quello là è il signor Miller che vi dice che se avete una ammettenza tra due nodi AEB.

Questa rete questo l'avete fatto in elettrotecnico, come il Gallo lo cante tre volte. Va beh, quest'affare scusate un'ammettenza facciamo una scatoletta va beh, poi sarà un condensatore quest'affare diventa Y per uno meno K da un lato.

E da questo lato invece diventa Y per 1-1 su K dove K è il guadagno o tra VB dove K è il guadagnotrav.be Vico a.

Va bene, sono ammettenze? Sì, sì, con le ammettenze viene più facile perché poi lo usiamo col condensatore, quindi il condensatore diventa proprio c OK, OSC eccetera.

E quindi questo è un modo per per diciamo se avete 1 1 condensatore, un oggetto collegato tra due nodi generici, avete una semplificazione circuitale.

Perché?

Vi permette di avere una rete equivalente con un elemento dello stesso tipo collegato tra il nodo AE massa e tra il nodo.be massa OK. Il problema qual è?

Dovete sapere il guadagno VBVA OK e questo guadagno deve essere costante.

Va bene?

Allora questo termine di Miller ha diversi limiti, ma funziona abbastanza bene nel darvi questa resistenza, quindi questo è OK.

Questa no, va bene. E quando vi dico no, no, esatto, va bene, chiaro? No, l'ha salvato, l'ha salvato, va bene.

Quindi questo OK, questo no, va bene.

Allora proviamo a fare una cosa.

Cerchiamo di applicare l'effetto Miller a questa c gate drain.

Questa c gate drain è collegata tra il nodogate e il nodo drain e io la posso riportare tra gate e massa e tra drain e massa a patto di conoscere il guadagno tra GED che sono i no, i nodi AEB il guadagno tra il nodo. de il nodo g io lo conosco, il guadagno K è il guadagno tra il nodo d.

Del nodo GE lo conosco perché già l'ho calcolato m meno g con M per RL parallelo ad RD era questo OK quindi questo Condensatore Seagate drain mi diventerà applicando Miller una roba di questo mi farà una rete che è questa qua R con i.

Qui c'ho R uno parallelo ad R due, qui avrò la miacg.se, qua ho la mia capacità c gate drain o K amplificate di uno meno K, cioè di uno più g con MRL parallelo ad RD.

OKE lo valuto solo da questo lato, allora è come se qui avessi oltre che CGS, va bene la CGS con questo condensatore qui quindi potrei trattarli anche se mi ricordo questo effetto Miller potrei trattare anche questo come un unico condensatore? E le cose vi tornano?

Perché se vedete la resistenza che vedeva CGS chi era era questo parallelo che sostanzialmente era RIE la resistenza che vede la CGD no qual era, e andate a vedere qui sotto, era RIRD più RL più g con MRDRL il tutto poi per RI va bene e quindi avete proprio qui il vostro effetto 1000 perché l'effetto?

L'esistivo era cigate drain OK RI che potete portare anzi RI lo portiamo fuori uno più g con MRD parallelo RL OK più RD parallelo RL su RI se trascurate questo.

Ritorna esattamente quello che avete quando prendete la CK drain, la portate per effetto Miller in ingresso e dite che la resistenza che vede questo nuovo condensatore è la stessa della CGS, cioè rgoin bene quindi potete vederla anche in questo modo.

Quindi da questa logia possiamo dire che la chigate drain.

Si riporta in ingresso, amplificata di questo fattore qua che è l'amplificazione di 1000 cosa?

Sì perché sto tenendo la costante di tempo. Scusate, questa qua è la costante di tempo tau della gate drain, quella che poi devo andare a utilizzare.

Nel calcolo della della mia FH OK diciamo Eh giusto per farvelo vedere allora voi potete fermare l'effetto Miller.

Io vi sto dicendo dando un'informazione in più che non ti chiederò mai all'esame perchè sarebbe sarebbe come uccidervi.

Ok, lo so, esatto, lo so benissimo, però no, mi interessa che lo sappiate.

Perché poi questo effetto Miller ricorrerà nei successivi corsi di elettronica e in automatico che fate?

Microelettronico con pennisi?

No, cosa? Cosa fa di nuovo lato software?

No, in automatica non c'è un elettronica.

Prima c'era, poi la chiamo dove vai cosa?

Va bene, ci siete? Ok? Domande da casa, tutto a posto.

Va bene, okay, ci vediamo domani.
