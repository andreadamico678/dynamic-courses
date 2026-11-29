# Syllabus Ufficiale: Elementi di Ingegneria del Software (6 CFU)

- **Corso di Laurea:** Ingegneria Informatica (Classe L-8) — Università degli Studi di Catania (DIEEI)
- **Insegnamento Integrato:** Software Design and Web Programming (12 CFU) — Modulo 1: Elementi di Ingegneria del Software (6 CFU)
- **Docente Responsabile:** Prof. Orazio Tomarchio
- **Anno Accademico:** 2026/2027 (3° Anno - 1° Semestre)
- **Settore Scientifico Disciplinare:** ING-INF/05 (Sistemi di Elaborazione delle Informazioni)

---

## 1. Obiettivi Formativi e Risultati di Apprendimento (Descrittori di Dublino)

1. **Conoscenza e capacità di comprensione (Knowledge and Understanding):**
   - Conoscere i principi, le metodologie e gli strumenti fondamentali dei processi di sviluppo software, con specifico riferimento all'ingegneria dei requisiti, all'analisi e specifica architetturale, alla progettazione ad oggetti e al testing.
   - Padroneggiare la catalogazione e i meccanismi di funzionamento dei design pattern (GRASP e GoF) e comprenderne il ruolo sistematico nella riusabilità e manutenibilità del software orientato agli oggetti.
   - Conoscere approfonditamente la notazione formale UML per la modellazione statica e dinamica dei sistemi informatici.
2. **Capacità di applicare conoscenza e comprensione (Applying Knowledge and Understanding):**
   - Saper condurre l'analisi e la progettazione di un sistema informativo a partire da specifiche informali di requisiti, redigendo documenti conformi allo standard industriale Unified Process.
   - Saper modellare le viste strutturali e comportamentali mediante diagrammi UML (Casi d'Uso, Modello di Dominio, SSD, Sequence Diagrams, Class Diagrams di Progetto, State Machine, Activity, Component e Deployment Diagrams).
   - Riconoscere criticamente le situazioni di fragilità del codice e applicare i corretti design pattern (GRASP e GoF) per conseguire disaccoppiamento ed estensibilità.
3. **Autonomia di giudizio (Making Judgements):**
   - Valutare trade-off architetturali e qualitativi (coesione, accoppiamento, modularità, robustezza al cambiamento) nel rispetto dei vincoli di stakeholder e risorse.
4. **Abilità comunicative (Communication Skills):**
   - Utilizzare il formalismo grafico UML e il lessico tecnico canonico dell'ingegneria del software per interagire efficacemente nei team di ingegneria.
5. **Capacità di apprendimento (Learning Skills):**
   - Acquisire autonomia nell'adozione di metodologie evolutive di sviluppo (Agile/Scrum), framework di testing automatico (JUnit), strumenti di controllo di versione (Git) e build automation (Apache Maven).

---

## 2. Programma Dettagliato delle Unità Didattiche

### Unità 1: Concetti di Base e Modellazione (4h Teoria)
- Origini e motivazioni storiche dell'Ingegneria del Software; la Crisi del Software (conferenza NATO 1968 a Garmisch); transizione dall'approccio artigianale all'approccio ingegneristico.
- Nozione di prodotto software; attributi e metriche di qualità (funzionalità, affidabilità, usabilità, efficienza, manutenibilità, portabilità).
- SWEBOK Knowledge Areas. Introduzione alla modellazione visuale del software tramite UML.

### Unità 2: Ciclo di Vita e Processi di Sviluppo (4h Teoria)
- Concetto di ciclo di vita del software (SDLC). Modello sequenziale a cascata (Waterfall): caratteristiche, vantaggi e limitazioni intrinseche.
- Modelli evolutivi e iterativi: modello a spirale, Unified Process (UP) e relative fasi (Inception, Elaboration, Construction, Transition).
- Metodologie agili: valori e principi del Manifesto Agile. Framework Scrum: ruoli (Scrum Master, Product Owner, Developers), eventi (Sprint, Planning, Daily, Review, Retrospective) e artefatti (Product Backlog, Sprint Backlog, Incremento).

### Unità 3: Ingegneria dei Requisiti (2h Teoria + 4h Esercitazione)
- Definizione, classificazione e tassonomia dei requisiti: requisiti funzionali e requisiti non funzionali (modello FURPS+).
- Processo di elicitazione, analisi, convalida e specifica dei requisiti.
- Modellazione dei requisiti mediante casi d'uso: definizione di attore primario e secondario; casi d'uso in formato espanso (scenari di successo, estensioni, eccezioni); Use Case Diagram e relazioni tra casi d'uso (`<<include>>`, `<<extend>>`, generalizzazione).
- Ulteriori elaborati: Glossario, Regole di Dominio, Specifica Supplementare.

### Unità 4: Analisi e Progettazione Software ad Oggetti (8h Teoria + 14h Esercitazione)
- Analisi orientata agli oggetti: Domain Model (classi concettuali, attributi primitivi, associazioni, molteplicità, aggregazione, composizione, classi di associazione).
- System Sequence Diagrams (SSD) e contratti delle operazioni di sistema (precondizioni e postcondizioni di stato).
- Cenni di architettura software e stili a livelli (Layered Architecture).
- Progettazione orientata agli oggetti: Diagramma delle Classi di Progetto (DDP) e diagrammi di interazione (Sequence Diagram e Communication Diagram con frammenti combinati `alt`, `opt`, `loop`).
- Assegnazione delle responsabilità tramite Pattern GRASP (Information Expert, Creator, Low Coupling, High Cohesion, Controller, Polymorphism, Pure Fabrication, Indirection, Protected Variations).
- Principi di progettazione SOLID (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) e Refactoring del codice.
- Diagrammi UML ausiliari: State Machine Diagram, Activity Diagram, Component Diagram (interfacce `lollipop` e `socket`), Deployment Diagram.

### Unità 5: Design Pattern GoF (5h Teoria + 5h Esercitazione)
- Ruolo dei pattern nella progettazione riusabile ad oggetti.
- **Pattern Creazionali:** Factory Method, Abstract Factory, Singleton, Builder, Prototype.
- **Pattern Strutturali:** Adapter (Object & Class Adapter), Composite, Decorator, Facade, Proxy.
- **Pattern Comportamentali:** Strategy, Observer, State, Template Method, Command, Iterator.
- Esempi pratici di applicazione ai casi di studio (NextGen POS).

### Unità 6: Verifica, Validazione e Testing del Software (3h Teoria + 3h Esercitazione)
- Concetti di Controllo Qualità: Verifica ("Building the product right") vs Validazione ("Building the right product").
- Tassonomia dei livelli di test: Unit Testing, Integration Testing, System Testing, Acceptance Testing, Regression Testing.
- Tecniche di Black-Box Testing (funzionale): partizionamento in classi di equivalenza (EP), analisi dei valori limite (BVA).
- Tecniche di White-Box Testing (strutturale): grafi di flusso di controllo, Statement Coverage, Branch Coverage e gerarchia di sussunzione.
- Framework di testing per Java: JUnit (asserzioni, ciclo di vita `@Test`, `@BeforeEach`, `@AfterEach`).

### Unità 7: Software Configuration Management e Build Automation (2h Teoria + 4h Esercitazione)
- Concetti di Software Configuration Management (SCM) e versioning.
- Version Control Systems distribuiti: Git (Working Tree, Staging Area, Local Repository, Remote Repository; comandi `commit`, `branch`, `merge`, risoluzione conflitti).
- Build Automation e gestione dipendenze: Apache Maven (`pom.xml`, coordinate GAV, gestione transitiva dipendenze, fasi del lifecycle predefinito).
- Fondamenti di Continuous Integration (CI) e cultura DevOps.

---

## 3. Testi di Riferimento Ufficiali
- **[LAR]** Craig Larman, *Applicare UML e i pattern – Analisi e progettazione orientata agli oggetti*, Pearson Education Italia (4ª ed.).
- **[FOW]** Martin Fowler, *UML Distilled: Guida rapida al linguaggio di modellazione standard*, Pearson Education Italia.
- **[GAM]** E. Gamma, R. Helm, R. Johnson, J. Vlissides, *Design Patterns: elementi per il riuso di software a oggetti*, Addison-Wesley.
