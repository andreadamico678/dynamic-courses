#flashcards/software_engineering/parte_c_mcq

[ORIG-4] Qual è il principale limite del modello a cascata (*Waterfall*)?
?
Gestisce con difficoltà modifiche ai requisiti dopo il congelamento SRS e rileva i difetti di integrazione solo alla fine (*Big-Bang Integration*).

---

[ORIG-4] Qual è la differenza tra Fasi e Discipline nello Unified Process (UP)?
?
Le 4 Fasi (*Inception, Elaboration, Construction, Transition*) scandiscono il tempo, mentre tutte le Discipline (analisi, progetto, test) vengono eseguite in ogni fase.

---

[ORIG-4] Quali sono i 3 Ruoli, i 4 Eventi e i 3 Artefatti di Scrum?
?
Ruoli: Product Owner, Scrum Master (rimuove ostacoli/facilita), Dev Team. Eventi: Planning, Daily, Review, Retrospective. Artefatti: Product Backlog, Sprint Backlog, Incremento (+ Definition of Done).

---

[ORIG-2] Qual è la differenza tra requisito funzionale e non funzionale (FURPS+)?
?
Il requisito funzionale descrive *cosa* il sistema fa; il non funzionale specifica vincoli o qualità misurabili (prestazioni, affidabilità, usabilità, supportabilità).

---

[ORIG-2] Qual è la direzione delle frecce `<<include>>` ed `<<extend>>` nei Use Case Diagram?
?
`Base ..> Inclusa` per `<<include>>` (obbligatorio); `Estensione ..> Base` per `<<extend>>` (opzionale su Extension Point).

---

[ORIG-2] Come si etichetta una transizione in una State Machine UML e come si distinguono Decision e Fork nell'Activity Diagram?
?
State Machine: `evento [guardia] / azione`. Activity Diagram: rombo = Decision/Merge (scelta); barra spessa = Fork/Join (parallelismo) + Swimlanes.

---

[ORIG-1] Cosa modellano rispettivamente `lollipop` e `socket` nel Component Diagram, e `<<device>>` vs `<<artifact>>` nel Deployment Diagram?
?
Component: `lollipop` = interfaccia fornita, `socket` = richiesta. Deployment: `<<device>>` = nodo hardware/esecutivo, `<<artifact>>` = file/eseguibile software.

---

[ORIG-2] Qual è la differenza tra Verifica e Validazione secondo Boehm?
?
Verifica = *"Building the product right"* (rispetto delle specifiche); Validazione = *"Building the right product"* (bisogni reali dell'utente).

---

[ORIG-2] Qual è la differenza tra `Stub` e `Driver` nell'Integration Testing, e tra `EP` e `BVA` nel Black-Box Testing?
?
Top-Down usa *Stub* (simula moduli chiamati); Bottom-Up usa *Driver* (simula il chiamante). *EP* partiziona gli input in classi equivalenti; *BVA* testa i valori ai confini.

---

[ORIG-2] Cosa afferma la sussunzione White-Box tra Branch e Statement Coverage e cosa misura la Complessità Ciclomatica $V(G)$?
?
`Branch Coverage` garantisce sempre `Statement Coverage` (non viceversa); $V(G) = D + 1$ misura il numero di cammini linearmente indipendenti.

---

[ORIG-2] In JUnit 5, cosa indica il pattern AAA e cosa distingue `assertEquals` da `assertSame`?
?
AAA = *Arrange-Act-Assert*; `assertEquals` confronta per valore (`equals`), `assertSame` confronta l'identità del riferimento (`==`).

---

[ORIG-4] In Git, cosa distinguono `Fast-Forward` vs `Three-Way Merge`, e `fetch` vs `pull`?
?
`Fast-Forward` sposta solo il puntatore senza rami divergenti; `Three-Way` crea un merge commit con 2 genitori. `fetch` scarica senza fondere; `pull` = `fetch` + `merge`.

---

[ORIG-4] In Maven, qual è l'ordine del lifecycle `default` e cosa definisce il `pom.xml`?
?
Ordine cumulativo: `compile` $\to$ `test` $\to$ `package` $\to$ `install`; `pom.xml` dichiara coordinate GAV (`groupId`, `artifactId`, `version`), dipendenze (`compile`/`test`/`provided`) e plugin.

---
