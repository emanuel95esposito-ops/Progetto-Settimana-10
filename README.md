# App Meteo

Progetto settimanale della Settimana 10 del percorso Front-End EPICODE.

App in React per cercare una città e consultare il meteo attuale e dei
prossimi giorni, con i dati di [OpenWeather](https://openweathermap.org/api).

> **Lavori in corso.** La sezione [Stato](#stato) dice cosa è in piedi e cosa
> manca.

## Richieste della traccia

- Campo di ricerca: la ricerca parte all'invio, non a ogni tasto
- Un gruppo di città preferite, raggiungibili con un clic
- Interfaccia divisa in componenti
- Pagina «non trovata» per gli indirizzi che non esistono
- Avviso «città non trovata» quando la ricerca non dà risultati, che è cosa
  diversa dalla pagina non trovata

Il grafico delle temperature non è richiesto: è un extra.

## Indirizzi

| Rotta | Cosa mostra |
| --- | --- |
| `/` | Presentazione e campo di ricerca |
| `/citta` | Le città preferite con la temperatura di adesso |
| `/meteo/:citta` | Il meteo della città scritta nell'indirizzo |
| qualsiasi altro | Pagina non trovata |

Campo di ricerca e preferiti stanno nella cornice, quindi sono presenti su
tutte le rotte.

## Stack

- React 19 con Vite 8
- react-router 8 per le rotte
- React Bootstrap 2 per l'interfaccia
- Recharts per il grafico
- react-icons per le icone
- oxlint e Prettier

## Configurazione

Serve una chiave gratuita di OpenWeather, da
[home.openweathermap.org](https://home.openweathermap.org/api_keys). Una
chiave appena creata può impiegare fino a due ore a diventare attiva.

Copia `.env.example` in `.env` e scrivici la chiave:

```
VITE_OPENWEATHER_KEY=la_tua_chiave
```

`.env` è ignorato da git. Vale però la pena dirlo: in un'app front-end la
chiave finisce comunque nel bundle ed è visibile dalla scheda Network del
browser. `.env` serve a non versionarla, non a renderla segreta: per
nasconderla davvero la chiamata andrebbe fatta da un server.

## Avvio

```
npm install
npm run dev
```

`npm run lint` per il linter, `npm run build` per la versione di produzione.

## I dati

Tre chiamate per città:

1. `/geo/1.0/direct` — dal nome alle coordinate. Un elenco vuoto significa
   città inesistente, ed è il caso dell'avviso «città non trovata».
2. `/data/2.5/weather` — temperatura, umidità, vento, descrizione, alba e
   tramonto.
3. `/data/2.5/forecast` — quaranta rilevazioni ogni tre ore su cinque giorni,
   i dati del grafico.

La seconda e la terza partono insieme, perché non dipendono l'una dall'altra.

## Stato

Fatto:

- repo, impianto Vite, dipendenze
- strato dati: indirizzi dell'API, caricamento in una sola funzione, città
  preferite statiche
- quattro rotte con cornice e pagine segnaposto

Da fare:

- hook di caricamento, pagine vere e componenti dei dati
- avviso «città non trovata» e pagina non trovata definitiva
- grafico, stile e responsive
