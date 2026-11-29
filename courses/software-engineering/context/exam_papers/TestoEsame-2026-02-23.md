# Compito di Esame – 23/02/2026
**Modulo Elementi di Ingegneria del Software**  
**A.A. 2025/2026 – Proff. O. Tomarchio – A. Marchese**

---

## Parte A. Esercizio di Analisi e progettazione (max punti 15)

### Contesto applicativo e requisiti

Si vuole progettare un **Sistema di Gestione di una piattaforma di E-commerce** che consente la vendita online di prodotti fisici con consegna tramite servizio di rider.

Il sistema consente:
- a un amministratore di inserire/aggiornare i prodotti e gestire gli ordini assegnandoli ai rider;
- agli utenti registrati di consultare il catalogo, acquistare prodotti e ricevere la consegna all’indirizzo indicato;
- ai rider di visualizzare gli ordini assegnati e aggiornare lo stato di consegna.

Sono stati identificati i seguenti casi d’uso (per i quali si descrive e bisogna considerare solo lo scenario di successo):

#### UC1 – Inserimento prodotti
- **Attore principale:** Amministratore
- **Stakeholder:** Azienda di e-commerce
- **Precondizioni:**
  - L’amministratore è autenticato nel sistema.
- **Postcondizioni (successo):**
  - Il prodotto è registrato nel catalogo.
  - Il prodotto risulta disponibile per la vendita.
- **Scenario di successo principale:**
  1. L’amministratore richiede l’inserimento di un nuovo prodotto nel catalogo.
  2. Il sistema richiede l’inserimento dei dati del prodotto.
  3. L’amministratore inserisce le informazioni del prodotto (codice, nome, descrizione, prezzo, quantità disponibile).
  4. Il sistema valida i dati inseriti.
  5. Il sistema registra il prodotto nel catalogo.
  6. Il sistema conferma all’amministratore l’avvenuto inserimento del prodotto.

#### UC2 – Acquisto prodotto
- **Attore principale:** Utente Registrato
- **Stakeholder:** Utente, Azienda di e-commerce
- **Precondizioni:**
  - L’utente è autenticato nel sistema.
  - Almeno un prodotto è disponibile nel catalogo.
- **Postcondizioni (successo):**
  - L’ordine è correttamente creato e registrato.
  - Il pagamento dell’ordine è stato effettuato con successo.
  - Le quantità dei prodotti acquistati sono aggiornate.
- **Scenario di successo principale:**
  1. L’utente richiede di avviare un nuovo ordine.
  2. Il sistema mostra l’elenco dei prodotti disponibili con le principali informazioni.
  3. L’utente seleziona uno o più prodotti, specificando per ciascuno codice e quantità.
  4. L’utente richiede la conferma dell’ordine.
  5. Il sistema calcola il totale dell’ordine.
  6. L’utente inserisce i dati di pagamento e l’indirizzo di consegna.
  7. Il sistema verifica l’esito del pagamento.
  8. Il sistema registra l’ordine associandolo all’utente.
  9. Il sistema conferma all’utente l’avvenuto acquisto.

#### UC3 – Assegnazione di un ordine a un rider
- **Attore principale:** Amministratore
- **Stakeholder:** Azienda di e-commerce, Utente, Rider
- **Precondizioni:**
  - L’amministratore è autenticato nel sistema.
  - Esiste un ordine pagato e registrato nel sistema non ancora assegnato.
  - Esiste almeno un rider disponibile nel sistema.
- **Postcondizioni (successo):**
  - L’ordine è assegnato a un rider.
  - Lo stato dell’ordine è aggiornato a “in consegna”.
  - Il rider può consultare l’ordine tra quelli assegnati.
- **Scenario di successo principale:**
  1. L’amministratore richiede la visualizzazione degli ordini pagati da evadere.
  2. Il sistema mostra l’elenco degli ordini pagati non ancora assegnati ad un rider.
  3. L’amministratore seleziona un ordine.
  4. Il sistema mostra i dettagli dell’ordine selezionato (prodotti, indirizzo, eventuali note).
  5. L’amministratore richiede l’assegnazione dell’ordine a un rider.
  6. Il sistema mostra l’elenco dei rider disponibili.
  7. L’amministratore seleziona un rider.
  8. Il sistema associa il rider all’ordine e aggiorna lo stato dell’ordine come “in consegna”.
  9. Il sistema conferma l’avvenuta assegnazione.

#### UC4 – Consegna ordine
- **Attore principale:** Rider
- **Stakeholder:** Utente, Azienda di e-commerce, Rider
- **Precondizioni:**
  - Il rider è autenticato nel sistema.
  - Esiste almeno un ordine assegnato al rider in stato “in consegna”.
- **Postcondizioni (successo):**
  - Lo stato dell’ordine è aggiornato correttamente.
  - L’utente può consultare lo stato aggiornato dell’ordine.
- **Scenario di successo principale:**
  1. Il rider richiede la visualizzazione degli ordini assegnati.
  2. Il sistema mostra l’elenco degli ordini assegnati non ancora consegnati.
  3. Il rider seleziona un ordine.
  4. Il rider richiede l’aggiornamento dello stato dell’ordine come “consegnato”.
  5. Il sistema registra data e ora di consegna e aggiorna lo stato dell’ordine a “consegnato”.
  6. Il sistema conferma al rider l’avvenuto aggiornamento.

---

### Quesiti

Lo studente svolga la fase di analisi e progettazione di una iterazione per soddisfare i requisiti descritti, producendo i seguenti artefatti UML:

#### Q1. Modello di dominio
Si individuino le principali classi concettuali rappresentandole in un opportuno modello di dominio. Si rappresentino gli attributi significativi, le associazioni e le molteplicità.

#### Q2. Diagramma di sequenza di sistema
Si realizzino gli SSD relativi allo scenario di successo dei primi 3 casi d’uso:
- **UC1 - Inserimento prodotti**
- **UC2 - Acquisto prodotto**
- **UC3 - Assegnazione di un ordine a un rider**

Si mostrino in tali SSD l’attore, il sistema come “black box”, e le operazioni di sistema.

#### Q3. Elaborati di progettazione: diagramma delle classi di progetto e diagrammi di sequenza
Considerando il modello di dominio ed i diagrammi di sequenza di sistema definiti nei punti precedenti, si svolgano le attività di progettazione costruendo:
- i diagrammi di sequenza (uno per ciascuna operazione di sistema individuata)
- il diagramma delle classi di progetto

Si evidenzino i pattern GRASP utilizzati per l'assegnazione delle responsabilità alle varie classi individuate.

---

## Parte B. Esercizio su Design Pattern GoF (max punti 10)

Si consideri il seguente scenario. Un sistema di e-commerce deve calcolare il costo di spedizione in base a diverse politiche, tra cui:
- **Spedizione Standard**: in cui il costo è dato da: `peso * 2`
- **Spedizione Express**: in cui il costo è dato da: `peso * 5`
- **Spedizione Internazionale**: in cui il costo è dato da: `peso * 10 + 15`

Una prima implementazione è la seguente:

```java
public class ShippingService {

    public double calculateShippingCost(String type, double weight) {
        if (type.equals("STANDARD")) {
            return weight * 2.0;
        } else if (type.equals("EXPRESS")) {
            return weight * 5.0;
        } else if (type.equals("INTERNATIONAL")) {
            return weight * 10.0 + 15.0;
        }
        throw new IllegalArgumentException("Unknown shipping type");
    }
}
```

Si valuti come modificare l’implementazione corrente in modo che la politica di spedizione sia selezionabile dinamicamente a runtime, ipotizzando di applicare il design pattern **Strategy**.

### Q1)
Spiegare sinteticamente perché il Pattern Strategy è adatto a questo scenario e quali vantaggi permette di ottenere.

### Q2)
Riprogettare ed implementare in Java il sistema applicando il Pattern Strategy, introducendo:
1. un’interfaccia `ShippingStrategy`, che offre il metodo `double calculateCost(double weight);`
2. tre strategie concrete:
   - `StandardShipping`
   - `ExpressShipping`
   - `InternationalShipping`
3. una classe `ShippingService` che utilizzi una strategia configurabile a runtime.

### Q3)
Disegnare il diagramma UML delle classi che rappresenta la struttura di classi progettata.

### Q4)
Scrivere un frammento di codice client che, usando quanto implementato in precedenza:
1. utilizzi inizialmente la spedizione standard;
2. calcoli il costo di spedizione per un pacco di 3.5 kg;
3. cambi dinamicamente la strategia in express;
4. calcoli nuovamente il costo di spedizione per il pacco precedente.

---

## Parte C. Domande a risposta multipla (max punti 5)
*(Nota: 1 domanda = 0.5 punti)*

#### 1. Il modello di dominio rappresenta:
- [ ] A. La struttura fisica dell’infrastruttura hardware
- [ ] B. Gli oggetti concettuali rilevanti del problema
- [ ] C. La sequenza degli eventi di sistema
- [ ] D. Le prestazioni del sistema

#### 2. Un diagramma di sequenza di sistema rappresenta:
- [ ] A. Le interazioni tra classi interne
- [ ] B. Le interazioni tra attori e sistema a livello black-box
- [ ] C. L’esecuzione del codice sul server
- [ ] D. I vincoli non funzionali

#### 3. Nei modelli iterativi, lo sviluppo procede tipicamente:
- [ ] A. In una singola fase sequenziale
- [ ] B. Per cicli successivi con incrementi funzionali
- [ ] C. Tramite test prima dell’analisi
- [ ] D. Senza la partecipazione del cliente

#### 4. Il principio di “Low Coupling” nei GRASP suggerisce:
- [ ] A. Di avere molte dipendenze tra classi
- [ ] B. Di evitare cambiamenti del codice
- [ ] C. Di ridurre le dipendenze tra classi
- [ ] D. Di usare ereditarietà multipla

#### 5. Il pattern GoF “Observer” è utile quando:
- [ ] A. Servono più istanze dello stesso oggetto
- [ ] B. Si vuole notificare automaticamente cambiamenti di stato
- [ ] C. Si deve costruire un oggetto con molte opzioni
- [ ] D. Si deve accedere remoto a componenti

#### 6. Un pattern architetturale definisce:
- [ ] A. Solo la struttura delle classi
- [ ] B. Soluzioni generali a problemi di organizzazione del sistema
- [ ] C. I requisiti funzionali del sistema
- [ ] D. Le linee guida per i test

#### 7. Il testing di sistema ha l’obiettivo di:
- [ ] A. Verificare singole unità di codice
- [ ] B. Validare il comportamento complessivo del sistema
- [ ] C. Controllare l’interazione tra pochi moduli
- [ ] D. Eseguire test non funzionali soltanto

#### 8. Nel white-box testing, la progettazione dei test richiede:
- [ ] A. La conoscenza della struttura interna del codice
- [ ] B. Solo input e output previsti
- [ ] C. Il modello UML del dominio
- [ ] D. L’architettura di deployment

#### 9. Maven definisce un progetto principalmente tramite:
- [ ] A. Script Bash
- [ ] B. File XML pom.xml
- [ ] C. Diagrammi UML
- [ ] D. Template HTML

#### 10. In Git, il comando merge serve a:
- [ ] A. Eliminare un branch
- [ ] B. Unire contenuti da un branch a un altro
- [ ] C. Creare un nuovo repository
- [ ] D. Forzare un commit
