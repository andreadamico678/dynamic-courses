#flashcards/software_engineering/parte_b_gof

[ORIG-3] Cosa afferma l'Open/Closed Principle (OCP)?
?
Le entità software devono essere aperte all'estensione (nuove classi/implementazioni) e chiuse alla modifica del codice esistente.

---

[ORIG-3] Cosa afferma il Liskov Substitution Principle (LSP) e qual è il failure mode classico?
?
Ogni sottoclasse deve poter sostituire la superclasse senza alterarne il contratto; violazioni tipiche: `Square extends Rectangle` o `Penguin.fly()` che lancia `UnsupportedOperationException`.

---

[ORIG-1] Cosa afferma l'Interface Segregation Principle (ISP)?
?
Meglio più interfacce specifiche e snelle che una *Fat Interface* monolitica con metodi inutilizzati dai client.

---

[ORIG-3] Come si applica operativamente il Dependency Inversion Principle (DIP)?
?
Moduli alti e bassi dipendono dalla stessa astrazione (interfaccia), risolta a runtime tramite *Constructor Dependency Injection*.

---

[ORIG-4] Qual è la definizione esatta di Refactoring?
?
Migliorare la struttura interna, la leggibilità e la manutenibilità del codice senza alterarne il comportamento esterno osservabile.

---

[ORIG-3] Come si distinguono `Composite` e `Decorator` nonostante la struttura UML quasi identica?
?
`Composite` aggrega `0..*` componenti per formare un albero; `Decorator` avvolge `1` componente per aggiungere responsabilità a strati.

---

[ORIG-3] Come si distinguono `Strategy` e `State`?
?
In `Strategy` il client sceglie/cambia l'algoritmo indipendente; in `State` gli stati concreti conoscono il Context e pilotano le transizioni tramite `setState()`.

---

[ORIG-3] Come si distinguono `Strategy` e `Template Method`?
?
`Strategy` varia l'intero algoritmo per composizione a runtime dietro interfaccia; `Template Method` varia singoli passi (*hook*) per ereditarietà dentro un metodo `final` (Principio di Hollywood).

---

[ORIG-3] Come si distinguono `Factory Method` e `Abstract Factory`?
?
`Factory Method` delega la creazione di 1 prodotto a sottoclassi; `Abstract Factory` crea famiglie di prodotti correlati tramite un'interfaccia factory.

---

[ORIG-3] Quali sono i due vincoli base di `Singleton` e quale cautela serve in ambito multithread?
?
Costruttore `private` + metodo statico `getInstance()`; con più thread servono inizializzazione *eager* oppure `synchronized` / `volatile` (*Double-Checked Locking*).

---

[ORIG-1, ORIG-3] Qual è la differenza tra `Facade` e `Command`?
?
`Facade` (strutturale) espone un'interfaccia unificata per semplificare un sottosistema complesso; `Command` (comportamentale) incapsula richieste come oggetti (`execute()`/`undo()`) disaccoppiando Invoker e Receiver.

---

[ORIG-3] Qual è il rischio del *Tight Observer Loop* nel pattern `Observer`?
?
Un ciclo infinito di notifiche se un `Observer` dentro `update()` modifica nuovamente lo stato del `Subject`.

---
