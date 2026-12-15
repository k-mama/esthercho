import type { LegalCopy } from "./legal-types";

export const legalIt: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "Informativa sulla privacy", terms: "Condizioni d’uso", "data-deletion": "Eliminazione dei dati" },
  privacy: {
    title: "Informativa sulla privacy",
    description: "Come vengono trattate le informazioni sul sito di Esther Cho e durante il collegamento a Instagram.",
    effective: "In vigore dal 14 dicembre 2026",
    updated: "Ultimo aggiornamento: 14 dicembre 2026",
    intro: ["Esther Cho Journal è una sezione del sito ufficiale dell’autrice Esther Cho, gestita per suo conto da Emma Kwon. Presenta scritti, libri e contenuti pubblici dei suoi profili social. Questa informativa spiega come il sito e il collegamento facoltativo di un account Instagram trattano le informazioni."],
    sections: [
      { heading: "1. Informazioni trattate", paragraphs: [
        "Per rendere disponibili le pagine pubbliche, il sito e il servizio di hosting Cloudflare possono trattare normali dati tecnici, quali indirizzi IP, informazioni sul browser e registri delle richieste. Se il titolare dell’account Instagram professionale @unniestable autorizza espressamente il collegamento, l’integrazione può trattare l’ID dell’account, il nome utente, i contenuti multimediali pubblici autorizzati e i dati dei post (compresi link a immagini e video, didascalie, date e link permanenti), un token di accesso e la data del collegamento.",
        "Non chiediamo né conserviamo password di Instagram o codici di verifica. Anche se la configurazione di Meta può mostrare un’autorizzazione per i messaggi, l’attuale integrazione con Journal non accede, visualizza, invia o archivia messaggi privati di Instagram."
      ]},
      { heading: "2. Finalità e utilizzo", paragraphs: [
        "Utilizziamo i dati dell’account per verificare che l’account autorizzato sia @unniestable e, se la funzione è attiva, recuperare i suoi post pubblici per mostrarli nel Journal. Questa integrazione non viene utilizzata per pubblicare contenuti, gestire inserzioni, eliminare post di Instagram o inviare messaggi. I visitatori non possono accedere alle credenziali Instagram. Non vendiamo dati personali.",
        "Il semplice collegamento dell’account non garantisce la sincronizzazione automatica dei post Instagram né una galleria di immagini scorrevole all’interno del sito. Tali funzioni dipendono dall’effettiva realizzazione tecnica e dalle autorizzazioni della piattaforma."
      ]},
      { heading: "3. Conservazione, fornitori e sicurezza", paragraphs: [
        "Il sito è ospitato su Cloudflare Pages. Se il collegamento a Instagram viene completato, il token di accesso e i relativi dati dell’account vengono cifrati prima di essere salvati in uno spazio Cloudflare KV privato; il segreto dell’applicazione viene conservato esclusivamente sul server. Cloudflare può trattare dati tecnici di hosting secondo le proprie informative. Meta e Instagram gestiscono autorizzazioni e dati degli account secondo le rispettive politiche. Non rendiamo pubblico il token."
      ]},
      { heading: "4. Durata della conservazione ed eliminazione", paragraphs: [
        "Conserviamo i dati del collegamento finché sono necessari per l’integrazione autorizzata, salvo revoca anticipata dell’autorizzazione o richiesta di cancellazione. Il titolare può revocare l’accesso dell’app dalle impostazioni di Meta o Instagram. Per chiedere la cancellazione dei dati del collegamento e delle relative informazioni sotto il nostro controllo, scrivere a emmaestro123@gmail.com. Verificheremo la richiesta ed elimineremo i dati pertinenti, nel rispetto degli obblighi di legge applicabili. Si veda anche Eliminazione dei dati."
      ]},
      { heading: "5. Link esterni e aggiornamenti", paragraphs: [
        "I collegamenti a Instagram, YouTube e Amazon rimandano a servizi gestiti da terzi, soggetti alle rispettive condizioni e informative sulla privacy. Possiamo modificare questa informativa se cambiano il sito o le sue integrazioni, indicando qui la data dell’ultimo aggiornamento."
      ]},
      { heading: "6. Contatti", paragraphs: [
        "Emma Kwon gestisce il sito e l’integrazione con Instagram per conto di Esther Cho. Contatto: emmaestro123@gmail.com."
      ]}
    ]
  },
  terms: {
    title: "Condizioni d’uso",
    description: "Condizioni d’uso del sito ufficiale dell’autrice Esther Cho e del suo Journal.",
    effective: "In vigore dal 14 dicembre 2026",
    intro: ["Questo sito presenta le opere e le attività creative pubbliche dell’autrice Esther Cho. Emma Kwon amministra il sito e l’integrazione Journal per suo conto."],
    sections: [
      { heading: "Contenuti del sito", paragraphs: [
        "Testi, immagini e materiali grafici originali sono disponibili per la lettura e la consultazione personale. I diritti d’autore rimangono ai rispettivi autori e titolari. I contenuti protetti non possono essere riprodotti né ridistribuiti commercialmente senza il consenso del titolare dei diritti."
      ]},
      { heading: "Collegamenti ai social media", paragraphs: [
        "I link a contenuti pubblici di Instagram e YouTube portano a servizi di terzi. Il collegamento di un account Instagram professionale è facoltativo e richiede l’autorizzazione del titolare, revocabile dalle impostazioni di Meta o Instagram. Visitare il Journal o autorizzare il collegamento non conferisce di per sé al sito il diritto di pubblicare o modificare post Instagram."
      ]},
      { heading: "Acquisto di libri e servizi esterni", paragraphs: [
        "Gli acquisti effettuati su Amazon o presso altri rivenditori sono soggetti alle condizioni e alle politiche del singolo venditore. Questo sito dell’autrice non gestisce tali pagamenti né controlla prezzi, disponibilità, consegne o rimborsi dei venditori."
      ]},
      { heading: "Modifiche e contatti", paragraphs: [
        "Queste condizioni potranno essere aggiornate quando cambiano le funzioni del sito. Per domande scrivere a emmaestro123@gmail.com. Sono disponibili ulteriori informazioni nell’Informativa sulla privacy e nella sezione Eliminazione dei dati."
      ]}
    ]
  },
  "data-deletion": {
    title: "Eliminazione dei dati",
    description: "Come revocare l’accesso Instagram e richiedere la cancellazione dei dati di collegamento di Journal.",
    intro: [
      "Se hai autorizzato il collegamento dell’account Instagram professionale @unniestable a Esther Cho Journal, puoi revocare l’accesso in qualsiasi momento dalle impostazioni di Meta o Instagram, nelle sezioni «App e siti web» o «Integrazioni aziendali», se disponibili.",
      "Per chiedere l’eliminazione di token di accesso, identificativi dell’account o altri dati di collegamento memorizzati da questo sito, invia un’email a emmaestro123@gmail.com con oggetto «Esther Cho Journal data deletion». Indica il nome utente Instagram, ma non inviare password, codici di verifica o token di accesso. Verificheremo la titolarità dell’account ed elimineremo le informazioni sotto il nostro controllo, fatti salvi gli obblighi di legge applicabili.",
      "L’eliminazione dei dati conservati sul sito non comporta la cancellazione dell’account Instagram né dei suoi post. Per rimuovere i post occorre utilizzare gli strumenti disponibili su Instagram."
    ],
    sections: []
  }
};
