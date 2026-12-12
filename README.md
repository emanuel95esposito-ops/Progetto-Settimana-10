# App Meteo

Progetto settimanale della Settimana 10 del percorso Front-End EPICODE.

App in React per cercare una città e consultare il meteo attuale e dei
prossimi giorni, con i dati di [OpenWeather](https://openweathermap.org/api).

## Richieste della traccia

- Campo di ricerca: la ricerca parte all'invio, non a ogni tasto
- Un gruppo di città preferite, raggiungibili con un clic
- Interfaccia divisa in componenti
- Pagina «non trovata» per gli indirizzi che non esistono
- Avviso «città non trovata» quando la ricerca non dà risultati, che è cosa
  diversa dalla pagina non trovata

Il grafico delle temperature, l'impianto a due colonne da tablet e la
qualità dell'aria non sono richiesti dalla traccia: sono extra.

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
- React Bootstrap 2 e Bootstrap 5.3 (tema scuro)
- react-icons per le icone meteo
- oxlint e Prettier
- Recharts 3 per la curva delle temperature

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

La build avvisa che il bundle supera i 500 kB: Recharts da solo vale circa
415 kB, e il JS passa da 347 a 764 kB. È il prezzo del grafico ed è una
scelta consapevole —
spezzarlo con `import()` dinamico avrebbe aggiunto un caricamento differito
che la traccia non chiede.

## I dati

Quattro chiamate per città:

1. `/geo/1.0/direct` — dal nome alle coordinate. Un elenco vuoto significa
   città inesistente, ed è il caso dell'avviso «città non trovata».
2. `/data/2.5/weather` — temperatura, umidità, vento, pressione,
   descrizione, alba e tramonto.
3. `/data/2.5/forecast` — quaranta rilevazioni ogni tre ore su cinque giorni:
   prossime ore, previsione a cinque giorni, curva dell'andamento e, dalla
   prima rilevazione, punto di rugiada e probabilità di pioggia.
4. `/data/2.5/air_pollution` — l'indice di qualità dell'aria da 1 a 5 e le
   concentrazioni degli otto inquinanti.

La seconda, la terza e la quarta partono insieme, perché nessuna dipende
dalle altre.

Le previsioni arrivano come quaranta punti in fila, uno ogni tre ore.
`src/data/giorni.js` li raggruppa per data: serve perché il massimo e il
minimo di giornata **non** stanno in `/weather` — lì `temp_min` e `temp_max`
sono la dispersione fra le stazioni in quel momento, non gli estremi del
giorno.

Gli orari dell'API sono secondi UTC. L'ora locale di una città si ottiene
sommando l'offset del suo fuso e leggendo poi l'ora in UTC: usare l'orologio
del computer darebbe l'ora di chi guarda, non quella del posto.

## Stato

Le cinque richieste della traccia sono soddisfatte, e provate nel browser.

Fatto:

- strato dati: indirizzi dell'API, caricamento, città preferite statiche
- due hook: `useMeteo` per una città, `usePreferite` per l'elenco
- quattro rotte con cornice, ricerca al submit, preferiti
- avviso «città non trovata» e pagina non trovata, che sono cose diverse
- sfondo che cambia con la condizione e con giorno o notte, in dieci varianti
- testata, prossime ore, previsione a cinque giorni con le barre su scala
  comune, il righello allineato alle barre e la legenda
- curva dell'andamento della temperatura sui cinque giorni, con Recharts
- otto card di dettaglio: percepita, umidità, visibilità, precipitazioni,
  vento con la rosa, ora locale con il sole sull'arco, pressione sul quadrante,
  qualità dell'aria sulla scala a cinque gradini
- da 768 px la pagina si apre in due colonne: testata a tutta larghezza,
  card dei dati a sinistra, previsioni a destra
- barra di ricerca con lo stesso vetro delle card e la lente al posto del
  bottone

Approssimazioni note:

- il punto di rugiada viene dalle previsioni, non dal meteo di adesso:
  `/weather` non lo fornisce
- i giorni sono raggruppati per data UTC, e da lì vengono anche i nomi sotto
  l'asse del grafico: per le città molto a est o a ovest qualche rilevazione
  può finire nel giorno accanto
- l'ora grande della card del sole è quella della rilevazione (`dt`), non
  l'orologio di adesso, quindi può essere indietro di qualche minuto. È la
  stessa da cui si ricava la posizione del sole sull'arco: numero e disegno
  dicono sempre lo stesso istante
- la curva dell'andamento è disegnata su gradi interi, non sui decimali
  dell'API: le oscillazioni sotto il grado non si vedono
- minime e massime vengono arrotondate **prima** di calcolare la posizione
  di barre e trattino, non solo per scriverle: altrimenti due giorni che
  mostrano la stessa temperatura finiscono in due punti diversi della pista
- la qualità dell'aria è l'indice sintetico di OpenWeather, da 1 a 5: i
  cinque gradini della scala sono i suoi, non soglie decise qui. Le due
  polveri in fondo alla card sono le più note fra gli otto inquinanti che
  l'API restituisce, non l'intero conto da cui esce l'indice
- le quattro chiamate partono insieme e un errore su una fa fallire tutto il
  caricamento: se `/air_pollution` non risponde, la pagina mostra l'avviso
  rosso anche quando meteo e previsioni sarebbero arrivati
