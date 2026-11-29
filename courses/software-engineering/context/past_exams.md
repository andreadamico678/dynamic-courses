# Analisi Critica delle Prove d'Esame e Pitfall Ricorrenti

## 1. Rubrica di Valutazione del Docente (Prof. Tomarchio)

| Sezione | Punteggio | Criteri Primari di Correttezza | Errori Gravi e Penalizzazioni |
|---|---|---|---|
| **Parte A - Q1: Modello di Dominio** | 4 - 5 pt | - Corretta identificazione delle classi concettuali (entità del mondo reale).<br>- Attributi significativi e primitivi.<br>- Associazioni orientate con verbi e molteplicità esatte (`1`, `*`, `0..1`, `1..*`).<br>- Corretto uso di classi di associazione, aggregazione e composizione. | ❌ Inserimento di ID o chiavi esterne per simulare relazioni di database.<br>❌ Inserimento di classi software (es. `Database`, `UI`, `Controller`, `List<T>`).<br>❌ Molteplicità invertite o omesse.<br>❌ Confusione tra composizione (rombo pieno, vincolo di vita) e aggregazione. |
| **Parte A - Q2: SSD** | 3 - 4 pt | - Frontiera del sistema trattata come unica scatola nera `:System`.<br>- Solo attori umani o sistemi esterni alle estremità.<br>- Chiamate di sistema con segnatura corretta `azione(parametri)`.<br>- Frecce tratteggiate di ritorno per conferme e dati restituiti. | ❌ Far interagire l'attore con classi interne del sistema (l'SSD è rigorosamente black-box).<br>❌ Omettere i parametri delle operazioni di sistema.<br>❌ Disegnare flussi interni o logica algoritmica nell'SSD. |
| **Parte A - Q3: Sequence Diagrams & DDP** | 7 - 8 pt | - Controller designato (Facade o Use Case) come ricevitore degli eventi di sistema.<br>- Assegnazione esplicita e motivata dei pattern GRASP (`Controller`, `Creator`, `Information Expert`, `Low Coupling`, `High Cohesion`).<br>- DDP coerente al 100% con i messaggi scambiati nei Sequence Diagrams (metodi, visibilità, tipi). | ❌ "God Object" o "Controller Gonfio": controller che esegue tutta la logica senza delegare agli Expert.<br>❌ Violazione del Creator: far creare un oggetto a una classe non correlata.<br>❌ Metodi presenti nel DDP ma mai invocati nei Sequence Diagrams (o viceversa).<br>❌ Assenza delle motivazioni GRASP nel testo. |
| **Parte B: Refactoring GoF** | 9 - 10 pt | - **Q1:** Motivazione lucida (violazione OCP, accoppiamento rigido, catene condizionali).<br>- **Q2:** Codice Java sintatticamente valido, compilabile, con interfacce/classi astratte e classi concrete.<br>- **Q3:** Diagramma delle classi UML completo (interfaccia, leaf, composite, strategy, context, relazioni di ereditarietà `|>` e associazione `-->`).<br>- **Q4:** Client che istanzia il context, configura polimorficamente i componenti e invoca le operazioni dimostrando l'intercambiabilità a runtime. | ❌ Lasciare blocchi condizionali `if-else` o `switch` residui per selezionare i comportamenti concreti.<br>❌ Mancata definizione dell'interfaccia comune o della classe astratta.<br>❌ Mancata stesura del client o client non polimorfico. |
| **Parte C: 10 Domande a Scelta Multipla** | 5 pt (0.5 cad.) | - Risposta esatta e univoca su ciascuno dei 10 quesiti teorici/metodologici. | ❌ Errori sui principi base (es. confondere Scrum Master con Project Manager, confondere OCP con incapsulamento, ignorare che Branch Coverage include Statement Coverage). |

---

## 2. Sintesi dei Temi d'Esame Ricorrenti nei Compiti Passati

1. **Scenari Parte A:** Sistemi informativi gestionali basati su prenotazione/noleggio/assegnazione risorse (Car Sharing, E-Commerce, Manutenzione Flotta, Biblioteca, Diagnostica Ospedaliera, Piattaforma Esami).
2. **Pattern GoF Parte B:**
   - Appello Febbraio 1: `Composite`
   - Appello Febbraio 2: `Strategy`
   - Appello Giugno: `Factory Method`
   - Appello Luglio: `Observer`
   - Appello Settembre: `State`
   - Esercitazione/Homework: `Decorator`
   - *Candidati futuri principali:* `Singleton`, `Template Method`, `Adapter`, `Abstract Factory`, `Command`, `Facade`.
