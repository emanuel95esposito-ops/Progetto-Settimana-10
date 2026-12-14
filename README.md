# App Meteo

Progetto settimanale della Settimana 10 del percorso Front-End EPICODE.

App in React per cercare una città e consultare il meteo attuale e dei
prossimi giorni, con i dati di [OpenWeather](https://openweathermap.org/api).

Dal vivo: **https://emanuel95esposito-ops.github.io/Progetto-Settimana-10/**

## Come si vede

Il cielo si disegna da solo, senza immagini: sfumature e CSS per sole,
luna e nuvole, un canvas per pioggia, neve, stelle e lampi.

![Pioggia su Denpasar](docs/pioggia-denpasar.gif)

Di notte le stelle respirano e i banchi di nuvole derivano a velocita'
diverse. Quante nuvole si vedono lo decide il codice della condizione:
una con l'801, tutte e tre con l'804.

![Notte nuvolosa su Reykjavik](docs/notte-reykjavik.gif)

### Agli schermi della consegna

Pagina del meteo:

![La pagina del meteo a 375, 576, 768, 992 e 1200 px](docs/responsive-meteo.png)

Le tue citta', dove da 768 px compare il pannello di dettaglio e da 992
la barra si stringe sulla colonna di sinistra:

![La pagina delle citta' ai cinque breakpoint](docs/responsive-citta.png)

Quando la posizione non c'e', perche' il permesso e' negato o perche' il
browser non la da':

![Il ripiego senza posizione ai cinque breakpoint](docs/responsive-senza-posizione.png)

## Richieste della traccia

- Campo di ricerca: la ricerca parte all'invio, non a ogni tasto
- Un gruppo di città preferite, raggiungibili con un clic
- Interfaccia divisa in componenti
- Pagina «non trovata» per gli indirizzi che non esistono
- Avviso «città non trovata» quando la ricerca non dà risultati, che è cosa
  diversa dalla pagina non trovata

Non sono richiesti dalla traccia, e sono extra: il grafico delle
temperature, l'impianto a due colonne da tablet, la qualità dell'aria, il
meteo del posto dove sei nella pagina iniziale, le preferite che si possono
aggiungere e togliere, e il pannello di dettaglio in `/citta`.

## Indirizzi

| Rotta | Cosa mostra |
| --- | --- |
| `/` | Il meteo del posto dove sei, se concedi la posizione |
| `/citta` | Le tue città: temperatura di adesso, aggiungi, togli e dettaglio |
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

Dalla pagina iniziale la prima chiamata è un'altra: `/geo/1.0/reverse`, che
fa il percorso opposto, dalle coordinate che dà il browser al nome del
posto. Le altre tre restano le stesse.

Le previsioni arrivano come quaranta punti in fila, uno ogni tre ore.
`src/data/giorni.js` li raggruppa per data: serve perché il massimo e il
minimo di giornata **non** stanno in `/weather` — lì `temp_min` e `temp_max`
sono la dispersione fra le stazioni in quel momento, non gli estremi del
giorno.

## Le tue città

L'elenco delle preferite non è più una costante: vive in un Context
(`src/context/PreferiteContext.jsx`) e viene salvato in `localStorage`.
Serve un Context perché a leggerlo sono due punti lontani fra loro, la barra
in alto e la pagina `/citta`: per passarlo con le prop dovrebbe attraversare
la cornice e l'`Outlet` del router.

Le quattro città della traccia restano il punto di partenza: le trova chi
apre l'app per la prima volta, o chi ha svuotato la memoria del browser. Se
invece l'elenco viene svuotato a mano, resta vuoto.

Si cambia da due posti: il campo e le × in `/citta`, e la stella sotto gli
estremi nella pagina di una città. Il campo chiede alla geocodifica se il
nome esiste prima di aggiungerlo: senza quel controllo un errore di
battitura resterebbe salvato nel browser, e ogni apertura dell'app
ripagherebbe la stessa chiamata per riscoprire che non esiste. Il confronto fra i nomi ignora maiuscole
e minuscole, perché nell'elenco finisce il nome come è stato scritto mentre
dalla pagina del meteo arriva quello dell'API.

In barra in alto se ne vedono al massimo quattro, e il link porta il
conteggio fra parentesi: oltre quelle il gruppo andava a capo e spingeva il
link su una seconda riga, facendo crescere tutta la barra. Sotto i 768 px
l'elenco lascia il posto a un'icona che porta diritta a `/citta`.

Da 768 px in su `/citta` si sdoppia come la pagina del meteo: l'elenco a
sinistra, e a destra il dettaglio della città scelta col bottone sulla sua
card. Il pannello **non fa nessuna chiamata in più**: `caricaSintesi` scarica
già `/data/2.5/weather` per ogni città dell'elenco, e la card ne usa tre
campi su venti. Previsioni, grafico e qualità dell'aria lì non ci sono,
perché vengono da altre due chiamate che per l'elenco non si fanno: per
quelle il pannello rimanda a `/meteo/:citta`.

## Altre note

Gli orari dell'API sono secondi UTC. L'ora locale di una città si ottiene
sommando l'offset del suo fuso e leggendo poi l'ora in UTC: usare l'orologio
del computer darebbe l'ora di chi guarda, non quella del posto.

## Stato

Le cinque richieste della traccia sono soddisfatte, e provate nel browser.

Fatto:

- strato dati: indirizzi dell'API, caricamento, città preferite salvate nel
  browser
- quattro hook: `useMeteo` per una città cercata, `useMeteoQui` per quella
  dove sei, `useMeteoElenco` per le preferite, `usePosizione` per le
  coordinate del browser
- quattro rotte con cornice, ricerca al submit, preferiti
- avviso «città non trovata» e pagina non trovata, che sono cose diverse
- sfondo che cambia con la condizione e con giorno o notte, in undici
  varianti, e che si muove: alone del sole o della luna, attenuato quando
  il cielo è coperto; fino a tre banchi di nuvole che derivano a velocità
  diverse, uno solo con il codice 801 e tutti e tre con l'804; 110 stelle
  di notte, 160 strisce di pioggia, 140 fiocchi di neve e i lampi del
  temporale. Nessuna immagine e nessuna seconda API: sfumature e CSS per
  gli strati larghi, un unico canvas per le particelle, perché centosessanta
  elementi animati separatamente farebbero perdere fotogrammi. Chi ha
  chiesto al sistema di ridurre le animazioni vede lo stesso cielo, fermo
- la barra resta in alto e sotto di lei la testata si chiude man mano che si
  scorre: gradi, condizione, estremi e stella si dissolvono una riga per
  volta, dal basso, e quando l'ultima è sparita compare sotto al nome una
  riga sola che le riassume, perché quelle informazioni si ritrovano nelle
  card.
  Non sono due stati che si alternano: un numero da 0 a 1 dice quanto è
  chiusa, e dove il browser lo sa fare a muoverlo è il foglio di stile con
  un'animazione legata allo scorrimento, perché su telefono la pagina scorre
  su un thread separato e il JavaScript resta indietro. Dove
  quell'animazione non c'è, come su Safari fino alla 18, resta il calcolo a
  mano. La scatola della testata però non cambia mai misura: a chiuderla
  sono solo traslazioni e opacità, e il nome scende esattamente quanto la
  testata sale, così resta fermo. Nemmeno il nome rimpicciolisce: il testo
  scalato il browser lo ridisegna a ogni fotogramma, e si vede sia come
  scatto sia come un filo di sfocatura. La prima versione accorciava davvero altezze, padding e corpo del
  testo, ed era corretta ma costava al browser 80 ricalcoli del
  posizionamento in 150 fotogrammi: 47 fotogrammi al secondo contro 60, a
  CPU rallentata sei volte. Ora sono zero. Le card passano sotto alla
  testata e un velo le sfoca sulla riga in cui lei termina, come
  l'intestazione di Apple Weather; tornando su ricompaiono allo stesso
  modo. Prima a farle sparire era una maschera sulla colonna, ma dentro
  quella colonna le card sfocano lo sfondo: la maschera cambia a ogni
  fotogramma mentre si scorre e a ogni cambio il browser rifà il conto di
  tutte quelle sfocature, e si vedeva sfarfallare. Il velo ha la stessa
  tinta delle card, così il contenuto si spegne nel suo colore e non nel
  cielo, che lì è più chiaro e lo faceva lampeggiare: la luminosità della
  riga che sta sparendo scende da 71 a 43 dove prima saliva a 76.
  È lo scorrimento di un'area
  dentro la pagina, ma a comandarlo è lo scorrimento della pagina, non un
  contenitore a parte: così la rotella funziona dovunque e non spunta
  nessuna seconda barra di scorrimento. Da 344 px si scende a 78: con la
  barra, 134 px su 812, il 16% di uno schermo da telefono
- il contrasto non viene da un velo steso su tutto, che spegneva il cielo:
  ogni cielo porta la sua tinta per le card, dietro alla testata c'è un
  alone ellittico, e la striscia in cima è velata perché il nome e la riga
  compressa poggiano sul cielo nudo — senza, sul sereno davano 2,96 e
  3,20, e con la velatura stanno a 10,72 e 7,04. Misurati sui pixel veri, sui
  dodici cieli e su ogni ruolo di testo — etichette delle card, dati,
  descrizioni, collegamenti della barra, nome e riga compressa — i valori
  stanno fra 4,93 e 17,69, contro i 4,5 richiesti. Il più basso è
  l'etichetta di una card sul cielo di neve
- footer con la fonte dei dati, in fondo alla pagina anche quando il
  contenuto non riempie lo schermo. È opaco e non di vetro come la barra
  in alto: su iPhone, scorrendo oltre la fine, il sistema dipinge una
  fascia che un colore solo ce l'ha per forza e non può inseguire un
  vetro che cambia col cielo sotto — si vedeva uno scalino azzurro. Ora
  quella fascia, il footer e la barra di Safari sono dello stesso colore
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
- la pagina iniziale mostra il meteo del posto dove sei. Se la posizione
  non c'è ricade su una schermata centrata - motivo, disegno, invito e le
  preferite come schede col solo nome
- le preferite si aggiungono e si tolgono da `/citta` e dalla stella nella
  pagina di una città, la barra in alto si aggiorna da sola e l'elenco resta
  salvato nel browser
- da 768 px anche `/citta` sta su due colonne: elenco a sinistra, pannello
  del dettaglio a destra, alto un numero intero di righe di card - cinque
  su una colonna, quattro su due - cosi' il suo fondo cade sempre su un
  bordo di card. Da 992 px la barra di aggiunta si ritira nella colonna
  sinistra e il pannello sale alla sua altezza

Approssimazioni note:

- il punto di rugiada viene dalle previsioni, non dal meteo di adesso:
  `/weather` non lo fornisce
- la visibilità è troncata a 10 km dall'API: tutto ciò che è più limpido
  arriva come 10000 esatto, quindi la card dice «10 km o più». Su quindici
  città provate, undici erano al tetto
- la probabilità di precipitazione è il `pop` del primo punto delle
  previsioni. I punti stanno su orari UTC fissi ogni tre ore, quindi quel
  punto dista da pochi minuti a tre ore: «nelle prossime tre» è vero in
  media, ma quando il punto è vicino la sua finestra è già in parte passata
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
- la posizione del browser richiede HTTPS o `localhost`, e il permesso di
  chi guarda: senza, la pagina iniziale resta quella di prima. Da computer
  la stima arriva dalla rete e dall'indirizzo IP e può sbagliare di
  chilometri, quindi il nome mostrato è la località più vicina, non per
  forza la tua
- il nome si verifica con la geocodifica prima di entrare nell'elenco, ma
  se quel controllo stesso fallisce — rete giù, API muta — la città entra
  lo stesso, perché in quel caso non si può dire che non esista. La card
  «non trovata» resta per questo, ed è l'unico modo in cui oggi si vede
- in barra in alto compare il nome così come l'hai scritto, mentre la card
  mostra quello che risponde l'API: scrivendo `Reykjavik` la voce in alto
  resta senza accento e la card dice `Reykjavík`
