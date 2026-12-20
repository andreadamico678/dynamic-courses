# 04 — Algebra degli Schemi a Blocchi

> **Syllabus di riferimento:** Modulo 1, Parte A (Lezione 1) — Riduzione di schemi a blocchi e forma minima  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`

- **Data:** 2026-11-03
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 19

### Pagina 1 — ORIGINALE / PP. 1–3  /  ELEMENTI DI UNO SCHEMA A BLOCCHI

Dallo schema alle equazioni
Lo schizzo iniziale mostra una rete con due ingressi u1, u2, blocchi K1, …, K5 e due uscite y1, y2.
L’obiettivo è ridurre la rete a una rappresentazione equivalente vista dai morsetti esterni. Per
un sistema lineare con due ingressi e due uscite la forma generale è
(Y1
Y2
) = (K11
K21
K12
K22
)(U1
U2
).
La colonna 1 si ricava con U2 = 0, la colonna 2 con U1 = 0. Ogni elemento Kij descrive l’effetto
dell’ingresso j sull’uscita i. Nel disegno a mano alcuni versi e segni non sono espliciti, quindi
non si possono attribuire valori certi ai quattro elementi.
Blocco, diramazione e sommatore
• Un blocco K trasforma l’ingresso X nell’uscita Y= KX. Per una funzione di trasferimento
lavoriamo in Laplace con condizioni iniziali nulle.
• Un punto di diramazione copia il segnale. Su entrambi i rami trovi lo stesso valore, y(t) =
x(t) e z(t) = x(t).
• Un nodo sommatore restituisce la somma algebrica dei segnali. Il disegno stampato dà
z(t) = x(t) + y(t). Con il meno evidenziato in rosso diventa z(t) = x(t) −y(t).
Prima di ridurre
Segui le frecce e assegna una lettera all’uscita di ogni sommatore. Se una freccia si divide, ripeti
la stessa lettera su tutti i rami. Così eviti di trattare una copia come una somma.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 240–248 per i sistemi interconnessi e l’algebra degli
schemi a blocchi.
Algebra degli schemi a blocchi

> *[Figura/schema originale presente a pagina 1 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`]*

### Pagina 2 — ORIGINALE / PP. 4–6  /  TRE REGOLE DI RIDUZIONE

Cascata, parallelo e somme consecutive
Blocchi in cascata
Il primo blocco riceve u1 e produce y1 = K1u1. Questa uscita è l’ingresso del secondo, perciò
u2 = y1. Sostituisci nella seconda equazione
y2 = K2u2 = K2y1 = K2K1u1.
Con blocchi scalari K2K1 = K1K2, come nella figura. Con matrici resta l’ordine K2K1. Se tra i
due blocchi parte un altro ramo, conserva anche il segnale intermedio prima di unire i blocchi.
Blocchi in parallelo
Entrambi ricevono u. Le due uscite sono y1 = K1u e y2 = K2u. Per un nodo con due segni
positivi y= y1 + y2 = (K1 + K2)u. Se il secondo ramo entra con segno negativo, il blocco
equivalente è K1 −K2.
Scambio di giunzioni sommanti
Con i segni positivi della derivazione manoscritta, y1 = x+ w e z= y+ y1 = y+ x+ w. Nella
variante con il segno meno in rosso, z= (w+ x) −y= (w−y) + x. Puoi scambiare le somme
purché ogni segno segua il proprio segnale e non siano presenti trasformazioni intermedie.
Controllo lampo
Con w= 5, x= 3, y= 2, la variante con sottrazione dà 8 −2 = 6 e, dopo lo scambio, 3 + 3 = 6.
Cambiare il segno di x invece di quello di y cambierebbe l’uscita.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 241–248 per le connessioni e le equivalenze elementari.
Algebra degli schemi a blocchi

> *[Figura/schema originale presente a pagina 2 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`]*

### Pagina 3 — ORIGINALE / PP. 7–8  /  CONSERVARE IL SEGNALE PRELEVATO

Spostare un punto di diramazione
Monte indica la posizione prima di attraversare un blocco seguendo la freccia. Valle indica
quella successiva. Nella verifica devi controllare sia l’uscita principale sia il ramo spostato.
Da valle a monte
Prima dello spostamento il ramo preleva y= Ku. A monte trova u. Aggiungi un blocco K sul
ramo spostato, così entrambi i percorsi restituiscono ancora Ku.
yprincipale = Ku,
yramo = Ku.
Da monte a valle
Il ramo prelevava direttamente u. Dopo lo spostamento trova Ku. Per ottenere la grandezza
originaria serve una compensazione 1
K sul ramo.
yprincipale = Ku,
yramo = 1
K(Ku) = u.
Perché il verso cambia l’operazione?
Se K= 4 e u= 3, prima del blocco trovi 3 e dopo trovi 12. Se devi fornire 12 a partire da 3,
moltiplica per 4. Per ritrovare 3 partendo da 12, dividi per 4. Ragionare sui valori evita di dover
memorizzare la freccia.
L’inverso richiede un blocco scalare non identicamente nullo. Una manipolazione algebrica con
1
K(s) non garantisce
che l’inverso sia stabile o fisicamente realizzabile.
Algebra degli schemi a blocchi

> *[Figura/schema originale presente a pagina 3 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`]*

### Pagina 4 — ORIGINALE / PP. 9–11  /  SOMMATORI E RETROAZIONE

Spostare una somma e chiudere un anello
Sommatore da valle a monte
Prima si ottiene z= Kx+ y. Se anticipi la somma, anche il secondo segnale attraverserà K.
Dividilo per K sul ramo laterale. Infatti z= K(x+ y
K) = Kx+ y.
Sommatore da monte a valle
Ora il risultato iniziale è z= K(x+ y). Sposta il nodo dopo il blocco applicando K anche al
ramo laterale. Per distributività z= Kx+ Ky.
Riduzione di un blocco di retroazione
Il ramo di ritorno riporta K2y all’ingresso di K1. L’equazione è y= K1(u± K2y) = K1u±
K1K2y. Portando il contributo di ritorno a sinistra si ha (1 ∓K1K2)y= K1u.
Retroazione
Ingresso del blocco
Rapporto y
u
Positiva, a stampa
u+ K2y
K1
1−K1K2
Negativa, in verde
u−K2y
K1
1+K1K2
Il segno cambia lato
Il meno al sommatore genera un più al denominatore quando raccogli y. Con ritorno unitario
K2 = 1 e retroazione negativa rimane
K1
1+K1.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 244–249. Le formule presuppongono che
l’interconnessione sia ben definita.
Algebra degli schemi a blocchi

> *[Figura/schema originale presente a pagina 4 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`]*

### Pagina 5 — ORIGINALE / P. 12  /  FORMA MINIMA

Ridurre lo schema con otto blocchi
L’obiettivo grafico è passare dai blocchi a, b, c, d, e, f, g, ℎ a un solo blocco T= Y
X. In questa
slide «forma minima» indica la riduzione del disegno. La minimalità di una realizzazione in
variabili di stato è un’altra proprietà.
1. Scrivi i segnali interni
La figura non indica i segni dei ritorni. Indichiamoli con σg, σℎ∈{−1, +1} e assumiamo
additive le confluenze in avanti. Chiama v il segnale prima di b e w quello prima di c.
v= aX+ σℎℎY,
w= bv+ σggw
⟹
w=
b
1 −σggv.
2. Raccogli tutti i percorsi fino all’uscita
Il ramo e parte da v e viene sommato a cw prima di d. Il ramo f parte da w e arriva
direttamente all’ultimo nodo.
Y= d(cw+ ev) + fw= [de+ b(cd+ f)
1 −σgg]v= Pv.
3. Chiudi il ritorno esterno
Sostituisci v in Y= Pv e raccogli Y. Posto N= de(1 −σgg) + b(cd+ f),
T= Y
X=
aP
1 −σℎℎP=
aN
1 −σgg−σℎℎN.
Se tutti i contributi sono positivi, N= de(1 −g) + b(cd+ f) e T= a
N
1−g−ℎN. Con entrambi i
ritorni negativi, N= de(1 + g) + b(cd+ f) e T= a
N
1+g+ℎN.
Verifica spegnendo i ritorni
Per g= ℎ= 0 restano i tre percorsi diretti. La formula si riduce a abcd+ ade+ abf. I tre
prodotti si possono leggere direttamente sul disegno.
Lo svolgimento integra lo schema originale. Prima di scegliere uno dei due casi occorre conoscere i segni dei nodi.
Algebra degli schemi a blocchi

> *[Figura/schema originale presente a pagina 5 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`]*

### Pagina 6 — ORIGINALE / P. 13  /  ESERCIZIO SVOLTO

Due retroazioni e un disturbo
Il riferimento r entra da sinistra, il disturbo d passa per B ed entra prima di G3. L’uscita c torna
al primo nodo tramite H2 e al secondo tramite H1. Entrambi i ritorni hanno il segno meno.
Scrivi un’equazione per nodo
e1 = r−H2c
e2 = G1e1 −H1c
c= G3(G2e2 + Bd).
Sostituisci prima e1, poi e2. Tenendo separati i termini contenenti l’uscita,
c= G1G2G3r−G1G2G3H2c−G2G3H1c+ BG3d.
Porta tutti i termini in c a sinistra e poni D= 1 + G2G3H1 + G1G2G3H2. Il risultato è
c= G1G2G3
D
r+ BG3
Dd.
Con d= 0 si legge la funzione di trasferimento dal riferimento. Con r= 0 si legge quella dal
disturbo. Il denominatore è lo stesso perché gli anelli di ritorno sono gli stessi.
Perché le frecce disegnate contano
La freccia verso destra suggerisce di spostare la somma dopo G3. Il disturbo deve allora
attraversare G3, perciò diventa BG3d. Portando la somma prima di G2, dove l’inverso ha senso,
il contributo laterale diventa invece Bd
G2.
Controllo immediato. Con H1 = H2 = 0 ritrovi i soli percorsi diretti G1G2G3r e BG3d. Confronto con la Guida rapida agli
schemi a blocchi del progetto, p. 4.
Algebra degli schemi a blocchi

> *[Figura/schema originale presente a pagina 6 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`]*


> *[Le rimanenti 13 pagine del PDF originale (7–19) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/12 - 03-11-2026 - Algebra degli schemi a blocchi.pdf`.]*


---
