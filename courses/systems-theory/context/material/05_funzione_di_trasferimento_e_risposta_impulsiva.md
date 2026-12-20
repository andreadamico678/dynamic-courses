# 05 — Funzione di Trasferimento e Risposta Impulsiva

> **Syllabus di riferimento:** Modulo 1, Parte B (Lezione 3) — Funzione di trasferimento, risposta impulsiva/indiciale, invarianza  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `13 - 06-11-2026 - Funzione di trasferimento e risposta impulsiva.pdf`

- **Data:** 2026-11-06
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 6

### Pagina 1 — ORIGINALE / PP. 1–2  /  CONDIZIONI INIZIALI NULLE

Perché l’impulso rivela la funzione di trasferimento
Per un sistema lineare tempo-invariante con un ingresso e un’uscita, la funzione di
trasferimento è il rapporto fra la trasformata dell’uscita e quella dell’ingresso quando lo stato
iniziale è nullo.
F(s) = Y(s)
U(s),
x(0) = 0.
Se scegli come ingresso l’impulso unitario u(t) = δ(t), allora U(s) = 1. Perciò Y(s) = F(s).
Indicando con ℎ(t) la risposta all’impulso, si ottiene
F(s) = L[ℎ(t)]
e quindi
ℎ(t) = L−1[F(s)].
Attenzione alla differenza tra 1 e 1
s
La costante 1 nel dominio di Laplace rappresenta l’impulso nel tempo. Un ingresso costante
unitario applicato da t= 0 è invece un gradino. Ha trasformata 1
s e produce Y(s) = F(s)
s.
Schema a blocchi di un modello in variabili di stato
1. Strettamente proprio
ẋ = Ax+ Bu,
y= Cx.
2. Proprio con termine diretto
ẋ = Ax+ Bu,
y= Cx+ Du.
Il ramo B porta l’ingresso al sommatore. Il ramo A riporta lo stato. La somma Ax+ Bu è la
derivata dello stato. L’integratore ricostruisce x(t) = x(0) + ∫t
0 ẋ(τ) dτ e il blocco C produce il
contributo di stato all’uscita.
Nel secondo schema il ramo superiore D collega l’ingresso direttamente al nodo di uscita. Se
D≠0, l’uscita può cambiare istantaneamente anche senza una variazione istantanea dello
stato.
Un esempio concreto
Se F(s) = 2 +
3
s+1, la risposta all’impulso è 2δ(t) + 3e−tugrad(t). Il primo pezzo deriva dal
collegamento diretto, il secondo è il modo dinamico del sistema.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 194–199, in particolare definizione 6.7 e proposizione 6.8.
Le zone bianche dei fogli 1 e 3 sono conservate in appendice.
Funzione di trasferimento e risposta impulsiva

> *[Figura/schema originale presente a pagina 1 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/13 - 06-11-2026 - Funzione di trasferimento e risposta impulsiva.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  TRASFORMATA DEL MODELLO DI STATO

Calcolare F a partire da A, B, C e D
Per il modello Σ = (A, B, C) della slide vale D= 0. Consideriamo anche il termine D aggiunto
in rosso. La trasformata della derivata è sX(s) −x(0).
sX(s) −x(0) = AX(s) + BU(s)
(sI−A)X(s) = x(0) + BU(s).
Compare la matrice identità I perché s è uno scalare e A è una matrice. Si possono sottrarre
matrici della stessa dimensione. Per det(sI−A) ≠0 moltiplica a sinistra per l’inversa.
X(s) = (sI−A)−1x(0) + (sI−A)−1BU(s).
Con stato iniziale nullo rimane X(s) = (sI−A)−1BU(s). Sostituisci ora nell’uscita
Y(s) = CX(s) + DU(s) = [C(sI−A)−1B+ D]U(s).
F(s) = C(sI−A)−1B
se D= 0,
F(s) = C(sI−A)−1B+ D
in generale.
Con stato iniziale diverso da zero compare anche C(sI−A)−1x(0). Dividere l’uscita totale per
l’ingresso includerebbe un contributo che dipende dalla preparazione del sistema.
Cambio del sistema di riferimento
Prendi una matrice costante T invertibile, det T≠0. Le vecchie e le nuove coordinate sono
legate da x= Tz e z= T−1x. Essendo T costante, ẋ = Tż. Sostituisci
Tż = ATz+ Bu,
y= CTz+ Du.
Moltiplica la prima equazione a sinistra per T−1. Le nuove matrici sono
Ã = T−1AT,
B̃ = T−1B,
C̃ = CT,
D̃ = D.
Che cosa cambia davvero?
La slide richiama le trasformazioni affini e le rototraslazioni. Nei passaggi scritti si usa il
cambio lineare di base x= Tz, senza traslazione. L’invertibilità assicura che da z puoi
recuperare l’intero stato x e viceversa.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 189–191 per la risolvente e pp. 198–200 per la matrice di
trasferimento e il cambio di base.
Funzione di trasferimento e risposta impulsiva
### Pagina 3 — ORIGINALE / P. 3  /  INVARIANZA E FORMA MINIMA

Poli e autovalori coincidono sempre?
La funzione di trasferimento non cambia con la base
Usiamo sI= T−1(sI)T e la regola (F1F2F3)−1 = F−1
3
F−1
2
F−1
1
. L’ordine dei fattori si inverte. Per
il caso senza termine diretto del foglio
F̃(s) = C̃(sI−Ã)
−1B̃
= CT(sI−T−1AT)
−1T−1B
= CT[T−1(sI−A)T]
−1T−1B
= CTT−1(sI−A)−1TT−1B
= C(sI−A)−1B= F(s).
Il termine D rimane invariato anche quando è presente. È cambiata la descrizione interna,
mentre la relazione osservabile tra ingresso e uscita è la stessa.
Perché un autovalore può scomparire dal rapporto
Chiamiamo SA la matrice dei complementi algebrici di sI−A. La trasposta ST
A è la matrice
aggiunta classica. Dalla formula dell’inversa,
(sI−A)−1 =
ST
A
det(sI−A),
F(s) = N(s)
D(s) =
CST
AB
det(sI−A).
Le radici del polinomio caratteristico det(sI−A) sono gli autovalori. Le radici del
denominatore D(s) della frazione ridotta sono i poli. Un fattore comune può cancellarsi. Qui
D(s) indica il denominatore, mentre il simbolo D della pagina precedente indica la matrice del
collegamento diretto.
Esempio di un modo nascosto
A= (−1
0
0
−2),
B= (1
0),
C= (1 1),
D= 0.
Si ha det(sI−A) = (s+ 1)(s+ 2), ma F(s) =
s+2
(s+1)(s+2) =
1
s+1. L’ingresso non eccita la
seconda componente. Se questa parte da un valore non nullo, può comunque comparire nella
risposta libera.
Quando la realizzazione è minima
Nel caso SISO la dimensione minima coincide con il grado del denominatore ridotto. Poli e
autovalori coincidono contando le molteplicità. Per verificare la minimalità in generale si
controllano controllabilità e osservabilità.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 198–201, proposizione 6.14, e cap. 11 per le proprietà dello
stato.
Funzione di trasferimento e risposta impulsiva

> *[Le rimanenti 3 pagine del PDF originale (4–6) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/13 - 06-11-2026 - Funzione di trasferimento e risposta impulsiva.pdf`.]*


---
