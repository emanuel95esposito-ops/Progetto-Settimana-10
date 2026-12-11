import { useEffect, useState } from 'react';
import { caricaMeteo } from '../data/api.js';

// stessa impalcatura di useDati della Settimana 9: tre stati, un effetto,
// un AbortController. Qui la funzione da chiamare e' una sola, quindi
// l'hook e' specifico per il meteo e prende solo il nome della citta'
export const useMeteo = (citta) => {
	const [dati, setDati] = useState(null);
	const [isLoading, setIsLoading] = useState(Boolean(citta));
	const [errore, setErrore] = useState(null);

	useEffect(() => {
        // nessuna citta' nell'indirizzo: non si chiama la rete. Non serve
		// spegnere isLoading qui, perche' era gia' partito spento
		if (!citta) return;

		const controller = new AbortController();

		const chiedi = async () => {
			setIsLoading(true);
			setErrore(null);

			try {
				const risposta = await caricaMeteo(citta, controller.signal);
				if (!controller.signal.aborted) {
					setDati(risposta);
				}
			} catch (err) {
				if (err.name !== 'AbortError' && !controller.signal.aborted) {
					setErrore(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		chiedi();

		// cambi citta' mentre la vecchia sta ancora caricando: questa riga
		// annulla la richiesta vecchia, cosi' non arriva dopo e sovrascrive
		return () => controller.abort();
	}, [citta]);

	return { dati, isLoading, errore };
};