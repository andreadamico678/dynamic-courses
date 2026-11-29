# Compito di Esame – 20/07/2026
**Modulo Elementi di Ingegneria del Software**  
**A.A. 2025/2026 – Proff. O. Tomarchio – A. Marchese**

---

## Parte A. Esercizio di Analisi e progettazione (max punti 15)

### Contesto applicativo e requisiti

Si vuole progettare un **Sistema di Gestione di una Biblioteca Universitaria** che consente la gestione del patrimonio librario e del prestito dei volumi agli studenti.

Il sistema consente:
- ai bibliotecari di registrare nuovi libri, gestire i prestiti e assegnare le richieste di prenotazione;
- agli studenti registrati di consultare il catalogo, richiedere il prestito di un libro e visualizzare lo stato dei propri prestiti;
- agli addetti alla biblioteca di registrare la restituzione dei libri prestati.

Sono stati identificati i seguenti casi d'uso (per i quali si descrive e bisogna considerare esclusivamente lo scenario di successo).

#### UC1 – Inserimento di un nuovo libro
- **Attore principale:** Bibliotecario
- **Stakeholder:** Biblioteca Universitaria
- **Precondizioni:**
  - Il bibliotecario è autenticato nel sistema.
- **Postcondizioni (successo):**
  - Il libro è registrato nel catalogo.
  - Almeno una copia del libro risulta disponibile per il prestito.
- **Scenario di successo principale:**
  1. Il bibliotecario richiede l'inserimento di un nuovo libro.
  2. Il sistema richiede l'inserimento dei dati del libro.
  3. Il bibliotecario inserisce:
     - ISBN;
     - titolo;
     - autore;
     - editore;
     - anno di pubblicazione;
     - numero di copie disponibili.
  4. Il sistema verifica la correttezza dei dati.
  5. Il sistema registra il libro nel catalogo.
  6. Il sistema conferma l'avvenuto inserimento.

#### UC2 – Richiesta di prestito di un libro
- **Attore principale:** Studente
- **Stakeholder:** Studente, Biblioteca Universitaria
- **Precondizioni:**
  - Lo studente è autenticato.
  - È presente almeno un libro disponibile.
- **Postcondizioni (successo):**
  - La richiesta di prestito viene registrata.
  - Una copia del libro viene riservata allo studente.
  - Il numero di copie disponibili viene aggiornato.
- **Scenario di successo principale:**
  1. Lo studente richiede la consultazione del catalogo.
  2. Il sistema mostra i libri disponibili.
  3. Lo studente seleziona un libro.
  4. Il sistema mostra le informazioni del libro selezionato.
  5. Lo studente richiede il prestito.
  6. Il sistema verifica la disponibilità di almeno una copia.
  7. Il sistema registra il prestito.
  8. Il sistema aggiorna il numero di copie disponibili.
  9. Il sistema conferma la registrazione del prestito.

#### UC3 – Approvazione del prestito
- **Attore principale:** Bibliotecario
- **Stakeholder:** Biblioteca Universitaria, Studente
- **Precondizioni:**
  - Il bibliotecario è autenticato.
  - Esiste almeno una richiesta di prestito in attesa.
- **Postcondizioni (successo):**
  - Il prestito viene approvato.
  - Il libro viene assegnato allo studente.
  - La data di scadenza del prestito viene registrata.
- **Scenario di successo principale:**
  1. Il bibliotecario richiede l'elenco delle richieste di prestito.
  2. Il sistema mostra le richieste pendenti.
  3. Il bibliotecario seleziona una richiesta.
  4. Il sistema mostra i dettagli della richiesta.
  5. Il bibliotecario conferma l'approvazione.
  6. Il sistema assegna una copia del libro allo studente.
  7. Il sistema registra la data di inizio e la data di scadenza del prestito.
  8. Il sistema aggiorna lo stato del prestito come Attivo.
  9. Il sistema conferma l'avvenuta approvazione.

#### UC4 – Restituzione di un libro
- **Attore principale:** Addetto alla biblioteca
- **Stakeholder:** Biblioteca Universitaria, Studente
- **Precondizioni:**
  - L'addetto è autenticato.
  - Esiste almeno un prestito attivo.
- **Postcondizioni (successo):**
  - Il prestito viene chiuso.
  - Il numero di copie disponibili del libro viene aggiornato.
- **Scenario di successo principale:**
  1. L'addetto richiede la visualizzazione dei prestiti attivi.
  2. Il sistema mostra l'elenco dei prestiti.
  3. L'addetto seleziona un prestito.
  4. Il sistema mostra i dettagli del prestito.
  5. L'addetto conferma la restituzione del libro.
  6. Il sistema registra la data di restituzione.
  7. Il sistema incrementa il numero di copie disponibili.
  8. Il sistema aggiorna lo stato del prestito come Concluso.
  9. Il sistema conferma la registrazione della restituzione.

---

### Quesiti

Lo studente svolga la fase di analisi e progettazione di una iterazione per soddisfare i requisiti descritti, producendo i seguenti artefatti UML.

#### Q1. Modello di dominio
Si individuino le principali classi concettuali rappresentandole mediante un opportuno modello di dominio. Si rappresentino gli attributi significativi, le associazioni, le molteplicità ed eventuali vincoli rilevanti.

#### Q2. Diagrammi di Sequenza di Sistema (SSD)
Realizzare gli SSD relativi allo scenario di successo dei primi tre casi d'uso:
- **UC1 – Inserimento di un nuovo libro**
- **UC2 – Richiesta di prestito di un libro**
- **UC3 – Approvazione del prestito**

Si mostrino in tali SSD l’attore, il sistema come “black box”, e le operazioni di sistema.

#### Q3. Elaborati di progettazione
Considerando il modello di dominio ed i diagrammi di sequenza di sistema definiti nei punti precedenti, si svolgano le attività di progettazione costruendo:
- i diagrammi di sequenza (uno per ciascuna operazione di sistema individuata)
- il diagramma delle classi di progetto

Si evidenzino i pattern GRASP utilizzati per l'assegnazione delle responsabilità alle varie classi individuate, motivando le principali scelte progettuali.

---

## Parte B. Esercizio su Design Pattern GoF (max punti 10)

Si consideri il seguente scenario.  
Un sistema di monitoraggio ambientale acquisisce periodicamente il valore della temperatura da un sensore. Quando la temperatura viene aggiornata, diversi componenti del sistema devono essere notificati automaticamente.

Attualmente il sistema prevede i seguenti componenti:
- **Display**, che visualizza la temperatura corrente;
- **Sistema di Allarme**, che verifica se la temperatura supera una determinata soglia;
- **Logger**, che registra ogni variazione della temperatura.

Una prima implementazione del sistema è la seguente:

```java
public class TemperatureSensor {
    private double temperature;

    public void setTemperature(double temperature) {
        this.temperature = temperature;
        Display display = new Display();
        display.update(temperature);
        AlarmSystem alarm = new AlarmSystem();
        alarm.update(temperature);
        Logger logger = new Logger();
        logger.update(temperature);
    }
}
```

Le classi `Display`, `AlarmSystem` e `Logger` implementano ciascuna un metodo:
```java
public void update(double temperature)
```
che esegue l'operazione specifica del componente.

Si valuti come modificare l'implementazione corrente affinché il sensore possa notificare automaticamente un insieme variabile di componenti interessati, senza conoscere la loro implementazione concreta, applicando il design pattern **Observer**.

### Q1)
Spiegare sinteticamente perché il Pattern Observer è adatto a questo scenario e quali vantaggi permette di ottenere rispetto alla soluzione corrente.

### Q2)
Riprogettare ed implementare in Java il sistema applicando il Pattern Observer, introducendo:
1. un'interfaccia `Observer` che espone il metodo:
   ```java
   void update(double temperature);
   ```
2. una classe `TemperatureSensor` (Subject) che:
   - mantiene l'elenco degli osservatori registrati;
   - permette la registrazione e la rimozione degli osservatori;
   - notifichi automaticamente tutti gli osservatori quando la temperatura cambia;
3. tre osservatori concreti: `Display`, `AlarmSystem`, `Logger`, che implementano l'interfaccia `Observer`.

### Q3)
Disegnare il diagramma UML delle classi che rappresenta la struttura progettata applicando il Pattern Observer.

### Q4)
Scrivere un frammento di codice client che, usando quanto implementato in precedenza:
1. crei un oggetto `TemperatureSensor`;
2. registri come osservatori un `Display`, un `AlarmSystem` e un `Logger`;
3. imposti la temperatura a 25.5°C;
4. rimuova il `Logger`;
5. imposti successivamente la temperatura a 31.0°C.

---

## Parte C. Domande a risposta multipla (max punti 5)
*(Nota: 1 domanda = 0.5 punti)*

#### 1. Qual è il principale limite del modello a cascata?
- [ ] A. È troppo adatto a gestire cambiamenti dei requisiti.
- [ ] B. Produce documentazione insufficiente.
- [ ] C. Gestisce con difficoltà modifiche ai requisiti durante lo sviluppo.
- [ ] D. Non prevede attività di progettazione.

#### 2. Quale tra le seguenti affermazioni descrive meglio un processo Agile?
- [ ] A. Tutti i requisiti devono essere definiti completamente prima dello sviluppo.
- [ ] B. Lo sviluppo è organizzato in brevi iterazioni con frequente coinvolgimento del cliente.
- [ ] C. La documentazione rappresenta il principale risultato del progetto.
- [ ] D. Le modifiche ai requisiti sono generalmente scoraggiate.

#### 3. Quale dei seguenti rappresenta un requisito funzionale?
- [ ] A. Il sistema deve essere disponibile almeno il 99,9% del tempo.
- [ ] B. Il sistema deve consentire agli utenti autenticati di effettuare una prenotazione.
- [ ] C. Il tempo medio di risposta deve essere inferiore a due secondi.
- [ ] D. L'interfaccia deve rispettare le linee guida di accessibilità.

#### 4. Qual è lo scopo principale di un diagramma dei casi d'uso?
- [ ] A. Descrivere la struttura delle classi.
- [ ] B. Modellare il comportamento interno degli oggetti.
- [ ] C. Rappresentare le funzionalità offerte dal sistema dal punto di vista degli attori esterni.
- [ ] D. Descrivere l'architettura fisica del sistema.

#### 5. Qual è il principale obiettivo del design pattern Strategy?
- [ ] A. Garantire che una classe abbia una sola istanza e fornire un punto di accesso globale ad essa.
- [ ] B. Rendere intercambiabili diverse varianti di un algoritmo incapsulandole all'interno di classi dedicate che implementano una stessa interfaccia.
- [ ] C. Permettere a un oggetto di notificare lo stato a un insieme di osservatori in modo automatico.
- [ ] D. Adattare l'interfaccia di una classe legacy a una nuova interfaccia richiesta dal client.

#### 6. Nel design pattern Template Method, in che modo viene strutturato il codice per consentire alle sottoclassi di ridefinire determinati passi di un algoritmo senza modificarne la struttura complessiva?
- [ ] A. L'algoritmo viene frammentato in funzioni globali scritte in file sorgente separati.
- [ ] B. La classe base definisce lo scheletro dell'algoritmo in un metodo finale (non sovrascrivibile), il quale invoca metodi astratti o protetti (hook) che le sottoclassi dovranno implementare.
- [ ] C. Il client seleziona a runtime quale istruzione eseguire tramite una serie di costrutti condizionali if-else.
- [ ] D. Si delega l'intera esecuzione a un interprete di script esterno al programma principale.

#### 7. Secondo il principio Open/Closed (OCP), una classe dovrebbe essere aperta all'estensione ma chiusa alle modifiche. Quale dei seguenti approcci di progettazione orientata agli oggetti implementa più direttamente questo principio?
- [ ] A. L'uso intensivo di casting espliciti a runtime.
- [ ] B. L'introduzione di astrazioni (interfacce o classi astratte) per disaccoppiare i client dalle implementazioni concrete.
- [ ] C. L'incapsulamento di tutti gli attributi come privati e l'accesso solo tramite metodi getter/setter.
- [ ] D. La centralizzazione della logica di controllo in una classe "God Object".

#### 8. Qual è l'obiettivo primario dell'attività di Refactoring del codice sorgente?
- [ ] A. Introdurre nuove funzionalità correggendo contemporaneamente i bug segnalati dagli utenti.
- [ ] B. Ottimizzare le performance computazionali del sistema riducendo l'uso di memoria RAM.
- [ ] C. Migliorare la struttura interna del codice, la sua leggibilità e manutenibilità, senza alterarne il comportamento esterno osservabile.
- [ ] D. Tradurre il codice esistente in un linguaggio di programmazione più moderno per evitarne l'obsolescenza.

#### 9. Durante la fase di test, quale criterio definisce propriamente l'efficacia del test 'Black-box' rispetto a quello 'White-box'?
- [ ] A. La verifica della conformità del sistema ai requisiti funzionali specificati, senza conoscere la struttura logica interna del codice.
- [ ] B. L'analisi del flusso di esecuzione interno e la misurazione del code coverage.
- [ ] C. L'ottimizzazione dei tempi di calcolo delle routine algoritmiche a basso livello.
- [ ] D. L'ispezione visiva delle variabili di stato durante una sessione di debugging.

#### 10. Qual è la differenza sostanziale tra un Integration Test e un Unit Test?
- [ ] A. Lo Unit Test valuta il comportamento di un singolo modulo o classe isolandolo dalle sue dipendenze, mentre l'Integration Test verifica la corretta interazione e comunicazione tra più moduli combinati.
- [ ] B. Lo Unit Test viene eseguito solo manualmente dagli sviluppatori, mentre l'Integration Test è rigorosamente automatizzato.
- [ ] C. Lo Unit Test verifica esclusivamente i requisiti non funzionali, mentre l'Integration Test controlla la logica algoritmica.
- [ ] D. Gli Unit Test richiedono l'avvio completo dell'intera infrastruttura cloud del sistema.
