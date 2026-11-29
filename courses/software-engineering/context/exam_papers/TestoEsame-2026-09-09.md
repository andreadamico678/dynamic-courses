# Compito di Esame – 09/09/2026
**Modulo Elementi di Ingegneria del Software**  
**A.A. 2025/2026 – Proff. O. Tomarchio – A. Marchese**

---

## Parte A. Esercizio di Analisi e progettazione (max punti 15)

### Contesto applicativo e requisiti

Si vuole progettare un **Sistema di Gestione delle Prestazioni Diagnostiche di un Ospedale**, che consente di gestire la richiesta di esami diagnostici, la prenotazione dei pazienti, l'assegnazione degli esami al personale sanitario e la registrazione degli esiti.

Il sistema consente:
- ai medici di inserire richieste di prestazioni diagnostiche per i pazienti;
- ai pazienti registrati di consultare le proprie prenotazioni e gli esiti degli esami;
- al personale amministrativo di gestire e programmare le richieste di esame;
- ai tecnici sanitari di visualizzare gli esami assegnati e registrarne l'esito.

Sono stati identificati i seguenti casi d'uso, per i quali si descrive e bisogna considerare esclusivamente lo scenario di successo.

#### UC1 – Inserimento di una richiesta di esame diagnostico
- **Attore principale:** Medico
- **Stakeholder:** Paziente, Medico, Ospedale
- **Precondizioni:**
  - Il medico è autenticato nel sistema.
  - Il paziente è registrato nel sistema.
- **Postcondizioni (successo):**
  - La richiesta di esame diagnostico è registrata nel sistema.
  - La richiesta risulta disponibile per la programmazione.
- **Scenario di successo principale:**
  1. Il medico richiede l'inserimento di una nuova richiesta di esame diagnostico.
  2. Il sistema richiede l'identificazione del paziente.
  3. Il medico seleziona il paziente.
  4. Il sistema mostra le principali informazioni del paziente.
  5. Il medico inserisce le informazioni relative alla richiesta:
     - tipologia di esame;
     - livello di priorità;
     - eventuali note cliniche.
  6. Il sistema verifica la correttezza dei dati inseriti.
  7. Il sistema registra la richiesta di esame associandola al paziente.
  8. Il sistema conferma al medico l'avvenuta registrazione della richiesta.

#### UC2 – Prenotazione di un esame diagnostico
- **Attore principale:** Personale amministrativo
- **Stakeholder:** Paziente, Ospedale, Personale sanitario
- **Precondizioni:**
  - L'operatore amministrativo è autenticato nel sistema.
  - Esiste almeno una richiesta di esame non ancora programmata.
  - È disponibile almeno una data per l'esecuzione dell'esame richiesto.
- **Postcondizioni (successo):**
  - L'esame diagnostico è programmato.
  - La richiesta è associata a una data o orario.
  - Il paziente può consultare la prenotazione.
- **Scenario di successo principale:**
  1. L'operatore richiede la visualizzazione delle richieste di esame da programmare.
  2. Il sistema mostra l'elenco delle richieste non ancora programmate.
  3. L'operatore seleziona una richiesta.
  4. Il sistema mostra i dettagli della richiesta selezionata.
  5. L'operatore richiede la visualizzazione delle disponibilità per l'esame richiesto.
  6. Il sistema mostra le date e orari disponibili.
  7. L'operatore seleziona una data e un orario.
  8. Il sistema registra la prenotazione associandola alla richiesta.
  9. Il sistema aggiorna lo stato della richiesta come "programmata".
  10. Il sistema conferma l'avvenuta prenotazione.

#### UC3 – Assegnazione di un esame a un tecnico sanitario
- **Attore principale:** Personale amministrativo
- **Stakeholder:** Paziente, Ospedale, Tecnico sanitario
- **Precondizioni:**
  - L'operatore amministrativo è autenticato nel sistema.
  - Esiste almeno un esame programmato non ancora assegnato.
  - È disponibile almeno un tecnico sanitario abilitato all'esecuzione dell'esame.
- **Postcondizioni (successo):**
  - L'esame è assegnato a un tecnico sanitario.
  - Il tecnico può visualizzare l'esame tra quelli assegnati.
- **Scenario di successo principale:**
  1. L'operatore richiede la visualizzazione degli esami programmati non ancora assegnati.
  2. Il sistema mostra l'elenco degli esami.
  3. L'operatore seleziona un esame.
  4. Il sistema mostra i dettagli dell'esame selezionato, inclusi: paziente, tipologia di esame, data e orario, eventuali note.
  5. L'operatore richiede l'assegnazione dell'esame a un tecnico.
  6. Il sistema mostra l'elenco dei tecnici disponibili e abilitati.
  7. L'operatore seleziona un tecnico.
  8. Il sistema associa il tecnico all'esame programmato.
  9. Il sistema conferma l'avvenuta assegnazione.

#### UC4 – Registrazione dell'esito di un esame diagnostico
- **Attore principale:** Tecnico sanitario
- **Stakeholder:** Paziente, Medico, Ospedale, Tecnico sanitario
- **Precondizioni:**
  - Il tecnico sanitario è autenticato nel sistema.
  - Esiste almeno un esame assegnato al tecnico e non ancora completato.
- **Postcondizioni (successo):**
  - L'esito dell'esame è registrato.
  - Lo stato dell'esame è aggiornato.
  - Il medico e il paziente possono consultare l'esito secondo le modalità previste dal sistema.
- **Scenario di successo principale:**
  1. Il tecnico richiede la visualizzazione degli esami assegnati.
  2. Il sistema mostra l'elenco degli esami non ancora completati.
  3. Il tecnico seleziona un esame.
  4. Il sistema mostra i dettagli dell'esame.
  5. Il tecnico inserisce l'esito e le eventuali note relative all'esame.
  6. Il tecnico richiede la registrazione dell'esito.
  7. Il sistema registra l'esito associandolo all'esame.
  8. Il sistema aggiorna lo stato dell'esame come "completato".
  9. Il sistema conferma al tecnico l'avvenuta registrazione.

---

### Quesiti

Lo studente svolga la fase di analisi e progettazione di una iterazione per soddisfare i requisiti descritti, producendo i seguenti artefatti UML.

#### Q1. Modello di dominio
Si individuino le principali classi concettuali rappresentandole mediante un opportuno modello di dominio. Si rappresentino gli attributi significativi, le associazioni, le molteplicità ed eventuali vincoli rilevanti.

#### Q2. Diagrammi di Sequenza di Sistema (SSD)
Realizzare gli SSD relativi allo scenario di successo dei primi tre casi d'uso:
- **UC1 – Inserimento di una richiesta di esame diagnostico;**
- **UC2 – Prenotazione di un esame diagnostico;**
- **UC3 – Assegnazione di un esame a un tecnico sanitario.**

Si mostrino in tali SSD l’attore, il sistema come “black box”, e le operazioni di sistema.

#### Q3. Elaborati di progettazione
Considerando il modello di dominio ed i diagrammi di sequenza di sistema definiti nei punti precedenti, si svolgano le attività di progettazione costruendo:
- i diagrammi di sequenza (uno per ciascuna operazione di sistema individuata)
- il diagramma delle classi di progetto

Si evidenzino i pattern GRASP utilizzati per l'assegnazione delle responsabilità alle varie classi individuate, motivando le principali scelte progettuali.

---

## Parte B. Esercizio su Design Pattern GoF (max punti 10)

Si consideri il seguente scenario. Un sistema di gestione di una stampante deve controllare il comportamento della stampante in funzione del suo stato corrente. La stampante può trovarsi in uno dei seguenti stati:
- **Ready**, quando la stampante è pronta a ricevere un nuovo documento;
- **Printing**, quando è in corso la stampa di un documento;
- **OutOfPaper**, quando la stampante non dispone di carta.

Il sistema deve supportare le seguenti operazioni:
- `printDocument()`, per avviare la stampa di un documento;
- `finishPrinting()`, per segnalare il completamento della stampa;
- `loadPaper()`, per caricare nuova carta.

Una prima implementazione è la seguente:

```java
public class Printer {
    private String state = "READY";

    public void printDocument() {
        if (state.equals("READY")) {
            System.out.println("Printing document...");
            state = "PRINTING";
        } else if (state.equals("PRINTING")) {
            System.out.println("Cannot print: printer is already printing.");
        } else if (state.equals("OUT_OF_PAPER")) {
            System.out.println("Cannot print: out of paper.");
        }
    }

    public void finishPrinting() {
        if (state.equals("PRINTING")) {
            System.out.println("Printing completed.");
            state = "OUT_OF_PAPER";
        } else {
            System.out.println("No printing operation in progress.");
        }
    }

    public void loadPaper() {
        if (state.equals("OUT_OF_PAPER")) {
            System.out.println("Paper loaded.");
            state = "READY";
        } else {
            System.out.println("Paper loading operation not required.");
        }
    }
}
```

Si osservi che il comportamento della stampante dipende fortemente dal valore della variabile `state`. La classe `Printer` contiene quindi numerose istruzioni condizionali che gestiscono le diverse operazioni in funzione dello stato corrente. Si valuti come modificare l'implementazione in modo da separare il comportamento associato ai diversi stati della stampante, applicando il design pattern **State**.

### Q1)
Spiegare sinteticamente perché il Pattern State è adatto a questo scenario e quali vantaggi permette di ottenere rispetto alla soluzione corrente.

### Q2)
Riprogettare ed implementare in Java il sistema applicando il Pattern State, introducendo:
1. un'interfaccia `PrinterState` che espone i metodi:
   ```java
   void printDocument();
   void finishPrinting();
   void loadPaper();
   ```
2. una classe `Printer` che rappresenta il Context e:
   - mantiene un riferimento allo stato corrente;
   - delega le operazioni allo stato corrente;
   - permette la modifica dello stato tramite un opportuno metodo `setState()`;
3. tre stati concreti: `ReadyState`, `PrintingState`, `OutOfPaperState`, che implementano l'interfaccia `PrinterState` e definiscono il comportamento della stampante per ciascuno stato.

### Q3)
Disegnare il diagramma UML delle classi che rappresenta la struttura progettata applicando il Pattern State.

### Q4)
Scrivere un frammento di codice client che, utilizzando quanto implementato in precedenza:
1. crei una stampante inizialmente nello stato `ReadyState`;
2. richiami `printDocument()`;
3. richiami nuovamente `printDocument()` mentre la stampante è nello stato di stampa;
4. richiami `finishPrinting()`;
5. richiami `loadPaper()`;
6. richiami nuovamente `printDocument()`.

---

## Parte C. Domande a risposta multipla (max punti 5)
*(Nota: 1 domanda = 0.5 punti)*

#### 1. Nel modello di sviluppo a cascata (Waterfall), quale affermazione è corretta?
- [ ] A. Le attività di sviluppo vengono eseguite in maniera completamente casuale.
- [ ] B. Ogni fase viene normalmente completata prima dell'inizio della successiva.
- [ ] C. Il testing viene svolto durante tutte le fasi del progetto.
- [ ] D. I requisiti possono essere modificati liberamente senza alcun impatto.

#### 2. Nei processi iterativi e incrementali, ogni iterazione dovrebbe produrre:
- [ ] A. Soltanto documentazione tecnica.
- [ ] B. Un incremento funzionante del sistema.
- [ ] C. L'intero sistema completamente sviluppato.
- [ ] D. Esclusivamente diagrammi UML.

#### 3. Quale dei seguenti rappresenta un requisito non funzionale?
- [ ] A. Il sistema deve consentire la registrazione di nuovi utenti.
- [ ] B. Il sistema deve permettere la modifica del proprio profilo.
- [ ] C. Il sistema deve rispondere alle richieste entro 3 secondi.
- [ ] D. Il sistema deve consentire la ricerca dei prodotti.

#### 4. Quale delle seguenti affermazioni descrive correttamente un caso d'uso?
- [ ] A. Descrive come è implementata una funzionalità.
- [ ] B. Descrive una sequenza di interazioni tra un attore e il sistema per raggiungere un obiettivo.
- [ ] C. Definisce la struttura interna delle classi.
- [ ] D. Specifica l'algoritmo utilizzato da un metodo.

#### 5. Il design pattern Composite viene impiegato per trattare oggetti singoli e composizioni di oggetti in modo uniforme. Quale struttura dati astratta sottende intrinsecamente alla realizzazione di questo pattern?
- [ ] A. Una coda circolare di tipo FIFO (First-In, First-Out).
- [ ] B. Un grafo aciclico diretto (DAG) con nodi dotati esclusivamente di archi bidirezionali.
- [ ] C. Una struttura ad albero in cui sia le foglie sia i nodi contenitori implementano la medesima interfaccia.
- [ ] D. Una tabella hash con indirizzamento aperto per la risoluzione delle collisioni.

#### 6. Quali sono i due vincoli implementativi fondamentali per garantire la correttezza di un design pattern Singleton in un ambiente single-threaded?
- [ ] A. Un costruttore pubblico e un metodo distruttore configurato come statico.
- [ ] B. Un costruttore privato per impedire l'istanziazione diretta dall'esterno e un metodo di classe statico (es. `getInstance()`) che gestisce e restituisce l'unica istanza.
- [ ] C. L'estensione obbligatoria da una classe base astratta e la serializzazione su file.
- [ ] D. L'implementazione di un'interfaccia vuota di tipo Marker Interface.

#### 7. Il principio di Inversione delle Dipendenze (DIP) afferma che i moduli di alto livello non devono dipendere da moduli di basso livello, ma entrambi devono dipendere da astrazioni. Quale delle seguenti affermazioni descrive la corretta applicazione di questo principio?
- [ ] A. La logica di business istanzia direttamente la classe concreta del database per velocizzare le operazioni di I/O.
- [ ] B. L'interfaccia utente invoca direttamente le API di basso livello del sistema operativo.
- [ ] C. Le classi di alto livello interagiscono con interfacce astratte; le classi concrete di basso livello implementano tali interfacce e vengono iniettate (Dependency Injection) a runtime.
- [ ] D. Le dipendenze vengono invertite compilando il codice sorgente al contrario.

#### 8. In un diagramma dei componenti UML, quale costrutto viene utilizzato per modellare un servizio offerto da un componente verso l'esterno e quale per un servizio richiesto da un altro componente?
- [ ] A. Il servizio offerto è rappresentato da una linea tratteggiata, quello richiesto da una linea continua.
- [ ] B. Il servizio offerto è modellato tramite un'interfaccia fornita (simbolo del cerchio / "lollipop"), mentre il servizio richiesto è modellato tramite un'interfaccia richiesta (simbolo della presa / "socket").
- [ ] C. Entrambi sono modellati come attributi privati all'interno di una classe contenitore.
- [ ] D. Vengono rappresentati esclusivamente tramite note testuali a margine del diagramma.

#### 9. Qual è lo scopo principale dell'esecuzione di una suite di Test di Regressione?
- [ ] A. Dimostrare che le prestazioni computazionali del sistema degradano linearmente con l'aumentare dei dati.
- [ ] B. Accertare che le nuove modifiche, correzioni di bug o funzionalità aggiunte non abbiano alterato negativamente il corretto funzionamento delle parti di software preesistenti.
- [ ] C. Verificare la stabilità del sistema sotto stress termico dell'hardware.
- [ ] D. Testare il sistema esclusivamente con input errati per indurre il crash dell'applicazione.

#### 10. In un test strutturale (White-box), qual è la relazione gerarchica corretta tra i criteri di copertura dei rami (Branch Coverage) e copertura delle istruzioni (Statement Coverage)?
- [ ] A. La copertura delle istruzioni garantisce sempre la copertura dei rami.
- [ ] B. La copertura dei rami garantisce sempre la copertura delle istruzioni.
- [ ] C. I due criteri sono matematicamente equivalenti e richiedono lo stesso numero di casi di test.
- [ ] D. Non esiste alcuna relazione di inclusione tra i due criteri.
