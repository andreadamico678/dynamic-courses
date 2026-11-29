# 31 Common Drain e Common Gate-it-IT

Allora ci sono dubbi sulla sulla lezione di ieri?

Cosa io ho finito che è SOS comune, SOS comune? Sì, con SOS comune abbiamo finito.

Avete tutti il necessario, va bene, per poter capire come, come funziona.

C'è poi qualche dettaglio, vediamo se riusciamo a fare qualche simulazione. Lo so.

Scrivi, scrivi piccolo, che c'è? No, no, scrivi, scrivi, scrivi piccolo, scrivi piccolo.

È come è come quel film dove uno faceva le parole crociate, cioè attraversa Torino, due lettere, sta presentando, lo scrivo piccolo, ci entro, va bene, andiamo.

Allora andiamo a vedere un'altro tipo di.

Amplificatore e quando dico amplificatore lo metto tra virgolette perché in realtà non amplificherà ed è il Train comune.

Il Train comune diciamo è una struttura che è fatta in questa maniera.

Qui si mette la attenzione, una tensione costante +1 tensione di segnale di ingresso.

Qui in teoria dovrebbe essere polarizzato da un generatore di corrente, OK, qua si preleva la sua uscita, quindi in questo nodo sarà ad una tensione V con o GRANDE +1 V con o piccola, e questo poi si va a mettere ad una tensione VDD OK, quindi questo è un generatore di corrente.

Possiamo chiamare i di bias.

OK, quindi voi avete il Train sostanzialmente di questa struttura che è in comune tra il vostro ingresso e l'uscita.

Va bene che la VDD diciamo potete prolungarla e ce l'avete qui.

E poi le due tensioni.

Diventano sostanzialmente questa è la tensione della porta d'ingresso e ricordiamoci poi che il PDDA piccolo segnale comunque va a Massa, quindi questo è il la V con IE la tensione tra questo nodo e massa o la tensionealbd. de questa diventa la tensione di uscita.

Quindi questo qua sarà il mio in e questa qua sarà la porta di uscita del mio out OK.

Quindi questo è un po' il significato dell'amplificatore a tre in comune.

Dobbiamo capire come realizzare questo tipo di struttura, sempre partendo dalla polarizzazione a quattro resistori.

Già sappiamo come poter dare l'ingresso al gate, dobbiamo capire come prelevarlo al source anziché al drain, ma il metodo sarà lo stesso, quindi quello di utilizzare dei condensatori disaccoppiamento EO di bypass.

E poi dobbiamo studiare a piccolo segnale questo circuito per capire.

Cosa sta facendo? Come funziona? OK, bene la rete di polarizzazione.

Abbiamo detto, partiamo sempre dalla rete di polarizzazione a quattro resistenze.

Quindi avremo una roba di questo genere dove questa qua sarà R2R1RD.

LRSE, quindi abbiamo le alimentazioni OK, applicare diciamo il segnale al gate vuol dire abbiamo già visto, anche nel caso del del del source comune, mettere una capacità c gate qui e poi applicare il segnale con.

In questa maniera il segnale sarà descritto tramite un'equivalente di theven in V con IRI. Ok, la mia uscita invece l'abbiamo qui.

Ok quindi al al terminale risorse e di conseguenza qui possiamo mettere un condensatore c con S applichiamo un carico.

Che sarà sempre presente RLE.

Questa sarà la mia intenzione di uscire OK.

Infine devo portare il nodo di drain a Massa, va bene per ottenere la configurazione da drain comune?

Allora questo potrei farlo con un condensatore C con d?

Diciamo verso massa, ma se lo metto verso PDD è sostanzialmente la stessa cosa, perché da un punto di vista il piccolo segnale quel nodo comunque si troverà sempre a Massa. Ok sì, lo connetto al PDD viene più comodo, ma addirittura osservo una cosa, il blocco RDC con D non entra assolutamente in gioco nel processamento del segnale. Ok quindi in realtà?

Quello che si fa più comunemente è direttamente rimuovere, cioè questa cicond ed RDI non ha influenza nella polarizzazione, perché la polarizzazione dipende da R1AR2E poi da RS. Se vi ricordate va bene.

La RD alla fine mi andava a sistemare questo nodo che ma se questo nodo mi resta PDDA me va benissimo.

Quindi in realtà quello che si fa è mettere direttamente il nodo di drain AVDP OK? Quindi questo qua è inutile, OK?

E di conseguenza il circuito che conviene.

Cominciamo allora.

Quindi qua avevamo RL, qua avevamo c con S, qui avevamo V di d, qua avevamo la c con d non influenza sì nella polarizzazione del piccolo segnale, quindi in realtà questo è un pezzo abbiamo detto inutile.

E quindi il mio circuito mi può diventare proprio perché non si muove a sinistra.

Vabbè forse lo scrivere qua a sinistra vediamo o K.

C con sr. se questo viene direttamente connesso alla tensione DDD OK, questo qua saranno R2R1E questo qua RI OK, quindi il circuito.

Il commond drain tipicamente viene realizzato.

In questa maniera va bene cioè connettendo direttamente il drain AVTT in polarizzazione.

La polarizzazione è comunque mantenuta e perfettamente stabile.

Va bene perché la stabilizzazione della polarizzazione dipende da r.se, non da RD.

Non devo prelevare alcun segnale.

Dal terminale di drain quindi posso tranquillamente connetterla a Massa e semplifico il circuito e ho un qualcosa che diciamo è tende più alla idealità di questo circuito qui va bene OK no scusate, qua manca CG, esatto.

Ok, da un punto di vista vabbè, la polarizzazione diciamo si fa da un punto di vista del piccolo segnale.

Devo studiare questo circuito al solito a centro banda e poi andare a trovare chi sono e da cosa sono date le due frequenze flfh poi insieme chiaramente alle resistenze di ingresso e resistenze di uscite va bene.

Qualche conto già l'abbiamo fatto.

Quindi sì, il guadagno.

Studiare al centro banda vuol dire studiare guadagno, resistenza di ingresso e di uscita. Ok, allora cominciamo con il valutare il guadagno.

Vuol dire prendere questo circuito, svilupparlo a piccolo segnale e porlo a centro banda, quindi porto circuitare i vari condensatori, in particolare la CGE, la C con S OK, quindi il circuito risultante.

Sarà una roba di questo tipo.

Voi partite qui con la vostra di con i qui avete la R con IE qui avete il solito parallelo tra R uno in parallelo ad R due, OK?

A questo punto qui avete il vostro nodo di gate che è questo qua e qui avete il generatore, questo sarà il nodo di drain G con m VGS, questo sarà il nodo di source e la vostra VGS si trova qui.

Attenzione che non è a Massa OK.

E poi qui sotto avete il parallelo tra RS ed RL, il source come prima.

Questa volta al source avete collegato il parallelo tre RS ed RL OK.

Ed è proprio al source che prendete l'uscita, quindi questa è la vostra VO va bene?

Il nodo di drain lo avete collegato a Massa e se vedete poi qui avreste anche una resistenza tra il drain e il source che è collegata tra il source e massa e quindi la potete mettere in parallelo a questo gruppo.

Ok, la resistenza interna è collegata tra drain e source, ma siccome il drain è a Massa, collegarla tra il source e massa e quindi vai in parallelo ad RS parallelo AR OK cosa? Sì, però diciamo era generatore.

La cosa a parte rispetto alle resistenze, va bene, sì, ci siete? OK, bene allora questo circuito lo devo sviluppare in al solito in due pezzi.

La prima cosa da fare è ricavare la tensione di gate. OKE, la tensione di gate è un partitore di tensione.

Poi partendo alla tensione di gate, cerco la V con o OK e la V con o è se vedete qui, data da questo generatore che sta buttando una corrente su questo, su questa resistenza, quindi né più né meno va bene.

Il punto qual è però che questa corrente che vado a buttare sulla resistenza dipende dal VGS, cioè dalla differenza tra l'ingresso VGO una componente dell'ingresso VGE la stessa tensione di uscita. Sì, questa cosa che abbiamo fatto. Eh sì.

E infatti l'abbiamo fatto in quella sì, sì, sì, certo, potete farlo. Sì, potete farlo dove e come io dicevo, lì ero andato in maniera un po' più lenta.

Ora che abbiamo capito come funziona, vado, mi mi permetto, ecco di andare un po' più veloce. Va bene?

OK, bene. Allora la tensione V con g.

Ok, è data dal partitore tra R uno parallelo R due diviso R con i più R uno parallelo ad R due per vicon IE. Questo qua, se ho fatto le cose bene, è circa uguale a vigon i se R uno parallelo ad R due è molto maggiore di R con i OK.

Uscire forse se mi sposto ogni tanto da casa ed ho lo schermo o K va bene, allora partiamo.

Supponiamo nota questa V con G OK, per me sarà.

Sostanzialmente il mio ingresso.

Cosa posso scrivere qua a questo nodo posso scrivere che la mia tensione V con o è data da g con M per RS parallelo RL parallelo RD per VGS ma VGS è VG meno VO OK?

Quindi ve lo scrivo qua, VGS è uguale AVG meno VO va bene e a questo punto io ho un'unica equazione con due variabili sole dove è VGE l'ingresso VE l'uscita devo prendere tutto quello che ho con VOE portarlo a sinistra e l'equazione tutto quello che ho con VGE portarlo ovviamente a destra e l'equazione OK.

E quindi quello che ottengo sarà da un lato VO parentesi quadra 1 e qui avete più g con m per questo gruppo di resistenze RSRL RD è uguale AVGG con m.

RS parallelo RL parallelo RD OK e quindi V con o su vabbè possiamo scrivere anche così su V con g sarà dato da g con Mrs parallelo RL parallelo ad RD fratto uno più.

G con Mrs parallelo RL parallelo R d okay, e se vogliamo vgonò su V con i, basta moltiplicare vconò su V con g per V con g su V con i.

Sì, o gli sostituisco quello sto facendo, diciamo il conto. Esatto. Bene, nel caso proprio di nessuna semplificazione, OK, e quindi questo qua sarà il G con Mrs parallelo RL parallelo RD uno più g con Mrs parallelo RL parallelo RD per.

R uno parallelo R due fratto R con i più R uno parallelo R due. Ok, questa è la l'equazione proprio esatta, va bene? Poi qui cosa avevamo trovato?

Abbiamo trovato che in realtà tutto questo blocco in rosso da circa uno.

Se ho fatto le cose bene, quindi sotto l'ipotesi di R uno parallel R due è molto maggiore di R con IE andiamo a vedere l'altro pezzo, quello che cerchiamo in blu che guadagno mi posso aspettare da questo affare sicuramente minore di uno OK cioè?

Quel blocco tra parentesi blu non è un guadagno, al massimo è un'attenuazione, OK, non raggiungerà mai il valore uno OK, al massimo ci tende, resterà sempre minorile.

Ok allora questo circuito a cosa vi può servire?

Questo circuito può servire a fare un inseguitore, un buffer di tensione?

È un po' quello che abbiamo visto con l'amplificatore operazionale, va bene?

Cioè quando prendete l'amplificatore operazionale e lo collegate in configurazione a buffer quello guadagna uno sì che altre caratteristiche dobbiamo avere però per è che questo circuito faccia e sia un buon buffer di tensione.

La resistenza in ingresso deve essere grande.

Nell'amplificatore operazionale ce l'avevamo questo perché era infinita e la resistenza in uscita deve essere piccola.

Nell'amplificatore operazionale, questo ce l'avevamo perché era zero. OK, qui non ho queste caratteristiche perfettamente ideali, perché il guadagno è quasi uno, diciamo tende a uno.

L'importante è che il prodotto gigon M per quel gruppo di resistenze sia molto maggiore di uno OK.

Quindi ma questo si fa facilmente tipicamente g con M per R è sempre un guadagno OK?

Quindi g con Mr è sempre un qualcosa molto maggiore di uno e quindi posso dire che tutto questo è circa qualcosa uno per uno che fa uno.

Va bene, e cosa stavo dicendo?

Quindi questo è quasi uno, la resistenza in ingresso devo capire chi è, devo vedere se è alta la resistenza in uscita, devo capire se è bassa va bene sotto quest'ipotesi, questo fa un discreto buffer di corrente.

Chiaramente l'amplificatore operazione magari è migliore o ha caratteristiche più ideali? Perché?

No, esiste, nel senso che lo lo riesco a fare.

Però un amplificatore operazionale magari a 20 transistor dentro. OK, qua ce n'è uno solo, un amplificatore operazionale.

Comunque avrà certamente limiti di banda maggiori rispetto a questo che è un circuito fatto con un amplificatore con un singolo transistore ed è velocissimo OK.

Ci siete? Esatto, va bene, quindi sacrifico delle caratteristiche di precisione, ma ho un circuito più veloce, va bene? OK, allora andiamo a vedere.

A questo punto, quindi il guadagno è circa uno.

Questa è la relazione esatta.

Andiamo a vedere qual è la resistenza di ingresso, quindi R in la resistenza di ingresso dove va valutata?

E abbiamo detto la resistenza di ingresso va valutata al di là della nostra RI, quindi va valutata sostanzialmente qui.

Questo sarà la mia R in, così come questa sarà la mia R out.

Ok e vi faccio notare che questi valori di resistenza sono dei valori che io già ho calcolato, OK, le riin esattamente R uno parallelo R due ed è la stessa resistenza d'ingresso che mi trovavo nel Sors comune perché il circuito la parte d'ingresso è la stessa.

Aspetta, no, quindi R in qui già qua aspettando OK.

Quindi qua posso immediatamente scrivere R in è uguale R uno parallelo R due e qua ci mettiamo vedi R in del sovs comune, OK?

È la stessa. Va bene la reut invece chi è?

Andiamo a vedere se l'abbiamo già calcolata allora questa reut è la resistenza che io vedo dal source.

Diciamo di un transtore ed è quello, no?

No, è la resistenza.

Io l'ho calcolata questa cosa ed è la resistenza che andava a valutare quando nella FL, quindi nel calcolo della frequenza di tagli inferiore valutavo la resistenza che vedeva la capacità C con S esattamente ci siete?

Ci siete da casa?

R out sarà RS parallelo ad uno su g con m ed è esattamente la R come l'abbiamo chiamata RS Zero giusto?

Quindi calcolo di FL.

Nel source comune, OK, qua potrei considerarlo, andrebbe in parallela, qua potrei considerarlo perché è semplice da considerare, non avendo il gruppo RDC con D questo RD piccolo va in parallelo RS, quindi avrei RDRD piccolo parallelo RS parallelo a uno su g con m OK.

Però anche in questo caso, in un transistore intrinsecamente il prodotto GMRD piccolo, che sono i due parametri del transistor, è una quantità molto maggiore di uno sicuramente, quindi nel parallelo vince uno su gigon m, sempre cui lo posso tranquillamente eliminare. Ok, ci siete su questo?

È il solito disaccoppiamento, se io devo applicare diciamo se io ho necessità. Esempio pratico, faccio un amplificatore.

Con un sors comune ah vabbè qua ed è questo OK e poi devo attaccare un carico ora se io attacco qui un carico in maniera tra virgolette diretta questo mi abbatte? Mi può abbattere il guadagno?

Perché il guadagno di questo amplificatore?

Dipende da G con m, quindi a con V OK EG con MRD parallelo ad RL allora dal carico purtroppo dipende dal ragno, quindi se il carico è piccolo il guadagno viene abbattuto.

Allora questo amplificatore gli va bene per amplificare ma richiede un carico grande OK.

Come faccio a attaccargli un carico piccolo a questo non lo posso attaccare?

Ma posso collegare questo a un common drain e attaccare qua il mio carico?

Ho attaccato il common source +1 common drain in cascata.

Perché rl è un carico piccolo.

E allora se rl l'avesse attaccato qui, questo guadagno di questo stadio sarebbe stato abbattuto. Ok, invece in questa situazione io non sto attaccando questo rl, sto attaccando l'erain di un common drain che è molto alta.

Questo non mi abbatte il guadagno, quindi qui continuo ad avere un alto guadagno.

Dopodiché da qui a qui vi va di inseguire OK, quindi riesco a trasferire comodamente su RL il mio guadagno del common source? Sì, sì, questa al primo corso di elettronica assumete.

La potete tranquillamente assumere.

Va bene, non ho capito RD piccolo ma non RD grande, non RL queste due rimangono qua non c'è RD piccolo.

Si no levavo RD piccolo.

Ma il generatore di corrente se fa se diventa una resistenza uno su g con MO il parallelo di tre resistenze e quindi le RD parallele RL le potevo levare come capita qua no la R aut ERS parallelo a uno su g con m.

Questo RS se è molto più grande di uno su g con m lo posso levare, ma attenzione, non è perché in se in parallelo a un generatore di corrente. OK, è perché in parallelo a un generatore di corrente che in quel momento e in quel punto sta sta sta facendo una resistenza.

Allora nel parallelo diventa una resistenza.

Nel parallelo tra due resistenze la resistenza grande muore.

Va bene, non è perché c'è un generatore di corrente, perché se un generatore di corrente è una in parallelo a una resistenza, il generatore di corrente deve restare.

La resistenza deve restare. Cioè, io posso lavorare e semplificare le resistenze, il groviglio di resistenze e eventualmente il generatore di corrente, ma fintanto che quello opera da generatore di corrente è separato dalle resistenze, non li posso mescolare. Ok, sì.

Sì Eh, allora qua dipende chiaramente questo questo circuito.

Richiede un g con m magari più grande. Ok, però ho una variabile in più, cioè ho un g con m del common Sors che mi posso andare a sistemare per fare un guadagno anche con una bassa dissipazione di corrente. Ok, questo secondo g con m invece richiede necessariamente una dissipazione di corrente. Bene, e in particolare questo circuito sta anche facendo da Stato in uscita, cioè mi fornirà corrente.

Perché?

Per sviluppare una tensione un certo swing? No, per sviluppare tensione devo buttare corrente. Se il carico è piccolo, devo buttare corrente. Ok, questo sta facendo, si chiama amplificatore in classe A, che è anzi stadio di uscita in classe a con i bipolari si fa una cosa del genere, si fa un po' meglio.

Tipicamente un amplificatore di supporto infatti, cioè lo stadio di amplificazione vero e proprio è sempre il SOS comune.

Poi ho anche queste altre configurazioni.

Questo cosa ci faccio con questo circuito?

Con questo circuito ci faccio un buffer, allora se ho necessità del buffer lo uso va bene.

È tipicamente un buffer, viene utilizzato per disaccoppiare le impedenze, cioè quando un qualcosa che mi guadagna ma il guadagno viene abbattuto se io gli devo collegare un impedenza piuttosto bassa e allora utilizzo un disaccoppiatore OK, nei Mos diciamo tipicamente non ho magari.

O un problema in meno rispetto al transittore bipolare?

Il Mos ha un gate dove io vedo sempre una resistenza infinita.

Il Transitore bipolare è molto simile al Mos come struttura e come modello a piccolo segnale, però al gate ha una resistenza finita a quello che si si chiama resistenza di base, perché il gate nel bipolare si chiama base.

Allora che succede se io voglio attaccare due common source in cascata?

Qui lo posso fare tranquillamente.

Prendo un common source e poi attacco un'altro common source.

Il primo common source vede la resistenza del *** il che è infinita, quindi il suo guadagno non viene abbattuto. Ok, ma se faccio la stessa cosa con i transitori bipolari questo non mi funziona bene perché vedo la resistenza alla base del secondo, che comunque non è grandissima. Ok, quindi un po' mi abbatto il guadagno.

Allora spesso utilizzo.

Un common source che si chiama common mitter, un common collector che è l'equivalente del common drain e poi un'altro commone meter cioè metto questo common drain in mezzo a due common source un po' questa è la esatto però proprio per fare da buffer per disaccoppiare poi dipende dai casi.

Io qui ovviamente poi vi ho fatto un circuito che ha degli elementi ridondanti perché in realtà?

Sto facendo anche un accoppiamento di questa uscita con questo blocco e li sto accoppiando con un condensatore di bypass, scusate, con un condensatore di disaccoppiamento che è questo qui in realtà io potrei direttamente prendere questo nodo e collegarlo qua e semplificare sostanzialmente il mio circuito.

OK, chiaramente devo andare a quel punto a calcolare il punto di lavoro.

Il punto di lavoro mi dipenderà dalla combinazione dei due. Va bene.

Quindi questo attenzione è uno schema di principio che in un primo corso di elettronica va bene, giusto per capire il concetto, però può tranquillamente essere semplificato, quindi la struttura mi diventa parecchio compatta. Sì.

Esatto, ho due ho due circuiti di polarizzazione.

Sì, devo capire esattamente come interagiscono.

Cioè il circuito diciamo finale sarebbe poi una cosa.

Di questo genere qui magari entro entro in questa maniera, questo lo faccio così e qua ho il mio common source e dopodiché qua metto il common drain. Questa rl.

Cioè la topologia sarebbe una cosa di questo genere? Sì, se scusi, un circuito del genere si dovrebbe utilizzare.

Nettamente mettiamo che io ho diciamo per amplificare lì LRD magari è di decine di chilohm. Ok, le impedenze sono 600 ohm, bene quelle delle delle cuffiette, se gli attacco 600 ohm lì a quel nodo da 10 chilohm passa a 600 ohm ammazza il guadagno, OK?

Quindi sicuramente un circuito di questo genere può essere può essere utile, OK.

Va bene. Domande.

Quindi questo qua sarebbe common source più common? Gray, OK, professore, sì.

Io le volevo chiedere come noi come mai abbiamo.

Poi noi noi colleghiamo il drain comune, assos comune e questo qua l'abbiamo spiegato il motivo?

Ma non ho capito come mai mettiamo anche la RL quella in rosso lì e non solamente alla fine del drain comune. No no no, questi rosso non l'ho messa cioè e se mettessi la RL qua mi abbatterebbe il guadagno, infatti li avevo disegnati in rosso ah ok, cioè se la mettessi OK va bene OK grazie non va collegata lì la RLA questo punto va collegata qua.

Ok sì sì, infatti per questo era qualcosa diciamo qui dovrei avere la RL ma che in realtà sto andando a spostare qui. Ok, OK, Perfetto, grazie, chiaro, va bene, OK, bene, a questo punto di questo circuito dobbiamo andare a vedere come si comporta la banda. Va bene, quindi calcolo del FL.

OKE, quindi prendiamo vediamo se riusciamo fare no?

Alè, andiamo adesso lo incolla, dunque andiamo a vedere a lavorare sulla CGO KE allora lavorando sulla CG io quello che devo andare a vedere è generatore di test.

Messo qua esattamente quindi corrente i con t da questo lato ho la mia R con IE da questo lato ho R uno parallela di R due no.

Quindi quando andate a mettere la vostra CG qua da questo dovete andare a vedere cosa avete da questo lato e cosa avete da questo lato, OK?

Tutto il resto del circuito è praticamente inutile, non va assolutamente di influire la vostra, diciamo il vostro circuito.

Quindi la resistenza che vede la mia CGRG0A questo punto diventa RI più R uno parallelo ad R due.

OK perché questi due è come se fossero collegati in serie.

Va bene, in più più doveititiv. tv di test e la i di test, la corrente di test.

Va bene cosa? Sì, chiaramente qua nel il resto del circuito non influisce assolutamente. Esatto, avete sempre il gate, non vi interessa?

Va bene. E poi avete la ci con S.

Ci con S come è collegata?

Ci con S è collegata in questa maniera, da un lato ARL e dall'altro lato già l'abbiamo calcolato ERS parallela uno su gi con m esatto.

E queste due vanno in serie perché il vostro circuito sarà una cosa di questo genere.

Quindi da questo lato avete RS in parallelo ad uno su g con ME, da questo lato avete la vostra RL.

Queste due vanno in serie? No, quello effetto 1000 no, no, no, è proprio cioè.

Io sto andando a valutare chicons è collegato da questo lato.

Avete RLE quello che vedete da questo lato? Quello che vedete a destra è RL.

Quello che vedete a sinistra già l'ho calcolato R out o K, cioè i conti che abbiamo fatto per ricavare altre cose quelli li dobbiamo conoscere perché sono abbastanza ricorrenti.

Okay, quindi la mia RS RS zero diventa RL più.

RS in parallelo con uno su g con m okay, ci siete? Okay. Di conseguenza, la FL.

Anzi, uno su duepgrecoflmidiventaunofrattoc. gr i più R uno no parallelo R due +1 fratto c con SRERL più RS parallelo ad uno su g con m.

Ok, ci siete? Va bene, andiamo a vedere adesso LFH. Ok, allora per LFH riprendiamo questo modello, lo sviluppiamo, lo ridisegnamo a piccolo segnale e andiamo a mettere i vari condensatori.

No, forse non no.

Abbiamo abbiamo calcolato i vari pezzi.

Vabbè, è uno fratto la sommatoria di varietà.

Allora per il calcolo di FH il circuito diventa una roba di questo genere.

Dunque questa qua sarà R uno.

Parallelo due e qua siete al vostro gate, poi dal gate avete una chi gate drain il drain attenzione a Massa e quindi qui avete la vostra chi gate Train OK.

E poi avete una c gate source che è collegata tra il gate e il source che è il terminale di uscita.

Così poi qui avete il vostro generatore di corrente G con m GS.

Bene questo è il vostro terminale hydrani che ammassa.

Chi diren balc non fa gioco perché è collegata tra massa e massa CDB tra massa e massa OKE chisor spalk invece ve la trovate qua e qui contestualmente avete il vostro contributo resistivo.

Chiamiamolo RS* dove con RS* possiamo scrivere RS parallelo RL parallelo R DE questa è la vostra VO OK.

Gate drain sarebbe la capacità che è connessa tra tra il gate qui e il drain qua, quindi andrebbe tra questo nodo e questo nodo e quindi tra questo nodo e massa la prende e la giro OK, la cgs resta qua, non ho esatto dove mettere la cdrain balk sarebbe tra drain e massa e la chisors, cioè quattro sono e la chisors parte va bene?

Il Balk no, è connesso no, potete connettetelo al massa.

Allora se il balc è connesso al source, voi avreste la c source balk sarebbe zero perché è collegata tra i due terminali che sono equivalenti OK, e la C tre in balk sarebbe connessa tra source e massa.

Quindi avete sempre una situazione di questo genere.

Il GMB sì, allora quello è un generatore che è trascurabile, nel senso comunque g con MB è tipicamente il 20% di g con m OK, esatto.

Quindi in prima analisi non me lo considero.

Mi altera, mi altera addirittura anche il guadagno se avessi effetto body che il guadagno non diventerebbe più allora se quel g con MRRR star S che poi il blocco di resistenze che va a moltiplicare se quello fosse molto maggiore di uno e in realtà io avrei un guadagno finale che è GM diviso, GM più GMB.

Si può trovare che una cosa di questo genere?

Quindi se il GMP è un 20% in g con m non c'ho un guadagno unitario ma riesco ad arrivare a 0 8.

Tipicamente però non influenza molto.

Se tenete conto noi lavoriamo poi spesso in decibel con i guadagni OK, un guadagno tra uno e 0 8 non sono manco tre tipi di differenza.

CGT, perché connessa è la capacità connessa tra gate e drain. Dov'è il drain?

Ha massimo, l'ho preso e l'ho girato. Sì, OK, solito lavoro a questo punto sì, esattamente.

Valutare li devo calcolare sempre a centro bande? No, perché sto facendo l'analisi delle resistenze equivalenti che vedono quelle capacità.

Quindi quando analizzo una resistenza equivalenti i generatori vanno spenti. Ok, va bene, allora CGDCGD vede.

Che avevamo scritto qua qua dovrebbe essere a posto, OK? Era qua, c'era solo gate, mi pare. Ok allora.

Andiamo a vedere cosa vede CGDCGD vede questo?

Vede RI che è collegato verso massa vede R uno parallelo ad R due anche questo collegato verso massa e al posto di CGD devo mettere il mio generatore di test e andare a vedere cosa legge la corrente di test. OK, da questo lato ho infinito.

Perché la CGS è un circuito aperto, questa volta va bene, OK quindi la resistenza CD di infinito in questa situazione sarà R uno parallelo R due parallelo ad RI verosimilmente.

RI cosa sia CGS che c sì, ma CGS comunque quella là che è va bene, infatti io vi insegno un metodo mica OK.

Bene l'altra resistenza è chisurs Bank la scusate sì, la resistenza che devo vedere è quello che vedo dalla Chisurce Bank e allora dalla Chisur Spalk e anche in questa situazione io mi trovo ad avere qui una RS* questo sarà il generatore con M.

VGS qua ho la mia g che è connessa con R uno parallelo ad R due e qui ho la mia R con i messa in questa maniera, quindi la V con g è esattamente a zero e qua c'ho la V so la V di test E questa sarà la mia.

Di test OK Eh, ma questo circuito è è quello che ho visto già l'altra volta no è esattamente lo stesso al solito sto andando a vedere OA ricercare la resistenza che vedo dal dal source no di questo circuito qui allora verso il basso vedo queste RS* cambia leggermente no nel senso che.

Quando ho valutato LR aut adesso non avevo la RL, anche la RL, ma il circuito è sempre lo stesso verso l'alto. Però vedo uno su g con m.

Ricordatevi come l'avevo analizzato questo circuito. Il gate è a Massa, questo diventa meno g con MV con S.

Ok che è uguale a meno g con MV con t giusto giro il generatore, levo il segno meno e quella diventa una resistenza perché la il gate è a zero. Ok, è sempre lì.

Cioè come vedete molte analisi si ripetono.

Quindi se uno impara il metodo e capisce il metodo.

Poi diventa veloce nell'analizzare questi circuiti qui OK, quindi quello che vedo da qui potete anche vederli in maniera abbastanza veloce.

Devo valutare la resistenza che vedo da qua.

OK allora è quello che ho verso il basso che è RS* in parallelo con quello che vedete verso l'alto che è uno su gi con MOK.

Quindi potete scrivere che R cos'è Sors balk infinito è uguale ad uno su g con m in parallelo ad RS* e resto* è il parallelo io.

Ma questo si può vedere anche se uno diventa bravo se li vede anche da qua, no?

Cioè prendi questo circuito, ci va? Beh, ciso è collegata tra questi due terminali e quindi tra questo terminale è massa OKE allora devo andare a vedere RS.

Quindi cioè quello che ho a sinistra sarà RS in parallelo a quello che ho verso l'alto che è uno su g con m con la RD in parallelo a quello che ho verso destra che è RL.

Ricordatevi che da un source se RD è infinita dal source vedete sempre uno su g con m l'abbiamo valutato, cioè quello è netto, OK?

Sì, ma RD in parallelo con uno su gi con m viene ammazzato comunque, quindi voi potete tranquillamente approssimare e dire OK dal sorso io vedo uno su gi con m, intanto lo buttate lì.

Ok, poi il calcolo più raffinato ve lo potete fare, ma già sapete dove andare a parare.

Ok, va bene. Infine ci rimane la CGS.

Allora per il calcolo della CGS quindi cosa devo fare?

Ho una situazione di questo genere, questo è il mio generatore V con T.

Qua ho un groviglio di resistenze che è RI parallelo R uno parallelo ad R due.

Questo sarà il gate questo.

A questo sarà il source qui oggi con M VGS che in questo caso coincide proprio con gi con MVT e qui avete il vostro RS staff.

Okay, e quello che devo andare a vedere è questa corrente qui.

No.

Allora qui avete questa tensione che cade su questo gruppo e resistenze questa la possiamo chiamare diciamo così RI* OK, qui avete quest'altra tensione che cade su questa resistenza e qua avete la tensione ai BT.

Bene, quindi cosa?

Perché sto assumendo che la corrente scende così bene? Sì sì sì, io sto mettendo intanto delle frecce indicando i versi ok, come mi può convenire?

Allora vado a scrivere la caduta su RI OK, quindi qua possiamo scrivere che la VRI* presa con questo verso.

È uguale AVT più la caduta su VRS* OK, cioè sto scrivendo questa attenzione è uguale alla somma di queste due.

Va bene allora?

Questatensionee.it per RI* cosa?

Questa corrente c'è no la tensione.

Allora la tensione capi di un generatore di corrente può essere qualunque cosa.

Va bene.

Quindi questa tensione c'è ma dipende dalla stessa della resistenza.

OK perché sono in parallelo.

Va bene, ora io non posso calcolare però la tensione, hai capito un generatore di corrente mettendo nella maglia il generatore di corrente, perché quella dipende dal resto del circuito.

Quindi il percorso lo devo fare attraverso una resistenza dove c'ho la corrente ed è qualcosa di Noto.

Va bene e il trucco è cercare di scrivere qualcosa che sia funzione solo di VTED con TE.

Allora questa equazione se io lo sostituisco i termini cosa ho V con R?

Sarà funzione della resistenza che conosco e della corrente con T OK V con TEV con TE.

Quindi mi va bene la V con RSV con RS sarà funzione della resistenza RS* OK e della corrente che ci va qual è questa corrente? Una è la i con TE, l'altra è questo g con MV con T quindi anche questa sarà funzione di con TEV con T.

In quest'unica equazione che scriverò appaiono solo i termini, i conti e i conti con incognite.

Porto tutto il biconti da un lato, tutti i conti da un lato divide.

Trovo la resistenza OK va bene, allora VRIVRI, ma dovrei fare un corso l'elettrotecnica semplice.

Allora pare una cosa pazzesca, però se uno poi alla fine sa dove andare a parare o comunque riesce va bene, i microfoni sono accesi.

Va bene allora questo è i con T per RI* e questo è uguale a i con t più qui avete RS* e devo calcolare questa corrente qua.

Va bene, questa corrente la trovo dalla legge di kirko in questo modo.

Ok, questa è una corrente uscente ed è data da quella entrante meno quello uscente che i conti i conti.

Attenzione a questo verso qui. Ok, quindi sarà g con MV con t meno i conti.

Ok vabbè a questo punto avete i conti RI* poi questo RS più RS. * I con T ed è questo portato dall'altro lato è uguale AV con t uno più g con MS* ci siete?

Va bene chi è la mia resistenza che vado a vedere?

La resistenza equivalente che è la RGS infinito è RI* più RS* diviso uno più g con Mrs* okay.

Sì, OK, mi convince, va bene.

Quindi anche in questa situazione quello che ho a sinistra più quello che ho a destra della capacità diviso uno più gi con m quello che ho a destra OK.

Va bene a questo punto sì, no, è un'altra, diciamo un'altra formuletta.

E anche nel senso, OK, un'altra formuletta ieri era diversa, Eh, va bene magnifico.

Allora a questo punto la mia FH.

Due p greco FH mi diventa uno fratto e qua avete tutti i vari pezzi quindi CGS per RI più RS** uno più GMRS* più poi c'era cisor balk.

Per RS parallelo uno RS* parallelo uno su GM più c Rain balk per RIC scusate gate drain sì va bene.

Sì, vabbè RI parallelo quella, ma insomma vive sopravvive RI per okay sì, se volete qua ci possiamo mettere gli* no, perchè era esattamente quello sì qua okay?

Va bene. Domande. Va bene. Pausa.

Quanto dovrebbe essere?

Allora andiamo a vedere adesso l'ultimo circuito amplificatore che è il common gate.

Allora per fare un common gate ormai abbiamo capito, si parte sempre dalla rete a. 4 resistenze è una cosa di questo genere e essendo common gate, il gate deve essere un terminale a comune tra la porta d'ingresso e la porta di uscita, no?

Quindi sarà questo che dovrà andare a Massa da un punto di vista del piccolo segnale quindi?

Non ho preso tempo non sincronizzare allora.

Quindi sarà il gate che deve collegare qui, quindi qui avrò la mia capacità CG che è connessa a questo nodo Comune di massa.

OKE questo mi manterrà.

Oltre la frequenza FL che dobbiamo andare a calcolare, il gate fisso ha un potenziale di masquindirduerunoquestosarar.de, questo sarà R con S l'ingresso viene piazzato al source, quindi possiamo esatto metterlo in questa maniera.

E l'uscita viene prelevata qui, sempre ovviamente con un condensatore che ho dimenticato. Ecco, questo non l'ho preso.

É tipo Matrix, vede le cose prima che accadono? No, quello non è Matrix. Chi era?

C con DR no questo RLRLE che diavolo madoo?

No, è per scrivere cretinato. No.

Io faccio i grafici con New plot e quindi uso Atom per scrivere New plot. No, ormai sì.

CS, Vabbè questo lo possiamo.

V con IRI vediamo.

Oh finalmente è fissato dicono OK, va bene, quindi questo è il mio circuito, quindi questo qua sarà l'ingresso. Input, OK.

Questa sarà l'uscita au au. Va bene, OK, dobbiamo andare a capire come funziona questo circuito.

Ora in realtà se vedete questo circuito all'ingresso ha un'impedenza bassa.

Perché ha un'impedenza bassa?

Perché sto applicando l'ingresso al terminale risorse e di inferenza al terminale di source.

Già abbiamo visto che è uno su gi con m, uno su gi con M, allora questo non sarà.

Noi lo studiamo così, ma non sarà il modo migliore per pilotare questo circuito.

Cioè non è con un generatore di tensione che ha un'impedenza bassa che vada a pilotare questo circuito, OK.

Ma questo viene pilotato meglio con un generatore di corrente con altre impedenze. OK, perché il modo naturale per, diciamo, pilotare questo tipo di circuito?

Ed è esattamente un circuito che fa un lavoro duale rispetto al common source.

Il common source è un buffer di tensione.

Questo vedremo che è un buffer di corrente.

Il common source aveva un guadagno di tensione unitario.

Questo è un guadagno di corrente unitario.

Il common source aveva un un'alta imperenza di ingresso e una bassa imperenza di uscita.

Questo al contrario ha una bassa imperenza di ingresso e una alta di uscita OK.

Allora l'amplifica come amplificazione di tensione amplifica attenzione, non amplifica corrente però lo pilotto meglio in corrente. Ok, ora lo pilota in tensione, giusto per capire più o meno come funziona, però andrebbe pilotata meglio in corrente intanto lo studiamo intenzione, vediamo dove arriviamo.

Ok, in questo circuito comunque per studiarlo conviene semplificarlo all'osso, quindi da ora in poi la mia R con d sarà infinita. Ok?

Quindi proprio assunzione RD infinita quella piccolina? Certo no, quella è una resistenza discreta, metto io, quindi quella c'è e viene mantenuta.

Allora andiamo a cercare piccolo segnale, quindi modello di piccolo segnale.

Queste due sono resistenze R due R uno.

Quindi un piccolo segnale.

Io ho un circuito che fa in questa maniera, anzi no. Allora questo è g con m.

VGS OK lo disegnavo così.

Questo quindi è il source.

Questo è il drain.

Al drain avete collegato la resistenza RD che va in parallela ad RLE, ne avete l'uscita OK, quindi disegnamola così.

Va bene al source, avete qua la resistenza RS e poi avete la vostra R con i EV.

Con i va bene e il gate è a Massa.

Ok quindi il terminale di Gate Piazzatelo dove diavolo volete.

E qui, ma questo vuol dire che VGS è uguale a meno V con S allora questo circuito è del tutto equivalente a scrivere quest'affare come GMV con SE girare questa freccia.

Ok, invece di visto che questo termine è meno g con MEV con S esatto, giro la freccia e lo pilota da GMPS.

Esatto, va bene quindi il circuito che vado a studiare.

Questo S con vkona S questa definizione qua, questo g con m vkona S RD RL vkono va bene.

EPS perché la questa qua è la tensione di loro.

In che senso vkon S è la è la tensione al nodo, dicono S quindi la tensione tra questo nodo e massa, quella che cade. Capi DRS, OK, ci siete? Oh, vi faccio notare che da un punto di vista della tensione.

L'icon S quando avete un blocco di questo genere già l'abbiamo visto, questa è una resistenza pari a uno su gicon m, cioè quello che vedete da questo. in poi per il vostro circuito è uno su gicon m no.

Perchevivonos. no Bo la la tensione tutto questo blocco quello. Certo.

Allora una volta che voi levate la resistenza RDOK tutto questo blocco è irrilevante.

Va bene il blocco RDRL va bene una volta che levate la resistenza R con DOK.

Qui o avete massa o avete RD in parallelr LAG con MV con S non gliene frega niente.

Questo è un generatore di corrente che è pilotato esclusivamente da questa tensione OK.

Quindi la corrente che scorre su questo ramo dipende esclusivamente da questa porzione del circuito e non da quella che ho verso valle, OK.

Sì, RD piccolo era la resistenza che sarebbe andata in parallelo qua, cioè l'r D piccolo sarebbe stata qui OK tra drain e source questo se la levo mi semplifico drasticamente il problema no perché di fatto disaccoppio il nodo AS dal nodo di uscita OK che diventano indipendenti.

E allora da lì dal terminale di su.

Quindi da dove ho fatto quel taglio rosso?

Demo, la resistenza equivalente è pari a uno su g con m.

È esattamente quella resistenza che verrà dal nodo di source, né più né meno. Ok, sì, OK, bene, allora a me cosa interessa?

A me interessa valutare questa corrente, che è la corrente di source.

Sì, allora se io calcolo questa corrente edisource o direttamente questa corrente perché sono uguali questa Edi di di drain che è uguale a edisource e una volta che ho quella corrente trovo facilmente e dico no perché quella corrente che vado a buttare su quel parallelo giusto?

Ci siete benissimo.

Come faccio a trovare quella corrente risorse ci metto uno su gigon ME mi faccio un partitore esatto però invece di utilizzare il generatore pilotato, visto che da qua vedo 1 1 su gigon m, questo circuito mi diventa i.

R con i qui avete RS, qui avete la resistenza equivalente che vado a vedere uno su g con ME quello che devo valutare è queste icon S, quindi il mio circuito si riduce a calcolare queste icon S.

Ok, ora qua avete la combinazione di un partitore di corrente e di un partitore di tensione, perché avete un partitore di tensione? Sì, va bene.

Comunque avete una residenza in serie con due in in parallelo.

A voi interessa le icon S che va poi su una del del parallelo.

Capite bene che se invece di iconie ed RI.

Cioè un'equivalente in Evelyn.

Mettete un'equivalente in orton che semplificate drasticamente il problema perché avete proprio un unico partitore di corrente. Per questo vi dico, va pilotato in maniera naturale e incorrente e non solo.

Siccome uno su g con m risulterebbe a questo punto la resistenza minore e di fatto la corrente i con S se ne va la corrente che producete dal vostro generatore iniziali.

È assorbita quasi tutta verso uno su g con m.

Perché se ne va verso il percorso a resistenza minima. Esatto, OK signora, Andiamo a vedere cosa cosa viene fuori da qua.

Allora da qui voi avete io posso calcolare questa V con SEV con S?

È il partitore di tensione tra.

Questo parallelo è l'r i, quindi avete RS in parallelo ad uno su g con m diviso RI più RS in parallelo ad uno su g con m lo vedete per V con i OK se RS.

Come dovrebbe essere, è molto più grande di uno su g con m.

Chi sopravvive qua è uno su g con m, e quindi qui avete uno su g con m diviso RI, +1 su g con MV con IO, come conviene scriverla, è uno, dunque un supplicando tutto per g con m lo avete V con i.

Fratto uno più g con Mr con i si, quindi quando faccio questa approssimazione RS molto maggiore di uno su GM e questo vi fa capire anche perché non conviene pilotarli in tensione.

Perché qua state perdendo tensione se RI è grande, no?

Comunque questo è una sorta di attenuazione.

Ok vabbè però questo è e questo intanto ci teniamo.

Una volta che avete la vostra V con S OK, potete ricavare la vostra icon S.

Come G con S fratto uno su g con m, cioè g con MG con S OK, e quindi questo qua mi diventa g con m.

Fratto uno più g con MRI per V con i okay, sì, se avessimo fatto con un'equivalente in orton io avrei avuto.

Una roba di questo genere, questa magari era i di Norton R di Norton R con S e uno su g con ME.

Io devo valutare la icon S qua OK, quindi pilotaggio, pilotaggio.

Con generatore corrente OK, che è questo va bene equivalente in Norton.

Allora questo diventa il partitore di corrente. Partito ricorrente.

A questo punto i con S regola del partito ricorrente e qui è facile perché RN parallele RS.

OKE poi avete uno su g con m più RN parallelo RS per la i di Norton questo lo posso scrivere come g con MRN parallelo RS diviso uno più g con MRN parallelo.

RS per la i di Norton e se vedete questo, questo guadagno è molto simile come forma è un g con Mr diviso uno più g con Mr è molto simile al guadagno del Sors comune è un qualcosa minore di uno che tende a uno che a patto di avere il prodotto g con M per R molto grande.

Quindi questo vuol dire che se lo pilotate in corrente tutta la corrente che di fatto stare dando entra al SOS.

Ecco perché conviene pilotarli in corrente ed ecco perché è un buffer di corrente o K quindi questo qua è praticamente la mia corrente in o va bene?

Torniamo qui.

Allora una volta che ho la mia icon S quindi ho questa equazione, o se volete quest'equazione qua poi va vanno benissimo entrambe.

Posso facilmente ricavare la mia V con OKE, allora la mia V con OA.

Questo punto sarà data da icon SRD parallelo ad RL.

E quindi questo mi diventa g con m ISO uno più g con MRIRD parallelo ad RL OK per V.

Sì, questa era per V con i okay, esatto, va bene.

Ovviamente se pilotate in corrente il resta avete un rapporto di tra una tensione e una corrente, quindi la basta sostituire la icon S lei di Norton e ottenete direttamente 1 1 rapporto di trans resistenza OK.

Ci siete? Va bene.

Quindi questo diciamo è il il guadagno.

Perché vi dicevo, lo piloto in corrente, come faccio a pilotarlo in corrente?

Esempio banale, questo proprio vi do.

Io ho un accenno, però il common gate è una roba.

Alla fine di questo genere no.

E qua devo andare a mettere il mio ingresso, OK.

Chi è un buon generatore di corrente?

Un buon generatore di corrente è il common source, perché il common source entra tensione tra gate e source e produce 1GMVGS.

Allora posso mettergli questo, questo come lo polarizzo, lo posso polarizzare così in modo da sistemare la corrente.

E poi lo rendo come un sorso con questo capacito di bypass.

Questo me lo sistemo così qui deve entrare col mio segnale e qui a questo punto, ecco.

Esatto, e questo si chiama amplificatore Cascode aspetta amplificatore Cascode Cascode sì.

Va beh, così questo diciamo è un accenno, giusto per farvi vedere che poi alla fine questi circuiti li possiamo anche anche unire o mischiare, no?

Abbiamo visto voglio fare un amplificatore ma devo pilotare un basso carico in uscita.

OK allora common source più common Rain.

Questo è direttamente un common source +1 Common Gates, va bene?

Il vantaggio di questo amplificatore, ve lo butto lì, è quello che ha una maggiore banda, una banda più ampia.

Vi ricordate qual era il limite di banda dell'Amplificatore common source?

Forse non non non era stato accennato in maniera molto forte, però avevate una capacità che gate drame che veniva amplificata per effetto Miller OK e questa capacità diventava un forte limite di banda di quell'amplificatore OK perché l'effetto Miller era g con m.

Per la resistenza che vedeva che vedevo al drain del commonsourcequindir.de, siccome il g con MRD era proprio il guadagno che volevo fare, se volevo guadagnare contemporaneamente l'invitavo in banda OK.

In questa situazione invece la chigate drain che può essere amplificata per effetto Miller dove si trova?

Si trova qua OK?

E quindi lei verrebbe riportata in ingresso e mi dà il limite in frequenza al nodo di ingresso a questo nodo OK, amplificata di gigon M del transistore di sotto per la resistenza che vede al drain.

Ma la resistenza che viene al drain è la resistenza di source del del del common gate di sopra che è uno su g con m, quindi la sua amplificazione è g con m del transistoria di sotto per uno su g con ME il transistoria di sopra, e queste sono uguali fa circa -1.

OK allora il mio famoso fattore K?

Per il quale devo amplificare l'effetto Miller non è più g con Mr, cioè il guadagno dell'Amplificatore e uno va bene.

Questo fa sì che la CK drain venga amplificata in maniera molto irrisoria per l'effetto Miller e fa sì che la banda di questo circuito diventa molto più alta.

Va bene?

Un accenno diciamo, non è è sì no, è fuori è fuori no l'effetto 1000 ve lo posso chiedere, però diciamo questo tra virgolette, è fuori programma, mi fa vedere come effettivamente combiando i circuiti?

Posso ottenere qualche qualcos'altro?

Va bene elettronica.

Sì, sì va bene, dai, questo questo ve lo chiedo, va questo ve lo chiedo, va bene, OK, questo sì, poi va bene.

Ora andiamo a vedere a questo punto la il calcolo del FLE del FH. Ok, allora fl, allora giovedì Non lo so.

Che dipende.

C'ho un appuntamento lunedì alle 9 alle 09:30 se mi sbrigo e io lo saprò là, perché lo sapere quando entrino in un ospedale non è che si sa che succede al Garibaldi? Sì, nuovo, però c'ho.

Però c'ho l'appuntamento. Se ti affacci, ci salutiamo.

Mi dà allora io, io, io sì, io ho un appuntamento, però siamo a Catania, va bene.

Voglio dire, male che vada ora stiamo finendo, quindi la la parte teorica l'abbiamo compiuta, quindi giovedì possiamo rilassarci con Spice o eventualmente la spostiamo a lunedì, ma la facciamo online a questo punto così evitiamo che nella settimana di.

Esatto. E quindi facciamo là dai da casa, facciamo, facciamo l'aperitivo. Va bene?

Allora andiamo a vedere calcolo di FL.

Quindi per il calcolo di FL io devo andare a riprendere il mio circuito originale, quindi riprendiamo questo. Ah.

Ah, già era in RAOK, giusto? Bravo allora.

E pelle, lo buttiamo giù, vediamo.

R in allora, R in è quello che vedo da qui.

E quello che vedo qui.

Io già l'ho calcolato diverse volte e resta verso il basso, uno si gigono m verso l'alto e vanno in parallelo. Ok, ci siete.

Quindi basta fare quello che vedo qua e quello che vedo verso il basso in parallelo a quello che vedo verso l'alto.

Va bene. E da qui?

La REN taglio qua e quello che vedo da questo lato.

Chiaramente il C con S va a cortocircuitare OK, quindi verso il basso RSE va in parallelo a quello che vedo, un SOS.

Quello che vedo un source l'ho fatto 200. 000 volte uno su GPM esatto perfetto R out R out fatemelo disegnare qua è quello che vedo da qui.

E quello che vedo qui è quello che vedo verso l'alto in parallelo con quello che vedo verso il basso, OK, quindi R out sarà RD in parallelo a cosa?

Cosa vedo verso il basso?

Dal drain se io spengo il generatore V con i vedo l'uscita di un generatore di corrente che è spento, quindi vedo vedo infinito. Ok, andate a vedere questo circuito qua questo OK, la vostra R out la state valutando?

Ok, ed è RD in parallelo con quello che vedo da questo generatore.

Ma questo generatore è pilotato AV con S se questo è cortocircuitato, questo è questo è spento e quindi è infinito dal drain.

Vedete sempre infinito se er. de zero se RD è infinito.

Esatto okay ci siete quindi R out sarà RD parallelo a infinito quindi RD, quindi già qua abbiamo un paio di regolette dal source.

Uno su g con m dal Train infinito.

E tutto questo se RD è infinito, professore, sì, può ripetere un secondo perché fa più infinito al Train dal Train sì, aspetti un secondo che qua.

Scrivo questo OK, se leirivedequestocircuitogiustodevecalcolarel'ruttagliandoquivabeneequindiquestaquasarar.de in parallelo deve mettere quello che vedo da questo lato OK, qui dove sto mettendo la freccia, giusto?

Allora quando valuta questa resistenza cosa deve fare?

Deve cortocircuitare tutti i generatori indipendenti e mettere un generatore di test. Va bene, però si vede subito che se lei cortocircuita questa V con IV con S zero, giusto? Sì, sì, certo, g con MV con S cos'è zero?

Quindi qua zero corrente.

Un generatore di corrente è un circuito aperto e quindi infinito. Va bene, ma come regola generale questo vi fa vedere che se la vostra RD è infinito dal source vedete sempre uno sul g con ME dal drain vedete sempre infinito.

Quindi potete assumere in prima approssimazione ogni volta che vedete un transistore alta impedenza dal drain.

Bassa inferenza dal SOS OK va bene FL.

Allora nel calcolo del FL devo andare a vedere cosa vede il C con GE allora la mia c con g vede R uno in parallelo R due.

C con g ancora non è ad alta frequenza, siamo ancora qua, cioè è con queste capacità no di diciamo di piccolo segnale però avrei vabbè un piccolo segnale misto.

Allora CG R uno in parallelo R due e qua siete al vostro gate, poi avete dunque dunque dunque facciamo adesso così g con MG con S.

Qua avete RS RSC con Sri, qui avete RD C con d RL.

Ok, questo è il nodo di gate, nodo di source e nodo di drame. Va bene?

Quindi questo è il circuito che dobbiamo andare a vedere. Allora la C con g.

Che è questa, vede direttamente qua.

A questo punto si vede subito R uno parla della R due, non vede nient'altro OK, quindi la C la RG0ER1 parallelo ad R due.

Poi devo andare a vedere la ci con S OK e la ci con S è collegata qui e devo vedere.

Cosa avere a sinistra, cosa avere a destra e queste due vanno in serie OKE voi avete sempre questo sarà la vostra C con S qua avete una resistenza verso massa, qua avete una resistenza verso massa, se questa RAE questa RB la vostra resistenza S.

Zero sarà RARB. Ok, sì, perché sostanzialmente avete la solita.

Non è così? Ok. Ora, se andate a vedere qui com'è collegato verso sinistra avete RAE, il vostro, la vostra resistenza RI bene, la vostra RB invece è tutto quello che avete collegato al nuovo risorse, al nuovo risorse verso massa RS parallelo uno su GM. Meraviglioso.

Ok va bene. Ok c drain e anche c drain.

Avete una configurazione di questo tipo?

Cioè avete una resistenza RAA sinistra, una resistenza RBA destra, va bene a destra, avete RLA sinistra?

Avete RD parallele a infinito.

E quindi RDPRL sì, esatto che avete.

Avete un circuito di questo genere?

Esatto, sì, ma a questo punto anche senza mettere il generatore, cioè si.

Diciamo la la la dimestichezza e l'occhio circuitale è questo, cioè vedere il circuito e dire Ah è così, va bene, vi ricordate, vi ricordate Matrix Matrix Eh, quello là che vabbè quella operazione commerciale, il primo, quello che vedeva la ragazza in rosso quando veniva il codice Eh è uguale, bene, voi vedete il circuito Ah vabbè, fa così tanto.

È uguale, vedi Ok, andiamo a vedere LFH, quindi calcolo di FH allora nel calcolo di FH andiamo a riprendere il circuito di piccolo segnale di quest'affare.

Si vabbè FL non me lo fate scrivere due p greco FL è uguale uno fratto CD per RL più RD +1 fratto c con S cos'era qua RI?

Più RS parallelo uno su g con mpiuunofrattoc.gr uno parallelo R due.

Va bene? Ok, allora qua abbiamo RI, poi c'era RS che era messa così.

Poi avete il generatore qui g con m.

Iconsepoiiconr.de RL OK, dunque questa è il terminale di source.

Questo è il terminale di di drain.

E il terminali gate è a Massa.

Quindi qui avete una capacità che è la somma tra C gate source più c source balk perché il gate è a Massa, il balk è a Massa. Esatto.

Esatto quindi perché gate uguale bulk uguale ground OK, da questo lato invece avete in maniera simile un'altra unica capacità e questa qua sarà she gate drain più she.

Dame balk, sempre per lo stesso motivo.

Il motivo è che avete che get source il gate, dunque che get source è connesso tra source e gate, che source back è connesso tra source e balk, ma il gate è a Massa, il balk è a Massa e quindi vanno in parallelo. Ok, questo è il gate.

Che coincide col balk. Sì, sì, sì.

Voi mettete il gate al balk. Cioè, nel caso in cui aveste il balk connesso al source, la c source balk, anzi, la c tre in balk diventerebbe a cavallo tra il nodo di source e il nodo di uscita.

E quindi dovrei fare un'altro però non ve lo faccio, vi faccio lo sconto va OK vabbè a questo punto è facile, no?

Perché cosa vede questa?

Avete due contributi capacitivi OK?

Allora uno è la CGS più c source balk che possiamo vederla come una capacità equivalente in ingresso e la resistenza che vediamo in ingresso legata a queste due capacità quindi che possiamo e le certo perché sono in parallelo, quindi per me un unico contributo OK, quindi di quattro capacità ne ho solo due praticamente cos'è è?

Tutta la resistenza che insiste sul nodo risorsa.

Quindi devo vedere cosa vedo a sinistra in parallelo con quello che vedo a destra che sono in parallelo. Esatto no, aspetta ora ora vediamo.

Quindi questo qua è dato da RI in parallelo con RS.

Parallelo con uno su g con m. Ok, sì perché devo vedere quello che vedo da questo lato in parallelo con quello che vedo da questo lato. Ok, la stessa cosa devo andare a fare quando vado a vedere il contributo capacitivo di c, gate drain più c.

Drain balk che posso identificare con un'unica capacità di out.

Allora questa è re out infinito.

Sarà tutto quello che insiste al nodo di di drain.

Ok quindi quello che vedo da questo lato che è infinito e quello che vedo da questo lato che è RD parallel RLE, quindi sarà infinito.

Parallelo RD parallelo RL infinito se ne va a quel paese.

Avete RD in parallelo ad RL?

Ok quindi la mia FH per due pi greca cosa mi diventa uno fratto questo contributo capacitivo CGS più c.

Source Bank che moltiplica questo contributo, resistivo RI parallelo RS parallelo ad uno su g con ME questa è la prima costante di tempo più la seconda costante di tempo che è CGD più C Trein Bank per RD parallelo ad RL.

Quindi è sempre un ragionamento di destra sinistra.

Certo allora in serie se la capacità diciamo è così, è messa in questa maniera.

RA esatto. Ed RB queste sono serie.

Bene avete RA esatto, più RB.

Bene, ma se il condensatore è messo così tra un nodo e massa e le resistenze sono messe così RA ed RB, questo è parallelo. Ok, questo è un po' il trucchetto.

Diciamo il trucchetto per capire.

Come valutare a colpo d'occhio anche queste resistenze? Va bene, sì.

Volete vedere gli specchi di corrente?

Non ve li chiedo. Però, giusto per capire, gli specchi di corrente sì.

Sì, quello col termometro però era uno specchio di widlar.

Mi pare che aveva la resistenza al residenza in basso. Ok, che facciamo? No, io c'ho un ricevimento con uno studente che ora in caso.

Un caso disperato. Com'è il ricevimento?

No, io di su teams. Pazzesco. Certo, voi che siete entrati, voi siete entrati direttamente in DAD.

Io ho fatto analisi, uno di persona.

Quindi lei sarà il nostro?

Va bene, a questo punto facciamo la seguente, va.

Facciamo un po' di pubblicità al progresso, dai, facciamo no?

Questo è propaganda. Questa è propaganda.

Scuorata, dai, no vabbè quello che no vabbè al di là del diciamo della cosa qua grossomodo, sapete vabbè, obiettivi formativi, non vi racconto cavolate eccetera e così via.

Quello che diciamo grossomodo si fa è questo, cercare di studiare.

Dal sistema elettronico al singolo dispositivo, se voi andate a smontare un telefonino, magari fatelo come uno vecchio, non fatelo come uno nuovo, eccetera.

Quello che potete avere qua dentro sono delle schede. Va bene, questo è un sistema molto complesso.

Qua avete una scheda, nella scheda avete dei chip dei circuiti integrati, OK che sono queste bratte schiacciate e il circuito integrato dentro è fatto in.

In questa maniera è costruito così.

Qui avete vedete delle piste di metal che sono ad esempio queste linee messe messe messe in questa maniera?

Qua c'è un transistor, non riuscite a riconoscerlo?

Ma è un transistor questo è un condensatore questa questa zona qua, questa quest'area qui. Vabbè e poi avete.

Un dispositivo, un dispositivo.

Questo è un mosfet estremamente piccolo, si chiama Finfect fin, sta per PIN, è la Pinna del pescecane che praticamente va fuori. Di fatto si vede, il gate è sopraelevato rispetto alla alla struttura, è una specie di gate in tre dimensioni e quindi si studiano diciamo proprio dalla dalla parte di sistema fino a quello di dispositivo.

Queste grosso modo sono le materie.

Anche se le slide sono un po' vecchiotte, qualcosa è stata modificata perché mi pare che dispositivi no.

Qua c'è analogo Electronics e quindi qua vi fa vedere dove sono piazzate rispetto al dispositivo, al circuito architettura e al sistema applicazione.

Diciamo le le le materie che andiamo a fare.

Chiaramente buona parte è orientata al circuito architettura.

Una parte di dispositivo è qualcosa sul sistema applicazione.

Chi fa ad esempio un percorso molto orientato verso la parte del sistema applicazione è proprio il corso di laurea ingegneria informatica. No, dove di fatto il circuito architettura e dispositivo tecnologia non ve ne frega niente e andate molto sul sistema applicazione, addirittura anche a livello software, quindi siete molto spinti verso la massima astrazione possibile. Ok, vabbè, i requisiti in ingresso li avete, fidatevi.

Realizzazione di un circuito, questa è la slide che vi volevo far vedere la parte diciamo che vi volevo far vedere vi ho vi ho portato dei circuiti integrati diciamo visibili quindi che potete aprire e andate a vedere come come vengono fatti. Questo è un circuito, questo è un amplificatore operazionale.

Sì, esatto no.

Però questo diciamo attenzione, questo non è uso commerciale, questo è un amplificatore operazionale a bassa tensione, questo lavora un volto, ci ha tutta una serie di caratteristiche particolari, c'è una parte di e come vedete va fatta a Mos ha una particolarizzazione qua ci sono i due ingressi in in positivo e in negativo attaccati ad M1EM2 fanno una coppia differenziale in ingresso. Cosa?

Questo è un amplificatore operazionale a bassa tensione.

Questo è un resistore di compensazione, non se ne usano, utilizzo i transistor come resistenze.

Il guadagno che io faccio con questo io volevo fare gli specchi correnti, il.

Diciamo in nell'elettronica discreta, quindi quella che abbiamo visto finora vuol dire sono io utilizzo dei componenti discreti, vado al negozio, vado a comprare un transistor, vado a comprare le resistenze, li metto assieme con la rete a quattro resistenze e su questa rete a quattro resistenze monto il mio amplificatore.

Il guadagno costa sarà g con M per una resistenza resistenza che è un componente discreto.

Qua faccio più o meno la stessa cosa.

G con M per resistenza.

Però la resistenza non è un componente discreto, è un'altro transistor che sta facendo da generatore di corrente con una corrente costante fissa la sua resistenza di uscita RD che è elevatissima. Ok, quindi riesco ad avere guadagni molto più alti, va bene?

Esatto, guadagni molto più alti.

Non solo un transistore e una struttura molto più piccola di una resistenza e quindi anche come area sono molto contenute.

Ecco perché si cerca di evitare al massimo le resistenze. Guardate qui.

Qui avete poi tutta una serie di condensatori.

Vabbè questo è 1 1 circuito a polarizzazione dinamica.

Fa tutta una serie di cose, ma serve per mantenermi la polarizzazione di M di M 10 m 11 non vi sto a dare.

Ovviamente i dettagli sì sono interruttori che faccio con dei Transistory Moss sono transistory Moss, esatto transistory Moss dove praticamente c'ho drain e source collegati tra questo nodo PBP dov'è?

Tra VBPE quest'altro nodo positivo e il gate con il gate pilota con un'onda quadra, diciamo questo interruttore, quando la forma d'onda è alta e l'interruttore è chiuso.

Quando la forma di onde è bassa, l'interruttore è aperto. Ok, sì, esatto, una roba di questo genere.

Questo è il progetto al calcolatore.

Va bene qui.

E vedete, c'è una finestra di cadence, quel software di simulazione che vi raccontavano anche in SD. Ok, e lì avete esattamente lo stesso schema che vedete nella slide precedente.

La slide precedente era disegnato carta e penna, se volete io poi lo disegno con un con un illustrator, questo esatto.

Questo invece è proprio disegnato a livello, a livello schematico.

E questo circuito può essere anche simulato. OK, se vedete qui avete la risposta al gradino qui sotto in blu avete il gradino di ingresso, in rosso avete il gradino di uscita.

Quindi come vedete, avete un sistema che è approssimabile al singolo polo perché risponde molto bene con una sorta di esponenziale crescente.

Quindi di funzione uno meno è elevato a meno p su tavolo.

Che è proprio la carica del condensatore no?

Oppure la scarica del condensatore parte da qua e scende con una meno elevata RC e quella è la risposta in frequenza, sopra avete la fase e sotto avete il modulo. Vi ricordate il modulo?

Cosa vi ho detto?

Il modulo di un amplificatore operazionale deve necessariamente essere un guadagno molto elevato e poi scende a singolo polo e guardate qui avete un guadagno molto elevato, torniamo indietro questo.

E poi scende quasi al singolo polo, almeno fino alla pulsazione di attraversamento qua avete zero decibel.

OK quindi fino a qua e questo è il suo prodotto.

Banda guadagno esatto quello che abbiamo studiato.

Quindi poi a seconda di come lo retraziono quel prodotto, banda guadagno mi darà diciamo la banda finale del sistema. Bene, una volta che faccio questo circuito a livello di.

Diciamo schematico. Devo fare il layout.

Il layout è sostanzialmente il disegno delle maschere che poi andranno nella fabbrica per la realizzazione finale del circuito. E questo è il layout.

Su catens avete anche la possibilità di come alle elementari disegnare quadretti colorati, no?

È bellissimo.

Guardate che cosa avete qua e qua.

Avete ad esempio dei transistor che sono ora qua non riusciamo AA vederli, però sono queste strutture, sono transistor.

Queste linee rosse che vedete in orizzontale sono delle linee di metal ed è lo strato di metallo più basso, il metal uno.

Le linee invece azzurre verticali sono il metal due, quindi avete 2 2 strisce di metallo che possono incrociarsi perché una passa in un livello più basso, poi c'è un ossido di mezzo e l'altra la deposito sopra l'ossido.

Come quando si fanno le basette dei circuiti elettrici. Va bene, vedete lo strato sopra il metallo e lo strato sotto la stessa cosa? Certo, no, la mia, no.

Con la mia siamo ancora a livello Spice, però cominciamo a fare gli operazionali con la mia. Ci fermiamo qua.

Ma a livello Spice, qui sempre a livello di codice.

Ma perché tanto con 20 transistor è una cosa piccola, cioè qua chiaramente no, no, ma non sono circuiti così grandi. Sì, si possono usare no, no, basta, guardate, sono 20 righe di codice Eh.

Mi transistere un codice è abbastanza banale, questo è il layout, se vedete qua avete dei condensatori questo e questo guardate quanto sono grandi uno e due ed erano esattamente questo è c due quello piccolino e qua avete un c uno che deve essere da qualche parte che è questo qua uno B è questi sono nell'ordine di qualche Pico farad, Pico farad.

Che sono delle bestie.

Cioè il transistor in confronto è piccolissimo. E guardate, questa è la resistenza quell'unica resistenza che c'è. Bene, bene.

Poi prendete queste maschere di layout, le mandate alla fabbrica con FTP, proprio il programma FTP io lo spedisco.

Allora prima si andava, prima si andava il nastro e voleva si andare il nastro per posta oggi.

No, è bello grosso. No, perché hanno il database e quindi raccolgono il database.

Deve esserci tutta una serie cosa. No, non molto, è un disegno certo, ci vogliono le credenziali eccetera, ci vuole il conto in banca, devi pagare.

Cioè allora devo dire che è a basso.

I costi sono abbastanza irrisori perché se vi ricordate cosa vi diceva.

Cristallo vi diceva, le maschere e il layout per una tecnologia spinta costano anche un milione di euro.

Noi non abbiamo ovviamente queste disponibilità.

Allora ci affidiamo a un consorzio che si chiama euro practice.

Ce n'è anche un'altro che si chiama CMP.

Fanno un lavoro di questo genere, ci forniscono il software cadence a prezzo irrisorio.

Cadence una licenza costa 10.000 €, noi la prendiamo 1.000 €.

Io ce ne ho 15 all'anno quindi?

Riusciamo ad avere questi licenza a basso costo?

Abbiamo anche la possibilità di avere tecnologie di ST.

Questa è una tecnologia di ST, la BCD sei ormai vecchiotta, però è abbastanza vecchiotta che viene ci è c'è stata fornita tramite questo consorzio tramite che si occupa di fornire le tecnologie delle principali fonderie di silicio alle università.

E quindi noi lavoriamo con queste tecnologie.

Il chip poi lo spieghiamo a questo consorzio che lo manda in ST per fabbricarlo.

Ora ST non fabbrica solo il nostro, ma il consorzio raccoglie tutti i vari chip da più parti e li assembla in un'unica fetta di silicio.

Quindi il costo di fatto viene diviso per tutti i partecipanti.

Quindi in questa fetta di silicio ci saranno 10 prototipi, miei, 10 prototipi di un'altra università, 10 prototipi di un'altra università e così via. A me tornano 10 prototipi.

Esatto che sono questi che avete visto?

No, peraltro aperti eccetera.

Di modo che io posso mettere anche le punte e posso andarli a testare. OK, quindi i costi sono notevolmente abbattuti.

Ho una tecnologia da 0 35 micron che è vecchia, obsoleta, ma che vi permette comunque di avere un qualcosa di di di integrato.

Costa fare un chip qualche migliaio di euro che è niente una da 65 nanometri, comunque anche abbastanza spinta.

Costerà sui 20. 000 € OK chiaramente sono costi nettamente no no questi 20. 000 € solo a noi 65 nano però è bella spinta.

Noi stiamo facendo ora delle dei progetti a 28 nanometri.

Ok, chiaramente paghiamo di più, però assai attenzione, le maschere, solo le maschere di 1 28 nanometri costano un milione, quindi il fatto che noi paghiamo 50. 000 € è niente OK rispetto alle a quello che è il costo reale effettivo per chi in ST volesse fare una cosa di questo genere.

Cosa così tanto perché?

Utilizzare i macchinari bestiari, cioè lì c'è veramente un investimento.

Ovviamente poi il tutto viene notevolmente abbattuto perché tu riesci a fare milioni di pezzi questi livendi e quindi hai un ritorno.

Esatto il primo costa tanto, però siccome la produzione è massiva tu poi alla fine questo costo fisso lo abbatti su tutti i pezzi.

No, Intel pure va incontro a questo tipo di costi. Però attenzione, anche Intel quando vi fa pagare il processore di ultima generazione che è appena uscito, voi non state pagando il costo di quel processore che fra un anno vi costerà un decimo.

Voi in quel momento state pagando il costo della ricerca che verrà fatta sui futuri processori.

Ok, quindi poi dopo un anno poi pagate il costo reale di quel processore. Esatto, quindi il processore spinto all'ultimo momento.

Sappiate che non state pagando quel processore, state pagando i costi per il processore che uscirà l'anno prossimo.

E questa è la fotografia.

Questa è la fotografia del circuito reale.

E se vedete ora qua ci sono tutti questi bucherelli perché in realtà c'era uno strato di metallo sopra per cui non si vedeva.

Allora l'abbiamo dovuto attaccare con acido per fare il la la la la foto e quindi avete tutta questa cosa qua.

Però se vedete guardate questo condensatore che ho disegnato io è esattamente questo qua avete l'altro condensatore, esattamente questo qua qua avete 123 che siete transitori, molto grossi che sono due sono 12E3OK.

Non è esattamente questo.

Una volta che vedi il chip qua sono identificate un po' le le le varie zone.

Fate i test OK?

Quindi si prende questo chip e fa dei test con gli strumenti di misura.

Questo è un oscilloscopio con il quale io posso dare un ingresso un gradino e questa è la mia uscita. Ok?

E questa qua invece è la risposta in frequenza con un analizzatore di specchio.

O un analizzatore in rete? Bene, quindi questo è grosso modo il flusso di progettazione che andiamo a fare in in elettronica. Ok?

E una volta che faccio questi test devo andare a verificare? Ok, tornano con le simulazioni? Ok, quello è passa basso. Però attenzione, questa è la banda nell'aperto.

Qua sta lavorando ad anno chiuso.

Vabbè qua poi abbiamo un po' di dati immatricolati riusciti nel corso universitario condizioni di studio questi vi andate a cercare su almalauro il resto mi interessa poco, c'è la c'è il mio faccione sì sì perché poi no ne lascio uno no?

Voi ci fate i meme?

Questa ad esempio è il.

Che abbiamo dove ci occupiamo di fare circuiti analogici a bassa frequenze, sistemi su microcontrollori, circuiti digitali.

Questo è un laboratorio che è in ST.

C'è un laboratorio che si occupa di radiofrequenza, è un laboratorio veramente spinto, all'avanguardia e se ne occupa il professore palmisano e si occupa proprio di circuiti.

Esclusivamente su radiofrequenza, quindi radar a 70 GHz per per ambiente automotive, interfacce per wifi, Bluetooth si sono occupati del DECT quando quando fu all'epoca che uscì questo questo protocollo.

Quindi qualunque cosa radiofrequenza riescono riescono sostanzialmente a farlo OA tirarla fuori. Cosa?

Beh allora è più facile chiaramente in banda base perché comunque la strumentazione è nettamente meno costosa.

In radiofrequenza devi comunque anche avere un supporto dell'azienda perché particolarmente spinta, diciamo il chip.

Questo qua che ho fatto io l'abbiamo fatto in casa. Ok, ma è un chip che lavora a frequenze 10 MHz, insomma 100 MHz ci arriviamo tranquillamente a fare.

Quando devi cominciare a spingerti in alto lì conviene avere sempre 1 1, cioè per il circuito.

Se devi fare un circuito integrato l'azienda diventa fondamentale. OK, poi abbiamo vabbè.

Gli studi su sensori c'è un laboratorio nel corso di studi di onde elettromagnetiche perché si fanno materie anche con campi elettromagnetici e qui se vedete abbiamo anche una Camera anecoica da qualche parte per il test delle antenne, quindi qua si impara a fare le antenne.

Collaborazione industriale, ST, Texas Instruments e Maxim.

Sono le tre aziende che sono attualmente in in Sicilia. ST la conoscete benissimo, pochi sanno che c'è una piccola divisione di Texas Instruments e un'altra piccola divisione di Maxim integreted che fa proprio i circuiti analogici, diverse collaborazioni all'estero, tecnologie per la realizzazione.

Lì avete tutti i processi tecnologici non sono aggiornati con cui.

Stiamo lavorando o abbiamo lavorato?

Mancano gli ultimi da 28 nanometri della DSMCE. Qualche cosa in GAM di Truro, di Gallio che oggi si usa?

Questi sono i software cadence, il software principale, ma altri software importanti sono Mentor, graphic, nosis.

Progetti di ricerca, questo anche non molto aggiornato.

Aree di ricerca e qui poi diciamo, c'è un po' quello che si fa.

Sistemi elettronici integrati è la l'attività principale di cui ci occupiamo, ma ci siamo occupati anche di elettronica e biomedicale. Domotica, energardesting, Amplificatori, questi sono altri amplificatori, operazionali no, lì avete lo schema di come è fatto all'interno e questi qua sono le realizzazioni fisiche.

E le fotografie dei chip che sono stati, che sono stati fatti sono stati realizzati.

Questo è un amplificatore a un volto e mezzo.

Questi sono dei circuiti a radiofrequenza che vengono fatti in questa, in questa maniera. RFID?

Vabbè e robe di questo genere.

Diciamo mi interessava farvi vedere più che altro vabbè, poi qua c'avete questi li trovate nel sito sono una serie di altri.

Però mi interessava farvi vedere così il flusso di progettazione, sostanzialmente come dalla dall'idea da un circuito carta e penna poi si arrivava simulazione al calcolatore, realizzazione maschere di layout, fabbricazione e test. Ok, ci sono domande, va bene.

Va bene ragazzi, ci vediamo sì, il triangolino arrivederci.
