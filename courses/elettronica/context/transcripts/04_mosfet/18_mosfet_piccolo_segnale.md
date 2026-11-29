# 18 MOSFET — Modello di Piccolo Segnale ed Amplificazione Lineare

Allora buongiorno a tutti, da casa mi sentite? Perfetto.
Schermo condiviso, tavoletta collegata. Allora l'altra volta abbiamo visto la polarizzazione del transistore MOS e l'esercitazione con Spice dove abbiamo studiato quel transistore connesso a diodo, giusto?
Quindi ormai abbiamo capito come fissare il punto di lavoro, il famoso punto Q, che è identificato da una certa corrente di drain $I_D$, una certa tensione $V_{GS}$ e una certa tensione $V_{DS}$.

Oggi facciamo un passo fondamentale: dobbiamo capire come usare questo dispositivo come amplificatore lineare.
Perché fino adesso abbiamo visto che il MOS o è un interruttore che si accende e si spegne, oppure è polarizzato in continua. Ma l'elettronica analogica vive di segnali variabili nel tempo, piccole oscillazioni che vogliamo ingrandire senza distorcere.
E allora la domanda che ci poniamo è: come si comporta il MOSFET quando attorno al suo punto di riposo andiamo a sovrapporre una piccola variazione di tensione?

Prendiamo la transcaratteristica in regione di saturazione.
Voi sapete che in saturazione la corrente di drain è data dalla solita relazione parabolica:
$$I_D = \frac{1}{2} k_n' \frac{W}{L} (V_{GS} - V_{th})^2$$
Attenzione: questa è un'equazione non lineare, è una parabola!
Se io applico un segnale grande al gate, l'uscita sarà una parabola del segnale, quindi avrò una distorsione tremenda.
Però se io mi muovo in un intorno molto piccolo del punto di riposo, qualunque curva liscia può essere approssimata dalla sua retta tangente.
Questo è il concetto di derivata che avete fatto in Analisi I, niente di più, niente di meno.

Scriviamo la tensione totale gate-source come:
$$v_{GS}(t) = V_{GS} + v_{gs}(t)$$
dove $V_{GS}$ è il valore costante di polarizzazione in continua e $v_{gs}(t)$ è la nostra oscillazione di piccolo segnale.
Sostituiamo nell'equazione della corrente:
$$i_D(t) = \frac{1}{2} k_n' \frac{W}{L} (V_{GS} + v_{gs} - V_{th})^2 = \frac{1}{2} k_n' \frac{W}{L} [(V_{GS} - V_{th}) + v_{gs}]^2$$
Raccogliamo il termine di overdrive $(V_{GS} - V_{th}) = V_{OV}$:
$$i_D(t) = \frac{1}{2} k_n' \frac{W}{L} V_{OV}^2 \left( 1 + \frac{v_{gs}}{V_{OV}} \right)^2 = I_D \left( 1 + 2 \frac{v_{gs}}{V_{OV}} + \frac{v_{gs}^2}{V_{OV}^2} \right)$$
Guardate bene questa espressione: abbiamo tre termini.
Il primo termine è $I_D$, cioè la corrente continua di polarizzazione.
Il secondo termine è lineare in $v_{gs}$: $2 \frac{I_D}{V_{OV}} v_{gs}$.
Il terzo termine è quadratico: $\frac{I_D}{V_{OV}^2} v_{gs}^2$. Questo è il termine di distorsione armonica non lineare!

Quando è che questo amplificatore si comporta in maniera rigorosamente lineare?
Quando il termine quadratico è trascurabile rispetto al termine lineare, cioè quando:
$$\frac{v_{gs}^2}{V_{OV}^2} \ll 2 \frac{v_{gs}}{V_{OV}} \implies v_{gs} \ll 2 V_{OV}$$
Questa è la condizione di piccolo segnale per il MOSFET.
Tipicamente, se $V_{OV}$ è dell'ordine di $200\text{--}300\text{ mV}$, $v_{gs}$ deve essere al massimo di qualche decina di millivolt.

Definiamo adesso il parametro più importante di tutto il corso per i transistor: la transconduttanza $g_m$.
Cos'è $g_m$? È la derivata della corrente di drain rispetto alla tensione gate-source valutata nel punto di lavoro:
$$g_m = \frac{\partial i_D}{\partial v_{GS}}\Bigg|_{Q} = k_n' \frac{W}{L} (V_{GS} - V_{th}) = k_n' \frac{W}{L} V_{OV}$$
Ma noi possiamo esprimerla in tre forme equivalenti, e all'esame orale voglio che le sappiate tutte e tre e soprattutto che sappiate quando si usa l'una o l'altra:
La prima forma è quella che abbiamo appena scritto:
$$g_m = k_n' \frac{W}{L} V_{OV}$$
La seconda forma si ottiene sostituendo $V_{OV} = \sqrt{\frac{2 I_D}{k_n' (W/L)}}$:
$$g_m = \sqrt{2 k_n' \frac{W}{L} I_D}$$
La terza forma si ottiene dividendo $2 I_D$ per $V_{OV}$:
$$g_m = \frac{2 I_D}{V_{OV}}$$

Perché tre formule? Perché dipende dai vincoli di progetto del progettista!
Se state progettando un circuito integrato e avete un budget di corrente fisso imposto dalle specifiche di consumo, usate la seconda o la terza formula: vedete subito che per aumentare $g_m$ a corrente costante dovete ridurre la tensione di overdrive $V_{OV}$ (aumentando la larghezza di canale $W$).
Se invece avete fissato le geometrie dei transistor, $g_m$ cresce con la radice quadrata della corrente di polarizzazione.

Adesso andiamo a vedere cosa succede sull'uscita.
Nel modello ideale abbiamo assunto che la corrente di drain in saturazione non dipenda da $V_{DS}$.
Ma sappiamo che a causa della modulazione della lunghezza di canale (l'effetto Early del MOS), all'aumentare di $V_{DS}$ il canale effettivo si accorcia:
$$I_D = \frac{1}{2} k_n' \frac{W}{L} (V_{GS} - V_{th})^2 (1 + \lambda V_{DS})$$
Se facciamo la derivata parziale rispetto a $v_{DS}$, troviamo una pendenza finita delle curve caratteristiche.
Questa pendenza rappresenta una conduttanza di uscita, e il suo reciproco è la resistenza differenziale di uscita $r_o$:
$$r_o = \left( \frac{\partial i_D}{\partial v_{DS}}\Bigg|_{Q} \right)^{-1} = \frac{1}{\lambda I_D'} \approx \frac{V_A}{I_D}$$
dove $V_A = 1/\lambda$ è la tensione di Early del MOS, proporzionale alla lunghezza fisica di canale $L$.
Quindi se volete un $r_o$ grande, dovete usare lunghezze di canale $L$ più lunghe del minimo tecnologico!

C'è poi un terzo effetto: l'effetto body.
Se il terminale di Source non è collegato al Body, la tensione $v_{bs}$ modula la soglia $V_{th}$.
Questa modulazione agisce esattamente come un secondo gate, un "back-gate".
La derivata di $i_D$ rispetto a $v_{BS}$ definisce la transconduttanza di body $g_{mb}$:
$$g_{mb} = \frac{\partial i_D}{\partial v_{BS}}\Bigg|_{Q} = \chi \cdot g_m$$
dove $\chi = \frac{\gamma}{2\sqrt{2\phi_F + V_{SB}}}$ è un fattore compreso tipicamente tra $0.1$ e $0.2$.
Quindi il generatore equivalente controllato di body in parallelo vale $g_{mb} v_{bs}$.

Mettiamo tutto insieme e disegniamo il circuito equivalente a $\pi$ ibrido di piccolo segnale:
Tra gate e source c'è un circuito aperto in continua e bassa frequenza, perché c'è l'ossido isolante! Quindi $i_g = 0$.
Tra drain e source abbiamo un generatore di corrente pilotato in tensione $g_m v_{gs}$ orientato dal drain verso il source, in parallelo alla resistenza di uscita $r_o$ e al generatore di body $g_{mb} v_{bs}$ (se il source è cortocircuitato al body, $v_{bs}=0$ e questo termine scompare).

Chiudiamo con un concetto cardine: qual è il massimo guadagno di tensione che posso ottenere da un singolo transistore MOS?
Immaginiamo di caricare il nostro MOS al drain con un generatore di corrente ideale, cioè con una resistenza di carico $R_L \to \infty$.
Allora tutta la corrente $g_m v_{gs}$ generata dal MOS deve richiudersi internamente sulla sua stessa resistenza di uscita $r_o$.
La tensione d'uscita sarà:
$$v_o = -g_m v_{gs} \cdot r_o$$
Il guadagno di tensione intrinseco risulta:
$$A_{v0} = \frac{v_o}{v_{gs}} = -g_m r_o$$
Sostituiamo le espressioni di $g_m$ e $r_o$:
$$A_{v0} = -\left( \frac{2 I_D}{V_{OV}} \right) \cdot \left( \frac{V_A}{I_D} \right) = -\frac{2 V_A}{V_{OV}} = -\frac{2}{\lambda V_{OV}}$$
Notate una cosa straordinaria: la corrente di riposo $I_D$ si elide completamente!
Il guadagno intrinseco non dipende dalla corrente a cui polarizzate il circuito, ma dipende solo dalla tensione di Early (quindi dalla lunghezza di canale $L$) e dalla tensione di overdrive $V_{OV}$.
Per avere guadagni intrinseci elevati dovete scegliere transistori lunghi (grande $L$) e polarizzarli a basso overdrive.

Ci sono domande su questo? È tutto chiaro?
Bene, allora la prossima volta vedremo come implementare le simulazioni di questi modelli su Spice.
