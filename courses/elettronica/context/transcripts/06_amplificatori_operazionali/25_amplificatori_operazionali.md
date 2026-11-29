# 25 Amplificatori Operazionali — Circuiti Applicativi, DAC, Integratori e Non-Idealità

Buongiorno a tutti, ci siete? Da casa mi sentite?
Perfetto, audio e video a posto.
Allora l'altra volta abbiamo introdotto l'amplificatore operazionale ideale: abbiamo visto il concetto di guadagno infinito ad anello aperto, le resistenze d'ingresso infinita e d'uscita nulla, e soprattutto quella regola aurea che è il corto circuito virtuale.
Ricordatevi sempre: quando c'è una retroazione negativa stabile, la differenza di potenziale tra l'ingresso non invertente e l'ingresso invertente è costretta a zero ($v^+ = v^-$). E se il morsetto positivo è a massa, il morsetto invertente diventa una massa virtuale.
Abbiamo già analizzato le due configurazioni elementari: l'amplificatore invertente con guadagno $-R_2/R_1$ e il non invertente con guadagno $1 + R_2/R_1$, più il buffer a guadagno unitario.

Oggi dobbiamo andare a vedere cosa possiamo costruire di realmente interessante con questi operazionali, perché storicamente l'amplificatore operazionale è nato per fare le operazioni matematiche: somme, sottrazioni, derivate, integrali.
Nei calcolatori analogici di una volta, prima che arrivasse il digitale, si usavano banchi di operazionali per risolvere equazioni differenziali in tempo reale!

Partiamo dalla prima applicazione fondamentale: l'**Amplificatore Sommatore Invertente**.
Prendiamo la configurazione invertente. Al posto di avere un solo resistore d'ingresso $R_1$, colleghiamo al morsetto invertente più resistori in parallelo: chiamiamoli $R_1, R_2, \dots, R_N$, ciascuno collegato a una tensione d'ingresso diversa $v_1, v_2, \dots, v_N$.
In retroazione tra l'uscita e il morsetto invertente mettiamo la nostra solita resistenza $R_F$.
Il morsetto non invertente è collegato a massa ($v^+ = 0$).
Come si analizza questo circuito?
Si applica la legge di Kirchhoff delle correnti (KCL) al nodo di massa virtuale!
Poiché l'operazionale ideale non assorbe corrente ($i^- = 0$), la somma di tutte le correnti che arrivano dagli ingressi deve andare integralmente a scorrere nella resistenza di retroazione $R_F$:
$$i_1 + i_2 + \dots + i_N + i_F = 0$$
Ma chi sono queste correnti?
Siccome il potenziale del nodo invertente è esattamente zero volt (massa virtuale):
$$i_1 = \frac{v_1 - 0}{R_1}, \quad i_2 = \frac{v_2 - 0}{R_2}, \quad \dots, \quad i_F = \frac{v_o - 0}{R_F}$$
Sostituendo e ricavando la tensione d'uscita $v_o$:
$$v_o = -\left( \frac{R_F}{R_1} v_1 + \frac{R_F}{R_2} v_2 + \dots + \frac{R_F}{R_N} v_N \right)$$
Guardate che risultato elegante: l'uscita è una somma pesata delle tensioni d'ingresso, dove ciascun peso è determinato dal rapporto tra $R_F$ e la rispettiva resistenza d'ingresso!
E notate il grandissimo vantaggio della massa virtuale: ciascun ingresso è isolato dagli altri! La corrente $i_1$ dipende solo da $v_1$ e $R_1$ e non viene minimamente influenzata da cosa sta succedendo su $v_2$ o $v_3$. Zero diafonia, zero interferenza mutua tra i canali.

A cosa serve questo sommatore nella vita reale?
Serve per esempio a fare un **Convertitore Digitale-Analogico (DAC)**!
Voi avete un byte, una parola binaria a $N$ bit $(b_0, b_1, \dots, b_{N-1})$, dove ciascun bit comanda un interruttore che collega una tensione di riferimento $V_{REF}$ se il bit è 1, oppure la mette a massa se il bit è 0.
Se dimensionate le resistenze in modo binario:
$$R_1 = R, \quad R_2 = 2R, \quad R_3 = 4R, \quad \dots, \quad R_N = 2^{N-1} R$$
la corrente che entra dal bit più significativo (MSB) è il doppio di quella del bit successivo, e così via!
L'uscita sarà una tensione analogica proporzionale al numero binario d'ingresso.
Questo è il DAC a resistori pesati.
Ma ha un problema industriale gigantesco:
Se volete fare un convertitore a 10 bit, il rapporto tra la resistenza più grande e quella più piccola è $2^{10} = 1024$.
Se volete farlo a 16 bit, è oltre 65.000!
Su silicio integrato è tecnologicamente impossibile realizzare resistenze che coprono quattro ordini di grandezza con tolleranze dell'ordine dello 0.1%. Il disadattamento termico distrugge la precisione e la monotonicità del convertitore.

E allora come fanno i progettisti nell'industria della microelettronica?
Usano un'architettura geniale: il **DAC a scala R-2R**!
Nella rete a scala R-2R si usano solo ed esclusivamente due valori di resistenza: resistenze di valore $R$ e resistenze di valore $2R$!
Qualunque sia il numero di bit, anche se avete 24 bit, usate sempre e solo resistenze $R$ e $2R$.
Su silicio è facilissimo: prendete una resistenza unitaria da $R$, e per fare $2R$ ne mettete due identiche in serie. Avranno lo stesso coefficiente di temperatura e lo stesso matching geometrico.
La scala R-2R funziona perché guardando dentro a qualunque nodo della scala verso massa, la resistenza equivalente di Thévenin è sempre rigorosamente pari a $R$.
Di conseguenza a ogni nodo la corrente si dimezza esattamente al 50%: una metà scende nel ramo $2R$ e l'altra metà prosegue lungo la scala.
Ottenete una partizione binaria di corrente perfetta senza dover usare resistenze gigantesche!

Passiamo alla seconda applicazione fondamentale: l'**Amplificatore Differenziale o Sottrattore a 4 resistori**.
Disegniamo il circuito:
Abbiamo un ramo invertente con una resistenza $R_1$ verso il segnale $v_1$ e una resistenza $R_2$ in retroazione verso l'uscita.
Sul ramo non invertente applichiamo il segnale $v_2$ attraverso una resistenza $R_3$, e colleghiamo a massa una resistenza $R_4$.
Come si calcola l'uscita di questo circuito?
Si applica il principio di sovrapposizione degli effetti:
1. Azzeriamo $v_2 = 0$: il terminale non invertente si trova a massa ($v^+ = 0$). Il circuito si riduce a un normale amplificatore invertente:
   $$v_{o1} = -\frac{R_2}{R_1} v_1$$
2. Azzeriamo $v_1 = 0$: il circuito si riduce a un amplificatore non invertente pilotato dalla tensione presente sul nodo $v^+$.
   Ma chi è la tensione sul nodo $v^+$? È data dal partitore tra $R_3$ ed $R_4$:
   $$v^+ = v_2 \frac{R_4}{R_3 + R_4}$$
   Questa tensione viene amplificata dal guadagno non invertente:
   $$v_{o2} = \left( 1 + \frac{R_2}{R_1} \right) v^+ = \left( \frac{R_1 + R_2}{R_1} \right) \left( \frac{R_4}{R_3 + R_4} \right) v_2$$
3. Sommiamo i due contributi:
   $$v_o = -\frac{R_2}{R_1} v_1 + \left( \frac{R_1 + R_2}{R_1} \right) \left( \frac{R_4}{R_3 + R_4} \right) v_2$$

Noi vogliamo che questo circuito sia un vero amplificatore differenziale, cioè che l'uscita sia proporzionale alla pura differenza $(v_2 - v_1)$, respingendo totalmente il modo comune.
Qual è la condizione matematica perché questo avvenga?
Dobbiamo imporre che il coefficiente che moltiplica $v_2$ sia uguale in modulo al coefficiente che moltiplica $v_1$, cioè pari a $R_2/R_1$:
$$\left( \frac{R_1 + R_2}{R_1} \right) \left( \frac{R_4}{R_3 + R_4} \right) = \frac{R_2}{R_1}$$
Risolvendo questa equazione, si ottiene la celebre **condizione di bilanciamento delle resistenze**:
$$\frac{R_4}{R_3} = \frac{R_2}{R_1}$$
Se questa condizione è verificata, l'espressione collassa nella formula pulita:
$$v_o = \frac{R_2}{R_1} (v_2 - v_1)$$
Il guadagno differenziale vale $A_d = R_2/R_1$ e il guadagno di modo comune è rigorosamente nullo: $A_c = 0 \implies \text{CMRR} \to \infty$.
Ma attenzione all'esame: cosa succede se le resistenze hanno una tolleranza anche solo dell'1%?
Basta un disadattamento dell'1% tra i rapporti per far crollare il CMRR da infinito a circa $40\text{--}46\text{ dB}$!
Ecco perché per misure di precisione (come gli elettrocardiogrammi o i ponti estensimetrici) si usano gli amplificatori per strumentazione a 3 operazionali.

Adesso andiamo su un circuito cruciale: l'**Integratore di Miller**.
Prendiamo l'amplificatore invertente e sostituiamo la resistenza di retroazione $R_F$ con un condensatore $C$.
Sul morsetto invertente abbiamo sempre la massa virtuale ($v^- = 0$).
La corrente d'ingresso è:
$$i(t) = \frac{v_{in}(t)}{R}$$
Questa corrente non può entrare nell'operazionale, quindi deve fluire tutta nel condensatore $C$:
$$i(t) = C \frac{d(0 - v_o)}{dt} = -C \frac{dv_o(t)}{dt}$$
Eguagliando e integrando nel tempo tra $0$ e $t$:
$$v_o(t) = -\frac{1}{RC} \int_0^t v_{in}(\tau) d\tau + v_o(0)$$
L'uscita è proporzionale all'integrale nel tempo del segnale d'ingresso!
Nel dominio di Laplace la funzione di trasferimento è:
$$H(s) = -\frac{1}{s RC}$$
Notate che abbiamo un polo nell'origine ($s = 0$).
Cosa vuol dire avere un polo nell'origine?
Vuol dire che per frequenza che tende a zero (in continua, DC), l'impedenza del condensatore tende all'infinito ($1/sC \to \infty$), e quindi il guadagno dell'integratore tende all'infinito!
In continua il circuito opera ad anello aperto!
E questo nella pratica è una trappola mortale:
Qualsiasi operazionale reale ha dentro di sé una piccola tensione di sbilanciamento d'offset $V_{OS}$ (qualche millivolt) e delle correnti di polarizzazione $I_B$.
L'integratore integra questa minuscola continua $V_{OS}$ secondo la legge:
$$v_o(t) = -\frac{V_{OS}}{RC} \cdot t$$
L'uscita cresce come una rampa lineare nel tempo finché non sbatte violentemente contro la tensione di alimentazione positiva o negativa, e l'operazionale rimane piantato in saturazione! Il circuito smette di funzionare.

Come si risolve questo problema all'atto pratico?
Si costruisce l'**Integratore Smorzato** (*damped integrator*), mettendo in parallelo al condensatore $C$ una resistenza di grande valore $R_F$.
In alternata, al di sopra della frequenza di taglio $\omega_0 = 1/(R_F C)$, il condensatore ha un'impedenza molto più bassa di $R_F$ e il circuito si comporta da integratore puro.
In continua (DC), il condensatore è un circuito aperto e rimane solo la resistenza $R_F$: il guadagno in continua non è più infinito, ma è limitato al valore finito $-R_F/R$!
L'offset $V_{OS}$ viene amplificato solo di un fattore finito e l'uscita rimane stabile nella regione lineare di funzionamento.

Chiudiamo con due non-idealità a grande segnale che all'esame chiedo sempre:
1. **Limiti di Escursione d'Uscita (Output Voltage Swing):**
   Se alimentate l'operazionale a $\pm 10\text{ V}$, l'uscita non potrà mai superare $+10\text{ V}$ né scendere sotto $-10\text{ V}$.
   Nei dispositivi commerciali comuni dovete togliere circa $1.5\text{--}2\text{ V}$ dai rail di alimentazione (quindi potete oscillare al massimo tra $-8\text{ V}$ e $+8\text{ V}$), a meno che non compriate operazionali specifici detti *rail-to-rail*.
2. **Slew-Rate ($SR$):**
   Cos'è lo Slew-Rate? È la massima velocità di variazione temporale della tensione d'uscita a grande segnale:
   $$SR = \max \left| \frac{dv_o(t)}{dt} \right| \quad \left[ \frac{\text{V}}{\mu\text{s}} \right]$$
   Da dove nasce fisicamente?
   All'interno dell'operazionale c'è un condensatore di compensazione $C_c$ (tipicamente da qualche decina di picofarad) inserito per garantire la stabilità di fase.
   Quando applicate un gradino d'ingresso molto rapido, lo stadio differenziale si sbilancia completamente: un transistor si spegne e l'altro conduce tutta la corrente di coda $I_{tail}$.
   Questa corrente $I_{tail}$ deve caricare il condensatore $C_c$:
   $$I_{tail} = C_c \frac{dv_o}{dt} \implies SR = \frac{I_{tail}}{C_c}$$
   Se cercate di fare uscire una sinusoide di ampiezza $V_{om}$ e frequenza $f$:
   $$v_o(t) = V_{om} \sin(2\pi f t) \implies \left| \frac{dv_o}{dt} \right|_{\max} = 2\pi f V_{om}$$
   Se questo prodotto supera lo Slew-Rate ($2\pi f V_{om} > SR$), l'operazionale non ce la fa a seguire la sinusoide e l'uscita degenera in una forma d'onda triangolare distorta!
   La massima frequenza alla quale potete ottenere la piena escursione sinusoidale indistorta si chiama **frequenza di piena potenza** (*Full-Power Bandwidth*):
   $$f_{\max} = \frac{SR}{2\pi V_{om}}$$

Bene, fermiamoci qui. Ci sono domande su sommatori, DAC, sottrattori, integratori o slew-rate?
Tutto chiaro?
La prossima volta vedremo in laboratorio con Spice come simulare i macromodelli di questi operazionali e misurare l'effetto di offset e slew-rate sulle forme d'onda.
