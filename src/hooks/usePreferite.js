import { useEffect, useState } from 'react';
import { caricaElenco } from '../data/api.js';
import { PREFERITE } from '../data/citta.js';

// stessa impalcatura di useMeteo, ma senza parametro: l'elenco e' fisso,
// quindi l'effetto gira una volta sola, all'apertura della pagina
export const usePreferite = () => {
	const [citta, setCitta] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errore, setErrore] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const chiedi = async () => {
			try {
				const elenco = await caricaElenco(PREFERITE, controller.signal);
				if (!controller.signal.aborted) {
					setCitta(elenco);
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

		return () => controller.abort();
	}, []);

	return { citta, isLoading, errore };
};