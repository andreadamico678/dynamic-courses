# 09 LTspice-it-IT

Allora da casa ci siete, mi sentite ragazzi? Un feedback? Sì, sì prof la sentiamo. Vabbè, OK, allora quello che volevo fare adesso è vedere un po' come si comporta questo circuito con.

Con con Spice quindi volevo fare qualche simulazione, Spice qualcuno di voi già l'ha fatto e utilizziamo questo circuito come scusa per vedere cosa permette di fare Spice e in particolare le diverse i diversi tipi di simulazione che è possibile fare.

Questo circuitino vi ricordo era il seguente, quindi era un circuito abbastanza semplice con un generatore in OK messo qua in in ingresso, poi abbiamo resistenza R uno, R due da 1KE1KE1, condensatore c due da un microfat OK.

Dunque questo circuito è sostanzialmente equivalente ad un partitore.

Abbiamo detto Resistivo OK, che potete vedere, aspettate?

Io non so se da casa cosa diavolo sì, la lavagna credo che riuscite più o meno a vederla tutta, anche se è un po' indicativa.

Cerchiamo di usare anche anche questo.

Allora questo è un partitore resistivo sostanzialmente che potete vedere come.

In questa situazione quindi con 1Z1E1Z2Z1 ovviamente è uguale alla sola resistenza R uno Z due invece dovete trovarvi la Z equivalente del parallelo tra una resistenza e un condensatore OK, il parallelo tra la resistenza e il condensatore è abbastanza banale se la se lo scrivete in forma di bode perché avete il termine il valore in continua che è appunto R.

E poi il contributo del gruppo RC che è un polo va bene e di conseguenza verrà R diviso uno più SCR.

Ricordatevi che il polo è l'inverso di una costante di tempo.

La costante di tempo si misura in secondo OK, il polo si misura in in no.

Radiante al secondo no, è un classico, non vi preoccupate.

Allora il la costa di Empoli si misura in secondi, il polo, che è l'inverso della costa di Empoli, si misura in radianti al secondo, quindi attenzione, è un'omega, il verso di un tau è un'omega. OK, si misura i radianti al secondo.

Per ottenere F dovete prendere questo Omega e dividerlo per gruppi greci.

OK, non vi confondete perché altrimenti trovate sempre un fattore sei e qualcosa rispetto alla a quello che valutate teoricamente e con Spice, perché Spice lavora in frequenza. Va bene, va bene allora il Z due. Quindi vi dicevo, è la resistenza ce l'avete qua diviso uno più S tau e il tau ovviamente è dato esclusivamente da questo gruppo RC.

Se andate a inserire tutto nel vostro partitore e quindi fate questo OK, voi avete che il vostro partitore è data da Z due diviso Z uno più Z due, va bene, lo avete qui sviluppando un po' i conti quello e riportando il tutto nuovamente in forma di bode OK.

Otteniamo un'equazione, questa espressione finale, che vi trovate qui sotto e questa qua riportata in forma di bode, vi dà la porzione in continua bene, quindi R due diviso R uno più R due. OK, è esattamente quello che ci aspettavamo quando rimuove il Condensatore in continua avete il partitore resistito, quindi dovete tenere quello e poi avete sempre un polo e il polo è dato dal valore del condensatore moltiplicato.

La resistenza che vede il condensatore la resistenza equivalente che vede il condensatore.

Come si valuta la resistenza equivalente che vede il condensatore?

Elevate il condensatore e applicate un generatore di prova e vi valutate la resistenza equivalente a quelli terminale.

Ok, se la vostra rete è questa qua R uno, quella che vedete qua sotto.

Ok, è abbastanza banale vedere che se levate il condensatore cortocircuitare chiaramente i generatori di tensione, perché quando valutate le resistenze questi generatori vanno sempre cortocircuitati.

Quello che vede quel condensatore c due è proprio il parallelo tre, R uno ed R due, e quindi la costante di tempo che è associata a questa rete è c per quello che vede il condensatore R uno parallelo AR due, quindi immediatamente si può andare a scrivere la nostra.

HVS che è questa qua ed ha esattamente la formula che avete sotto.

Va bene che è una quadra. Ecco questa qua, cioè R due diviso R uno più R due, la parte in continua e il polo, l'unico polo del sistema uno più SC2R1 parallelo R due OK.

Bene cosa abbiamo trovato?

Abbiamo trovato che il sistema dovrebbe fare una cosa di questo genere ora in automatico vi ho chiesto, l'altra volta avete fatto che era mi bode?

Ma avete detto no, li avete fatti no, giusto per dare cosa?

Bisogna dire, facciamo un diagramma di bode così giusto per capire che diavolo sta succedendo.

Allora i diagrammi di bode vengono fatti, vi do 1 1 accenno molto breve, vengono fatti in scala logaritmica perché vengono fatti in scala logaritmica?

Perché così i prodotti possiamo vederli.

I prodotti di blocchi possiamo vederli come somma.

OKE, quindi se io c'ho un sistema ad esempio a più poli altre dove moltiplico tre poli, se trovo il grafico che corrisponde alla funzione di trasferimento di un polo, del secondo polo e del terzo polo, poi alla fine devo devo sommare delle curve, devo sommare delle linee, va bene che la moltiplicazione appunto corrisponda alla somma.

Più facile a dirsi che o farsi farsi per dirsi allora andiamo a vedere dunque se ho un sistema di ques tipo dunque dove appunto lezione facciamo bode?

Elettrotecnica e altre amenità.

Così ci mettiamo un po' tutto il refresh.

Utile allora diagrammi di Bode noi sostanzialmente si tratta di andare a cercare di visualizzare una generica.

Funzione che può essere 11HDS in un grafico dove mi voglio andare a visualizzare l'ampiezza e la fase quando a esse vado a sostituire J Omega.

Quindi io c'ho un HDS.

Posso ottenere da questo due cose il modulo che sarebbe HDJ Omega in modulo?

Ok, ho la fase.

E la fase è un po' più complicata.

Qualcuno la interpreta come fase, DJ Omega pure.

In realtà questo simboletto strano è una funzione se volete, ma in maniera un po' imprecisa.

L'arco tangente della parte immaginaria di HDJ Omega OK diviso la parte reale di HDJ Omega.

Bene vedetela così, anche se questa cosa qua dell'alto tangente funziona solo in due quadranti eccetera. Va bene, principalmente siamo interessati a questo livello di cose sul modulo. Ok, ora una cosa importante, che i diagrammi di Bode sono in scala, vi dicevo logaritmica quindi quello che vado a visualizzare nell'asse X.

È il logaritmo in base 10 di Omega Ok, il che vuol dire che se io visualizzo il logaritmo in base 10 di Omega 404142 eccetera, in realtà posso andare a visualizzare il tutto con Omega e qua avrò 110100 1000 eccetera.

Va bene quindi ad ogni step lineare ok?

O ad ogni.

Delta di frequenza corrisponde una decade di variazione. Va bene, questo vuol dire visualizzare le cose in scala di volta.

Per quanto riguarda l'asse y invece, lungo l'asse y io vado a visualizzare i miei guadagni in decibel.

Questa unità di misura abbastanza strana.

Il decibel cos'è?

Il decibel viene definito come 20 logaritmo in base 10.

Di un rapporto di tensioni OK, quindi ad esempio V due su V uno OK.

Questo è il rapporto di tensione e rapporto di oggetti.

Attenzione che dentro il Logaritmo deve esserci sempre un numero puro, perché il logaritmo è funzione trascendente.

Tutte le funzioni trascendenti devono accettare i numeri puri. Che vuol dire?

Non potete fare il logaritmo in base 10 di volt, che non ha senso, ma dovete sempre avere.

Un volt diviso volt oppure corrente diviso corrente? Perché sto Benedetto 20?

Perché in realtà i decibel vengono definiti da qualche altra parte e avrete visto che vengono definiti come 10 logaritmi in base 10.

Ok allora picchi qua 20 e la 10 la differenza qual è?

Io l'ho capita anni dopo essermi laureato OK questa questa differenza. Ah.

Cosa?

E ovviamente perché nessuno ve l'ha detto?

No sì, siete giustificatissimi perché ovviamente queste qua, queste qua sono delle cose che nessuno vi dice. Poi uno dice, ma una volta qualcosa cambia.

Allora in realtà il logaritmo i decibel nascono per per lavorare potenza, per manipolare potenza e allora vengono definiti, se utilizzate il rapporto di potenze.

Ok come 10 logaritmo in base 10, quindi di p due su P uno OK, questa è la definizione proprio del decibel.

Ovviamente se avete potenza da un punto di vista elettrico questo sarà p quadro su R OK e se mantenete la stessa resistenza?

No, tipicamente di radiofrequenza, 50 home di di Impedenza o robe di questo genere il rapporto di potenze corrisponde a 10. Vabbè avete già capito, logaritmo in base 10 DV due quadro Fratto V uno quadro. Ok il quadro.

Il quadro lo buttate fuori dal logaritmo e vi viene il 20.

Va bene, ecco perché a volte trovate 10, a volte trovate 20.

Quando lavorate potenze troverete sempre 10.

Quando lavorate rapporti di tensione e di corrente, cosa che accade in bassa frequenza o comunque a frequenze non radiofrequenza, radiofrequenza.

Voi lavorerete sempre con potenza in elaborazione di segnale anche a frequenza alta, ma se elaborate solo segnale.

Voi lavorate con tensioni o concorrenti, quindi trovate 20 logaritmo di rapporto di tensioni o 20 logaritmo di rapporto di corrente, OK, quindi troverete sempre robe di X ecco perché c'è il 20 logaritmo in base un tot va bene? OK, allora come interpretare questa unità di misura, questi decibel allora ci sono alcuni trucchetti, dunque.

La prima cosa è quella che se vedete ogni fattore 10 avete un incremento di 20 DB, questo vuol dire che se voi avete un guadagno pari a uno, quindi se il vostro guadagno a facciamo così e uno il vostro guadagno a in DB sarà zero.

Ovviamente perché dovete mettere qua logaritmo di uno che fa zero?

Se il vostro guadagno è 10 quello che avete è 20.

Bene in DB perché il logaritmo base 10 i 10 fa uno per 2020.

Se il vostro guadagno è 100 quello che avete qua sarà 41 guadagno 1000.

Avrete 61 guadagno 10. 000 avete 80 ogni zero che mettete 1 20 in più, cioè ogni 10 per sommate 20. OK, ci siete.

Questa è la prima informazione che dovete avere con i 10.

Ovviamente se avete attenuazione quindi un guadagno di -0, di 0,1 avete -20, 0, 01 avete -40 OK esatto cioè ogni scatto di 10 avete 1-20 va bene intenzione in potenza è la stessa cosa, ma va di 10 in 10, quindi un guadagno 10 di potenza sono 10 guadagno 100 di potenza sono 20 eccetera OK, quindi occhio a questo.

Per inciso in acustica i decibel vengono usati ed è rapporto di potenza, quindi li è 10 logaritmi in base 10 va bene che è la è la potenza della pressione va bene.

Altra cosa da vedere se voi avete un immaginate di avere una certa un certo guadagno, ad esempio non so tra 10 e 20.

OK allora avete 20 logaritmo in base 10 calcoliamo il guadagno di 20.

Come lo posso calcolare il guadagno 20 logaritmo in base 10 di 20 questo lo posso calcolare come 20 logaritmo in base 10 di due. Ah, c'è proprio la latenza di due per 10 e quindi questo qua farà. 20 logaritmo in base 10 d 2+20 logaritmo in base 10 d 10 quindi sono 20 logaritmo in base 10 d 2+20 logaritmo in base 10 d 10 questo primo termine ragazzi qua ci vuole veramente fare girare Microsoft?

Sto staccando ragazzi se stacco il video vabbè la mia faccia non mi interessa per ora OK allora questo qua fa 20 logaritmi in base 10 10 e abbiamo detto che fa 20 OK +20 logaritmo in base 10 2 me lo fate quanto fa questo 20 logaritmo in base 10 2 cioè io lo so quanto fa così.

Vabbè allora 20+6,02, siccome siamo ingegneri fa sei va bene, quindi fa 26.

Allora questo cosa vuol dire?

Ogni raddoppio aumentate di sei DB.

Ogni raddoppio aumentate di sei DB.

Va bene in cosa? Vabbè.

E di conseguenza se dimezzate state diminuendo i sedili. Esatto, dovete aumentare altri sedi. B, perfetto, c'è un guadagno di 40.

E 20 DB +6+6, quindi +12 fa 32.

Perfetto OK, questo vi permette in maniera abbastanza approssimata queste due regolette, cioè il fatto che ogni decade aumenta di ventid.be, ogni raddoppio aumenta di sei DB, vi permette in maniera abbastanza veloce di poter passare dai decibel al guadagno reale.

Ok, quasi ad occhio va bene in maniera approssimata. Ma poi? E Giusy, intanto avete un'idea, va bene di che cosa state state facendo?

Ok, quindi se avete sempre un guadagno di 50 come lo fate in TV?

Prendi il 100 che fa 40 decibel e gli Levi sei e quindi fa 36, 34 OK quindi 50, 34 OK ci siete a.

Intanto stiamo lavorando in tensione e poi stiamo lavorando che già è un guadagno l'iter.

Quando dico guadagno è intenzione di tensione, quindi non mi faccio il problema di potenziali riferimento. Va bene, è proprio rapporto di numero 2. OK, ci siete quindi ogni raddoppio, per cui se avete un guadagno qua due.

Quattro con due fa, sei con quattro fa 12 con 8.

A questo punto sono altri sei fa 18 va bene con 16 fa dovete aumentare gli altri 6 18 e sei fa 24 OKE così via va bene, però è abbastanza semplice.

Già avendo queste due approssimazioni riuscite a coprire.

Più o -1 spazio abbastanza ampio dei vostri guadagni o decidere OK, va bene, questo è il punto di partenza.

L'altro punto è questo, andiamo a vedere come ci posso.

Possiamo disegnare in dei diagrammi il Modulo della funzione di trasferimento.

Allora supponiamo che abbiamo di avere.

In qualcosa di questo tipo la mia HDS funzione di trasferimento è un qualcosa del tipo uno più S tau, o se volete potete trovarla scritta questa qua in diversi modi, sono tutti equivalenti, uno più S fratto Omega oppure uno fratto uno più S fratto due p greca.

F qua mettiamo cf zero Omega zero, ad esempio, tutti i modi equivalenti, OK, dove ovviamente tau si esprime in secondo, Omega Zero in radiante al secondo.

F zero sarà in hertz. Ok, attenzione che sia hertz che Omega sono uno su secondo.

Dimensionalmente, ma c'è 1 2 p greca di mezzo perché simboleggiano due cose differenti, va bene, OK, in particolare Omega e quanta porzione di angolo faccio in un secondo, OK hertz invece sono cicli al secondo, quindi quanti giri?

Faccio al secondo, ecco perché hanno questo significato diverso, hertz, proprio il numero di cicli al secondo. OK, va bene.

Come posso andare a tracciare questo diagramma di bode o questo diagramma in queste due scale logaritmiche?

Da questo punto sì.

Ma quindi il diagramma che ci fa vedere Spice dove abbiamo a sinistra i decibel in basso tutta quanta la frequenza che spazzola e a destra, mi sembra la fase sono due diagrammi di bode sovrapposti.

Esatto cioè visto sì ho la stessa asse X OK che chiaramente è la frequenza.

Poi ho 2 2 funzioni, una è il modulo, uno è la fase, il modulo che sarà la curva continua.

Va Letta sull'asse y di sinistra dove c'ho decibel.

La fase che è quella tratteggiata va Letta sull'Asse YA destra, che è quella dove ho gradi.

Quindi alla fine questo diagramma di botte così misterioso non è altro che un diagramma, un modo per visualizzare su un grafico modulo e fase in funzione di tutte le frequenze che passano. Esatto, noi ora stiamo facendo il modulo, però adesso va bene poi.

Esatto, sì, sì, giusto, poi poi vediamo, magari anche la fase.

Allora per quanto riguarda il modulo, se io ho una roba di questo genere, sono tutti modi, ovviamente equivalenti, di vedere la la stessa cosa.

Da dove può venire una cosa di questo tipo?

Una cosa di questo tipo può venire da uncircuitor.co, qualunque cosa abbia sostanzialmente 1 1 singolo polo.

OK, quindi resistenza condensatore, ricordatevi che un condensatore è un elemento di memoria, un elemento di memoria vi dà una risposta in frequenza, vi darà sempre un poli.

Va bene se avete due condensatori, due condensatori vi danno due poli, a meno che non vi trovate una maglia fatta da soli condensatori.

Perché due condensatori in parallelo contano come uno?

Ovviamente perchè sono una maglia fatta da due condensatori va bene due condensatori in serie con una resistenza no anche quello vabbè perché sono vabbè poi me lo fate spiegare quello dell'Elettrotecnico vabbè OK.

Diciamo sicuramente se c'avete la maglia dovete ridurre il vostro sistema di di di un di un ordine di grandezza. Va bene, andiamoci.

Andiamo a vedere come è possibile fare sta cosa. Quindi questo è il vostro RC.

Ok e una cosa di questo genere ha una funzione di trasferimento, se questa qua è la vostra, il vostro input, questo qua è il vostro output ha una funzione di trasferimento che è abbastanza immediata perché uno R diviso.

Uno no scusate è uno non c'è R qua a allora è 1/1 più SCR OK questa è la mia HDS.

Questo molto banalmente è un partitore tra.

Il condensatore uno su SCE poi avete uno su SC più R se moltiplicate tutto per SC riportate al solito in forma di bollo, ottenete immediatamente questo va bene, questo vuol dire che il vostro tau è uguale prograd RC, la vostra Omega zero e uno fratto RCE, la vostra F zero e uno fratto due pi greca RC va bene?

Avete questo bene in questo circuito andiamo a vedere come disegnare il modulo.

Il modulo vuol dire che devo prendere la mia HE andare a sostituire ad SJ Omega o se volete come fa Spice J due p greca F va bene, vabbè sostituiamo J Omega che forse diventa più semplice allora e poi dovete fare il modulo, quindi questo qua sarà uno fratto.

Radice uno più J Omega Fratto no, facciamolo così.

Aspetti dunque uno più J Omega su Omega Zero? E di questo devo fare il modulo OK?

Vi ricordo che il modulo di numero complesso ha più JB, il modulo è radice di a due più B2OKE.

Vi ricordo ancora che se voi avete il vostro vediamo, vediamo, vediamo come.

Oh vabbè questo diciamo è un po' è un po' inutile in questo caso però quando avete un qualcosa del tipo a più JB OK, questo soprattutto per la fase che vi può servire.

Allora qua va bene fare il modulo perché sarebbe un modulo numeratore, modulo del denominatore, però in realtà il la parte reale di questo numero complesso quand'è al denominatore non è AE la parte immaginaria non è B.

Questo per convertirlo dovreste si deve fare in questa maniera dovete moltiplicare per a menojbquindiaveteveloavetefattequestecosevabbealmenogiaequalcosaamenojbsopraquindiaveteamenojbequindiquisottoaveteamenoj.be qua avete la differenza di due quadrati dove qua avete a quadro.

Ok, e poi avete meno il quadrato di JDJ quadro B quadro, ma J quadro è -1, quindi quel meno diventa più OK, e quindi la parte reale è a diviso a due più B due e la parte immaginaria è meno B diviso a due più B due. Ok, da un punto di vista del modulo non cambia assolutamente nulla, potete farlo o qua o qua eccetera.

Non è un però per la fase, chiaramente vi cambia perché avrete un segno di differenza. Sì.

Perché? Bella domanda, perché esse è una variabile complessa che non ha alcuna attinenza particolare con la.

Con mondo reale, nel senso che è un artificio matematico e mi serve a tante cose molto interessanti, però quando devo andare.

Poi da un punto di vista reale, il significato di questa funzione di trasferimento è quella di dire, OK, io c'ho un fasore, va bene un fasore.

Cos'è?

È una sinusoide che ha un modulo in ampiezza e una certa fase e questo lo rappresento con un vettore.

Va bene nel piano complesso, dove c'ho una riga e poi lo spostamento è sostanzialmente la base. Ok, la funzione di trasferimento la devo, quindi quando lavoro con fasori io devo lavorare con J Omega.

Perché questo modulo fase che poi è un numero complesso, lo devo andare a moltiplicare per ottenere il nuovo? Diciamo la.

L'ampiezza della fase totale in uscita no è il numero complesso che rappresenta l'ingresso per il numero complesso che rappresenta la funzione di trasferimento.

Questo ci devo mettere J Omega non posso utilizzare la parte reale OK, anche perché mi darebbero due funzioni totalmente diverse, no?

Cioè ora vediamo allora quando io faccio il modulo di questo affare.

Guarda un po', questo diventa uno fratto uno più.

E qua abbiamo Omega su Omega 0^2 sotto radice. Ok, allora vai a vedere qua si definisce polo bene quella frequenza complessa S quel valore reale.

No, anche immaginare quella frequenza complessa S che mi annulla il denominatore, o cioè che me lo fa andare, mi fa andare.

La funzione di trasferimento a infinito va bene e questo è Omega zero. Ok, attenzione, quando vado sul modulo, il modulo non mi va infinito.

Ok, cioè se S la mia HDS uguale Omega Zero questa fa infinito, ma la mia h quando JS è uguale AJ Omega Zero e ne faccio il modulo OK questo non fa infinito.

Fa 1 1 su radice di due OK, quindi ottengo due cose profondamente diverse.

Cosa rappresenta quell'uno su radice di due?

Mi sta dicendo che se io metto una sinusoide a frequenza Omega Zero, la sinusoide in uscita è attenuata di uno su radice di due?

Anzi attenuate il radice di due, cioè amplificata di uno su Rai C di moltiplicata per uno su Rai 5 va, quindi se metto un volta di ampiezza in uscita ho 0, 707 a quella frequenza sì attenuate l'inverso di amplificata OKE allora o è amplificata o dico amplifico per un guadagno.

Bene e attenuo dell'inverso il guadagno.

Ok professore, sì, non capisco perché una volta pone S uguale Omega Zero e una volta S uguale J omega zero.

Perché sto valutando due cose differenti, quindi non il suo collega mi ha chiesto dice, Ma perché io vado a graficare il modulo in funzione di J Omega e non faccio il grafico direttamente di HDS ipotizzando che S sia reale?

No, e stavo dicendo che avete ragione voi, da casa probabilmente non avete sentito la domanda. E il discorso è questo, non faccio il grafico di HDS ipotizzando che esse sia reale perché ha un significato completamente diverso, tant'è che sostituendo ad esse il valore.

Un valore reale come quello di Omega Zero.

Ok, se lo vado a sostituire.

No, scusate se se sostituisco a Omega zero.

No, se è meno Omega zero, dov'è meno Omega zero?

Questo ottengo in questo ottengo infinito.

Va bene, perché la frequenza dove mi annulla il denominatore del polo e dove me lo fa andare infinito. OK, ma è un artificio matematico quello che ha un significato fisico da questo punto di vista.

O da da un punto di vista diciamo del dell'analisi fasoriale o dell'analisi a regime è sostituire adesso il valore di Geo Omega.

Andare a vedere il modulo il modulo mi dice di quanto il segnale in uscita è amplificato o K ho come va il modulo?

Il segnale di uscita?

Quindi io so che se metto un volt di tensione in ingresso.

Alla frequenza esattamente J Omega Zero, il modulo del guadagno quant'è uno su radice di due.

In uscita avrò un'ampiezza pari a uno su radice di due per un volte. É chiaro, hai spiegato un po' a cavolo, ma io non faccio elettrotecnica.

Purtroppo ne è automazione, quindi vi lo scopo è farvi intuire un po' come lavorare con questi oggetti.

Va bene, ci siete? Domande. Sì, nel dominio S è facile manipolare le funzioni. Ok, perché io posso sostituire a tutto S eccetera, ottengo una roba tutta in S.

Va bene.

Poi però se voglio capire allora con questa roba in S io posso farci due cose, o ci analizzo i transitori e allora utilizzo l'intera trasformativi laplace e le antitrasformate di laplace e quindi lì mi danno proprio informazioni sul transitorio.

Ok esatto tutta la funzione quindi riesco a trovare ad esempio solo che uno su S corrisponde al gradino.

Che se ho 1 1 fratto a più S questo qua corrisponde all'esponenziale di meno. at eccetera. Va bene, quindi la trasforma T la Plus è utile perché mi permette di analizzare in maniera non dico semplice ma sistematica con calcoli tediosi. Ma diciamo, il calcolo dovrebbe essere un terreno solido su cui lavorare, su cui camminare.

Mi permette di analizzare in maniera semplice il transitorio. Va bene?

Se voglio informazioni poi posso utilizzare in altro modo, voglio informazioni sul regime OK, quindi su situazioni stazionarie senza transitorio e tipicamente li si lavora con sinusoidi OK o con segnali periodici, perché un segnale periodico lo posso trasformare in sommatorie di tante sinusoidi.

E siccome vale il principio di sovrapposizione degli effetti, mi posso chiedere dice benissimo una volta che il segnale è fatto da 10 sinusoidi.

Ok, posso vedere come risponde alla prima sinusoide, come risponde alla seconda sinusoide, come risponde alla terza sinusoide e così via.

E quindi ricostruirmi il segnale in uscita dalla somma di sinusoidi, ognuna pesata per la sua propria amplificazione. Ok.

Chiaro.

E questo Co quest'affare si chiama risposta in frequenza.

Per questo io analizzo cosa succede per una singola sinusoide a quella frequenza, perché qualunque segnale periodico lo posso andare a vedere come sommatori di tante sinusoidi. Va bene, voi gli impianti stereo purtroppo non ce l'avete più.

Negli impianti stereo c'erano tutte quelle righe spettrali che vi facevano degli Alti Bassi, gli acuti, una volta quelle.

Quelle cose là c'era addirittura chi aveva l'equalizzatore e si poteva controllare tutte le frequenze e così via.

Cioè quello era molto istruttivo per capire come funzionano queste cose.

Va bene? Eh sì, esatto, io sto ipotizzando. Ecco, quando calcolo la HDJ Omega sto dicendo OK.

Voglio una funzione che mi dice a quel punto per ogni Omega, quindi per ogni frequenza che io posso avere, come varia questa sinus, come si comporta la sinusoide in uscita?

Quindi se poi fisso Omega e la metto a 10 Hz a un kilohertz eccetera ottengo la risposta per quella frequenza?

Esatto.

Il diagramma che ora voglio andare a fare è un diagramma dove in un'asse metto nell'asse X metto la frequenza va bene, nell'asse y metto il modulo di HDJ Omega.

Questo grafico cosa mi torna?

Mi dice come risponde il mio sistema in maniera immediata, proprio visibile quando lo vado ad eccitare con una frequenza piuttosto che con un'altra?

Cioè ho un'informazione immediata al va di come risponde il sistema al variare della frequenza che vado a mettere in ingresso. Ok, e questo viene fatto con un diagramma che raffigura modulo rispetto alla frequenza oppure fase della funzione di trasferimento rispetto alla frequenza va bene.

In particolare un modo comodo per fare questa cosa è utilizzare una scala logaritmica logaritmica dove nell'asse X metti il logaritmo della frequenza o di Omega.

Nell'asse y utilizzo un'altra, una scala sempre logaritma logaritmica in decibel ma sempre di logaritmo si tratta OKE ora vediamo perché la proprietà di logaritmi è sostanzialmente quella di trasformare prodotti in somma.

Io so che se c'ho due so dovrei sapere se ho due funzioni di trasferimento in cascata H1EH2.

Ok, la funzione di trasferimento totale di quest'affare è il prodotto, questo lo sapete no giusto, sì vabbè questo qua è assodato. Benissimo.

Allora se io utilizzo voglio fare il grafico in decibel di quest'affare.

Il grafico di questo modulo avrà questa forma 20 logaritmo in base 10 di h uno.

Per h due e quindi è come andare a fare il grafico di 20 logaritmi in base 10 di H 1+20 logaritmi in base 10 di h due OK quindi se ad esempio so qual è il grafico.

Di un pezzo della funzione di trasferimento.

Il grafico dell'altro pezzo è solo il grafico dell'altro pezzo della funzione di trasferimento.

A questo punto li sommo diventa banale, OK, ci siete, non devo lavorare con prodotti per questo.

La scala, diciamo la scala logaritmica nell'asse Y diventa fondamentale.

Va bene proprio perché i vari blocchi di amplificazione.

Li descrivo in S, se volete in geomega e quando li metto tutti uni seguiti all'altro ho la moltiplicazione di questi blocchi di amplificazione.

Bene quindi questo è 111 vantaggio del diagramma di podio.

Andiamo a vedere quindi come lavorare su questa su questa cosa.

Allora quando io faccio 20 logaritmi in base 10 di questo modulo?

Io ho 20 logaritmi in base 10 di uno fratto radice di uno più Omega su Omega con 0^2 OKE questo qua è -1 mezzo per 20 logaritmo in base 10 di uno.

Più no vabbè, questo è un mezzo, lasciamolo dentro che tanto conviene, è inutile portarlo fuori.

Ora vediamo perché Omega su Omega con zero, questo sotto radice e questo qua al quadrato. OK, allora vediamo come trattare quest'affare.

Allora qui ho due casi.

Una regione dove dico Omega è molto minore di Omega con zero.

E tenete presente che siamo OMEGA.

Io me lo vedo in una scala X che è logaritmica e quindi spostarsi di una decade no vuol dire spostarsi di un quadratino.

Quindi questa regione dove Omega è molto minore di Omega con zero è una regione quasi subito a sinistra.

Va bene della mia frequenza centrale OK, quindi è facilmente visualizzabile usando nell'asse X la scala logaritmica dire che Omega è molto minore di Omega con zero vuol dire che se già c'è una differenza di 10 1 rapporto 10 col quadrato diventa 100 l'uno. Lo ammazza questo un centesimo.

Ok allora in questa situazione se Omega è molto minore di Omega con zero.

La mia funzione di trasferimento diventa HDJ.

Omega in modulo diventa -20 logaritmi in base 10 di uno e quindi praticamente zero.

Ok, ci siete bene nell'altro caso Omega molto maggiore di Omega con zero.

E in questo caso cosa avete?

Avete la vostra HDJ Omega diventa -20.

In questo caso Omega è maggiore di Omega con zero è l'uno che si potrà trascurare la radice quadrata col quadrato si possono trascurare e avete 20 logaritmo in base 10 di Omega.

Con zero. Ok, bene, quest'affare, se voi ve lo visualizzate in scala, logaritmica vi sta dicendo.

Che ogni dunque vediamo vediamo un po'.

Allora questo se Omega è uguale ad Omega, allora se il rapporto OMEGA dunque vediamo qui se Omega come ve lo spiego, se Omega su Omega con zero è uguale a 10, OK quanto è uguale la mia h?

La mia h questo farà 10.

Qua avete il logaritmo in base 10 di 10 fa -20. Ok, se Omega su Omega con zero è uguale a 100, questa h quanto farà -40 se Omega su Omega con zero?

È uguale a 1000 h. Quanto farà -60?

Benissimo, allora prendiamoci queste informazioni.

Allora come vado a costruire il mio grafico?

Il mio grafico è costruito in questa maniera, qua c'ho DB, questo sarà il mio asse.

Supponiamo che ogni due quadretti ho una decade.

Supponiamo che qua ci sia il mio Omega con zero, quindi qua sono a 10 Omega con zero, qua sono a 100 Omega con zero OKE, qua sono a 0.1 Omega con zero.

Questo è il mio Omega visto in scala logaritmica.

Ipotizziamo che questi siano 20 DB, quindi -20 DB. -40 DB, qua c'ho 20 DB e qua ho -60 DB.

Allora che informazioni ho ricavato da qui?

Se Omega è molto minore di Omega con zero il mio diagramma farà zero, deve fare zero decibel va bene e quindi sotto Omega con zero.

Devo avere una cosa di questo tipo? OK, sopra Omega con zero andiamo a vedere valutiamolo per punti a 10.

Quanto Omega Omega su Omega con zero è uguale a 10 o -20, quindi quando qui c'ho 10 lui passerà da questo punto OK?

Quando qui ho 100 lui passerà da questo punto, quando ho 1000 che si trova qua passerà da -60.

Ora vi faccio notare che sono tutti i punti piazzati su una retta lo vedete va bene e quindi avrò una roba di questo tipo.

Allora il grande vantaggio di usare una scala log Log.

E che mi permette di lavorare con delle rette. OK, dov'è che non ho la retta vicino ad Omega uguale Omega con zero va bene valutiamolo quando Omega è uguale a Omega con zero.

E qui avete.

La la funzione è questa, no la funzione originale.

Quindi quando Omega è uguale a Omega con zero qua avete 1 1 +1 2 avete 20 logaritmi in base 10 di radice di due OK, quindi avete il radice di due.

La radice la potete portare fuori, avete 20 logaritmo in base 10 di due che fa sei DB.

Diviso 2 3 DB quindi avete -3 DB, allora quando Omega è uguale a Omega con zero voi passate da qua, siete sotto di -3 DB, ora capite bene che essere sotto I -3 DB vabbè chi se ne frega, quello sarà il massimo errore no?

Che io faccio.

Se voi approssimate il diagramma con due rette carta e penna, non commettete un grosso errore o comunque non commettete un errore che sia più grande di tre DB, perché è il massimo errore.

Questo è il diagramma asintotico di Bode OK ed è esattamente quello che vi ritorna.

Non l'asintotico Spice ve lo torna.

Pulito.

Però il vostro diagramma di botte va bene, ci siete? OK, vi faccio notare un'altra cosa, se avete vabbè, se avete un'amplificazione ad esempio, avete.

A questo punto a con 0/1 più S Fratto Omega Zero. Ok, come sarà il vostro diagramma di Bove?

Beh, avete 20 logaritmo in base 10 di a con 0+20 logaritmi in base 10 di quell'affare che rappresenta il polo. Ok, supponiamo che questa con zero sia 100 100. 100 vuol dire 40 DB. Ok, questo vuol dire che rispetto a quello di prima, rispetto a questo grafico che abbiamo ottenuto ora, ora io devo sommare 20 logaritmi in basi 10 di 100, quindi devo sommare 40 DB, cioè questa curva, questa stessa identica curva è shiftata verso l'alto di 40 DB.

OK, ecco la semplicità nell'utilizzare questi diagrammi di Bode dove alla fine ho i vari pezzi che si sommano tra di loro e lavoro con rette o pezzi di retta perché diciamo sono cose che posso rappresentare in maniera lineare, a tratti va bene, domanda.

Tre DBE 0,707, uno su radice di due. Sì, c'è un certo c'è un errore del 30%, ma tipicamente quando io lavoro con questi affari e la lavoro in scala logaritmica, quindi quello che ha senso è più l'andamento per decadi che c'è poss allora può sembrare strano dici Ah voglio 100 MHz, se ne ottengo 130.

Sono parenti e sono molto simili.

Non è un problema professore, tutto questo discorso. No, non so se ho interrotto una domanda non sento. Io posso e no, perché le domande fatte in Aula non le sento.

Tutto questo discorso che abbiamo fatto noi vale in ogni caso o solamente se lavoriamo con.

Potenze e quindi ci abbiamo scusi se lavoriamo con non potenze e quindi ci abbiamo 20 logaritmo di 10 cioè qualora avessimo avuto 10 logaritmo di 10 non sarebbe stato tipo tutto diviso due allora se avevate 10 logaritmo di 10 diciamo avete praticamente la stessa cosa ma invece di scendere ecco un'altra cosa importante, invece di scendere di 20 DB per decade perché questa curva ha questa proprietà?

Quando avete un polo questa, la pendenza di questa curva è 20-20 decibel su decade.

Se aveste avuto potenza avreste avuto un decadimento di 10 DB per decade allora stesso modo, ogni volta che si raddoppiava aumentava di tre DB, non di sei giusto?

E di conseguenza quando perché avete un fattore 10 in uscita.

Però diciamo vabbè poi lì dipende un po' dal contesto.

Se lavorerete in radiofrequenza allora lì avete questa, questo, questo fenomeno in nell'elettronica che facciamo noi e che trattiamo tranquillamente.

Insomma che comunque si fa dove si si lavora più col segnale, tipicamente si lavora con segnali di tensione o segnali di corrente, per cui avrete sempre il 20 logaritmi in base 10 che definisce il decibel.

Ok, allora va bene, grazie. Prego.

Vabbè ecco, l'altra proprietà che vi dicevo è quindi avete quando avete un sistema singolo polo, poi avete sempre un qualcosa di costante fino al polo e dopodiché dal Polo potete scendere giù e la pendenza sarà sempre 20 DB su decade. Questo è importante OK, perché è una costante.

Va bene, allora, quando voi lavorate?

E ora mi sto ricordando che diavolo era nel, cioè nell'esercizio Spies.

Però voi dovete calcolare questa frequenza qua.

Voi dovevate calcolare questa frequenza centrale. OK, poi io vi ho chiesto, OK, ora mettete una sinusoide esattamente a questa frequenza che avete calcolato.

Quant'era questa frequenza.

OK, 318 Hz va bene, quindi questo è 318.

Allora quando va mettete una sinusoide a un volt di ampiezza e siete a 318 Hz.

Quindi nell'esercizio che avevamo fatto questa frequenza era avete una cosa di questo genere?

Vediamo un momento il diagramma di bode come dovrebbe risultare dell'esercizio che vi avevo assegnato su Spice lì avevate 1 1 partitore in continua.

Ok che vi dà un fattore, un mezzo va bene, poi avete un polo? Ok, allora il fattore un mezzo in decibel sono -6 DB perché state dividendo per due, quindi il vostro diagramma di bode vi deve partire da -6 in continua OK, quindi avete.

Nell'esercizio Spice che vi ho segnato voi state partendo, facciamo che questo qua è sei DB -6 DBOK, quindi partite da qua va bene poi la vostra frequenza Omega Zero, anzi F zero era abbiamo detto 318 Hz giusto questa qui.

Benissimo allora in questa frequenza F zero voi iniziate ad avere il polo.

Bene e questo qua se ne scende di 20 DB per decade, quindi facciamo che una decade si trova qua un'altra decade si trova qua 20 più o -2 4 6 facciamo che è tre sono più o -18 1 20 sarà qua e quindi quest'affare gli dovrebbe scendere così va bene se questi qua sono circa -20 OK la pendenza dovrebbe essere questa.

No scusate i 20 di biblioteche, quindi deve essere 26 OK perché deve scendere i 20 di bioperteche.

Quindi se partite da sei DB qua deve essere a 05:40 va bene ci siete allora a 318 Hz voi avete -6 DB in realtà attenzione qua siete al polo, quindi avete altri tre DB in meno.

OK quindi l'attenuazione che state avendo quando mettete la SIM da 318 Hz è quindi AF zero avete un guadagno di -9 DB Ok, fate l'inverso e vedete quanto è il guadagno a frequenza. Professore, sì, ma quindi quando io sono a -6 a 05:40 avrò sempre.

Un come dire, il tre i tre decibel di guadagno di spara.

Due no, no, questi sono qua, ce l'ho, questi li ho solo qua, solo al polo.

Esatto, solo alla frequenza, cioè allora io lavoro sempre con i diagrammi asintotici.

Mi va benissimo lavorare con queste linee e sono sempre molto precise, devo solo ricordarmi che quando sono sul polo.

In realtà il diagramma sintotico mi direbbe Sono qui.

In realtà c'ho tre DB di meno ma solo lì o in prossimità.

Però in prossimità veramente molto esatto.

Infatti quando già sono a 3180 OK qui il valore sarà molto prossimo, a 05:40 non c'ho più i tre DB.

Ok OK grazie. Cosa ora? Sì, lo vediamo.

Questo -26 parte da -6 perché il mio circuito non quello che abbiamo fatto, il circuito che vi ho dato da fare a casa era questo.

Ok in continua qua c'ho R ed R.

Va bene, questa è VOE, questa è V OK e quindi voi avete un partitore R diviso R più R che fa un mezzo, quindi la mia funzione di trasferimento la mia HE l'avevamo visto l'altra volta HDS era R due diviso R uno più R due e poi avevate uno fratto uno più SC.

R uno parallelo ad R due, giusto?

Avevate una cosa di questo genere?

Benissimo, come tratto questo qua?

Questo è un prodotto di questo guadagno e di questo guadagno.

OK allora questo lo so trattare perché è una curva che parte da zero decibel e poi scende di 20 DB per decker in questa maniera.

Questo qua invece è un qualcosa di costante che è pari a un mezzo, un mezzo in decibel fa -6, un mezzo OK c'ho un prodotto ma in logaritmo cosa vuol dire la somma e quindi devo sommare -6 costante che è il contributo di questo a questa funzione di trasferimento che quindi è shiftata in -6?

Ok, quindi quando farete gli grammi di botte, poi Arena vi spiegherà, dice, benissimo, allora li insegniamo tutti e 2 1 è questa, l'altra curva sarà questa qua A -6, la somma che viene -6 e poi scende al porto, OK.

No, scende sempre diventi DB per decade.

Ok? E quindi se qua partite da meno?

Se in questo punto partite da -6 qua siete a 05:40 provare per credere, fate la simulazione. Ok sì, io magari ricordo male ma mi sembra che AF uguale 10 F zero valesse -46 di B.

Perché -46 di più?

Magari ricordo male e posso andare anche a simulare adesso, se vuole no, no, no, -46. Quando siete a 146, quando siete a 3103 a 31. 800 qua arriva a -40, a -46.

Allora probabilmente ricordo male io.

Vedete verificato.

Ma vi fa questo parte da cioè voi avete Spice, ve lo sta facendo vedere, parte da -6, OK, è costante alla frequenza F zero, avete -6 meno i tre DB che vi dà il l'approssimazione lineare a tratti, perché la frequenza del po l'avete sempre quei -3 DB.

In basso, dopodiché scende di 20 DV per decade partendo asintoticamente dal punto F zero che parte da -6 OKE, quindi a 10 F zero avete 6-20, a 100 F zero avete 6-40. Sì certo, questo vale solo per un po', no?

Se allora se avete due poli anche lì li sommate.

Quindi se voi avete una funzione di trasferimento a due poli no.

Ad esempio qua avete un polo e qua avete un polo e allora la funzione di trasferimento del primo sarà una roba di questo genere che scende di 20 DB per decade.

La funzione di trasferimento del secondo sarà questa e scende con la stessa pendenza di 20 DB per decade.

Ok, esatto, la funzione di trasferimento del coso globale dell'affare globale sarà questa.

Facciamola più grossa, sarà questa verde comincia a scendere i 20 DB per decade appena incontra l'altro polo scende di 40.

Ora il grafico fa un po' schifo, però.

La prima pendenza è 20, la secondo polo scende di 40.

Se c'avete un terzo polo scenderà di 60 dopo il terzo polo.

Però quello che è importante è che prima nel in tutte le frequenze prima del polo.

Ok, quel polo non fa gioco, non dà effetto, è zero decibel.

Dopo il polo avete 20 DB di decadimenti?

Esatto, va bene.

Altra considerazione, che succede se avete 1 0?

Quando avete 1 0 avete la situazione duale, il polo.

La differenza tra il polo e lo zero sta semplicemente nel fatto che il polo CE l'avete al denominatore e lo zero al numeratore.

Quindi quando avete lo zero e in scala logaritmica vi cambia esclusivamente questo segno meno. Ok quindi.

Quando avete lo zero avete un segno più vuol dire che non scende diventi di B per decade, ma sale diventi di B per decade.

OK? Quindi se voi avete un polo e a, seguire 1 0 fa dritto al polo, scende, diventi di B per decade allo zero, si riassesta e torna costante. Esatto, va bene.

Lo zero sale di 20 DB per decade. Okay, sono sì, abbassa, si abbassa.

Non dico scala logaritmica non te lo fa vedere così in verticale.

Se va tu puoi scendere anche di 100 DB per decade, chi se ne frega aumenti la scala, fai lo zoom, allarghi scala. Professore, quando noi andiamo a fare F zero fratto 10 noi guardiamo il 318 e lo dividiamo per 10, ma perché corrisponde a 05:40 decibel?

Perché deve scendere di 20 DB giusto?

Ma scendere gli eventi DB rispetto al suo valore che aveva al polo che era 6-6 ma io perché dovrei scendere agli eventi DB, non devo fare F zero fratto 10 non ho capito questa cosa qui.

No aspetta scusa perché F zero fratto 10 F zero fratto 10 ah vale -26 no hai ragione 10 F zero scusa OK.

Va bene 10, grazie, non aveva senso.

Va bene, OK, va bene AF09F0 fratto 10, il guadagno è -6, ovviamente OK.

Quindi questo è quello che io mi devo trovare in Spice.

OK questo che cosa vuol dire?

Che se metto una sinusoide allora mi trovo qua, se metto una sinusoide per una qualunque frequenza sotto F zero questa sinusoide verrà attenuata della metà.

Bene quindi metto due volt in ingresso, mi trovo un volt e tutto questo accade finché non arrivo a ridosso di F zero.

Dove verrà attenuato un po' di più, perché a quel punto ho un mezzo ma anche un fattore 0, 707 che è l'uno su radice di va bene.

Quando poi mi trovo a frequenze più alte questa sinusoide di partenza viene attenuata ancora di più.

Quindi se metto due volte in ingresso a frequenza 10 F zero viene attenuata il 26 decibel. OK, ora non so quanto fa 26.

Cosa se metto una sinusoide a frequenza 10 F zero viene attenuata di 26 DB in questo circuito va bene?

Sì R LC diagramma di ipotesi di una RLC è più incasinata.

Ok, non è non è così.

Io vi posso dire che nell RLC avete questa parte in continua c'è OK qui poi avete un decadimento, però il decadimento lì è di 40 DB per decade perché avete un sistema del secondo ordine, avete un S quadro al denominatore. Ok, poi c'è una cosa aggiuntiva in più avete la frequenza di risonanza.

Nella frequenza di risonanza è una frequenza dove in Omega voi avete effettivamente il denominatore che se ne va a zero. Ok, se se ne va a zero il denominatore questa cosa esplode e quindi avete almeno se la resistenza non c'è, quello che avrete è un picco di risonanza qua.

Cosa firmare?

La resistenza infatti se ne va infinito.

Scusa se ho detto male, se la resistenza è nulla, se ne va infinito. Ok, più la resistenza è piccola più il picco è alto. Va bene? Esatto.

E poi ridiscende però sinteticamente molto a sinistra di F zero avete un valore costante molto a destra di F zero.

Vi posso dire che se uno scende i 40 DB per decade.

OK il mezzo, avete la risonanza.

Da cosa dipende i parametri di risonanza?

Ragazzi, io ve lo fate spiegare ad Arena perché ci siamo due lezioni.

Dipende dall'applicazione se io devo fare un filtro ad esempio.

Voi tutti avete le casse dello stereo, no, ce avete uno stereo a casa?

Non vi ascoltate musica solo col telefonino? No vabbè, allora ci sono le casse dello stereo, le casse ci sono.

Se aprite la cassa la smontate e avete due altoparlanti, bene, quello che viene bassi e quello che viene.

Gli alti. OK, benissimo.

Perché?

Perché avete una cassa che è fatta e progettata per è è grande e quindi vi deve vibrare a bassa frequenza e dare ed enfatizzare i segnali a bassa frequenza.

L'altro invece il Tweeter che è più più piccolino e vi dà e vi enfatizza ed elabora meglio e manda meglio pressione a bassa frequenza.

Il segnale però voi non è che ce l'avete scomposto, il segnale è unico che gli state mandando alla cassa e che fate gli mandate lo stesso segnale a tutte e due gli altoparlanti? No?

Giusto al al Tweeter che lavora con i bass.

Dovete cercare di mandarmi un segnale con le sole frequenze. Scusate, il tweeter che lavora con gli alti e gli deve mandare solo le frequenze alte al wfre che lavora con i bassi gli deve mandare con le frequenze basse OK?

Allora l'orecchio umano come sente da 20 a 20 chilohertz di guarda in scala logaritmica? No?

Allora da 20 a 20 chilohertz se voi lo dividete in scala logaritmica diventa una cosa molto interessante.

Perché partire da 22, 102 K 20 K1233 Decay OK?

Avete tre deghe di segnale.

Il centro dove si trova?

Il centro si trova qua OKE, il Centro potete fare la media geometrica, sono 200 per due K sotto radice, 200 per 2000 sotto radice.

Me lo fate sto conto sì.

Vabbè, 633 633 Hz è il punto dove io devo discriminare gli alti e i bassi. Ok, e allora sotto i 633 io gli voglio mandare al woofer, sopra i 633 gli voglio mandare al tweet, OK, come lo faccio? Due filtri.

Ok, cos'è un filtro?

Una roba di questo genere.

E allora mi faccio questo, col mio segnale ingresso qua, c'ho il mio gin e me lo progetto RC per mandarlo al Bufer OK?

Quindi questo qua sarà proprio il mio altoparlantino va bene?

La frequenza deve essere 633.

Quest'affare avrà uno fratto uno più SRC è la funzione di trasferimento, quindi fa proprio una cosa di questo genere, mi prende le basse frequenze e mi taglia le alte frequenze non le taglia benissimo?

No?

Perché per essere selettivo dovrebbe essere proprio decadere così.

Vabbè però lo sto facendo con un circuito RC no?

Quindi proprio non è che posso pretendere di avere di avere chissà che OK.

Però già a sei chilohertz so che i segnali vengono attenuati di 20 di BOK, quindi tutto sommato mi va mi può andare anche bene. L'altro come lo faccio?

E l'altro lo faccio così CR, l'inverno è esattamente il duale.

Questo va al Twitter. Ok, la costante di tempo è sempre quella.

Cambio un po' che qui ho R fratto R +1 su SCE, quindi qua sarà SCR Fratto uno più SCR, questa sarà la mia HDS come la tratto quest'affare e qua c'ho un famoso zero sull'origine, lo zero sull'origine è un qualcosa che mi parte già da 20 DB per decade, cioè parte da meninfinito.

A frequenza nulla che si trova a meno infinite l'asse x sessione scalo ritmica parte da meno infinito quindi sale, così diventi DB per decade.

Ok incrocia questo punto e poi se ne andrà a zero così perché avete 1 0 che sale di 20 DB per decade e poi quando avete il polo si riassesta bene perché avete i +20 DB meno i 20 DB, quindi il polo lo riassesta.

Ok, e questo è un filtro passa così detto passa alto.

Questo passa basso perché fa passare solo le basse frequenze. Ok, e questo qua invece passa alto perché fa passare le alte frequenze. Bene, quando voi attaccate i vostri fili nella cassa, dentro la cassa ci sono due filtri.

Prendete lo stesso segnale, avete un filtro che vi manda le giuste frequenze.

Al Twitter un filtro che vi rimanda le giuste frequenze al buco.

Poi magari i filtri sono un po' più complessi perché sono fatti.

Questo è un filtro del primo ordine, quindi è banale.

Se lo volete fare un po' più selettivo dovete aumentare l'ordine del filtro, quindi inserire altri elementi o altri condensatori o addirittura induttori.

Qualche induttore c'è sempre.

Se fosse stato shiftato verso l'alto sì, ma per fare l'amplificazione non posso usare elementi passivi.

Perché se l'elemento è passivo non amplifico al massimo o è zero OO attendo cioè se utilizzate resistenze, condensatori e induttori scordatevi di andare sopra i zero i zero decibel.

Un amplificatore dovete amplificare.

Avete bisogno di transistor amplificatore mettere potenze OK?

Oliè, potete farlo con un in realtà con un trasformatore si potrebbe amplificare la tensione, però la tensione non state amplificando potenza. Domande sì, professore, mi scusi, sì, dica da casa prima come ha fatto a trovare che F zero uguale a 318?

Me l'hanno detto i vostri colleghi. Ah OK, perfetto, grazie. Era nel.

Nell'esercizio che avevo dato quant'erano i valori e le resistenze.

Allora questo era un K, questo era un KE questa era un microfard mi pare giusto.

Quindi la costante tau deve essere c parallelo delle due R, quindi fa R mezzi e quindi deve essere 10 alla -6.

Per 10 alla tre fratto due e il tutto poi devo sì, ed è questo qua, questo quanto fa questo fa 3 10 alla -3 e quindi fa 10 alla -3 fratto due sono 500 per 10 alla -6 se non mi sbaglio giusto sì, 500 per 10 alla -6. 500 per 10 alla -6 F Zero è uno fratto due p. Greca tau fa 2.006.28/318.

Ok, veniva questo perfetto. Grazie 1000.

Prego domanda da casa.

Eh sì, sì, certo. I nodi sono questo, è collegato a questo questo qua, massa è collegato chiaramente a questo, diciamo così. Non ho capito.

No, no, no, no, così devo essere no, no, perché qua la tensione la sto applicando qua e quindi qui invece la tensione la sto applicando qui OK?

E se io applico la stessa tensione qua e qua c'ho zero, cioè se io uso un solo circuito c'ho due terminali, no?

O entro alla resistenza o entro al condensatore.

Okay, ma se applico la stessa tensione alla residenza connessione usando lo stesso circuito e c'ho zero okay, no, cioè prendere aspetta.

Cioè attaccarlo qua così forse non lo so, però avrei avresti comunque poi 1 1 shift, nel senso che comunque allora sicuramente hai un problema di massa.

Che conviene avere sempre in comune tra tutte e due i circuiti.

Se ti vedi ce ne hai uno che magari c'ha un terminale fisso, l'altro sta variando e l'altro c'ha tutte e due che variano e rischi di avere disturbi. Va bene, però in linea di principio potrebbe sì, potrebbe funzionare, ti sta andando la via al contrario, però OK, sì, c'hai un segno meno.

E c'hai un segno nero, che però non è carino perché è come se tu gli stai dando una sinusoide, no?

E dall'altro lato la sinusoide invertita.

Vero che è attenuata, no?

Però alla frequenza centrale, tu quel quel quel suono non lo senti più.

È il principio delle cuffie, quella là che ti metto, che ti elimini i rumori all'esterno, no?

Le cuffie che ti elimine leggono il segnale all'esterno e te lo mandano cavo alto invertito. OK, qua ti capita quando sei giusto giusto?

Nella frequenza centrale, quindi c'hai una specie di buco in quella frequenza non conviene? OK, va bene.

Domande, scusi Eh, quando ha fatto una spiegazione del perché 318 Hz al collega di primo, perché noi facciamo C per R fra ta e tau è uguale AC per R fratto due, perché in parallelo in quel circuito, in questo circuito qua, ci ho due resistenze uguali, dov'era? Sì, era questo dove l'avevo fatto qua? OK, in questo circuito qua.

O queste due resistenze la costante i tempo tau è CRR uno parallela di R due le due resistenze sono uguali e in parallelo viene R Mens OK OK grazie prego va bene va beh, oggi diciamo dobbiamo fare un po' di Spice, però spero che questo vi sia allora l'esercizio Spies fatelo voi a casa.

Però a questo punto potete riscontrare in maniera più fedele ed efficace. OK, che cosa deve fare questo questo circuitino in in Spice?

La cosa importante è che verificate le tre, diciamo analisi fondamentali.

C'è già un vostro collega che l'ha fatto nel Collaboration Space, quindi potete.

Esatto.

La potete vedere anche come ha fatto le le analisi. Ora gli do un'occhiata, però mi sembrano fatte in maniera in maniera corretta e quindi potete già avere un'attività.

Quello che vi mancava era capire, OK come interpretare il diagramma di Bode e che diavolo vuol dire sto diagramma di bode che mi restituisce Spice? Va bene, è un diagramma di questo tipo e in questo modo io so già se metto un segnale sotto i 318.

Questo è attenuato in un mezzo di sei DB.

OK, se lo metto sopra invece ho un'attenuazione ancora maggiore. OKE, più vado sopra in frequenza e più questo segnale diventerà piccolo. Va bene? OK, domande da casa. Va bene? OK, ci vediamo prossima settimana.
