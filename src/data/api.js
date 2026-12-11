import { urlGeo, urlMeteo, urlPrevisioni } from './config.js';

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
// Tre chiamate: prima le coordinate, poi, in parallelo, adesso e previsioni
export const caricaMeteo = async (nome, signal) => {
	const luoghi = await chiedi(urlGeo(nome), signal);

	// array vuoto: la richiesta e' andata bene, la citta' non esiste.
	// Non e' un errore di rete, e' il caso dell'alert 'citta' non trovata'
	if (luoghi.length === 0) {
		return { trovata: false };
	}

	const { lat, lon, name, country, local_names: nomiLocali } = luoghi[0];

	// le due chiamate non dipendono l'una dall'altra: Promise.all le fa
	// partire insieme invece di aspettare la prima per cominciare la seconda
	const [attuale, previsioni] = await Promise.all([
		chiedi(urlMeteo(lat, lon), signal),
		chiedi(urlPrevisioni(lat, lon), signal),
	]);

	return {
		trovata: true,
		// la geocodifica risponde col nome inglese ('Naples'): se c'e' la
		// versione italiana in local_names si preferisce quella
		luogo: { nome: nomiLocali?.it ?? name, paese: country },
		attuale,
		previsioni,
	};
};