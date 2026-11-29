# Compito di Esame – 02/02/2026
**Modulo Elementi di Ingegneria del Software**  
**A.A. 2025/2026 – Proff. O. Tomarchio – A. Marchese**

---

## Parte A. Esercizio di Analisi e progettazione (max punti 15)

### Contesto applicativo e requisiti

Si vuole progettare un **Sistema di Gestione di un Servizio di Car Sharing** operante in un’area urbana.

Il sistema consente agli utenti registrati di prenotare veicoli disponibili, avviare e terminare i noleggi, e supporta il personale dell’azienda nelle attività di controllo e gestione delle corse.

Sono stati identificati i seguenti casi d’uso (per i quali si descrive e bisogna considerare solo lo scenario di successo):

#### UC1 – Prenotazione di un veicolo
- **Attore principale:** Utente Registrato
- **Stakeholder:** Azienda di car sharing
- **Precondizioni:**
  - L’utente è autenticato nel sistema.
  - L’utente possiede una patente valida ed è abilitato al servizio.
  - Almeno un veicolo è disponibile nell’area selezionata.
- **Postcondizioni (successo):**
  - La prenotazione è registrata nel sistema.
  - Il veicolo risulta riservato per l’intervallo di tempo richiesto.
- **Scenario di successo principale:**
  1. L’utente richiede la visualizzazione dei veicoli disponibili in una specifica area geografica.
  2. Il sistema mostra l’elenco dei veicoli disponibili con posizione e caratteristiche principali.
  3. L’utente seleziona un veicolo.
  4. L’utente inserisce l’intervallo temporale desiderato per la prenotazione.
  5. Il sistema verifica:
     - la disponibilità del veicolo per l’intervallo richiesto;
     - l’abilitazione dell’utente al servizio.
  6. Il sistema registra la prenotazione associandola all’utente e al veicolo.
  7. Il sistema conferma all’utente l’avvenuta prenotazione.

#### UC2 – Avvio del noleggio
- **Attore principale:** Utente Registrato
- **Stakeholder:** Utente, Azienda di car sharing
- **Precondizioni:**
  - Esiste una prenotazione valida per l’utente e il veicolo.
  - Il veicolo si trova in uno stato prenotato.
  - L’utente si trova fisicamente in prossimità del veicolo.
- **Postcondizioni (successo):**
  - Il noleggio è correttamente avviato e registrato.
- **Scenario di successo principale:**
  1. L’utente richiede l’avvio del noleggio del veicolo prenotato.
  2. Il sistema verifica l’esistenza di una prenotazione valida.
  3. Il sistema abilita l’accesso al veicolo.
  4. Il sistema registra l’orario di inizio del noleggio.
  5. L’utente inizia ad utilizzare il veicolo.

#### UC3 – Termine del noleggio
- **Attore principale:** Utente Registrato
- **Stakeholder:** Utente, Azienda di car sharing
- **Precondizioni:**
  - Il veicolo si trova in uno stato di noleggio da parte dell’utente.
- **Postcondizioni (successo):**
  - Il costo del noleggio è calcolato.
  - Il veicolo torna disponibile (se riconsegnato correttamente).
- **Scenario di successo principale:**
  1. L’utente richiede il termine del noleggio.
  2. Il sistema registra l’orario di fine del noleggio.
  3. Il sistema verifica che il veicolo sia stato riconsegnato in un’area consentita.
  4. Il sistema calcola il costo del noleggio in base alla durata.
  5. Il sistema aggiorna lo stato del veicolo come disponibile.
  6. Il sistema comunica all’utente l’esito del noleggio e il costo finale.

#### UC4 – Gestione delle corse
- **Attore principale:** Operatore del Servizio
- **Stakeholder:** Azienda di car sharing
- **Precondizioni:**
  - L’operatore è autenticato nel sistema.
  - Esistono noleggi registrati nel sistema.
- **Postcondizioni (successo):**
  - Le informazioni relative alle corse sono consultabili e aggiornate.
  - Eventuali anomalie sono registrate.
- **Scenario di successo principale:**
  1. L’operatore richiede la visualizzazione dell’elenco delle corse effettuate.
  2. Il sistema mostra l’elenco dei noleggi con informazioni sintetiche (utente, veicolo, data).
  3. L’operatore seleziona una corsa.
  4. Il sistema mostra i dettagli della corsa selezionata.
  5. L’operatore segnala un’eventuale anomalia associata alla corsa.
  6. Il sistema registra l’anomalia collegandola alla corsa.
  7. Il sistema conferma l’avvenuta registrazione.

---

### Quesiti

Lo studente svolga la fase di analisi e progettazione di una iterazione per soddisfare i requisiti descritti, producendo i seguenti artefatti UML:

#### Q1. Modello di dominio
Si individuino le principali classi concettuali rappresentandole in un opportuno modello di dominio. Si rappresentino gli attributi significativi, le associazioni e le molteplicità.

#### Q2. Diagramma di sequenza di sistema
Si realizzino gli SSD relativi allo scenario di successo dei casi d’uso:
- **UC1 – Prenotazione di un veicolo**
- **UC2 – Avvio del noleggio**
- **UC3 – Termine del noleggio**

Si mostrino in tali SSD l’attore, il sistema come “black box”, e le operazioni di sistema.

#### Q3. Elaborati di progettazione: diagramma delle classi di progetto e diagrammi di sequenza
Considerando il modello di dominio ed i diagrammi di sequenza di sistema definiti nei punti precedenti, si svolgano le attività di progettazione costruendo:
- i diagrammi di sequenza (uno per ciascuna operazione di sistema individuata)
- il diagramma delle classi di progetto

Si evidenzino i pattern GRASP utilizzati per l'assegnazione delle responsabilità alle varie classi individuate.

---

## Parte B. Esercizio su Design Pattern GoF (max punti 10)

Si consideri il seguente scenario. Un sistema software deve modellare una struttura gerarchica di file e cartelle, simile a quella di un file system. Ogni elemento del file system può essere:
- un **File**, caratterizzato da un nome e una dimensione in KB;
- una **Directory**, che può contenere file e altre directory.

Un primo tentativo di implementazione è il seguente:

```java
import java.util.ArrayList;
import java.util.List;

public class File {
    private String name;
    private int size; // KB

    public File(String name, int size) {
        this.name = name;
        this.size = size;
    }
    public int getSize() {
        return size;
    }
    public void print() {
        System.out.println("File: " + name + " (" + size + " KB)");
    }
}

public class Directory {
    private String name;
    private List<File> files = new ArrayList<>();
    private List<Directory> directories = new ArrayList<>();

    public Directory(String name) {
        this.name = name;
    }
    public void addFile(File f) {
        files.add(f);
    }
    public void addDirectory(Directory d) {
        directories.add(d);
    }
    public int getSize() {
        int total = 0;
        for (File f : files)
            total += f.getSize();
        for (Directory d : directories)
            total += d.getSize();
        return total;
    }
    public void print() {
        System.out.println("Directory: " + name);
        for (File f : files)
            f.print();
        for (Directory d : directories)
            d.print();
    }
}
```

Si valuti come modificare l’implementazione corrente in modo che client diversi possano trattare file e directory in modo uniforme, senza distinguere esplicitamente tra i due tipi, ipotizzando di applicare il design pattern **Composite**.

### Q1)
Spiegare perché il Pattern Composite è adatto a questo scenario.  
Qual è il problema di progettazione principale che il pattern risolve?

### Q2)
Riprogettare ed implementare in Java il sistema applicando il Pattern Composite, introducendo:
1. Un’interfaccia comune `FileSystemComponent`
2. Una classe Leaf (`File`)
3. Una classe Composite (`Directory`)

L’interfaccia deve permettere di:
- calcolare la dimensione (`getSize`)
- stampare la struttura (`print`)

### Q3)
Disegnare il diagramma delle classi UML che rappresenta la struttura di classi progettata.

### Q4)
Scrivere un frammento di codice client che costruisca la seguente struttura:

```text
root
 ├── file1.txt (10 KB)
 ├── file2.txt (20 KB)
 └── docs
      └── readme.md (5 KB)
```

e che:
1. stampi l’intera struttura
2. stampi la dimensione totale della directory root

---

## Parte C. Domande a risposta multipla (max punti 5)
*(Nota: 1 domanda = 0.5 punti)*

#### 1. Quale tra le seguenti è una proprietà tipica dei requisiti funzionali?
- [ ] A. Descrivono vincoli di qualità
- [ ] B. Descrivono cosa il sistema deve fare
- [ ] C. Definiscono metriche di prestazione
- [ ] D. Sono sempre non misurabili

#### 2. In un contesto di sviluppo Agile, quale è il ruolo principale dello Scrum Master?
- [ ] A. Decidere le funzionalità da implementare
- [ ] B. Scrivere il codice più critico del sistema
- [ ] C. Rimuovere ostacoli e facilitare il processo Scrum
- [ ] D. Eseguire i test di accettazione

#### 3. Quale delle seguenti affermazioni sul refactoring è corretta?
- [ ] A. Cambia il comportamento esterno del software
- [ ] B. Migliora la struttura interna del codice
- [ ] C. Viene eseguito solo dopo il rilascio del prodotto
- [ ] D. È sinonimo di ottimizzazione delle prestazioni

#### 4. In un caso d’uso, l’attore primario rappresenta:
- [ ] A. Un sistema esterno che non interagisce
- [ ] B. Il responsabile dello sviluppo
- [ ] C. L’entità che riceve valore dal sistema
- [ ] D. L’utente che avvia il deployment

#### 5. In un diagramma UML delle classi, una relazione di composizione indica che:
- [ ] A. Le classi coinvolte possono esistere indipendentemente
- [ ] B. Le classi coinvolte sono alternative
- [ ] C. L’oggetto parte non può esistere senza il tutto
- [ ] D. La relazione è sempre dinamica

#### 6. Il diagramma di attività UML rappresenta:
- [ ] A. La struttura delle classi
- [ ] B. Il flusso dei processi o delle operazioni
- [ ] C. La sequenza di messaggi tra oggetti
- [ ] D. L’allocazione dei componenti hardware

#### 7. Il pattern GRASP “Creator” indica che:
- [ ] A. Un oggetto crea solo se gli è più conveniente computazionalmente
- [ ] B. Un oggetto dovrebbe creare altri oggetti che utilizza o contiene
- [ ] C. Solo la classe principale può istanziare altri oggetti
- [ ] D. La creazione degli oggetti è delegata ai sottosistemi

#### 8. jUnit è principalmente utilizzato per:
- [ ] A. Test di sistema
- [ ] B. Test di accettazione
- [ ] C. Test di unità
- [ ] D. Test di performance

#### 9. Nel version control Git, il comando branch serve a:
- [ ] A. Unire due versioni
- [ ] B. Creare o visualizzare rami di sviluppo
- [ ] C. Eliminare repository remoti
- [ ] D. Impostare la configurazione globale

#### 10. Maven è uno strumento utilizzato principalmente per:
- [ ] A. Analisi dei requisiti
- [ ] B. Modellazione UML
- [ ] C. Build e gestione delle dipendenze
- [ ] D. Testing di regressione
