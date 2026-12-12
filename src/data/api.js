import { urlAria, urlGeo, urlMeteo, urlPrevisioni } from './config.js';

// un solo punto in cui si parla con la rete: controlla la risposta e
// restituisce il JSON, cosi' le funzioni sotto non ripetono mai questi righi
const chiedi = async (indirizzo, signal) => {
	const risposta = await fetch(indirizzo, { signal });
	if (!risposta.ok) {
		throw new Error(`OpenWeather ha risposto ${risposta.status}`);
	}
	return risposta.json();
};

// tutto il meteo di una citta' in un colpo solo.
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

	// le tre chiamate non dipendono l'una dall'altra: Promise.all le fa
	// partire insieme invece di aspettare la prima per cominciare la seconda
	const [attuale, previsioni, aria] = await Promise.all([
		chiedi(urlMeteo(lat, lon), signal),
		chiedi(urlPrevisioni(lat, lon), signal),
		chiedi(urlAria(lat, lon), signal),
	]);

	return {
		trovata: true,
		// la geocodifica risponde col nome inglese ('Naples'): se c'e' la
		// versione italiana in local_names si preferisce quella
		luogo: { nome: nomiLocali?.it ?? name, paese: country },
		attuale,
		previsioni,
        aria,
	};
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