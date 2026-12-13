import {
	urlAria,
	urlGeo,
	urlMeteo,
	urlPrevisioni,
	urlReverse,
} from './config.js';

// un solo punto in cui si parla con la rete: controlla la risposta e
// restituisce il JSON, cosi' le funzioni sotto non ripetono mai questi righi
const chiedi = async (indirizzo, signal) => {
	const risposta = await fetch(indirizzo, { signal });
	if (!risposta.ok) {
		throw new Error(`OpenWeather ha risposto ${risposta.status}`);
	}
	return risposta.json();
};

// la parte comune alle due porte d'ingresso: una volta note le coordinate
// e il nome del posto, il caricamento e' identico. Sta qui per non averlo
// scritto due volte, dove le due copie col tempo divergono
const caricaDalleCoordinate = async (lat, lon, luogo, signal) => {
	// le tre chiamate non dipendono l'una dall'altra: Promise.all le fa
	// partire insieme invece di aspettare la prima per cominciare la seconda
	const [attuale, previsioni, aria] = await Promise.all([
		chiedi(urlMeteo(lat, lon), signal),
		chiedi(urlPrevisioni(lat, lon), signal),
		chiedi(urlAria(lat, lon), signal),
	]);

	return { trovata: true, luogo, attuale, previsioni, aria };
};

// tutto il meteo di una citta' cercata per nome.
// Quattro chiamate: prima le coordinate, poi in parallelo adesso,
// previsioni e aria
export const caricaMeteo = async (nome, signal) => {
	const luoghi = await chiedi(urlGeo(nome), signal);

	// array vuoto: la richiesta e' andata bene, la citta' non esiste.
	// Non e' un errore di rete, e' il caso dell'alert 'citta' non trovata'
	if (luoghi.length === 0) {
		return { trovata: false };
	}

	const { lat, lon, name, country, local_names: nomiLocali } = luoghi[0];

	// la geocodifica risponde col nome inglese ('Naples'): se c'e' la
	// versione italiana in local_names si preferisce quella
	return caricaDalleCoordinate(
		lat,
		lon,
		{ nome: nomiLocali?.it ?? name, paese: country },
		signal,
	);
};

// lo stesso, ma partendo dalle coordinate che da' il browser. Il nome del
// posto si chiede alla geocodifica inversa; il meteo invece usa le
// coordinate vere, non il centro del comune che e' venuto fuori
export const caricaMeteoQui = async (lat, lon, signal) => {
	const luoghi = await chiedi(urlReverse(lat, lon), signal);

	// in mezzo al mare o ai poli la geocodifica inversa non trova niente
	if (luoghi.length === 0) {
		return { trovata: false };
	}

	const { name, country, local_names: nomiLocali } = luoghi[0];

	return caricaDalleCoordinate(
		lat,
		lon,
		{ nome: nomiLocali?.it ?? name, paese: country },
		signal,
	);
};

// solo la geocodifica, senza il meteo: serve a sapere se una citta' esiste
// prima di metterla nell'elenco. Senza questo controllo un errore di
// battitura resterebbe salvato nel browser, e ogni apertura dell'app
// ripagherebbe questa stessa chiamata per riscoprire che non esiste
export const esisteCitta = async (nome, signal) => {
	const luoghi = await chiedi(urlGeo(nome), signal);
	return luoghi.length > 0;
};

// per l'elenco serve poco: nome, icona e temperatura. Le previsioni qui
// non si chiedono, sarebbero una chiamata sprecata per ogni citta'
export const caricaSintesi = async (nome, signal) => {
	const luoghi = await chiedi(urlGeo(nome), signal);

	if (luoghi.length === 0) {
		return { trovata: false, cercata: nome };
	}

	const { lat, lon, name, country, local_names: nomiLocali } = luoghi[0];
	const attuale = await chiedi(urlMeteo(lat, lon), signal);

	return {
		trovata: true,
		cercata: nome,
		luogo: { nome: nomiLocali?.it ?? name, paese: country },
		attuale,
	};
};

// le citta' non dipendono l'una dall'altra: partono tutte insieme invece
// che in fila, cosi' l'attesa e' quella della piu' lenta, non la somma
export const caricaElenco = (nomi, signal) =>
	Promise.all(nomi.map((nome) => caricaSintesi(nome, signal)));
