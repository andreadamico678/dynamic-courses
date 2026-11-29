# 22 Circuiti Digitali — Circuiti Sequenziali, Latch e Flip-Flop

Allora ci siamo? Da casa mi sentite?
Schermo condiviso, perfetto.
Allora l'altra volta abbiamo terminato l'analisi delle porte logiche combinatorie statiche CMOS: abbiamo visto l'invertitore, le porte NAND, le porte NOR e come sintetizzare reti complesse AOI e OAI a partire dall'espressione booleana.
Nei circuiti combinatori l'uscita in qualunque istante è determinata unicamente ed esclusivamente dai valori attuali degli ingressi.
Non c'è memoria del passato: se stacco l'ingresso o cambio lo stato, il circuito si dimentica all'istante di cosa è successo prima.

Oggi dobbiamo fare un salto fondamentale per l'architettura dei calcolatori: dobbiamo capire come costruire circuiti che memorizzano l'informazione, cioè i circuiti sequenziali.
E voi, essendo studenti di ingegneria informatica, questa roba dovreste conoscerla bene almeno a livello funzionale, giusto?
Ma qui noi dobbiamo vedere come questi circuiti funzionano a livello elettrico, a livello transistor, con i MOS e con le retroazioni!

Da dove si parte per memorizzare un bit?
Si parte dal circuito bistabile elementare.
Prendete due invertitori CMOS e collegateli ad anello chiuso, cioè l'uscita del primo invertitore la mandate all'ingresso del secondo, e l'uscita del secondo la mandate all'ingresso del primo.
Questo circuito si chiama coppia di invertitori cross-coupled (retroazionati a croce).
Quanti stati di equilibrio ha questo circuito?
Ne ha tre!
Se andate a sovrapporre le due caratteristiche di trasferimento VTC, avete due stati stabili:
Primo stato stabile: uscita del primo a zero volt ($V_{OL} = 0$) e uscita del secondo a $V_{DD}$ ($V_{OH} = V_{DD}$). Questo rappresenta ad esempio il bit '0'.
Secondo stato stabile: uscita del primo a $V_{DD}$ e uscita del secondo a zero. Questo rappresenta il bit '1'.
In entrambi questi stati stabili il guadagno d'anello è minore di 1, quindi se c'è un piccolo disturbo di rumore il circuito si riassesta da solo.
Poi c'è un terzo punto di equilibrio che si trova esattamente alla soglia logica $V_M$, dove entrambi gli invertitori si trovano al centro della zona di transizione ad altissimo guadagno.
Questo punto è instabile, o metastabile: come una pallina in bilico sulla punta di una montagna, al minimo rumore termico la pallina precipita o a destra nello zero o a sinistra nell'uno.

Il bistabile memorizza, ma ha un difetto evidente: come faccio a scriverci dentro un dato dall'esterno?
Se è un anello chiuso, non ho morsetti liberi per forzare un nuovo stato!
Per comandare la commutazione dobbiamo sostituire gli invertitori con porte a due ingressi: usiamo le porte NOR.
Questo è il famoso **Latch SR con porte NOR**.
Disegniamo due porte NOR: una la chiamiamo gate 1, l'altra gate 2.
L'ingresso di Set ($S$) entra nella prima porta NOR; l'ingresso di Reset ($R$) entra nella seconda porta NOR.
L'uscita della prima è $\overline{Q}$, che va all'altro ingresso della seconda; l'uscita della seconda è $Q$, che torna all'altro ingresso della prima.

Analizziamo il funzionamento logico ed elettrico:
1. Se $S = 0$ e $R = 0$: le porte NOR si comportano esattamente come normali invertitori rispetto all'altro ingresso. Il circuito si trova nello stato di **MEMORIA** ($Q_{next} = Q$). Mantiene indefinitamente il bit memorizzato.
2. Se do un impulso di Set: metto $S = 1$ e mantengo $R = 0$.
   La porta NOR con un ingresso a 1 forza la sua uscita a 0 a prescindere dall'altro ingresso!
   Quindi l'uscita $\overline{Q}$ va a 0.
   Questo 0 torna all'ingresso della seconda porta NOR, che ora ha entrambi gli ingressi a 0 ($R=0$ e $\overline{Q}=0$), e quindi la sua uscita $Q$ va a 1!
   Abbiamo scritto '1' nel latch. E se adesso tolgo il segnale e riporto $S=0$, il latch rimane a 1 perché è tornato in memoria.
3. Se do un impulso di Reset: metto $S = 0$ e $R = 1$.
   La seconda porta NOR con $R=1$ forza immediatamente la sua uscita $Q$ a 0.
   Questo 0 torna alla prima porta NOR, forzando l'uscita $\overline{Q}$ a 1.
   Abbiamo scritto '0' nel latch.
4. Cosa succede se applico $S = 1$ ed $R = 1$ contemporaneamente?
   Questa è la combinazione proibita!
   Perché entrambe le porte NOR si trovano con un ingresso a 1, e quindi forzano entrambe le uscite a zero: $Q = 0$ e $\overline{Q} = 0$.
   Ma $Q$ e $\overline{Q}$ per definizione devono essere complementari!
   E peggio ancora: se nello stesso istante togliete il segnale riportando $S$ ed $R$ a zero, quale dei due vince?
   Si innesca una **corsa critica** (*race condition*): a causa delle minuscole asimmetrie dei transistor o dei ritardi di propagazione, il circuito oscillerà o cadrà in modo imprevedibile su 0 o su 1.
   Quindi la condizione $S=R=1$ è vietata.

Lo stesso latch si può realizzare con porte NAND.
Nel latch SR a porte NAND gli ingressi sono attivi-bassi, cioè $\overline{S}$ e $\overline{R}$:
Lo stato di memoria è $\overline{S}=1, \overline{R}=1$, mentre la condizione proibita è $\overline{S}=0, \overline{R}=0$.

Ora, se vogliamo sincronizzare la memorizzazione con un segnale di clock, aggiungiamo delle porte di abilitazione all'ingresso.
Otteniamo il cosiddetto Latch SR sincronizzato (*gated SR latch*).
Quando il clock $CLK = 0$, gli ingressi sono mascherati e il latch rimane isolato in memoria.
Quando $CLK = 1$, il latch diventa trasparente e risponde a $S$ e $R$.
Ma qui c'è un problema grave che vi accennavo anche l'altra volta: il problema del **race-around**!
Se il segnale di clock rimane alto per una durata $\Delta t$ maggiore del ritardo di propagazione dell'anello, se gli ingressi cambiano o se abbiamo retroazioni come nel flip-flop JK, l'uscita continua a commutare avanti e indietro durante tutta la fase di clock alto.
Come si risolve questo problema nella pratica dei circuiti integrati moderni?
Si risolve trasformando il dispositivo in un componente sensibile esclusivamente al **fronte** del clock (*edge-triggered*), non al livello!

E per fare questo in tecnologia CMOS usiamo un componente straordinario che si chiama **Porta di Trasmissione CMOS** (*Transmission Gate*, TG).
Come è fatta una porta di trasmissione?
Prendete un transistor NMOS e mettetegli in parallelo un transistor PMOS.
Collegate il gate dell'NMOS al segnale di clock $CLK$, e il gate del PMOS al clock negato $\overline{CLK}$.
Perché dobbiamo mettere due transistor in parallelo invece di usarne uno solo?
Questa è una classica domanda d'esame orale su cui molti cascano, quindi prestate la massima attenzione!
Se usate solo un NMOS come interruttore:
Quando volete trasmettere uno '0' logico (massa), il gate è a $V_{DD}$, il source è a 0 volt, quindi $V_{GS} = V_{DD} \gg V_{thn}$: l'NMOS conduce benissimo e scarica completamente l'uscita a zero volt. L'NMOS è un ottimo trasmettitore dello zero logico (*strong 0*).
Ma se provate a trasmettere un '1' logico ($V_{DD}$): quando la tensione sul nodo d'uscita sale e si avvicina a $V_{DD}$, la tensione gate-source diminuisce! Appena l'uscita raggiunge $V_{DD} - V_{thn}$, il transistor si spegne perché $V_{GS}$ scende al di sotto della soglia!
Quindi un singolo NMOS non riesce a portare l'uscita a $V_{DD}$, si ferma a una soglia sotto: è un cattivo trasmettitore dell'uno (*weak 1*).
Il PMOS fa esattamente l'opposto per dualità: trasmette perfettamente il livello alto a $V_{DD}$ (*strong 1*), ma degrada il livello basso fermandosi a $|V_{thp}|$ (*weak 0*).
Mettendo NMOS e PMOS in parallelo pilotati da fasi opposte, la porta di trasmissione conduce a piena escursione (*rail-to-rail*) da $0$ a $V_{DD}$ senza alcuna perdita di soglia!

Con le porte di trasmissione possiamo realizzare un **Latch D** compatto ed efficiente:
Una prima porta di trasmissione fa entrare il dato $D$ quando $CLK = 1$.
Il dato attraversa un invertitore e va all'uscita.
Una seconda porta di trasmissione, abilitata quando $CLK = 0$, chiude l'anello di retroazione con un secondo invertitore per congelare il dato.
Quindi quando $CLK = 1$ il latch D è **trasparente** (l'uscita segue l'ingresso $D$); quando $CLK = 0$ il latch è in **memorizzazione** (*hold*).

E adesso arriviamo al capolavoro: il **Flip-Flop Master-Slave di tipo D**.
Prendete due Latch D a trasmissione e metteteli in cascata!
Il primo latch si chiama **Master**.
Il secondo latch si chiama **Slave**.
Il Master è pilotato dal clock negato $\overline{CLK}$ (o è trasparente quando $CLK = 0$).
Lo Slave è pilotato dal clock diretto $CLK$ (o è trasparente quando $CLK = 1$).
Vediamo cosa succede durante il ciclo di clock:
Fase 1 ($CLK = 0$): Il Master ha la porta d'ingresso aperta ed è trasparente: campiona continuamente il dato $D$ presente sul bus. Contemporaneamente lo Slave ha la porta d'ingresso chiusa ed è isolato in retroazione: mantiene stabile l'uscita $Q$ al valore precedente.
Fase 2 (Arriva il fronte di salita $0 \to 1$ del clock): Nel momento esatto in cui il clock sale, il Master chiude istantaneamente la sua porta d'ingresso e congela il dato $D$ campionato un attimo prima! Contestualmente lo Slave apre la sua porta d'ingresso e trasferisce il dato congelato dal Master direttamente all'uscita $Q$.
Durante tutto il tempo in cui $CLK = 1$, qualsiasi variazione su $D$ viene totalmente ignorata perché la porta del Master è sbarrata!

Questo circuito è intrinsecamente immune alle corse critiche: il campionamento avviene rigorosamente sul fronte di salita (*positive edge-triggered*).
Questo è il mattoncino fondamentale con cui sono costruiti tutti i registri, le pipeline e i contatori dei moderni microprocessori.

Ci sono dubbi su questo? Tutto chiaro?
Bene, allora la prossima lezione vedremo come questi flip-flop vengono usati per costruire registri di memorizzazione e contatori asincroni e sincroni.
