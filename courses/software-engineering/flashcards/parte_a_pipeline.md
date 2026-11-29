#flashcards/software_engineering/parte_a_pipeline

[ORIG-2] Quali due scomparti compaiono nel Modello di Dominio concettuale (Q1)?
?
Nome della classe concettuale e attributi primitivi (senza metodi, senza visibilità `+/-` e senza chiavi esterne).

---

[ORIG-2] Cosa rappresenta il rombo pieno (`*--`) rispetto al rombo vuoto (`o--`) in UML?
?
Composizione (rombo pieno): ciclo di vita della Parte dipendente dal Tutto; Aggregazione (rombo vuoto): la Parte esiste indipendentemente dal Tutto.

---

[ORIG-2] Quando si usa una Classe di Associazione nel Modello di Dominio?
?
Quando un'associazione $N:M$ possiede attributi propri (es. `Prenotazione`, `Noleggio`, `Prestito`, `Iscrizione`).

---

[ORIG-2] Quali quattro elementi sono rigorosamente vietati nel Modello di Dominio (Q1)?
?
Metodi, simboli di visibilità (`+`/`-`/`#`), Foreign Key/ID software e classi software (`UI`, `Controller`, `DAO`, `Database`, `List<T>`).

---

[ORIG-2] Quante lifeline ha un System Sequence Diagram (Q2)?
?
Esattamente due: `:Attore` e `:System` (scatola nera).

---

[ORIG-2] Quali tre categorie di effetti descrivono le Postcondizioni Dichiarative di un Contratto di Operazione?
?
Istanze create/eliminate, attributi modificati e associazioni formate/spezzate (zero codice algoritmico).

---

[ORIG-1] Quali sono i tre livelli dell'architettura nei Sequence Diagram di Q3?
?
Presentazione (`:UI`), Dominio (`:*Controller` + Entità di Dominio) e Servizi Tecnici (`:*DAO`).

---

[ORIG-1] Qual è il ruolo del pattern GRASP `Controller` e quale anti-pattern bisogna evitare?
?
Riceve gli eventi di sistema dalla UI (Facade o Use-Case Controller) e delega subito alle entità per evitare un *Controller Gonfio* (*God Object*).

---

[ORIG-1] A quale classe spettano i calcoli e le verifiche secondo `Information Expert`?
?
Alla classe di dominio che possiede i dati necessari per svolgere quel calcolo o verifica.

---

[ORIG-1] Perché si introducono le classi `*DAO` nei Sequence Diagram e quali pattern GRASP realizzano?
?
Realizzano `Pure Fabrication` e `Indirection` per isolare la persistenza dal dominio, garantendo `Low Coupling`, `High Cohesion` ed evitando un'architettura *Database-Driven*.

---

[ORIG-1] Qual è la Regola d'Oro 1:1 tra i Sequence Diagram e il DDP (Q3)?
?
Ogni freccia entrante in una lifeline nei Sequence Diagram deve corrispondere esattamente a un metodo pubblico (`+`) della stessa classe nel DDP.

---
