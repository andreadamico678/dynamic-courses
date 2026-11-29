# 01 Introduzione all'elettronica-it-IT

Okay.

Va bene allora scusate, avevo dimenticato di avviare la registrazione.

Se dovesse ricapitare ricordatemelo o voi che siete qua.

Ma probabilmente è un'esigenza che viene maggiormente anche i ragazzi che sono a casa, quindi interrompetemi anche voi.

Io spero di avere un volume abbastanza alto nel nel computer da da da sentirvi da sentirvi.

Non riesco velocemente a vedere la chat perché non non non sto seduto il giro OK per cui se avete qualcosa interrompetemi pure. Va bene? Ok, allora riprendiamo con la classificazione dei segnali elettrici.

Sostanzialmente allora noi abbiamo due tipi.

È fondamentale disegnare elettrica.

Il primo è un segnale di tipo analogico, è un segnale filologico.

Tipicamente abbiamo due grandezze elettriche, corrente o tensione, e quindi ognuno di queste due grandezze elettriche può essere associato all'insegnante.

Il segnale è una funzione del termine, il segnale analogico.

È una funzione continua, quindi sia nel tempo che nella dimensione.

Ovviamente t OK che avete lungo lungo questa direzione, dovete condividere.

Eccolo qua, lungo questa direzione va bene e può assumere ovviamente qualunque valore. OK, in teoria sarebbe anche molto affidabile, molto preciso però.

Purtroppo quando un segnale analogico viene elaborato da uno stadio successivo che magari fa un'amplificazione o qualcosa, introduce sempre del rumore OK, un rumore che però si confonde col segnale originale, quindi più processate, più rumore introducete OK, io posso minimizzare questo rumore con una progettazione accurata, ma è inevitabile.

Ok, ce l'avrò sempre, va bene.

E più sono gli stadi di elaborazione, maggiore sarà una quantità di rumore che andrà ad alterare il mio segnale originale o la fedeltà.

Se volete il mio segnale originale, voi vedete i segnali digitali?

Il segnale digitale cos'è?

È un segnale che idealmente logicamente è.

Il bit minering DIGIT, cioè una cifra binaria, cioè O11O10, poi in realtà è anche lui un segnale analogico, però è un segnale analogico che vada a interpretare come 1 0 se è al di sotto di una certa soglia prefissata, e vado a interpretare come 1 1 se è al di sopra di una certa soglia prefissata.

Ok che in questa situazione.

Se io introduco del rumore in questo segnalo se il rumore comunque è contenuto, non ho però l'informazione OK, per esempio se andate a vedere questo livello top no il livello il livello di uno. Quindi questo qua OK, se io vado a sovrapporre facciamo vediamo se riesco a fare un disegno qui, se riusciamo a trovare attaccata.

Ok allora se io vado a sovrapporre ad esempio un rumore qua OK e beh però se la mia soglia è qui sotto no, capite bene che questo rumore mantiene comunque il mio segnale inalterato, cioè quello, anche se è un segnale analogico affetto dal rumore.

Siccome devo leggerlo come sei sopra una certa soglia sì, 611, quello non viene alterato da questo rumore. OK, quindi ho un vantaggio nel nell'elaborazione digitale o K di tra virgolette precisione. Poi vediamo.

Non è, non è.

Però non ho ho la possibilità di non di evitare che il mio segnale sia sporcato dal rumore. OK, oggi addirittura abbiamo segnali digitali multilivello, nel senso che qui.

Avete l'interpretazione di un segnale dopo al di sotto di una carta soglia zero, al di sopra della Carta soglia uno.

Nelle memorie flash moderne per rendere le cose un po' più compatte io lavoro con due soglie. Qua c'è il solito bug, scusatemi teams, okay nelle memorie.

Dicevo moderne e digitali.

Il mio segnale invece è diviso in questa maniera avete tre soglie e quindi a seconda di dove si trova il segnale questo lo potete interpretare come 00011011.

Quindi con tre soglie io riesco ad avere.

Due kit di informazione OK, quindi il mio segnale viene conservato nelle memorie come un segnale multilivello bene, cioè qualunque roba si trovi qui dentro viene interpretata come 100, se poi si trova qua dentro viene 0 1, qua dentro 1 0 e qua dentro uno uno OK, quindi come vedete questo?

È un segnale che sta contando bene perché sta facendo 0123 ed è anche affetto dal rumore.

Ma il dispositivo digitale non se ne accorge, non se ne rende conto, ma per lui il segnale è punito. OK, chiaramente una roba di questo genere più complicata da costruire o da realizzare che non una roba con una singola soglia.

OK, qual è il vantaggio di questo rispetto a quello? Questo è più compatto.

Mi permetto di avere un qualcosa di più compatto.

E siccome nelle memorie cerco di andare a mettere sempre più bit di informazioni nella stessa destrina che si dice, diventa fondamentale spingere al massimo la capacità di integrazione, cioè di poter mettere più oggetti nello stesso luogo, in particolare più bit.

Nello stesso posto va bene le memorie flash che avete, quelle che fa micron, quelle che fa Samsung per intenderci oggi lavorano a multibit, addirittura hanno non tre livelli, 7 livelli lavorano a tre bit alla volta, quindi in una singola cella di 9.

Hanno errori di lettura mostruosi che però.

Vengono compensati?

Avete fatto dei codici per caso a tenere i segnali? No.

Comunque ci sono dei codici a correzione di errore, per cui io con dei bit di ridondanza riesco a ricostruire l'informazione originale. Ok, ad esempio io mando 8 Bit, mando delle sequenze di 8 bit da una sorgente a un destinatario e il canale è molto rumoroso.

Ok, allora come faccio a essere sicuro che questi 8 bit arrivano agli integri? Ok, un modo banalissimo è quello di mettere un bit di parità, no, questo almeno l'avete fatto un bit di tempo. Ok, il bit di parità conta il numero di uno o di zeri, diciamo quelli quelli che sono pari.

E dice, sostanzialmente mi permette di avere un controllo sulla base OK, se il bit di parità non mi coincide, ovviamente c'è stata una trasmissione errata e quindi mi faccio rimandare il bit. Ok, questo è un modo molto elementare.

C'è la possibilità di costruire dei codici dove ho l'informazione negli 8 bit più dei bit aggiuntivi che sono funzione degli 8 bit di prima e che permettono direttamente al ricevente di ricostruire l'informazione originale degli 8 bit originali.

Se per caso uno di questi bit salta, uno di questi bit salta o nel chiaramente nei bit di ridondanza o nel codice si chiama codice correzione di errore.

Va bene e quindi mi permette diciamo di diventa molto più robusta la cosa perché perlomeno se ho l'errore in un bit ogni ad esempio ne mando 8+3 di ridondanza, quindi ne sto mandando 11 ma questi 11 bit se un bit cambia di questi 11 io riesco a correggerlo tranquillamente, quindi me ne dovrebbero cambiare due in quella sequenza, quello non riesco a farlo, però c'è sempre una complessiva maggiore.

Bene, le memorie funzionano così.

Per cui mi permetto, permettono anche di avere degli errori in immagazzinamento, tanto poi con questi codici riesco a ricostruire le informazioni originali.

Sono sistemi estremamente complessi, dove c'è dentro un po' di tutto, c'è l'elettronica, c'è l'informatica, c'è le telecomunicazioni.

Perché i codici a correzione degli errori sono argomenti di telecomunicazioni.

Va bene, quindi è 1 1 ambito parecchio vasto e parecchio multidisciplinare.

Ok, altra classificazione, diciamo tra segnali analogici e digitali.

I segnali analogici sono segnali tempo continui OK, quindi sono definiti per ogni istante temporale.

Vabbè e poi uso tensione e corrente.

Però attenzione, ci sono dei C studi dove posso utilizzare anche la carica OK?

I condensatori fanno carico, lavorano carica, lavorano carica del giorno.

Quindi posso utilizzare anche la carica per prima ragione dell'informazione.

Poi di questo segnale io posso fare una prima elaborazione, cioè quella di Campionarlo campionare il mio segnale. Attenzione, ci sono due operazioni differenti, il campionamento e la quantizzazione.

Campionamento vuol dire prendere.

Un campione ogni tot secondi, quindi il campionamento è una discretizzazione dell'istante temporale.

Ok, è distruttivo il campionamento.

Qual è la regola? La frequenza, l'incremento dell'essere?

Il premio di OK avete il premio di che vi garantisce che se il vostro segnale è a banda limitata, se non lo è lo faccio a banda limitata, riesco a ricostruirlo interamente a patto di avere la frequenza di campionamento il doppio della banda, almeno il doppio della banda di OK.

Quindi il campionamento non è distruttivo e questo lo posso fare.

Poi avete invece la quantizzazione.

La quantizzazione invece è la discretizzazione lungo quest'asse. Ok, cioè io non prendo tutti i valori continui che stanno nell'asse y ma prendo dei valori discreti va bene?

Ai quali associo poi un codice.

OK quindi per quantizzare il mio segnale io dovrò ad esempio andare a prendere AA dividere quest'affare in delle fasce OKE poi associare dei codici questo sarà 01234. Professore, scusi i.

Siccome non si è sentito bene, puoi ripetere il concetto di quantizzazione? Sì, il il campionamento è chiaro, no?

È nell'istante temporale, sì, sì, OK.

La quantizzazione invece è una divisione, una discretizzazione, anzi non dell'asse X, ma dell'asse Y OK, il campionamento, il sampling OK è una discretizzazione dell'asse temporale.

L'asse X del di questo grafico va bene, cioè in questo caso è t la quantizzazione è una discretizzazione dell'asse Y OK, il campionamento, quindi la discretizzazione degli istanti Temporali non è distruttiva, perché ho il teorema di Shannon che mi dice che posso farlo a patto che la frequenza di campionamento sia il doppio della frequenza massima del segnale.

La quantizzazione invece lo è.

OK è chiaro come faccio la quantizzazione?

No, divido in tanti intervalli uguali questo range. Scusate questo, non vedete da casa questo range?

OK questa Altezza e quindi qua assocerò il codice magari 00 0 qua associo 001010011100. 101 e così via. Va bene, ci siete, è distruttivo questa quantizzazione e si è distruttiva perché introduce un errore o K nel senso che se vedete io ad esempio nello 01 1 nel codice 01 1.

OK, qui e qui ho due campioni, va bene che sono diversi come altezza, ma se faccio questa quantizzazione saranno gli sarà segnato lo stesso codice.

Quindi in fase di ricostruzione di questo segnale questi due campioni saranno la stessa cosa. OK, ci siete.

Quindi questa quantizzazione introduce un errore che si chiama appunto errore di quantizzazione, e questo ce l'ho.

È caratteristico di qualunque segnale digitale.

L'errore di quantizzazione però è un errore che ho alla partenza, cioè quando converto il mio segnale da analogico a digitale, una volta che il mio segnale è digitalizzato.

Non ho più errori OK?

Sì è un errore che ho rispetta l'analogico però mentre l'analogico ogni blocco che entra dove entra il segnale diciamo metto errore in digitale, lo metto solo qua, lo metto solo all'ingresso, cioè nel convertitore analogico digitale OK?

E posso controllarlo.

Perché se io aumento il numero di codici, quindi di bit, su cui voglio fare la conversione, queste fasce diventano più piccole?

E se queste fasce diventano più piccole, capite bene che l'errore diventa più piccolo, no?

Perché già basta inserire un'altro bit in più, per cui io mi troverò qua un'altra linea in mezzo, no?

E già se mi trovo un'altra linea in mezzo.

Questi: questo e questo qua, diventano due cose diverse. Ok, con un errore che ancora che è un po' più piccolo. Va bene, sì, ricordo che supponeva, diciamo una cosa più teorica, poi ad un filtro passa basso passa basso ideale per esempio.

Questo introduce nella realtà comune degli errori.

No, il filtro lo devo mettere? No, lo devo mettere prima, devo metterlo prima perché un teorema di Shannon funziona solo se il segnale è banda limitato, allora io devo limitare la banda, altrimenti poi ho un problema di aliasing, no?

Cos'è l'aliasing l'aliasing lo possiamo vedere in.

Vedetela in questa maniera io c'ho una sinusoide OKE ad esempio è questa.

OK, allora questa sinusoide si troverà nello spettro, questo è il mio t uguale uno su F zero e qua il mio spettro, cioè F zero.

Quindi la sinusoide sarà rappresentata da una riga spettrale messa qui. OK, allora immaginiamo che io sto andando a campionare.

Ad una frequenza che è sì che è esattamente la frequenza F zero. Ok, se io campiono esattamente la frequenza F zero, io ad esempio campiono qua.

OK poi campiono qua, poi campiono qua.

In fase di ricostruzione cosa sarà il mio segnale? Il mio segnale sarà una continua.

Quindi io perdo questa sinusoide o K se campiono ha la stessa frequenza di questa sinusoide?

Ebbene e mi si riproduce una continua, cioè vuol dire che questa sinusoide qua F zero me la ritrovo qui in continuo. OK, se io campiono una frequenza leggermente superiore, invece io sto campionando qui, poi sto campionando qua +1 pezzo, questo campionando qua +1 altro pezzo.

E questa mi fa una sinusoide mi andrà a fare a bassa frequenza, quindi con una frequenza un po' maggiore di F zero il campionamento il mio segnale me lo trovo qua OK e questa è l'aliasin va bene eh il fatto che mi ribalto.

Giù OK, per questo il segnale deve essere limitato in banda lo devo limitare altrimenti tutto mi serve un filtro perché magari il segnale è limitato in banda, ma io c'ho del rumore e il rumore me lo ritrovo tutto nella mia banda utile OK sotto forma di bassa frequenza, cioè un rumore ad alta frequenza che io come orecchio non riuscirei a sentire.

Un rumore ad alta frequenza logico ovviamente il mio vecchio non riesci a sentire se io campiono senza un filtraggio preventivo.

Tutto questo rumore ad alta frequenza me lo ritrovo a bassa frequenza e quindi me lo sento OKE, mi danneggia chiaramente il mio suono, ecco perché serve ovviamente un filtro prima di campionato.

Questo obbligatorio va bene?

Ci sono altre domande?

Ci siete? Vabbè, un giorno si capirà cos'è questo bug. OK, quindi il un campione digitale è campionato nell'asse temporale e successivamente quantizzato va bene?

C'è una branca dell'elettronica nordica che lavora con segnali campionati ma non quantizzati OK, dove immagazzina l'informazione è sempre sotto forma di carica in dei condensatori.

È un tipo di elaborazione finale, quindi come vedete ci possono essere anche cose abbastanza miste, il campionamento discretizza gli intervalli di tempo, la quantizzazione va a discretizzare i valori di ampiezza.

Che ed è quella distruttiva conversione digitale analogica.

Allora un convertitore digitale analogico è un convertitore che deve prendere n bit digitale e li deve convertire in un'equivalente analogico. Va bene?

Attenzione, il bit è un numero puro, OK?

Ed ha un peso a seconda della posizione.

La potenza di due, quindi c'ha il peso due alla 0, 2 alla uno, 2^2 eccetera. Ok, poi devo convertirli in segnale.

Il segnale è un qualcosa di dimensionale, quindi può essere tensione o corrente, quindi poi devo moltiplicare questo numero puro per un valore di tensione o corrente.

Tipicamente viene chiamato il fondo scala.

OK, perché il valore massimo è possibile questo qua? OK, l'operazione che si fa è una roba di questo genere.

Avete un bip di uno che è il bip più significativo, bip di due, bip di n non è significativo, e invece di moltiplicare per due alla 0, 2 alla uno eccetera e moltiplico per due alla -1, due alla -2 eccetera due alla -2 e la stessa cosa sono sempre le potenze di due però.

Parto con il più alto da qua uno e poi vado a scendere, documentare uno, tanto poi il B di fondo scala mi recupero io OK, questo perché faccio questo gioco, perché così quando tutti questi qua sono a uno OK, avete il massimo valore possibile, la pensione di uscita non vi supera la B di fondo scala? Bene.

Cos'è la B di fondo scala?

Se voi avete un circuito alimentato da zero a 5 volte, è chiaro che il vostro segnale di uscita non può superare i 5 volte.

Non può andare nemmeno 18 volte al 18 dello zero.

Quindi il B di fondo scala sarà 5 volte e devo garantire che quello che c'ho all'interno sia un numero minore di uno.

OK, è un mezzo +1, quarto +1 ottavo +1 0.

È minore di uno, tende a uno, è minore di uno OK, quindi non supero il mio fondo scala il il piccolo cambiamento di tensione va bene è determinato da meno significativo, quindi da questo p con n OK ed il basso.

Più piccolo quindi è il less di mitica bit è è una roba di questo genere a cui corrisponde una variazione di tensione pari AD di fondo scala diviso due elevata n. Sì, sì, questa è la massima tensione che io posso produrre. No?

Se io c'ho un circuito che è alimentato.

Da zero OKA facciamo 5 volte quindi possiamo fare 1250134 5678 alloggio 1 2 35678.

Facciamo che questo è zero e questo qua è V di fondo scala.

OK voglio fare un convertitore a tre bit, va bene a tre bit che vuol dire devo dividere questo intervallo diciamo da da zero AV di fondo scala, quindi facciamo che questo è 5 volt o K questo qua è proprio zero volt, lo devo dividere in 8 parti, quindi 12345678. ********* intervallo OK allora se ho il codice 00 0 mi devo uscire questo livello di tensione, se ho il codice 00 1 mi deve uscire questo livello 01 0 questo 011100101110111OK non posso superare il vidifondo scalo.

OK, come lo faccio? Questo?

E questo lo faccio con B uno fratto due più, B due fratto quattro più B tre fratto 8 OK per B di fondo scalo va bene se faccio minimo con un multiplo questo è.

Video fondo scala diviso 8 e poi qui avete il vostro quattro B 1+2, B due più B tre o K, che è la notazione che vi trovate normalmente, no, cioè il bit meno significativo per due elevato a zero, quello successivo per due elevato a uno, quello successivo ancora per 2^2, OK, ma questa quantità è maggiore di uno.

Va bene, quindi io faccio video tutto questi intervalli lo riscrivo in questa maniera e sono sicuro che il tutto non si prende il fondo scalo OK, chiaro come esempio diciamo ero un po' più va bene.

Vi faccio notare che il video fondo scalo non lo raggiungete mai, ma siete sempre un LSB sotto.

Okay, va bene anche sto bug. Maledetto.

OK, allora viceversa, sì, sì, scusi, la risoluzione convertita e il numero di B.

No scusa scusi, la risoluzione del convertitore è il minimo in dimensione, questo qui, cioè questo salto qua, no?

Se vedete 0 5 volt e virifondo scala diviso 8 quindi 5 volt diviso 8, quanto fa?

Quando faccio diviso 8 diviso 8 5 8 diviso?

Sono 0, 625 volt OK 16 bit qualità audio CD due elevato a 16 e 65. 536 siete informati che dovete sapere 5 volt 65.536 diviso sono 76, 29 cocci microvolt.

Quindi un convertitore analogico digitale a 16 bit lavora e opera su step dell'ordine di meno di 100 microvolt con 5 volte di tensione OK, quindi estremamente preciso.

Ciò nonostante il nostro orecchio ha una qualità superiore. Ok, professore V Zero, cos'è che simboleggia V zero?

Dov'è V zero? Sì, la formula.

Ah questa scusa.

Lei vede da casa questo qua.

L'uscita nella formula soli V zero uguale B 1 2 alla -1.

Quel buzzer è tensione di cosa? L'uscita?

Attenzione, l'uscita.

La tensione di uscita del convertitore analogico digitale il convertitore scusate digitale analogico.

Il convertitore digitale analogico ha un ingresso che è un numero di bit.

Questo lo vedi il disegno qua sotto questo qua. Ok, qua c'è l'ingresso, un numero di bit 8 bit.

Oppure facciamo quell'esempio di prima, tre bit, tre fili. Va bene, ognuno di questi fili può portare un segnale alto a un segnale basso 1 0 OK, l'uscita questa qua sarà un segnale analogico che va da zero a 5 volte OK?

E che valori assumerà questo B zero?

Li devo assumere secondo questa legge quindi può assumere solo gradini.

Okay, okay, va bene, grazie, va bene.

Gradini che però sono a passi di 625 millivolt di altezza, perché attenzione, a quel punto, OK, grazie, prego.

Viceversa, abbiamo.

La conversione analogica digitale OK, un segnale viene convertito da analogico in digitale.

Se riesco ad associare a un valore diciamo continuo OKA fare una quantizzazione di un valore continuo a quantizzarlo in tanti in un certo numero di bit bene, quindi devo prendere il mio spazio, dividere un certo numero di intervalli, vedere dove sta.

Diciamo il segnale in quell'istante dove sto campionando e associare una codifica un codice va bene, in questo caso l'equazione è quella lì, sostanzialmente avete un segnale. Vabbè, l'operazione diciamo è abbastanza semplice, la la cosa importante invece è l'errore di quantizzazione, OK.

Perché dico X? È il mio segnale.

Attenzione che questo qua sembra strano, perché sembra che è messo al contrario, no?

Dove questo qua è dove quello a destra è l'ingresso, quello a sinistra è l'uscita.

In realtà, siccome questo è il disegno del convertitore digitale e analogico, il disegno del convertitore analogico e digitale l'hanno fatto in questa maniera, cioè invertendo il simbolo però si va sempre da sinistra a destra, quindi a sinistra avete l'input, a destra avete l'output OK.

Quindi state applicando a sinistra un segnale analogico e volete convertirli in un output che è digitale. OK, il lavoro che si deve fare è il lavoro che avete visto, che abbiamo visto qua ad esempio no, qua avete un segnale analogico e prima viene associato il codice 0 0, poi il codice 0 1, poi il codice 1 0 e poi il codice 1 1.

OK quindi?

Viene una roba di questo genere, ovviamente campionato e così via.

Quello che diventa importante è qual è l'errore di quantizzazione. Ok, l'errore di quantizzazione lo potete definire in questa maniera.

L'errore di quantizzazione è un errore, ovviamente un segnale analogico, quindi di y lo possiamo chiamare ed è dato dalla differenza tra il segnale originale, cioè la mia V con X che può assumere qualunque valore.

È il segnale corrispettivo no riconvertite in segnale digitale, corrispettivo ma riconvertito ovviamente in analogico con la formula ideale OK quindi questo segnale sostanzialmente a gradini OK che assume solo i valori di scherma.

Ovviamente questo errore sarà minore del vit meno significativo.

Non so se è chiaro, Eh, lo sapevo.

Aspetta, allora io c'ho, questi sono gli assi. Va bene, qua abbiamo il mio segnale e qua abbiamo il numero di bit. Ci ho la tre bit.

Ok, 0000010100111001011101111, va bene, OK, io ho questi istanti di campionamento, quindi facciamo ogni due ta, ta, ta, ta ta.

OK, allora quando vado a campionare ad esempio il mio segnale non so qui OK, io vado a leggere questo valore OKA questo valore però quale codice associo associ il codice 01 1?

Quando lo 01 1 lo andrò a ricostruire a riconvertire in analogico?

Il suo valore in uscita non sarà questo originale che ho letto, ma sarà questo giusto?

Quindi l'errore di quantizzazione il mio VY è questo qua, OK?

Cioè questo punto è la mia BXO K.

Questo punto qua invece questa base che cos'è?

È il mio segnale ricostruito con V di fondo scala con la formula OKE.

Quindi qua avete il vostro B 1 2 elevato A -1 più B due e due elevato A -2 più B 3 2 scusate due elevato A -3 giusto?

Andate a vedere la formula precedente, d con x meno quest'affare e esattamente il vostro d con x giusto ci siete? Ok, l'ingegnere si esprime con disegno, non c'è niente da fare, fatto un disegno fatto bene fuga ogni dubbio, va bene?

OK, ovviamente l'errore di quantizzazione è sempre minore di un LSB, no?

Se io ho il V di fondo scala diviso due elevate n, il mio è di con Y sarà sempre minore di V di fondo scala diviso due elevate n.

Non ci piove, professore, e quel quindi virgolette non sarà sempre minore di VDFS fratto due alla n, che sarebbe l'altezza del nostro gradino, giusto è l'altezza la distanza tra i due codici? Esatto, l'altezza del gradino. OK, sì, quella intendevo. Grazie, perché ovviamente.

Eee lì dentro.

Quindi io lo vado ad associare a quello al livello più vicino, in questo caso a livello basso no, perché se fosse uguale all'altezza del gradino sarebbe il codice, quello di sopra non ci sarebbe errore in quel caso no? OK, perfetto, grazie. Vabbè, poi lì dipende da da come è fatto l'algoritmo eccetera.

Ci sono anche quelli là che associano.

E il codice 00 0 al basso, ma il codicezerozerounoamezzols. de poi vanno A1LSD sopra eccetera per evitare problemi di Ops robe un po' strane. Però va va bene, diciamo questo livello di cose, va bene così, poi bisognerebbe vedere con i numeri negativi che succede eccetera ancora stiamo lavorando con i positivi, ma questi poi li facciamo fare i digitalisti OK.

Vabbè, e qua potete vedere sostanzialmente quello che vi avevo fatto vedere prima, no?

Qui voi avete come viene associato sostanzialmente nell'asse X un segnale.

Queste sono le caratteristiche dei convertitori analogico digitali, no?

Io devo associare ad un valore che va da zero AV di fondo scala, quindi un valore che leggo nell'asse X un codice OK e la legge con cui lo associo è questa.

Ecco qua accade quello che vi dicevo nella mia.

Nel mio disegno precedente io associavo da zero qua il DFS diviso 8.

A tutto questo spazio associato il codice 00 0 qua in realtà in maniera un po' più corretta mi associa solo mezzo 00 0 e poi questo spazio a 00 1 è un po' più corretto perché passa esattamente per la bisittrice.

OK col metodo che ho disegnato io avete 1 1 shift di livello.

Vabbè però vabbè sono dettagli.

Poi dipende da come volete fare il convertitore, dall'uso che deve fare il convertitore, eccetera.

In questo modo l'errore con questa tecnica, l'errore di quantizzazione è un errore che può essere è sempre minore di una LSB, però può essere positivo o negativo e quindi avete mezzo LSB positivo o mezzo LSB negativo. OK, cosa è chiaro? Ci siete, va bene. E infatti.

Se andate a vedere questo è esattamente il vostro errore di quantizzazione no, è il grafico del errore di quantizzazione.

L'ampiezza è sempre un LSB, ma va da meno 05A05 OK se utilizzate la tecnica più semplice chiaramente che ho usato sopra, poi partite da zero, salite fino a uno e poi riscendete a zero.

Avete questo dente di ****?

Un po' un po' diverso va bene?

Domande OK vabbè qua avete 1 1 esempio, un convertitore a 10 bit digitale analogico a un video di fondo scala I 5 12, qual è l'uscita per un codice binario 110001 eccetera.

Qual è l'l SB qual è la dimensione delle MSB?

Se uno si fa i conti poi alla fine ottiene applica le formule.

A questo codice corrisponde 3. 925 volt l'l SB è 5 millivolt perché è 5 5.12/2 elevato a 10 OK, quindi 512/1024.

Okay, e poi l'm SB invece questo diviso 2257 okay ci serve MSB è il most significa bit, cioè il bit più significativo.

LSB è il bit meno significativo, c'è la cifra più piccola no?

Lei c'ha la sequenza di bit B1B2BN. Ok, B uno è quello più significativo, bene quindi quando si sposta, B uno è quello più a sinistra della sua cifra, quindi è quello che sposta maggiormente, quindi può essere o tutto su o tutto giù OK, quindi se c'è vuol dire che sta mettendo mezzo fondo scala. Perché B uno?

Per due elevato A -1 OK il meno significativo è B uno.

Per due elevato a meno m OKE, quindi mezzo fondo scala è 512/2 che fa due e 56. Questo 5000 volte è LSD è 5. 12/1024 OK.

Un convertitore Ada un minimo moscale 5 volt.

Qual è il codice digitale per un input di una e due volt?

Qual è la tensione che corrisponde ad un LSB del convertito? Va beh, la risposta qua bisognerebbe.

Farsi un po' di conti, ma sostanzialmente erano quei conti che mi sembra si facevano comunque a scuola, con la divisione eccetera.

Con il resto si torna indietro e vedo che l'avete fatto in qualche altro corso di o di o di informatica o di calcolatori.

Come convertire 1 1 numero sostanzialmente di un in un codice binario LSD è banale perché comunque basta fare 5 volt diviso.

Due elevata 8 che è 456.5 1000 OK domande.

Professore, potrebbe spiegargli di nuovo come si calcola la VLSB la V di LSB Dovete fare la VDFS diviso due elevata n dove è il numero di BE per la Max allora VFS.

Divisodueelevata. no KVMSB la massima EVFS diviso due, perché è quello più significativo.

OK ragazzi, lo trovate qua.

Dall'equazione, l'equazione è questa, giusto questa qua?

Allora il più significativo è questo qua.

Quindi è B 1 2 elevato A -1 per VFS il menosignificativoequestoquaquestoems. be questa è l SB.

Ovviamente tutti e due vanno moltiplicati per VFS per ottenere equivalenti intenzioni. Ok, ci siete? Ok grazie, prego.

Va bene, allora queste slide ve le trovate sul teams, perché io ho creato un quaderno OneNote dove sostanzialmente vado a mettere.

Queste slide qua ci vado a scrivere sopra, quindi ognuno di voi ha un c'è uno spazio comune, c'è una propria area?

Avete una propria area?

Se lo collegate OneNote diciamo vedete la versione che è già integrata su teams, ma potete anche aprirlo con un OneNote diciamo per desktop EE quindi sincronizzarlo anche col teams, avete una vostra area personale dove eventualmente possiamo anche fare ricevimento eccetera.

Quindi se lo facciamo.

Off line possiamo anche utilizzare questo strumento e quest'area che è disponibile a tutti per voi sarà sola lettura, ovviamente dove io metto queste queste slide e sostanzialmente ci scrivo sopra.

OK, vi dovreste trovare una roba di questo genere. Vedete qua.

Avete raccolta contenuto a punti di lezione? Va bene, qua avete sia il syllabus che vi ho fatto vedere prima, sia.

Questo che vi sto facendo adesso. OK, va bene, a questo punto facciamo eh, facciamo l'altra pausa, va 5 minuti.

Allora professore, mi scusi adesso, professore.

Sì, e non so se è un problema mio, però la vedo in green screen con sfondo praticamente lo schermo che sta condividendo.

Ho toccato qualcosa che non dovevo toccare. Professore, prema il tasto destro sulla l'icona della videocamera.

Videocamere? Ok, qua ci siamo, dovrebbe andare così, ci siamo. Ok, va bene, no, cercavo un monitor qua da però non mi vedo. Ok allora.

Dunque andiamo a vedere alcune convenzioni.

Per poter diciamo notazioni sostanzialmente per poter manipolare un po' meglio i segnali o le grandezze che venivano trattate, esiste una classe di circuiti dove nei quali vengono applicati dei segnali di lollima segnali PC questi segnali di polarizzazione OK.

Perché ho circuiti non lineari, mi serve mantenere questi circuiti in un determinato Stato, OK, quindi questi segnali di polarizzazione mantengono questo dispositivo in una certa regione di funzionamento.

Va bene e mi servono per questo.

E sono segnali in continua.

Poi il dispositivo una volta che viene mantenuto in questa regione di funzionamento, perché deve fare?

Un'operazione specifica a questo, a questo diciamo segnale di polarizzazione, viene sovrapposto un cosiddetto piccolo segnale. Ok, il piccolo segnale cos'è?

È una variazione rispetto al punto di lavoro.

Bene il perché vi sarà chiaro dopo, però immaginate, esiste una classe di circuiti dove vado a sovrapporre.

Due classi di segnate, uno costante OK che mantiene la polarizzazione e un'altro sovrapposto.

È un piccolo segnale, una piccola variazione rispetto a questo punto di lavoro.

Di conseguenza avrò un segnale totale che è la somma di due delle due componenti, quella continua e quella variabile OK di piccolo segnale di T.

Allora per distinguere queste due quantità, utilizzo la seguente notazione o la seguente Convenzione, indicherò le quantità totali.

Va bene quindi Total Quantities con una lettera minuscola e un pedice maiuscolo, quindi ad esempio di piccolo p grande sarà la tensione OK totale fatta dalla componente continua.

Più la componente incrementale di piccolo segnale o variabile nel tempo. Bene, stessa cosa un piccolo p grande quindi lettera minuscola Pedice Maiuscolo OK Eh.

Ad esempio ve lo trovate qua BT OK lettera minuscola pedice maiuscolo che rappresenta tutto il segnale.

Le componenti in continua, quindi le componenti DC dette anche lo vedremo dopo bipolarizzazione o di bias tipo bias OK vengono indicate con lettere maiuscole e pedice maiuscole a me quindi ad esempio DDC oppure IDC OK, quindi questo sarà il segnale totale.

Questo sarà il segnale fisso costante di polarizzazione VC.

A questo segnale costante fisso di polarizzazione, di bias o altro si sovrappone un piccolo segnale che viene indicato con lettera minuscola 16 minuscole OK.

Non ho indicato però un piccolo segnale.

Tipicamente è una funzione del tempo, quindi questo è un di SIG. Pure un sig.

Funzione del tempo. Questi sono costanti, quindi non sono funzioni del tempo.

Il totale sarà ovviamente anch'esso funzione del tempo. Ok, ci siete, va bene, poi va bene.

Componenti come recettori sono indicati in maniera indifferente con RX oppure R piccolo con XOR grande con x le conduttanze sono indicate condivido X eccetera, ma insomma sulla sui componenti, solo sui segnali c'è questa notazione.

Sostanzialmente va bene questo tipo di notazione, perché faccio una roba di questo genere, perché lavoro con circuiti.

Non lineari, ve lo anticipo qui.

Sostanzialmente io applico una tensione per esempio, e ottengo una corrente.

Questi due sono legati da un legame non lineare e anche questi due sono legati da un legame non lineare, e in teoria anche questi due sono legati a un legame non lineare, però se questi due sono piccolini.

Se il segnale è piccolo io posso sviluppare questo BPE questo IP se volete, o comunque BT funziona in più eccetera in serie di litello e trovare tra questi due di piccolo segnale un legame lineare.

Ve lo accenno. Ora, se non lo capite non vi è chiaro, non vi preoccupate, lo riprenderemo dopo, ma è per dirvi dove andremo a parare.

Capite bene che se.

Tra questi due, in un circuito che funziona in maniera non lineare tra riesco a trovare una dipendenza lineare tra degli elementi, posso andare a studiare con il mio circuito con tutte le regole e le nozioni di elettrotecnica, cioè il circuito diventa un circuito lineare per il quale una soluzione informativa.

Per il quale posso utilizzare dei trasformati della classe e lavorare anche in frequenza.

Cioè ho degli strumenti estremamente potenti che mi dicono come funziona un circuito complesso e non lineare. Ok, devo capire come trattare questi oggetti.

Va bene. Professore, mi scusi DC, Che cos'è che indica?

Qui sta per Direct current.

E un modo per indicare la componente continua. Ok OK, diciamo quello che è in italiano è CC corrente continua, ma comunque rappresenta proprio un segnale in continuo, quindi costante OK, contrapposta da C che sta per alternate current corrente alternata, quindi variabile nel tempo. Ok, sì, giustamente.

È un corso elettronico, qui immagino che qualche annotazione ve l'abbiamo data in elettrotecnica, ma a volte possono possono sfuggire, OK, vabbè, altre domande. Ok, vi ricordo che avete già incontrato questi oggetti, questi signori dolorosi.

E sono i generatori, quattro generatori controllati, generatore di tensione o corrente, controllare in tensione o corrente, a seconda del tipo di generatore possono essere due, a seconda del tipo di controllo possono essere due. Avete quattro possibilità, generatore di corrente, questo controllato da una tensione p uno e questo sarà uno dei più usati.

Perché uno dei più usati?

Perché in realtà un transistor lavora così? Ok, questo è un modellino ideale che rappresenta in maniera abbastanza fedele il comportamento di un dispositivo transistor.

Ok purtroppo col generatore ricorrente, quindi dobbiamo abituarci a ragionare anche sul corrente.

Questo è quello più semplice che si capisce un po' di più, è un generatore di tensione controllato in tensione e questi diciamo va beh, sappiamo che ci sono sono pochi usati, generatore in corrente controllato in corrente, generatore di tensione controllato in corrente. Va bene, gli acronimi sono questi qua, quindi quando leggerete questi acronimi.

Non cascate dalle dalle nuvole, ma cercate di sapere cosa cosa sono. OK, questo è il voltage controllo, quindi controllate l'intenzione card source della di corrente voltage controllo volte source, controllate in tensione della di tensione e così via. Ricordatevi l'inglese, l'autore può mettere le cose al contrario, quindi prima viene il controllo e poi il source.

La sorgente? OK, approccio al problem solving.

Vabbè allora facciamo un po' un po' di chiacchiera, però poi diciamo, sono delle delle cose che dovrebbero venire abbastanza naturali dopo che avete fatto tre anni di ingegneria, no?

Soluzione dei problemi, impostare il problema nella maniera più chiara possibile, fare una lista delle informazioni note e dei dati che vengono forniti, definire le incognite che devono essere trovate per risolvere il problema, fare una lista delle assunzioni, sviluppare un approccio da un gruppo di possibili alternative.

Quindi avete gli spazio lì?

Manovra cioè credo di cercare di seguirne uno, fare un'analisi e trovare una soluzione al problema, controllare i risultati, valutare la soluzione e utilizzare eventualmente un programma di simulazione Circuitale per verificare se quello che avete impostato. Ecco, va bene, quindi questo è un po' l'idea.

Di una analisi, di una risoluzione, di un problema circuito che dovrebbe stare alla alla base. La verifica.

La verifica di quanto state affermando, di quanto state facendo, di quanto state scrivendo può essere fatto come livelli o come abbiamo visto, come simulatore.

Ma una prima verifica deve essere fatta anche a livello carta e penna, e la dovete fare voi, ed è la verifica di un valore ragionevole.

Cioè quando ottenete un risultato numerico.

Questo risultato numerico deve essere ragionevole.

Se a fisica uno trovate che la Mosca pesa un chilogrammo, vi dovete fermare e dire non può essere OKE, dovete ricominciare con ora.

È chiaro che la Mosca non può più fare un chilogrammo perché voi avete dimestichezza con le grandezze umane tra virgolette, come il peso, la massa.

E quant'altro che non avete assolutamente dimestichezza con queste grandezze elettriche che sfortunatamente hanno un'estrema reazione se voi pensate alla resistenza o alla resistività o addirittura degli elementi quando passate da conduttori a isolanti.

Credo che avete una delle grandezze condurreli di variazioni più ampie possibili in tutta la fisica o K anche solo le resistenze commerciali possono andare da home fino a megahome, ma addirittura se andate a parlare di resistenze, di fili di rame.

Arrivate anche ai million.

E se parliamo di resistenze che devono essere date nei circuiti di potenza dove non deve passare il segnale e quindi dobbiamo avere isolanti, possiamo andare anche su theraw? OK, quindi avete variazioni estreme.

Ogni ambito circuitale chiaramente ha il suo range di grandezza.

Non troveremo mai una capacità di un farad, perché è una roba enorme, OK?

Non troveremo mai un motore di Harry, non troveremo mai Pico Harry ma troveremo Pico fara. Ma è micro fara?

Queste sono le grandezze. OKE, una cosa che dovete fare quando facciamo gli esercizi è avere un'idea del range di grandezza in cui stanno gli oggetti con cui state lavorando.

O che state manipolando?

Questo è fondamentale e anche questo fa parte del linguaggio.

OK quindi Power supply tensione di alimentazione rettifici 10 20 volt OK anche più bassi sul volt non li non li useremo, non ci sono atti direzioni che avrebbe sul volt.

Di di alimentazione resistenze tipiche da decine a giga OK da decine di om a giga con poche eccezioni.

Le tensioni continue non possono mai superare le tensioni dell'alimentazione.

Se avete un circuito che è alimentato da zero a 5 volt non potete scendere sotto lo zero e non potete salire sopra i 5 volt.

OK, ci sono delle eccezioni, si chiamano circuiti a pompa, di carica eccetera e così via, ma non li faremo.

Quindi nel nostro mondo di elettronica uno non avremo mai robe di questo genere.

La ampiezza, picco picco di un segnale variabile di un segnale sinusoidale di una c Signal un segnale.

In alternata in un segnale variabile non può mai eccedere la differenza delle tensioni di alimentazione.

Se la vostra alimentazione tra zero e 5 volte il segnale picco picco deve stare lì dentro.

Se avete un'alimentazione da -2 a +2 volte, quindi un'alimentazione duale da negativo a positivo non può stare, non può andare sopra di +2 volte, non può scendere sotto -2, OK.

Su questo dovete fare attenzione sempre nei valori ragionevoli. OK, le correnti nei nostri circuiti vanno da micro ampere a centinaia di milliampere o K, quindi se trovate 10 ampere di corrente, 9 elezioni o K probabilmente il motore.

Elettrico di qualche cosa di un'automobile va bene, ma non è elaborazione di segnale. OK, alcuni concetti importanti dalla teoria dei circuiti sostanzialmente dall'Elettrotecnico cosa mi serve sapere?

Cosa mi serve che voglio ripassiamo allora?

Le analisi che facciamo fanno uso di tutta una serie di tecniche che vengono alla teoria dei circuiti.

Quindi quello che dovete conoscere e rivedere bene sono delle correnti e delle pensioni.

Metodi sistematici per la risoluzione dei circuiti, cioè metodo dei nodi e delle maglie.

Il metodo delle maglie lo potete buttare a mare.

Il metodo dei nodi è fondamentale, metodo dei nodi importantissimo, cioè proprio nodo leggi il CO nodo leggi il costo alla trota leggi il collo, trota, sistemi di elevazione, risoluzione importantissimo.

Ed è peraltro il metodo dei nodi lo stesso metodo usato dai simulatori circuitati.

Va bene, quindi io vi 8 1 pezzo di elettrotecnica, OK, almeno per quello che serve a me.

Poi Division, cioè partitori di corrente e di tensione.

Avete due resistenze in parallelo? OK, state buttando una corrente su questo parallelo di resistenze.

Dovete sapere immediatamente qual è l'equazione.

Della corrente su una resistenza o sull'altra resistenza. Va bene, avete due resistenze in serie?

State applicando una tensione a queste due resistenze in serie.

Dovete sapere immediatamente qual è la tensione che carica di una resistenza o di un'altra resistenza. Ok, altro concetto importante, teoremi di temi e pinotto che vi permettono di ridurre.

A dei circuiti banali reti complessi. OK, voi avete una rete con un generatore e un groviglio di resistenze. Benissimo, tutta questa rete diventerà un unico generatore e un'unica resistenza delle resistenze di termini.

Come faccio a calcolare il valore di questo generatore?

Come faccio a calcolare il valore di questa resistenza? Lo dovete trovare.

Bene Norton, avete un groviglio di resistenze e un generatore pensiero corrente.

Il circuito si riduce a un generatore di corrente e una resistenza.

Come faccio a trovare il valore di questo generatore di orton equivalente?

Come vedere il potere?

Come faccio a trovare il valore di questa resistenza? Lo dovete sapere. Va bene, quindi questo mi serve.

Che andate a ripassare di elettrotecnico o qualche cosa la vediamo anche qua.

Ovviamente partitore in tensione.

Adesso incontrerò circuiti dove che posso schematizzare in questa maniera.

Due resistenze in serie.

È una tensione applicata qui.

E io voglio sapere qual è la tensione che cade su R uno con la tensione che cade su R due o K attenzione, quando lavorate su un circuito o con delle equazioni circuitali, dovete sempre fare un disegno. Sempre.

E su questo disegno dove giudicare i versi delle tensioni o delle correnti che sono versi convenzionali, rispetto ai quali scrivete la formula OK, perché attenzione, se voi dov'è qua segno.

Mettiamo che voi avete questa resistenza o KE questa resistenza, mettete questo verso di tensione, questa sarà la vostra V icona e mettete questo verso di corrente, questa sarà la vostra icona R.

In questa situazione se vedete la tensione positiva qua, negativa qua e la corrente va da positiva al negativa, queste è un sistema di riferimento accordato, OK, nel senso che la tensione è accordata con verso l'agopuntura.

Va bene allora quando disegnate una roba di questo genere la legge di ohm si scrive wcon a uguale R per i OK.

Quindi questo qua scrivetevi con a uguale R per icon R però nulla vieta di poter fare una cosa di questo genere icon a lo indico in questa maniera, questa sarà la mia resistenza R, ma la mia icona R la vado a prendere in questa maniera.

Questa è una Convenzione, la scelgo io.

Questa è una Convenzione, la scelgo io.

Ok, il punto chiave però è che io devo scrivere una formula che sia coerente con la Convenzione che scelgo.

Solo allora mi tornano le cose. Ok, questo è un trucchetto che elettrotecnico forse.

Sfugge, non lo so se ve lo dicono che o no lo devi imparare da solo.

E quindi scrive Strafalcioni.

Se invece andate in maniera sistematica, mettete versi delle tensioni, delle correnti, fate un disegno e poi scrivete sul disegno le equazioni, tutto vi torna. Ok, perché in questo caso non ho più, RI non è così.

Beh, questo è B con a uguale meno R per i con AR perché i versi non sono accordati, OK, quindi come vedete io per lo stesso oggetto posso avere due equazioni differenti.

Perché ho due disegni differenti.

Quindi ricordatevi, il disegno da solo non vuol dire nulla.

L'equazione da sola non vuol dire nulla.

OK, dovete fare un disegno, mettere i versi di tensione e corrente e poi scrivere un'equazione accordata.

In realtà il trucco è quello che la legge Yom non è V uguale RI.

Ma è Delta i uguale AR per i OK, cioè la tensione dove la corrente entra meno la tensione dove la corrente esce che uguale ad R per i allora se lo leggete così diventa chiaro va bene OK, quindi attenzione a questi accorgimenti, allora andiamo qua in questo circuito.

Io voglio andare a vedere in funzione di icon S dei valori e resistenze, qual è il valore ID due e il valore di V uno. Va bene?

Allora vi prendo una corrente di riferimento che quest icon S che sto disegnando così come se fosse una corrente di maglia, ma in realtà è l'unica corrente che va qua. Va bene, quindi questa qua è la icon S ed è comune a tutto il circuito.

La prendo con queste direzioni.

Attenzione, la prendo con i versi accordati.

Quindi faccio più e faccio -1 po' più o meno e quindi le con S così. OK, perché?

Perché mi viene comodo scrivere le equazioni.

OK allora in questa situazione io cosa ho?

Leggi il Vir coff delle tensioni.

Questa tensione V con S è uguale alla somma di queste due tensioni. Va bene?

Quindi la V con S è uguale AV uno più d due così V uno.

Legge di ohm I con S per R uno V due legge di Ohm Icon S per R due o K e quindi mi trovo questo.

Da questa relazione immediatamente posso ricavare la icon SOK, quindi mi trovo che la corrente è data dalla tensione totale che sto applicando, diviso la somma delle resistenze. OK, bene.

Se sostituisco questi con esse che ho appena ricavato alle due equazioni iniziali, quindi quella di V uno qua e quella di V due qui sopra, trovo immediatamente le relazioni finali del partitore di tensione e quindi troverò che la tensione V due è data da R due.

Quindi la stessa resistenza dove voglio valutare la tensione è divisa la somma delle resistenze per vicon essi e la tensione V uno è uguale AR uno la tensione la la resistenza dove voglio trovare la tensione divisa la somma delle resistenze per vicon essi. Ok, queste a memoria, perché a memoria?

Perché sono le vostre tabelline. Ok, voi alle elementari avete fatto le addizioni.

Poi vi hanno spiegato le moltiplicazioni no?

E vi hanno detto che dovete fare tre per quattro e fare tre su 3+3+3 4 volte. OK, ora come lo fate tre per quattro lo fate sommando 3 4 volte no.

Lo avete imparato a memoria perché ve l'hanno fatto imparare quelle tabelline.

E quindi sapete benissimo che tre per quattro fa 12 perché? Perché è più veloce.

Allora queste sono le vostre tabelline.

Ok quindi quando incontrate un circuito di questo genere fare questo discorso mi può andare bene.

Quando vi chiedo per di teoria come funziona il Partitore OK, ma voi dovete già sapere, non mi potete fare 3+3+3+3?

Dovete già sapere che se volete V due rispetto AV con SR due diviso R2PR1 immediatamente.

OK, sono strumenti di lavoro. Domande, ci siete bene partitore di corrente esattamente due volte?

Avete due resistenze in parallelo che condividono quindi la stessa attenzione?

V con SS.

Sulle quali sto buttando una corrente icon S allora la corrente icon uno questa qua sarà V con S due R uno.

La corrente icon due sarà V con S su R due come prima prima avevo icon S per R uno, prima avevo ricavato icon S ora cerchiamo di ricavare V con S va bene?

Legge I kirkoff delle correnti a questo nodo qua la corrente entrante icon S è uguale alla somma delle correnti uscenti, quindi da icon S è uguale AI uno più i due. OK, provo qua bene i uno ED con S su R1I2D con S su R due.

Lo vado a sostituire e mi ricavo V con S quindi questo non farlo qua icon S è uguale AV con S su R uno più V con S su rduecioevicon.se.

Qua ci abbiamo R uno per R due diviso R uno per R uno più R due. OK, mi convince.

Bene.

Di conseguenza icon S sarà icon SR uno per R due diviso R1PR2. Ok, bene, se andate a sostituire questo valore, i icon S che abbiamo appena trovato in questa prima equazione icon S su R uno quello che ottenete?

E questa relazione qua R uno ed R uno semplifica, rimane R due al numeratore va bene, quindi trovate che la corrente i uno, cioè questa, cioè questa corrente qua OK è data da R due e dall'altra resistenza diviso R uno più R due.

Va bene e viceversa.

La corrente sulla resistenza R due è data da R uno diviso R uno più R due, quindi in maniera duale rispetto a quanto succedeva per il partito RD, attenzione OK, ci sono domande. Va bene, Ok, possiamo concludere qua.

Vi chiedo una cosa.

Che mi ero dimenticato sul team.

Se andate qui vi trovate un Form che è questo, lo vedete perfetto, verifica completamente in accesso.

Questo è un Form che vi prego di compilare, è totalmente anonimo, ci sono tutta una serie di domande preliminari OK, che servono a capire a che livello è la classe.

Va bene, mi servono a me per capire un pochettino qual è, quali sono, magari quelle cose dove devo rallentare un po' delle cose, dove posso andare.

Superò, vi pregherei di farlo da soli perché è esclusivamente 1. 1 strumento tra virgolette statistico va bene di valutazione delle competenze in ingresso, OK, e questo serve anche per poter dare un feedback a livello di Consiglio di corso di studio.

Se magari c'è necessità di aumentare le nozioni di elettrotecnico, di analisi o di qualche altra materia del secondo anno che provvedo al dico va bene, quindi vi pregherei di compilarlo quanto prima. OK, va bene, ci vediamo domani.
