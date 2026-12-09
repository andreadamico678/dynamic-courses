# PARTE I: TEORIA DEI SISTEMI

## Capitolo 1: Introduzione e Classificazione dei Sistemi

1. **Definizioni fondamentali**
   - Automazione
   - Sistema (componenti, interazioni, finalità)
   - Teoria dei Sistemi (astrazione matematica)
   - Processo
   - Sistema di controllo di un processo
   - Grandezze misurabili di un sistema:
     - Parametri (caratteristiche statiche)
     - Variabili (caratteristiche dinamiche)
   - Tipologie di variabili:
     - Variabili di ingresso (manipolabili e non manipolabili / disturbi)
     - Variabili di uscita
     - Variabili di stato
   - Segnale
2. **Modello matematico**
   - Esperimenti vs Modello (costi, pericoli, fattibilità, simulazione)
   - Costruzione del modello mediante leggi fisiche
   - Formalizzazione grafica tramite black-box (variabili indipendenti e dipendenti)
3. **Classificazione dei sistemi**
   - In base all'origine: Naturali, Artificiali, Misti
   - In base alla dipendenza dal tempo: Dinamici, Algebrici (Statici)
   - In base alle interazioni con l'esterno: Aperti, Chiusi
   - In base alle qualità specifiche dei parametri: Varianti, Invarianti (Stazionari)
   - In base ai valori assunti dalle variabili: Continui, Discreti
   - In base al tipo di relazione: Deterministici, Stocastici
   - In base alla linearità: Lineari (principio di sovrapposizione degli effetti e principio di omogeneità), Non Lineari
   - In base al numero di ingressi e uscite: SISO, SIMO, MISO, MIMO

---

## Capitolo 2: Modellistica dei Sistemi Dinamici e Schemi a Blocchi

1. **Forme di modello**
   - Parametri concentrati (unica variabile indipendente: il tempo)
   - Modello IU (Ingresso-Uscita) per sistemi SISO e MIMO
   - Modello VS (Variabili di Stato) per sistemi SISO e MIMO (forma esplicita e forma vettoriale)
   - Condizione di tempo-invarianza nelle equazioni di stato
2. **Modelli in forma di stato per sistemi lineari tempo-invarianti (LTI)**
   - Terna di matrici $\Sigma = \{A, B, C\}$ (e matrice di trasmissione diretta $D$)
   - Matrice di stato $A$, Matrice degli ingressi $B$, Matrice delle uscite $C$
   - Equazione di stato e Trasformazione di uscita
   - Sistemi strettamente propri ($\dot{x}=Ax+Bu, \; y=Cx$) e Sistemi propri ($\dot{x}=Ax+Bu, \; y=Cx+Du$)
   - Schemi a blocchi di modelli VS (strettamente propri e propri)
   - Modelli VS a tempo discreto (sistema di equazioni alle differenze e modello di previsione)
3. **Esempi di modellazione fisica**
   - Circuito puramente resistivo (sistema statico)
   - Circuito RC (sistema dinamico del 1° ordine, importanza delle condizioni iniziali)
   - Circuito RL / a due induttori (scelta delle variabili di stato, leggi di Kirchhoff LKC e LKT)
   - Circuito RLC serie
   - Sistema meccanico traslazionale (masse, molle, smorzatore, sistema di riferimento, sostituzioni di stato)
4. **Algebra degli schemi a blocchi**
   - Blocco elementare
   - Punto di diramazione
   - Nodo sommatore
   - Blocchi in cascata
   - Blocchi in parallelo
   - Scambio di giunzioni sommanti
   - Spostamento di un punto di diramazione da valle a monte di un blocco
   - Spostamento di un punto di diramazione da monte a valle di un blocco
   - Spostamento di un nodo sommatore a monte di un blocco
   - Spostamento di un nodo sommatore a valle di un blocco
   - Riduzione di un blocco di retroazione
   - Riduzione in forma minima di schemi a blocchi complessi

---

## Capitolo 3: Trasformata di Laplace e Funzione di Trasferimento

1. **Fondamenti della Trasformata di Laplace**
   - Problema oggetto (dominio del tempo) e Problema immagine (dominio complesso)
   - Notazione nel piano complesso ($s = \sigma + j\omega$, forma polare $\rho e^{j\varphi}$)
   - Condizioni di trasformazione ($\mathcal{L}$-trasformabilità, integrabilità assoluta)
   - Definizione dell'integrale di Laplace
   - Ascissa di convergenza ($\sigma_0$) e Regione di convergenza
   - Formula di antitrasformazione nel piano complesso
2. **Trasformate dei segnali canonici**
   - Gradino unitario $u(t)$
   - Rampa $r(t)$
   - Parabola $p(t)$
   - Impulso di Dirac $\delta(t)$ e sue proprietà (inclusa proprietà del campionamento)
   - Impulso di durata finita (impulso rettangolare)
   - Scomposizione di segnali a tratti nel tempo
3. **Proprietà e Teoremi della Trasformata di Laplace**
   - Unicità
   - Linearità
   - Traslazione in frequenza
   - Traslazione nel tempo (elemento di ritardo $e^{-as}$)
   - Convoluzione (operatore lineare di convoluzione e procedura grafica/analitica)
   - Teorema del valore finale
   - Teorema del valore iniziale
   - Teorema della derivata (primo ordine, caso con discontinuità, generalizzazione all'ordine $n$)
   - Teorema di integrazione
   - Teorema della moltiplicazione per $t$ (e per $t^N$)
   - Trasformata di una funzione periodica
4. **Antitrasformata di funzioni razionali fratte (Fratti Semplici)**
   - Concetto di zeri, poli e forma zeri-poli
   - Modi del sistema e ruolo dei residui
   - Calcolo dei residui (Principio di identità dei polinomi e formula del limite)
   - Caso 1: Poli reali con molteplicità unitaria
   - Caso 2: Poli reali con molteplicità non unitaria ($\nu_i > 1$)
   - Caso 3: Poli complessi e coniugati con molteplicità unitaria
   - Caso 4: Poli complessi e coniugati con molteplicità maggiore di 1
5. **Funzione di Trasferimento (F.d.T.)**
   - Definizione di $G(s) = \frac{Y(s)}{U(s)}$ a condizioni iniziali nulle
   - F.d.T. come trasformata della risposta all'impulso di Dirac (e relazione con la derivata della risposta al gradino / risposta all'impulso)
   - Trasformata di Laplace nei modelli VS: $G(s) = C(sI - A)^{-1}B + D$
   - Condizione di fisica realizzabilità ($N \ge M$): F.d.T. strettamente propria ($N > M$), propria ($N = M$), impropria ($N < M$)
   - Invarianza della F.d.T. rispetto al sistema di riferimento (trasformazione affine / matrice di rototraslazione $T$)
   - Corrispondenza tra poli della F.d.T. e autovalori della matrice $A$
   - Concetto di Forma Minima e cancellazione polo-zero

---

## Capitolo 4: Analisi Dinamica nel Dominio del Tempo ed Evoluzione dello Stato

1. **Evoluzione libera ed evoluzione forzata**
   - Decomposizione della risposta nel modello IU ($Y_F(s)$ e $Y_L(s)$)
   - Decomposizione della risposta nel modello VS ($x_L(t), x_F(t)$ e $X_L(s), X_F(s)$)
   - Transitorio e regime
   - Principio di sovrapposizione degli effetti rispetto a ingressi e condizioni iniziali
2. **Formula di Lagrange per sistemi tempo-continui**
   - Enunciato per stato e uscita
   - Dimostrazione della formula di Lagrange
3. **Matrice di transizione di stato ($e^{At}$)**
   - Definizione tramite esponenziale di matrice (serie di potenze)
   - Proprietà della matrice di transizione:
     - Caso di matrice $A$ diagonale
     - Derivazione rispetto al tempo
     - Proprietà di gruppo / composizione ($e^{At} e^{A\tau}$)
     - Invertibilità ($e^{-At}$)
     - Trasformazione di similitudine ($\tilde{A} = T^{-1}AT$) e diagonalizzazione ($T e^{\Lambda t} T^{-1}$)
4. **Metodi di calcolo di $e^{At}$**
   - Calcolo mediante antitrasformata di Laplace: $e^{At} = \mathcal{L}^{-1}[(sI - A)^{-1}]$
   - Teorema di Cayley-Hamilton:
     - Enunciato del teorema
     - Espressione di una potenza $N$-esima di $A$ come combinazione lineare delle potenze precedenti
     - Calcolo della matrice inversa $A^{-1}$
   - Sviluppo di Sylvester:
     - Definizione delle funzioni scalari del tempo $\beta_k(t)$
     - Caso di autovalori a molteplicità unitaria (Matrice di Vandermonde)
     - Caso di autovalori con molteplicità non unitaria (derivazione e Matrice di Vandermonde confluente)
     - Caso di autovalori complessi
5. **Sistemi lineari a tempo discreto**
   - Analogo della formula di Lagrange: Mappa di aggiornamento di stato $x(N) = A^N x(0) + \sum_{k=0}^{N-1} A^{N-k-1} B u(k)$

---

## Capitolo 5: Teoria della Stabilità dei Sistemi Dinamici

1. **Stabilità nei sistemi non lineari e Definizione secondo Lyapunov**
   - Funzione generatrice del flusso di stato
   - Sistemi autonomi
   - Spazio di stato, Movimento e Traiettoria
   - Punto (stato) di equilibrio
   - Ricerca numerica degli equilibri: Metodo di Newton-Raphson (metodo delle tangenti)
   - Studio di un sistema non lineare del 1° ordine con funzione generatrice cubica
   - Bacino di attrazione
   - Definizione di stabilità semplice secondo Lyapunov ($\varepsilon - \delta(\varepsilon)$)
   - Definizione di asintotica stabilità (stabilità + attrattività)
   - Criteri di stabilità di Lyapunov per sistemi non lineari
   - Linearizzazione intorno a un punto di equilibrio
   - Geometria del movimento e piano delle fasi (fuoco, nodo, sella)
2. **Stabilità nei sistemi lineari (LTI)**
   - Indipendenza dall'ingresso e studio del sistema autonomo $\dot{x} = Ax$
   - Unicità del punto di equilibrio e bacino di attrazione coincidente con l'intero spazio di stato
   - Stabilità nei sistemi tempo-continui tramite autovalori ($\text{Re}(\lambda_i) < 0$, $= 0$, $> 0$)
   - Stabilità nei sistemi tempo-discreti tramite autovalori ($|\lambda_i| < 1$, $= 1$, $> 1$)
   - Stabilità in presenza di autovalori con molteplicità $\nu > 1$
   - Diagonalizzazione e Forma di Jordan:
     - Molteplicità algebrica e molteplicità geometrica
     - Interferenza tra variabili di stato (caso di poli nell'origine con molteplicità $\nu > 1$ per matrice diagonale vs blocco di Jordan)
   - Equazione di Lyapunov per sistemi lineari continui e discreti
3. **Forma minima, Ruolo dei residui e BIBO Stabilità**
   - Realizzazione in forma diagonale tramite blocchi e caratteristiche di robustezza
   - Ruolo dei residui come misura della distanza zero-polo
   - Cancellazione polo-zero e dinamica instabile interna non visibile
   - BIBO Stabilità (Bounded Input Bounded Output):
     - Definizione (modello IU a condizioni iniziali nulle)
     - Condizione necessaria e sufficiente sulla risposta all'impulso ($\int_0^{+\infty} |h(\tau)| d\tau \le M < +\infty$)
     - Confronto tra BIBO stabilità e stabilità asintotica secondo Lyapunov
     - Piano $s$: asse immaginario come frontiera tra stabilità asintotica e instabilità
4. **Criteri algebrici per lo studio dei segni delle radici di un polinomio**
   - Regola di Cartesio (polinomi di grado 2)
   - Criterio di Routh-Hurwitz:
     - Costruzione della Tabella (Matrice) di Routh
     - Analisi della prima colonna: permanenze e variazioni di segno
     - Casi particolari della tabella di Routh:
       - Caso a): Moltiplicazione di un'intera riga per un numero positivo non nullo
       - Caso b): Primo termine di una riga nullo (Metodo $\varepsilon$)
       - Caso c): Intera riga nulla (Equazione ausiliaria, radici simmetriche nel piano di Gauss, derivazione del polinomio ausiliario)
       - Caso d): Presenza di $h$ zeri consecutivi all'inizio di una riga (Metodo $h$)
     - Studio della stabilità al variare di un parametro $K$
   - Controllo Robusto e Criterio di Kharitonov:
     - Fluttuazioni parametriche nei coefficienti del polinomio caratteristico ($a_k \in [a_k^-, a_k^+]$)
     - I quattro polinomi di Kharitonov

---

## Capitolo 6: Risposta Temporale dei Sistemi del Primo e Secondo Ordine

1. **Sistemi del 1° ordine**
   - Funzione di trasferimento canonica e costante di tempo $\tau$
   - Risposta al gradino unitario
   - Significato della costante di tempo $\tau$ come indice di velocità
   - Tempo di assestamento $T_a$ (es. $T_{a\,5\%} = 3\tau$)
2. **Sistemi del 2° ordine con poli reali**
   - Funzione di trasferimento e risposta al gradino
   - Modi lenti e modi veloci
   - Definizione di polo (autovalore) dominante
   - Perdita della dominanza in vicinanza di uno zero
3. **Sistemi del 2° ordine con poli complessi e coniugati**
   - Forma canonica in funzione di pulsazione naturale $\omega_n$ e coefficiente di smorzamento $\xi$
   - Posizione dei poli nel piano $s$ e relazione geometrica con $\omega_n$, $\xi$ e $\cos\varphi$
   - Risposta al gradino (caso sottosmorzato $0 < \xi < 1$, $\xi = 0$, $\xi = 1$)
   - Specifiche nel dominio del tempo:
     - Tempo di salita ($t_s$)
     - Sovraelongazione ($s$ e $s\%$) e sua dipendenza esclusiva da $\xi$
     - Tempo di assestamento ($t_a$, $t_{a\,5\%}$) e dipendenza dalla parte reale del polo ($\xi \omega_n$)
   - Dipendenza delle caratteristiche della risposta dalla posizione dei poli nel piano $s$

---

## Capitolo 7: Risposta Armonica e Diagrammi di Bode

1. **Funzione di Risposta Armonica (FdRA)**
   - Ipotesi di applicabilità (LTI, asintoticamente stabile, c.i. nulle)
   - Risposta a regime a un ingresso sinusoidale
   - Definizione di $F(\omega) = G(s)|_{s=j\omega}$ (modulo e fase) e relativa dimostrazione
2. **Il Decibel e la Forma di Bode**
   - Operatore Decibel ($20 \log_{10}|\cdot|$) e scala semilogaritmica
   - Riduzione della funzione di trasferimento in Forma di Bode
   - Guadagno di posizione ($m=0$), di velocità ($m=1$), di accelerazione ($m=2$)
3. **Tracciamento dei Diagrammi di Bode dei termini elementari**
   - Tratto 1: Guadagno ($K \in \mathbb{R}^+$ e $K \in \mathbb{R}^-$)
   - Tratto 2: Zero nell'origine (con molteplicità $\nu$)
   - Tratto 3: Polo nell'origine (con molteplicità $\nu$)
   - Tratto 4: Zeri a parte reale negativa (diagramma asintotico, errore massimo $3\text{ dB}$, esaltazione e anticipo)
   - Tratto 5: Zeri a parte reale positiva (esaltazione e ritardo)
   - Tratto 6: Poli a parte reale negativa (attenuazione e ritardo)
   - Tratto 7: Poli a parte reale positiva (attenuazione e anticipo)
   - Tratto 8: Poli complessi e coniugati (punto di rottura $\omega_n$, diagramma asintotico e abachi di correzione in funzione di $\xi$)
   - Tratto 9: Zeri complessi e coniugati
   - Combinazione grafica di termini elementari
4. **Parametri caratteristici della FdRA**
   - Picco di risonanza ($M_R$) e condizione di esistenza ($|\xi| < 1/\sqrt{2} \approx 0.707$)
   - Pulsazione di risonanza ($\omega_R$)
   - Banda passante ($B$ / $\omega_B$) a $-3\text{ dB}$
   - Sfasamento alla banda passante
   - Pulsazione di attraversamento
   - Sistemi a fase non-minima
   - Diagrammi polari

---

## Capitolo 8: Proprietà Strutturali, Regolatore sullo Stato e Osservatore

1. **Raggiungibilità e Controllabilità**
   - Concetti di raggiungibilità e controllabilità a zero
   - Matrice di raggiungibilità e Matrice di controllabilità ($M_c$)
   - Criterio del rango per la completa controllabilità/raggiungibilità
   - $A$-invarianza
   - Forma canonica di Kalman per la controllabilità
   - Forma canonica di controllo (FCC)
   - Stabilizzabilità
2. **Progetto del regolatore lineare sullo stato**
   - Retroazione dallo stato $u = -Kx$
   - Allocazione arbitraria degli autovalori a ciclo chiuso
   - Formula di Ackermann
3. **Osservabilità e Progetto dell'osservatore**
   - Matrice di osservabilità ($M_o$) e verifica del rango
   - Forma canonica di Kalman per l'osservabilità e Forma minima
   - Forma canonica di osservabilità
   - Osservatore asintotico dello stato (stima $\hat{x}$)
   - Progetto per dualità sul sistema $(A^T, C^T)$ mediante formula di Ackermann
   - Scelta della velocità dei poli dell'osservatore rispetto a quelli del regolatore
4. **Compensatore dinamico**
   - Combinazione di regolatore sullo stato e osservatore asintotico
   - Teorema della separazione

---

## Capitolo 9: Sistemi a Tempo Discreto e Trasformata Zeta

1. **Analisi nel dominio Z**
   - Trasformata Zeta e Antitrasformata Zeta
   - Trasformazione bilineare
   - Sistemi FIR e Sistemi IIR
   - Controllo a risposta piatta

---

# PARTE II: CONTROLLI AUTOMATICI

## Capitolo 10: Controllo a Catena Aperta e a Catena Chiusa

1. **Proprietà della retroazione**
   - Confronto tra controllo a catena aperta e controllo a catena chiusa
   - Effetto della retroazione sulla sensitività alle variazioni parametriche
   - Effetto della retroazione sui disturbi in catena diretta e in catena di retroazione
   - Effetto della retroazione sulla banda passante
2. **Accuratezza a regime**
   - Classificazione dei sistemi di controllo a controreazione in tipi
   - Errore a regime per ingressi canonici: gradino, rampa, parabola

---

## Capitolo 11: Analisi della Stabilità nei Sistemi Retroazionati

1. **Criterio di Nyquist**
   - Enunciato e dimostrazione del criterio di Nyquist
   - Analisi della stabilità a ciclo chiuso tramite diagrammi polari / di Nyquist
   - Margine di fase e Margine di guadagno
2. **Metodo del Luogo delle Radici**
   - Definizione del luogo delle radici
   - Regole di tracciamento ed esempi applicativi

---

## Capitolo 12: Specifiche di Controllo e Tecniche di Sintesi

1. **Specifiche di un sistema di controllo**
   - Specifiche statiche e specifiche dinamiche
   - Trasformazione di specifiche nel dominio del tempo in specifiche sulla risposta armonica
   - Carta di Nichols
2. **Sintesi nel dominio della frequenza**
   - Reti compensatrici elementari: reti anticipatrici e reti attenuatrici
   - Sintesi per tentativi per compensazione della risposta in frequenza
3. **Sintesi nel dominio s**
   - Sintesi con l'ausilio del luogo delle radici

---

## Capitolo 13: Realizzazione Fisica e Controllori Standard PID

1. **Realizzazione circuitale di reti compensatrici**
   - Realizzazione tramite reti elettriche passive
   - Realizzazione tramite amplificatori operazionali
2. **Controllori standard di tipo PID**
   - Struttura del controllore PID
   - Metodi di taratura empirici
   - Metodi di taratura analitici

---

## Capitolo 14: Controllo Digitale e Sistemi Discretizzati

1. **Discretizzazione e controllo discreto**
   - Relazione tra il piano $Z$ e il piano $S$
   - Campionamento, discretizzazione e ricostruzione
   - Teorema di Shannon
   - Specifiche di un sistema di controllo nel discreto
   - Progettazione di un sistema di controllo discreto
   - Sintesi del controllore discreto per traslazione da un controllore analogico

---

# PARTE III: AMBIENTE MATLAB E SIMULINK

## Capitolo 15: Fondamenti di MATLAB

1. **Interfaccia e gestione file**
   - Schermata di avvio: Cartella corrente, Editor, Workspace, Finestra comandi (Command Window), Strumenti per l'avvio
   - Creazione di M-file: Script (variabili globali) vs Function (variabili locali, parametri di input/output)
   - Sistema di aiuto in linea: `help`, `demos`, `lookfor`
2. **Tipi di dati, Matrici e Polinomi**
   - Variabili (tipizzazione dinamica, regole di denominazione, case-sensitivity)
   - Funzioni matematiche native (`elfun`, `specfun`, `elmat`, numeri complessi)
   - Matrici: definizione, funzioni built-in (`eye`, `zeros`, `ones`, `rand`), operatori algebrici e funzioni (`det`, `eig`, `inv`, `rank`, `trace`, `poly`, `norm`, `size`)
   - Polinomi: rappresentazione vettoriale, funzioni (`roots`, `polyval`, `conv`, `deconv`, `residue`)
3. **Programmazione e Grafica**
   - Costrutti di controllo: `if-elseif-else`, `while`, `for`, `switch-case-otherwise`
   - Rappresentazione grafica dei dati: `plot`, `hold on`, `xlabel`, `ylabel`, `title`, `axis`, `subplot`, `loglog`, `semilogx`, `semilogy`, `ginput`, `matlabFunction`

---

## Capitolo 16: Control System Toolbox e Symbolic Math Toolbox

1. **Rappresentazione e interconnessione di sistemi LTI**
   - Modello stato-spazio (`ss` tempo continuo e tempo discreto, `d2d`)
   - Funzione di trasferimento (`tf` tempo continuo e tempo discreto)
   - Rappresentazione zeri-poli-guadagno (`zpk` tempo continuo e tempo discreto)
   - Sistemi interconnessi: `feedback`, `series`, `parallel`
2. **Analisi e Progetto**
   - Linear System Analyzer
   - Risposta nel dominio del tempo: `impulse`, `step`, `initial`, `lsim`
   - Analisi in frequenza: diagrammi di Bode, Nyquist, Nichols
   - Verifica numerica della stabilità (alternativa alla tabella di Routh tramite `roots` e `all(real(r) < 0)`)
   - Controllabilità e Osservabilità: `ctrb`, `obsv`, `rank`
   - Forma canonica di controllo: `canon(sys, 'companion')`
   - Allocazione dei poli per regolatore e osservatore: formula di Ackermann (`acker`)
3. **Symbolic Math Toolbox**
   - Dichiarazione di variabili simboliche (`syms`)
   - Calcolo simbolico della trasformata e antitrasformata di Laplace (`laplace`, `ilaplace`)

---

## Capitolo 17: Ambiente Simulink e Applicazioni di Controllo

1. **Introduzione a Simulink**
   - Apertura dell'ambiente e Library Browser
   - Blocchi fondamentali:
     - Sorgenti (`Sources`): `Step`, `Ramp`, `Sine Wave`
     - Sistemi dinamici (`Continuous`): `Transfer Fcn`, `State-Space`
     - Operazioni (`Math Operations`): `Sum`, `Gain`
     - Visualizzazione (`Sinks`): `Scope`, `To Workspace`
2. **Costruzione e automazione di modelli**
   - Creazione di un modello a blocchi e impostazione della simulazione
   - Richiamo di modelli Simulink da script MATLAB (`sim`)
   - Parametrizzazione dei blocchi tramite variabili del Workspace

---

# APPENDICE: TABELLE E STRUMENTI OPERATIVI

1. **Tabella delle Trasformate di Laplace**
   - Definizione operativa della funzione $\arg(\sigma + j\omega)$
   - Coppie trasformate elementari e razionali fratte
2. **Strumenti grafici per la Risposta in Frequenza**
   - Carta semilogaritmica per il tracciamento dei diagrammi di Bode
   - Grafici di risposta in frequenza e abachi delle correzioni (modulo e fase) per sistemi del 2° ordine a poli complessi e coniugati
