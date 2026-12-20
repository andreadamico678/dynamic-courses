# 17 — Corso Base di MATLAB e Simulink

> **Syllabus di riferimento:** Modulo 6 (Lezione 16) — Esercitazioni MATLAB/Simulink  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`

- **Data:** 2026-11-17
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 66

### Pagina 1 — ORIGINALE / SLIDE 1–7  /  PRIMA PARTE

Corso base di MATLAB
Prof. Alex Li Noce · Corso di Automatica, A.A. 2026/27 · Università di Catania, DIEEI.
Questo è il materiale di laboratorio inserito nella sequenza di Teoria dei sistemi.
Che cos’è MATLAB
Il nome deriva da matrix laboratory, laboratorio di matrici. È una piattaforma di
programmazione e calcolo numerico di MathWorks. Il linguaggio è ottimizzato per matrici e
vettori. Consente sia programmi procedurali sia uno stile funzionale o orientato agli oggetti.
• Esecuzione. Si possono immettere istruzioni interattivamente, interpretare sequenze di
comandi e compilare funzioni per usi specifici.
• Tipizzazione dinamica. Il tipo di una variabile dipende dal valore assegnato. L’ambiente
gestisce in automatico l’allocazione e la liberazione della memoria.
• Orientamento alle matrici. Anche un numero singolo si può leggere come una matrice 1 ×
1.
• Librerie e grafica. Funzioni matematiche, statistiche e di controllo, grafici 2D e 3D e
interfacce grafiche. È possibile dialogare con C, C++, Java e Python.
Perché lo usiamo nel corso
L’ambiente permette di esplorare dati, sviluppare algoritmi e strumenti personalizzati, fare
calcolo numerico e simbolico, modellare, simulare, prototipare ed elaborare segnali. Alle
funzioni già disponibili puoi aggiungere funzioni tue. I toolbox estendono l’ambiente a
controllo, identificazione di modelli, elaborazione dei segnali, robotica, visione e
apprendimento automatico.
Percorso della prima parte
Imparerai a creare un file di comandi, definire variabili, matrici e polinomi, scegliere quali
istruzioni eseguire, costruire grafici e trovare aiuto. Nella seconda parte userai questi
strumenti per studiare gli stessi modelli affrontati a mano.
Corso base di MATLAB e Simulink

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`]*

### Pagina 2 — ORIGINALE / SLIDE 8–11  /  AMBIENTE, SCRIPT E FUNZIONI

Orientarsi e creare un file .m
La cartella corrente contiene i file su cui lavori. Nell’Editor scrivi e salvi il programma. Nella
Command Window esegui comandi e leggi i risultati. Il Workspace mostra le variabili
presenti in memoria. In alto trovi gli strumenti di avvio.
Con New → Script crea per esempio myFirstScript.m. Con Run lo esegui. Il pallino rosso nel
margine è un punto di arresto per esaminare le variabili prima di continuare.
Script e function
Uno script salva una sequenza di comandi. Lavora nello spazio di chi lo esegue. Le variabili
definite dalla Command Window rimangono nel workspace di base. La parola «globali» della
slide indica qui la condivisione dello spazio di lavoro. In MATLAB global è una dichiarazione
specifica. Per ritrovare il file tienilo nella cartella corrente o sul percorso di ricerca.
Una funzione usa variabili locali. Si passano gli ingressi fra parentesi e si ricevono le uscite a
sinistra, come in function [o1,o2] = nome_(funzione) (i1,i2). Salva la funzione principale in
nome_funzione.m. Evita nomi già usati da funzioni interne.
Verifica di versione · Documentazione MathWorks · Scripts vs. Functions
Corso base di MATLAB e Simulink

> *[Figura/schema originale presente a pagina 2 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`]*

### Pagina 3 — ORIGINALE / SLIDE 11–13  /  PRIMI COMANDI

Funzioni native, variabili e tipi di dati
L’esempio del fattoriale
function fx = compute_(factorial) (n)
    fx = 1;
    i = 1;
    while i <= n
        fx = fx * i;
        i = i + 1;
    end
end
Salva il file compute_factorial.m. Per n intero
non negativo, il ciclo accumula 1 ⋅2…n. Con
compute_(factorial) (4) si ottiene 24. Per
n= 0 il ciclo non parte e si restituisce 1.
Il punto e virgola evita la stampa del risultato
intermedio.
Comandi
Significato
sin cos tan acos asin atan
Funzioni trigonometriche e inverse, angoli in radianti.
exp log log10 sqrt
Esponenziale, logaritmo naturale, logaritmo decimale
e radice quadrata.
abs angle real imag
Modulo, fase in radianti, parte reale e immaginaria di
un numero complesso.
help elfun, help specfun, help elmat
Elenchi di funzioni elementari, speciali e operazioni
sulle matrici.
I nomi e l’assegnazione
Con guadagno_1 = 3 la variabile nasce
all’assegnazione. Si inizia con una lettera, poi si
usano lettere, cifre o _. Maiuscole e minuscole
contano. A e a sono due nomi diversi.
Il disegno separa numeri, dati logici, date, durate,
testi, tabelle, celle, strutture, categorie e riferimenti
a funzioni.
Il limite dipende dalla versione
La slide riporta 63 caratteri. Dalla versione R2025a il limite per gli identificatori MATLAB è
2048. Il comando namelengthmax restituisce quello della tua installazione.
Verifica di versione · Documentazione MathWorks · namelengthmax
Corso base di MATLAB e Simulink

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`]*

### Pagina 4 — ORIGINALE / SLIDE 14–16  /  RIGHE, COLONNE E OPERATORI

Creare e interrogare una matrice
Una matrice A= (ai,j) con n righe e m colonne ha dimensione n× m. L’indice i individua la
riga, j la colonna. Uno scalare è 1 × 1, un vettore colonna n× 1 e un vettore riga 1 × n.
A=
(
a1,1
a2,1
⋮
an,1
a1,2
a2,2
⋮
an,2
…
…
⋱
…
a1,m
a2,m
⋮
an,m)
.
A = [-1 1; 0 -2];
riga = [3 4];     colonna = [3; 4];
a12 = A(1,2);     % vale 1
Nella lista uno spazio o una virgola separa colonne adiacenti. Il punto e virgola separa le righe.
Gli indici partono da 1. In alternativa usa eye(n,m) per gli uni sulla diagonale e gli zeri altrove,
zeros(n,m) per soli zeri, ones(n,m) per soli uni e rand(n,m) per valori pseudocasuali uniformi
tra 0 e 1.
Operazioni e funzioni della slide
Scrittura
Che cosa calcola
+, -, *, /, ^
Somma, differenza, prodotto matriciale, divisione destra e potenza
matriciale.
size(A), norm(A)
Dimensioni e norma, di default norma 2.
det(A), inv(A)
Determinante e, se esiste, inversa.
rank(A), trace(A)
Rango e somma degli elementi diagonali.
eig(A), poly(A)
Autovalori e coefficienti di det(sI−A).
Verifica con la matrice della dispensa 14
Per la matrice di esempio si ottengono traccia −3, determinante 2, rango 2 e autovalori −1, −2.
Il vettore [1 3 2] rappresenta (s+ 1)(s+ 2). Attenzione al punto davanti agli operatori. A^2
esegue A*A, mentre A.^2 eleva al quadrato ogni elemento.
Corso base di MATLAB e Simulink
### Pagina 5 — ORIGINALE / SLIDE 17  /  COEFFICIENTI IN ORDINE DECRESCENTE

Polinomi e fratti semplici
Un polinomio di grado n occupa un vettore riga di n+ 1 coefficienti, dal termine di grado
massimo al termine noto. Nell’esempio della lezione
p(x) = 3x4 −2x3 + 0x2 + x−5.
p = [3 -2 0 1 -5];
r = roots(p);
valore = polyval(p,0);   % -5
Con roots si cercano gli zeri. Con polyval si valuta il polinomio nel punto assegnato. Lo zero
che occupa la posizione di x2 è essenziale. Ometterlo abbasserebbe il grado e sposterebbe i
coefficienti.
Prodotto, divisione e scomposizione
p1 = [1 1];  p2 = [1 2];
den = conv(p1,p2);
[Q,R] = deconv(den,p1);
[R,P,K] = residue(1,den);
Istruzione generale
Interpretazione nel nostro esempio
conv(p1,p2)
Moltiplica i polinomi. Si ottiene [1 3 2], ossia s2 + 3s+ 2.
[Q,R]=deconv(p1,p2)
Divide il primo argomento per il secondo. Dividendo den per
p1 il quoziente è s+ 2 e il resto è nullo.
[R,P,K]=residue(p1,p2)
Per il rapporto numeratore/denominatore restituisce residui,
poli e parte polinomiale diretta. La nuova R sostituisce il resto
appena calcolato.
Come leggere l’uscita di residue
Per il rapporto
1
s2+3s+2 si ritrova la scomposizione della dispensa 17.
1
(s+ 1)(s+ 2) =
1
s+ 1 −
1
s+ 2.
Al polo −1 corrisponde il residuo 1 e al polo −2 il residuo −1. Leggi R(i) insieme a P(i),
qualunque sia l’ordine delle righe. La parte diretta è vuota perché il grado del numeratore è
inferiore a quello del denominatore.
Corso base di MATLAB e Simulink
### Pagina 6 — ORIGINALE / SLIDE 18  /  IF, WHILE, FOR E SWITCH

Scegliere e ripetere istruzioni
Una condizione oppure più alternative
a = -2;
if a < 0
    esito = 'asintotica';
elseif a == 0
    esito = 'semplice';
else
    esito = 'instabile';
end
modo = 2;
switch modo
    case 1
        segnale = 'impulso';
    case 2
        segnale = 'gradino';
    otherwise
        segnale = 'altro';
end
Con if si valuta un’espressione logica. Se è falsa, si prova l’eventuale elseif. Il ramo else
raccoglie i casi rimasti. Il primo esempio riguarda ẋ = ax. Con switch si confronta invece la
stessa variabile con vari valori case e si riserva otherwise al caso residuo. = assegna, ==
confronta.
Cicli
x = 1;
while abs(x) > 0.1
    x = x/2;
end
Il while controlla la condizione prima di ogni
giro. Dimezzando x si arriva a 0.0625 dopo
quattro iterazioni.
n = 3;
A = zeros(n,n);
for i = 1:n
    for j = 1:n
        A(i,j) = i+j;
    end
end
Ogni costrutto termina con end. Nel doppio ciclo del foglio il primo end chiude il ciclo sulle
colonne, il secondo quello sulle righe.
Ricostruisci l’uscita prima di eseguire
La prima riga del doppio ciclo è [2 3 4]. La seconda è [3 4 5] e la terza [4 5 6]. La cella
A(2,3) vale 2 + 3 = 5. Se in un while dimentichi di aggiornare la variabile controllata, la
condizione può restare vera indefinitamente.
Corso base di MATLAB e Simulink
### Pagina 7 — ORIGINALE / SLIDE 19–21  /  RAPPRESENTAZIONE DEI DATI

Costruire un grafico e trovare aiuto
plot(y) usa come ascisse gli indici degli elementi. Se il primo campione corrisponde a t= 0,
passa anche il tempo con plot(t,y). La terza stringa può combinare colore, stile e marcatore.
t = 0:0.2:5;
y = 1-exp(-t);
plot(t,y,'b-o')
hold on
plot(t,ones(size(t)),'r--')
xlabel('Tempo [s]'); ylabel('Uscita');
title('Risposta al gradino'); hold off
La linea blu con cerchi rappresenta la risposta, quella rossa tratteggiata il valore finale. hold on
mantiene il primo tracciato mentre aggiungi il secondo. xlabel, ylabel e title assegnano le
etichette.
Comando
Uso
axis, axis square
Regola i limiti e le proporzioni. Con square il riquadro del
grafico è quadrato.
subplot(m,n,p)
Divide la finestra in m righe e n colonne e seleziona il
riquadro p.
loglog(x,y)
Scala logaritmica su entrambi gli assi.
semilogx(x,y), semilogy(x,y)
Scala logaritmica solo su x o solo su y. Per Bode usa
frequenze positive e semilogx con ordinate già espresse in
dB.
ginput
Legge le coordinate di punti scelti con il mouse.
matlabFunction
Converte espressioni simboliche in funzioni richiamabili
oppure in file.
Consultare l’aiuto
help apre l’indice testuale. help nome_funzione mostra sintassi e descrizione. Prova help plot.
lookfor cerca una parola chiave nelle descrizioni, ad esempio lookfor polynomial. La slide cita
inoltre demos per gli esempi dimostrativi.
Errore tipico
Le ascisse 1, 2, 3 di plot(y) indicano le posizioni nel vettore. Nell’esempio i tempi reali dei
primi tre campioni sono 0, 0,2 e 0,4 secondi.
Corso base di MATLAB e Simulink
### Pagina 8 — ORIGINALE / SLIDE 22–26  /  SECONDA PARTE E MODELLO DI STATO

Descrivere un sistema dinamico in MATLAB
La seconda parte tratta i modelli lineari, i toolbox di controllo e calcolo simbolico, le risposte
nel dominio del tempo, le interconnessioni e i riferimenti bibliografici. Si studia un sistema
SISO, cioè con un ingresso e un’uscita, lineare e tempo-invariante (LTI).
• Control System Toolbox offre algoritmi e applicazioni per analizzare, progettare e regolare
sistemi lineari. Sono disponibili le tre descrizioni della tabella.
• Symbolic Math Toolbox permette di impostare, manipolare e risolvere espressioni
simboliche, comprese le trasformate di Laplace, Fourier e Z.
Rappresentazione
Dati
Costruttore
Ingresso–stato–uscita
Matrici A, B, C, D
ss(A,B,C,D)
Trasferimento
Numeratore e denominatore
tf(num,den)
Zeri, poli e guadagno
Radici e costante moltiplicativa
zpk(Z,P,K)
La forma di stato
Continuo
{ẋ = Ax+ Bu
y= Cx+ Du
Discreto
{x(k+ 1) = Ax(k) + Bu(k)
y(k) = Cx(k) + Du(k)
.
SYS = ss(A,B,C,D);
SYSd = ss(Ad,Bd,Cd,Dd,Ts);
SYS è un oggetto che contiene dati e attributi del modello. Nel secondo comando le matrici sono
quelle di un modello già discreto. Nella sintassi della slide hanno gli stessi nomi. Qui l’indice d
ricorda che aggiungere Ts alla chiamata non calcola da solo le matrici discretizzate.
Specificare e cambiare il periodo sono operazioni diverse
Ts è il periodo di campionamento in secondi. Il valore -1 indica un modello discreto con
periodo non specificato. Se conosci il periodo dei dati puoi indicarlo nel costruttore. La slide
cita d2d(SYS,Ts). Questa funzione serve a ricampionare un modello discreto a un altro periodo
e può cambiare i coefficienti.
Verifica di versione · Documentazione MathWorks · d2d, ricampionamento di un modello discreto
Corso base di MATLAB e Simulink
### Pagina 9 — ORIGINALE / SLIDE 27–32  /  TF E ZPK

Dai coefficienti o dai poli allo stesso modello
Funzione di trasferimento
Nelle slide 27–29 la seconda riga della tabella è evidenziata. Scriviamo q= s nel continuo e q=
z nel discreto.
H(q) = bmqm+ bm−1qm−1 + … + b0
anqn+ an−1qn−1 + … + a0
.
Prepara NUM e DEN come vettori di coefficienti in ordine decrescente. Mantieni uno zero per ogni
potenza mancante.
SYS  = tf(NUM,DEN);
SYSd = tf(NUM,DEN,Ts);
Il secondo comando interpreta i coefficienti come modello discreto. A parità di numeri, un
polinomio in z descrive una dinamica diversa da uno in s.
Forma zeri–poli–guadagno
Nelle slide 30–32 passa in evidenza la terza riga. I vettori Z e P contengono le singole radici. Una
radice doppia va scritta due volte. K è il coefficiente che moltiplica il rapporto dei prodotti.
H(q) = K
∏i(q−zi)
∏r(q−pr).
SYS  = zpk(Z,P,K);
SYSd = zpk(Z,P,K,Ts);
Per entrambi i costruttori il risultato è un oggetto modello. Come per ss, in forma discreta
Ts=-1 indica un intervallo non specificato.
Confronto integrativo della stessa dinamica continua
G1 = tf(2,[1 3 2]);
G2 = zpk([],[-1 -2],2);
G3 = ss([0 1;-2 -3],[0;1],[2 0],0);
Tutti e tre realizzano
2
(s+1)(s+2). Il vettore [] segnala l’assenza di zeri finiti. Per verificare
l’ultimo modello usa G= C(sI−A)−1B+ D. Il guadagno in forma fattorizzata è 2, mentre il
guadagno statico G(0) è 1.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 6 per il passaggio dalle matrici alla funzione di
trasferimento.
Corso base di MATLAB e Simulink
### Pagina 10 — ORIGINALE / SLIDE 33–37  /  SYMBOLIC MATH TOOLBOX

Antitrasformare una coppia di poli complessi
Il calcolo simbolico consente manipolazioni algebriche esatte. Con syms t s dichiari le variabili.
laplace(f) trasforma un’espressione simbolica del tempo e ilaplace(F) esegue il passaggio
inverso. Specificando gli argomenti si rendono esplicite le variabili dei due domini.
Esempio delle slide
Y(s) =
2
s2 + 2s+ 1.25,
s2 + 2s+ 1.25 = (s+ 1)2 + 0.25.
Il sistema è di secondo ordine. I poli sono −1 ± j0.5. La coppia da usare in tabella è
e−atsin(ωt) ↔︎
ω
(s+a)2+ω2. Al numeratore serve 0.5. Poiché 2 = 4 ⋅0.5, raccogli 4 all’esterno.
Y(s) = 4
0.5
(s+ 1)2 + 0.52
⟹
y(t) = 4e−tsin(0.5t),
t≥0.
syms t s
Y = 2/(s^2 + 2*s + sym(5)/4);
y = ilaplace(Y,s,t)
controllo = simplify(laplace(y,t,s)-Y)   % atteso 0
fplot(y,[0 20]); grid on
Come leggere il grafico
La curva parte da zero con pendenza 2. Il primo massimo è a t= 2 arctan(0.5) ≈0.927 s, con
altezza circa 0,708. Il primo attraversamento successivo dello zero è a 2π s. L’esponenziale ha
già attenuato molto le oscillazioni successive, perciò nel grafico quasi non si vedono.
Corso base di MATLAB e Simulink

> *[Figura/schema originale presente a pagina 10 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`]*

### Pagina 11 — ORIGINALE / SLIDE 38–40  /  TEMPO, FREQUENZA E INTERCONNESSIONI

Quale risposta vuoi simulare?
Con il Linear System Analyzer del Control System Toolbox si possono studiare risposte
all’impulso, al gradino e a ingressi arbitrari, tempi di salita e massima sovraelongazione. Per la
risposta in frequenza si utilizzano i grafici di Bode, Nyquist e Nichols e si esaminano i margini
di stabilità.
Comando
Che cosa rappresenta
impulse(sistema)
Risposta all’impulso a stato iniziale nullo.
[y,t] = step(sistema)
Risposta al gradino unitario e relativi tempi di
simulazione.
initial(sistema,x0)
Movimento libero a partire da x0, con ingresso nullo.
Usa un modello di stato.
[y,t,x] = lsim(sistema,u,t,x0)
Ingresso assegnato sui tempi t e stato iniziale scelto,
nullo se omesso. Per il modello di stato ottieni anche
la storia degli stati x.
Serie, parallelo e retroazione
Nel caso SISO, dall’alto verso il basso,
• Gp = feedback(G,H) chiude la retroazione negativa e dà
G
1+GH.
• Gp = series(G,H) collega prima G poi H, ottenendo HG.
• Gs = parallel(G,H) somma i due rami e dà G+ H.
Leggi il disegno prima del nome della variabile
Le prime due righe usano lo stesso nome Gp nella slide. Se conservi entrambe le risposte in uno
script, dai nomi distinti ai risultati per evitare di sovrascrivere il primo.
Corso base di MATLAB e Simulink

> *[Figura/schema originale presente a pagina 11 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`]*

### Pagina 12 — ORIGINALE / SLIDE 41–43  /  BIBLIOGRAFIA E LIBRERIE

Riferimenti della lezione e avvio di Simulink
Gli undici riferimenti sono trascritti nell’ordine della slide 41. Alcuni rimandano a materiali
storici. La loro disponibilità può cambiare.
https://www.dima.unige.it/~ferrarig/ManMat/mfile.htm
https://it.mathworks.com/help/matlab/learn_matlab/desktop.html
http://www.science.unitn.it/~alonso/didattica/CNCivile11_12/polinomi.pdf
http://tameo89.altervista.org/materiale_didattico/fca/CD_matlab.pdf
http://control.disp.uniroma2.it/carnevale/Corsi/CA_1516/Matlab/IntroMatlabCA.pdf
https://ccrma.stanford.edu/~apinto/FST_3_risposta_frequenza_ridotta.pdf
http://www.dii.unimore.it/~lbiagiotti/MaterialeCA1415/CA-A-10-Bode_Dispensa.pdf
https://cal.unibg.it/wp-content/uploads/automatica/Lez07.pdf
http://www.ladispe.polito.it/corsi/contrautoinf270/material/Comandi_Matlab.pdf
https://www.slideserve.com/chana/introduzione-a-matlab
http://wpage.unina.it/carcosen/FondAut_file/es_matlab&simulink.pdf
Che cos’è Simulink
È l’ambiente grafico integrato con MATLAB per rappresentare e simulare sistemi dinamici
collegando blocchi. Le equazioni sono incorporate nei blocchi. Puoi quindi verificare una
risposta libera o forzata, la stabilità, un regolatore o un osservatore senza digitare ogni
equazione differenziale.
Nella Command Window digita simulink. Il percorso dell’interfaccia mostrato a lezione è Home
→ New → Simulink Model.
Libreria
Blocchi
Funzione
Sources
Step, Ramp, Sine Wave
Generano gradino, rampa e sinusoide
di ingresso.
Continuous
Transfer Fcn, State-Space
Usano i vettori dei coefficienti
oppure le matrici A, B, C, D.
Math Operations
Sum, Gain
Sommano segnali con i segni scelti e
applicano guadagni.
Sinks
Scope, To Workspace
Visualizzano il segnale nel tempo o
esportano dati in MATLAB per
analisi successive.
Corso base di MATLAB e Simulink
### Pagina 13 — ORIGINALE / SLIDE 44–45  /  UN SECONDO ORDINE

Dal primo modello allo script di simulazione
Costruzione del modello
1. Apri il Library Browser e trascina un blocco Step nel modello.
2. Aggiungi Transfer Fcn. Con doppio clic inserisci [1] al numeratore e [1 2 1] al
denominatore.
3. Trascina un blocco Scope.
4. Collega nell’ordine l’uscita del gradino, il sistema e il visualizzatore.
5. Imposta il tempo finale sulla barra superiore e premi Run.
6. Apri Scope con un doppio clic e confronta la curva con la previsione teorica.
[Step] →
u(t)
[
1
s2 + 2s+ 1] →
y(t)
[Scope]
Che curva aspettarsi
Confrontando s2 + 2s+ 1 con s2 + 2ζωns+ ω2
n si ottengono ωn= 1 rad/s e ζ= 1. Il polo −1 è
doppio. Con gradino unitario applicato a zero e stato iniziale nullo,
Y(s) =
1
s(s+ 1)2 = 1
s−
1
s+ 1 −
1
(s+ 1)2 ,
y(t) = 1 −(1 + t)e−t.
La derivata te−t è positiva per t> 0. La risposta cresce fino a 1 senza sovraelongazione. Se il
gradino parte a ts la curva inizia a ts e si usa t−ts come tempo trascorso.
Riutilizzare il modello
Nei campi del blocco scrivi num e den al posto dei valori. Salva il modello con il nome che userai
nello script, qui nome_modello. Prima di simulare definisci le variabili.
num = [1];
den = [1 2 1];
sim('nome_modello')
Una prova di comprensione
Ripeti con den = [1 1 1]. La pulsazione naturale resta 1 e lo smorzamento scende a 0,5. Ora
devi vedere una sovraelongazione. Mantieni uguali il gradino e la durata, così la variazione
dipende dal solo denominatore.
Corso base di MATLAB e Simulink
### Pagina 14 — ORIGINALE / SLIDE 46  /  RADICI E SOGLIE DI STABILITÀ

Scansione di un parametro e verifica con Routh
La slide simula il controllo di stabilità valutando le radici del polinomio caratteristico per ogni
valore scelto di K.
P(s) = s4 + 6s3 + 11s2 + 6s+ K+ 2.
for K = -5:0.5:10
    p = [1 6 11 6 K+2];
    r = roots(p);
    stabile = all(real(r) < 0);
    disp([K max(real(r)) stabile])
end
La riga disp è aggiunta per rendere leggibile ogni iterazione. real(r) prende la parte reale di
ogni radice. all richiede che siano tutte negative. Se il massimo è molto vicino a zero, verifica
analiticamente la frontiera perché l’arrotondamento può cambiare l’esito numerico.
Integrazione · che cosa trova davvero la scansione
Calcola le righe della tabella come nell’ultima pagina della dispensa 17.
Grado
Prima colonna
Seconda
Terza
s4
1
11
K+ 2
s3
6
6
0
s2
66−6
6
= 10
K+ 2
0
s1
60−6(K+2)
10
0
0
s0
K+ 2
0
0
Tutta la prima colonna deve essere positiva. La quarta riga impone 48 −6K> 0, l’ultima K+
2 > 0. L’intervallo esatto di stabilità asintotica è
−2 < K< 8.
Il passo 0,5 intercetta i valori da −1.5 a 7.5. Gli estremi sono esclusi. Con K= −2 c’è una radice
nulla. Con K= 8 vale P= (s2 + 1)(s2 + 6s+ 10), che contiene la coppia ±j.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 323–328 per la tabella di Routh. Il calcolo dell’intervallo
integra il ciclo numerico della slide.
Corso base di MATLAB e Simulink
### Pagina 15 — ORIGINALE / SLIDE 47–48  /  TEST DI RANGO

Controllabilità, osservabilità e forma compagna
Il rango misura quante direzioni indipendenti sono rappresentate nelle righe o nelle colonne di
una matrice. Nel caso SISO di ordine n si costruiscono
Mc= (BAB… An−1B),
Mo=
(
C
CA
⋮
CAn−1)
.
Comandi del toolbox
Domanda a cui rispondono
Mc = ctrb(A,B)
rank(ctrb(A,B))
L’ingresso può muovere lo stato lungo tutte le direzioni?
Per la controllabilità completa occorre rango n.
Mo = obsv(A,C)
rank(obsv(A,C))
Le misure nel tempo permettono di distinguere gli stati
iniziali? Per l’osservabilità completa occorre rango n.
Un rango inferiore a n segnala che manca almeno una direzione. La prima verifica serve per
assegnare liberamente tutti i poli del regolatore. La seconda serve per assegnare quelli
dell’osservatore.
Esempio integrativo sul modello di Simulink
A = [0 1;-1 -2]; B = [0;1]; C = [1 0]; D = 0;
sys = ss(A,B,C,D);
Mc = ctrb(A,B);  Mo = obsv(A,C);
[rank(Mc), rank(Mo)]
Si ottengono Mc= (0
1
1
−2) e Mo= (1
0
0
1). Entrambe hanno rango 2. Pur misurando solo x1, la
relazione ẋ1 = x2 dà informazioni anche sulla seconda variabile.
Forma canonica di controllo
Per il modello controllabile la slide propone sys_fcc = canon(sys,'companion') prima di
progettare una retroazione di stato. Per la forma compagna MathWorks consiglia dalla versione
R2023b sys_fcc = compreal(sys). La disposizione dei coefficienti può dipendere dalla
convenzione di base. Se calcoli i guadagni in nuove coordinate, ricordati di riportarli alle
coordinate in cui misuri lo stato.
Verifica di versione · Documentazione MathWorks · canon e corrispondenza con compreal
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 11 per le due proprietà strutturali.
Corso base di MATLAB e Simulink
### Pagina 16 — ORIGINALE / SLIDE 49–50  /  FORMULA DI ACKERMANN E DUALITÀ

Dal regolatore al compensatore
1 · Scegli i poli del sistema regolato
Con u= −Kx la dinamica diventa ẋ = (A−BK)x. Per un sistema SISO controllabile la
formula di Ackermann si applica con K = acker(A,B,p). Il vettore p contiene i poli desiderati.
Riprendiamo le matrici della pagina precedente e i poli doppi della slide.
p = [-4 -4];
K = acker(A,B,p);
eig(A-B*K)
Per K= [k1, k2] si ha det(sI−A+ BK) = s2 + (2 + k2)s+ 1 + k1. Confrontando con
(s+ 4)2 = s2 + 8s+ 16 trovi K= [15, 6]. Gli autovalori devono coincidere con i valori richiesti
entro l’errore numerico, particolarmente visibile per poli ripetuti.
2 · Ricostruisci lo stato se misuri solo la posizione
Se C= [1, 0], misuri solo x1. Un osservatore usa lo scarto fra l’uscita vera e quella prevista per
aggiornare la stima x̂. Si progetta per dualità, applicando la formula alle matrici trasposte.
p = [-10 -10];
L = acker(A',C',p)';
eig(A-L*C)
Con L= (l1, l2)T il polinomio dell’errore è s2 + (2 + l1)s+ 2l1 + 1 + l2. Il confronto con
(s+ 10)2 dà L= (18, 63)T. I poli dell’osservatore sono più veloci di quelli del regolatore per
ridurre prima l’errore di stima.
3 · Unisci regolatore e osservatore
x̂̇ = Ax̂ + Bu+ L(y−Cx̂),
u= −Kx̂.
Il compensatore è il sistema dinamico che riceve y e restituisce u. Con D= 0, sottraendo
l’equazione dell’osservatore da quella del sistema si ottiene ė = (A−LC)e, dove e= x−x̂.
Questo spiega perché si verifica proprio eig(A-L*C).
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 11. I numeri K e L sono calcolati per l’esempio integrativo
delle ultime due pagine. Le slide assegnano i poli ma non quelle matrici.
Corso base di MATLAB e Simulink

> *[Le rimanenti 50 pagine del PDF originale (17–66) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/18 - 17-11-2026 - Corso base di MATLAB e Simulink.pdf`.]*


---
