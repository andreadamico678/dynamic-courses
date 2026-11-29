# HomeWork – Stile Compito di Esame
**Modulo Elementi di Ingegneria del Software**  
**A.A. 2025/2026 – Proff. O. Tomarchio – A. Marchese**

---

## Parte A. Esercizio di Analisi e progettazione (max punti 15)

### Contesto applicativo e requisiti

Si consideri il sistema **SmartExam**, una piattaforma software utilizzata da un’università per la gestione degli esami scritti dei corsi di laurea.

Il sistema consente:
- la gestione degli appelli d’esame,
- l’iscrizione degli studenti,
- la registrazione degli esiti da parte dei docenti.

Sono stati identificati i seguenti casi d’uso (per i quali si descrive solo lo scenario di successo):

#### UC1 – Iscrizione a un appello d’esame
- **Attore primario:** Studente
- **Descrizione:**  
  Lo studente può iscriversi a un appello d’esame di un corso:
  - visualizzando gli appelli disponibili,
  - selezionando un appello,
  - confermando l’iscrizione.
- **Verifiche del sistema:**  
  Il sistema verifica che:
  - lo studente sia regolarmente iscritto al corso,
  - non sia già iscritto all’appello,
  - la data di chiusura delle iscrizioni non sia superata.
- **Esito:** In caso di successo, l’iscrizione viene registrata.

#### UC2 – Inserimento degli esiti di un appello
- **Attore primario:** Docente
- **Descrizione:**  
  Il docente, per un appello d’esame:
  - visualizza l’elenco degli studenti iscritti,
  - inserisce per ciascuno l’esito (voto o “respinto”),
  - conferma la pubblicazione degli esiti.
- **Esito:** Il sistema registra gli esiti e li rende visibili agli studenti.

#### UC3 – Consultazione degli esiti d’esame
- **Attore primario:** Studente
- **Descrizione:**  
  Lo studente può consultare:
  - l’elenco degli esami sostenuti,
  - il voto ottenuto per ciascun appello.

---

### Quesiti

Lo studente svolga la fase di analisi e progettazione di una iterazione per soddisfare i requisiti descritti, producendo i seguenti artefatti UML:

#### Q1. Modello di dominio
Si individuino le principali classi concettuali rappresentandole in un opportuno modello di dominio. Si rappresentino gli attributi significativi, le associazioni e le molteplicità.

#### Q2. Diagramma di sequenza di sistema
Si realizzino gli SSD relativi allo scenario di successo dei casi d’uso:
- **UC1 – Iscrizione a un appello d’esame**
- **UC2 – Inserimento degli esiti di un appello**

Si mostrino in tali SSD l’attore, il sistema come “black box”, e le operazioni di sistema.

#### Q3. Elaborati di progettazione: diagramma delle classi di progetto e diagrammi di sequenza
Considerando il modello di dominio ed i diagrammi di sequenza di sistema definiti nei punti precedenti, si svolgano le attività di progettazione costruendo:
- i diagrammi di sequenza (uno per ciascuna operazione di sistema individuata)
- il diagramma delle classi di progetto

Si evidenzino i pattern GRASP utilizzati per l'assegnazione delle responsabilità alle varie classi individuate.

---

## Parte B. Esercizio su Design Pattern GoF (max punti 10)

Si consideri il seguente frammento di codice Java che modella un sistema di notifiche. Il sistema deve poter inviare messaggi tramite diversi canali (SMS, Email, Push Notification). Inoltre, in futuro si vuole aggiungere facilmente funzionalità aggiuntive come crittografia del messaggio, logging, compressione, ecc., senza modificare le classi esistenti.

```java
public interface Notifier {
    void send(String message);
}

public class BasicNotifier implements Notifier {
    @Override
    public void send(String message) {
        System.out.println("Sending basic notification: " + message);
    }
}
```

Si valuti come estendere il sistema per aggiungere funzionalità opzionali senza violare l’Open/Closed Principle, ipotizzando di applicare il pattern **Decorator**.

### Q1)
Spiegare perché il Pattern Decorator è appropriato in questo contesto. Indicare quali problemi risolve rispetto a soluzioni alternative basate su ereditarietà.

### Q2)
Progettare la gerarchia di classi necessaria per applicare il Decorator al sistema di notifiche.  
In particolare, implementare:
1. La classe astratta `NotifierDecorator`
2. Una decorazione concreta chiamata `EncryptedNotifier` che stampa a video una versione “finta” crittografata del messaggio (ad esempio invertendo la stringa).
3. Una decorazione concreta chiamata `LoggedNotifier` che stampa un log prima di inviare il messaggio.

### Q3)
Disegnare il diagramma delle classi UML che rappresenta la struttura di classi progettata.

### Q4)
Scrivere il frammento di codice che consente di inviare una notifica applicando prima il logging e poi la crittografia al `BasicNotifier`, usando la struttura progettata nel punto precedente.

### Q5)
Discutere un possibile svantaggio dell'uso eccessivo del Pattern Decorator in un sistema reale.

---

## Parte C. Domande a risposta multipla (max punti 5)
*(Nota: 1 domanda = 0.5 punti)*

#### 1) In UML, quale diagramma è tipicamente utilizzato per descrivere le interazioni nel tempo tra oggetti?
- [ ] A. Diagramma dei casi d’uso
- [ ] B. Diagramma delle classi
- [ ] C. Diagramma di sequenza
- [ ] D. Diagramma dei pacchetti

#### 2) In UML, quale elemento è fondamentale per la modellazione del dominio?
- [ ] A. Diagramma di attività
- [ ] B. Diagramma di classe
- [ ] C. Diagramma di deployment
- [ ] D. Diagramma dei componenti

#### 3) Quale principio SOLID afferma che le classi dovrebbero avere una sola responsabilità?
- [ ] A. Open/Closed Principle
- [ ] B. Single Responsibility Principle
- [ ] C. Liskov Substitution Principle
- [ ] D. Dependency Inversion Principle

#### 4) Qual è uno dei principi fondamentali delle metodologie agili, come definiti nel Manifesto Agile?
- [ ] A. Seguire rigorosamente un piano definito all’inizio del progetto
- [ ] B. Privilegiare la documentazione completa rispetto al software funzionante
- [ ] C. Rispondere al cambiamento più che seguire un piano
- [ ] D. Ridurre al minimo il coinvolgimento del cliente

#### 5) Nel black-box testing, il progettista del test:
- [ ] A. Conosce la struttura interna del codice
- [ ] B. Utilizza criteri basati sulla copertura delle istruzioni
- [ ] C. Conosce solo input e output attesi
- [ ] D. Può modificare il codice durante il test

#### 6) Nel testing software, quale tipo di test è orientato a verificare l’interazione tra unità già testate individualmente?
- [ ] A. Test di unità
- [ ] B. Test di regressione
- [ ] C. Test di integrazione
- [ ] D. Test alfa

#### 7) jUnit permette principalmente di:
- [ ] A. Generare UML
- [ ] B. Gestire dipendenze di build
- [ ] C. Scrivere test automatizzati per singole classi
- [ ] D. Monitorare reti distribuite

#### 8) Il versioning consente di:
- [ ] A. Produrre automaticamente il codice
- [ ] B. Tenere traccia dell’evoluzione dei file nel tempo
- [ ] C. Eliminare i conflitti tra stakeholder
- [ ] D. Generare requisiti funzionali

#### 9) Un “commit” in Git rappresenta:
- [ ] A. Una copia completa del sistema operativo
- [ ] B. Uno snapshot dello stato del repository
- [ ] C. La cancellazione di modifiche
- [ ] D. Una release finale

#### 10) In un progetto Apache Maven, quale file definisce le proprietà principali del progetto, come groupId, artifactId, versione, dipendenze e plugin di build?
- [ ] A. settings.xml
- [ ] B. pom.xml
- [ ] C. build.gradle
- [ ] D. maven.properties
