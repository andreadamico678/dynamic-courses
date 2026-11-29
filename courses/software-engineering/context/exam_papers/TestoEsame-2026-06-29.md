# Compito di Esame – 29/06/2026
**Modulo Elementi di Ingegneria del Software**  
**A.A. 2025/2026 – Proff. O. Tomarchio – A. Marchese**

---

## Parte A. Esercizio di Analisi e progettazione (max punti 15)

### Contesto applicativo e requisiti

Si vuole progettare un **Sistema di Gestione di una piattaforma per la manutenzione di veicoli aziendali**.

Il sistema consente:
- a un responsabile della flotta di registrare i veicoli aziendali, inserire richieste di manutenzione e assegnare gli interventi ai tecnici disponibili;
- ai dipendenti aziendali di segnalare problemi relativi ai veicoli assegnati e consultare lo stato degli interventi;
- ai tecnici manutentori di visualizzare gli interventi assegnati e aggiornare lo stato delle attività di manutenzione.

Sono stati identificati i seguenti casi d’uso (considerare esclusivamente lo scenario di successo).

#### UC1 – Inserimento veicolo
- **Attore principale:** Responsabile della flotta
- **Stakeholder:** Azienda, Responsabile della flotta
- **Precondizioni:**
  - Il responsabile della flotta è autenticato nel sistema.
- **Postcondizioni (successo):**
  - Il veicolo è registrato nel sistema.
  - Il veicolo risulta disponibile per eventuali richieste di manutenzione.
- **Scenario di successo principale:**
  1. Il responsabile richiede l’inserimento di un nuovo veicolo.
  2. Il sistema richiede i dati del veicolo.
  3. Il responsabile inserisce le informazioni:
     - targa;
     - modello;
     - marca;
     - anno di immatricolazione;
     - chilometraggio corrente.
  4. Il sistema verifica la correttezza dei dati inseriti.
  5. Il sistema registra il veicolo.
  6. Il sistema comunica al responsabile l’avvenuta registrazione.

#### UC2 – Apertura richiesta di manutenzione
- **Attore principale:** Dipendente aziendale
- **Stakeholder:** Dipendente, Azienda, Responsabile flotta
- **Precondizioni:**
  - Il dipendente è autenticato.
  - Il dipendente ha almeno un veicolo assegnato.
  - Il veicolo è registrato nel sistema.
- **Postcondizioni (successo):**
  - Una richiesta di manutenzione è registrata.
  - La richiesta risulta disponibile per la gestione del responsabile della flotta.
- **Scenario di successo principale:**
  1. Il dipendente richiede l’apertura di una nuova richiesta di manutenzione.
  2. Il sistema mostra i veicoli assegnati al dipendente.
  3. Il dipendente seleziona un veicolo.
  4. Il sistema richiede le informazioni relative al problema.
  5. Il dipendente inserisce:
     - descrizione del guasto;
     - livello di priorità;
     - eventuali note.
  6. Il sistema registra la richiesta di manutenzione.
  7. Il sistema conferma al dipendente l’apertura della richiesta.

#### UC3 – Assegnazione intervento a tecnico
- **Attore principale:** Responsabile della flotta
- **Stakeholder:** Azienda, Responsabile flotta, Tecnico, Dipendente
- **Precondizioni:**
  - Il responsabile della flotta è autenticato.
  - Esiste almeno una richiesta di manutenzione non assegnata.
  - Esiste almeno un tecnico disponibile.
- **Postcondizioni (successo):**
  - La richiesta è assegnata a un tecnico.
  - Lo stato della richiesta è aggiornato a “assegnata”.
  - Il tecnico può visualizzare l’intervento.
- **Scenario di successo principale:**
  1. Il responsabile richiede la visualizzazione delle richieste aperte.
  2. Il sistema mostra l’elenco delle richieste non assegnate.
  3. Il responsabile seleziona una richiesta.
  4. Il sistema mostra i dettagli della richiesta:
     - veicolo coinvolto;
     - descrizione problema;
     - priorità.
  5. Il responsabile richiede l’assegnazione dell’intervento.
  6. Il sistema mostra l’elenco dei tecnici disponibili.
  7. Il responsabile seleziona un tecnico.
  8. Il sistema associa il tecnico alla richiesta.
  9. Il sistema aggiorna lo stato della richiesta a “assegnata”.
  10. Il sistema conferma l’avvenuta assegnazione.

#### UC4 – Chiusura intervento di manutenzione
- **Attore principale:** Tecnico manutentore
- **Stakeholder:** Tecnico, Azienda, Dipendente
- **Precondizioni:**
  - Il tecnico è autenticato.
  - Esiste almeno un intervento assegnato al tecnico.
- **Postcondizioni (successo):**
  - L’intervento risulta completato.
  - La richiesta di manutenzione è aggiornata con le informazioni finali.
- **Scenario di successo principale:**
  1. Il tecnico richiede la visualizzazione degli interventi assegnati.
  2. Il sistema mostra gli interventi aperti.
  3. Il tecnico seleziona un intervento.
  4. Il sistema mostra i dettagli dell’intervento.
  5. Il tecnico inserisce:
     - descrizione attività svolte;
     - ricambi utilizzati;
     - costo intervento.
  6. Il tecnico richiede la chiusura dell’intervento.
  7. Il sistema registra le informazioni inserite.
  8. Il sistema aggiorna lo stato della richiesta a “completata”.
  9. Il sistema conferma al tecnico l’avvenuta chiusura.

---

### Quesiti

Lo studente svolga la fase di analisi e progettazione di una iterazione per soddisfare i requisiti descritti, producendo i seguenti artefatti UML:

#### Q1. Modello di dominio
Si individuino le principali classi concettuali rappresentandole in un opportuno modello di dominio. Si rappresentino gli attributi significativi, le associazioni, le molteplicità ed eventuali vincoli rilevanti.

#### Q2. Diagrammi di sequenza di sistema (SSD)
Si realizzino gli SSD relativi allo scenario di successo dei primi 3 casi d’uso:
- **UC1 – Inserimento veicolo**
- **UC2 – Apertura richiesta di manutenzione**
- **UC3 – Assegnazione intervento a tecnico**

Si mostrino in tali SSD l’attore, il sistema come “black box”, e le operazioni di sistema.

#### Q3. Elaborati di progettazione: diagramma delle classi di progetto e diagrammi di sequenza
Considerando il modello di dominio ed i diagrammi di sequenza di sistema definiti nei punti precedenti, si svolgano le attività di progettazione costruendo:
- i diagrammi di sequenza (uno per ciascuna operazione di sistema individuata)
- il diagramma delle classi di progetto

Si evidenzino i pattern GRASP utilizzati per l'assegnazione delle responsabilità alle varie classi individuate.

---

## Parte B. Esercizio su Design Pattern GoF (max punti 10)

Si consideri il seguente scenario.  
Un sistema di gestione documentale deve permettere la creazione di diversi tipi di documenti digitali. Attualmente il sistema supporta:
- Documento PDF, caratterizzato da un titolo e generato con estensione ".pdf";
- Documento Word, caratterizzato da un titolo e generato con estensione ".docx";
- Documento HTML, caratterizzato da un titolo e generato con estensione ".html".

Una prima implementazione del sistema è la seguente:

```java
public class DocumentManager {
    public void createDocument(String type, String title) {
        Document document;
        if (type.equals("PDF")) {
            document = new PDFDocument(title);
        } else if (type.equals("WORD")) {
            document = new WordDocument(title);
        } else if (type.equals("HTML")) {
            document = new HTMLDocument(title);
        } else {
            throw new IllegalArgumentException("Unknown document type");
        }
        document.generate();
    }
}
```

Le classi concrete dei documenti sono:

```java
public class PDFDocument {
    private String title;
    public PDFDocument(String title) {
        this.title = title;
    }
    public void generate() {
        System.out.println("Generating PDF document: " + title);
    }
}
```

Analogamente sono implementate le classi `WordDocument` e `HTMLDocument` con il metodo `generate()`.

Si valuti come modificare l’implementazione corrente in modo da rendere il sistema facilmente estendibile all’introduzione di nuovi tipi di documento, ipotizzando di applicare il design pattern **Factory Method**.

### Q1)
Spiegare sinteticamente perché il Pattern Factory Method è adatto a questo scenario e quali vantaggi permette di ottenere rispetto alla soluzione corrente.

### Q2)
Riprogettare ed implementare in Java il sistema applicando il Pattern Factory Method, introducendo:
1. una classe astratta `DocumentCreator` che:
   - definisce il metodo `createDocument(String title);`
   - contiene un metodo `generateDocument(String title)` che utilizza il prodotto creato;
2. un’interfaccia/classe astratta `Document` che espone il metodo:
   ```java
   void generate();
   ```
3. tre prodotti concreti:
   - `PDFDocument`
   - `WordDocument`
   - `HTMLDocument`
4. tre creator concreti:
   - `PDFDocumentCreator`
   - `WordDocumentCreator`
   - `HTMLDocumentCreator`  
   che implementano il Factory Method per creare il documento corretto.

### Q3)
Disegnare il diagramma UML delle classi che rappresenta la struttura progettata applicando il Pattern Factory Method.

### Q4)
Scrivere un frammento di codice client che, usando quanto implementato in precedenza:
1. crei inizialmente un `PDFDocumentCreator`;
2. generi un documento PDF dal titolo: `"Relazione progetto Ingegneria del Software"`;
3. sostituisca dinamicamente il creator utilizzato con un `HTMLDocumentCreator`;
4. generi nuovamente un documento con lo stesso titolo in formato HTML.

---

## Parte C. Domande a risposta multipla (max punti 5)
*(Nota: 1 domanda = 0.5 punti)*

#### 1. Quale tra le seguenti è una motivazione storica per la nascita dell’Ingegneria del Software?
- [ ] A. L’aumento della velocità delle CPU
- [ ] B. La crisi del software degli anni ’60
- [ ] C. L’introduzione del cloud computing
- [ ] D. La nascita dei linguaggi funzionali

#### 2. Nel modello a cascata, quale caratteristica principale distingue le sue attività?
- [ ] A. Le attività non possono essere rieseguite
- [ ] B. Le attività sono chiaramente sequenziali
- [ ] C. Le attività sono parallele
- [ ] D. Le attività sono basate su sprint

#### 3. Un requisito non funzionale descrive:
- [ ] A. Un comportamento specifico del sistema
- [ ] B. Una proprietà di qualità o un vincolo
- [ ] C. Una funzionalità opzionale
- [ ] D. L’algoritmo che implementa una funzione

#### 4. Il modello di dominio è tipicamente indipendente da:
- [ ] A. Requisiti concettuali
- [ ] B. Tecnologia e dettagli di implementazione
- [ ] C. Attori esterni
- [ ] D. Concetti del problema

#### 5. In UML, un'associazione tra due classi rappresenta:
- [ ] A. Una relazione strutturale
- [ ] B. Una variazione dinamica del comportamento
- [ ] C. Un vincolo non funzionale
- [ ] D. Una dipendenza temporanea

#### 6. Il diagramma degli stati è utilizzato per:
- [ ] A. Descrivere distribuzione fisica dei componenti
- [ ] B. Modellare il comportamento dinamico di un oggetto reattivo
- [ ] C. Mostrare interazioni tra attori
- [ ] D. Documentare la pipeline di build

#### 7. I contratti delle operazioni definiscono:
- [ ] A. Le interfacce dei componenti hardware
- [ ] B. Le trasformazioni dello stato del sistema
- [ ] C. L’ordine dei test di integrazione
- [ ] D. Le strategie di versioning

#### 8. Il principio di “High Cohesion” implica che una classe dovrebbe:
- [ ] A. Fare molte cose diverse
- [ ] B. Avere responsabilità strettamente correlate
- [ ] C. Dipendere da molte altre classi
- [ ] D. Essere priva di logica interna

#### 9. Quale tra i seguenti è un pattern GoF creazionale?
- [ ] A. Observer
- [ ] B. Composite
- [ ] C. Abstract Factory
- [ ] D. Strategy

#### 10. Il testing di integrazione verifica:
- [ ] A. Singole unità in isolamento
- [ ] B. Il comportamento complessivo del sistema
- [ ] C. L’interazione tra moduli già testati singolarmente
- [ ] D. Le prestazioni in condizioni di stress
