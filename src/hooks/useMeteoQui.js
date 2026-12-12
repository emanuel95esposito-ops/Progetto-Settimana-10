import { useEffect, useState } from 'react';
import { caricaMeteoQui } from '../data/api.js';

// gemello di useMeteo: stessa impalcatura, stesso annullamento. Cambia
// solo da dove parte, due coordinate invece di un nome
export const useMeteoQui = (lat, lon) => {
	const [dati, setDati] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errore, setErrore] = useState(null);

	useEffect(() => {
		// la posizione non e' ancora arrivata, o non arrivera' mai
		if (lat === undefined || lon === undefined) return;

		const controller = new AbortController();

		const chiedi = async () => {
			setIsLoading(true);
			setErrore(null);

			try {
				const risposta = await caricaMeteoQui(lat, lon, controller.signal);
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

		return () => controller.abort();
	}, [lat, lon]);

	return { dati, isLoading, errore };
};