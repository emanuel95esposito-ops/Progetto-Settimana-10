import { useEffect, useState } from 'react';

// la posizione non arriva con una promessa ma con due richiami, uno per
// la riuscita e uno per il fallimento: per questo serve un hook con il
// suo stato, come per le chiamate di rete
export const usePosizione = () => {
	const [posizione, setPosizione] = useState(null);
	// il browser sa gia' al primo render se la geolocalizzazione c'e':
	// gli stati partono dal valore giusto invece di essere corretti da un
	// effetto, che costerebbe un render in piu' per niente
	const [isLoading, setIsLoading] = useState(Boolean(navigator.geolocation));
	const [senzaPosizione, setSenzaPosizione] = useState(!navigator.geolocation);

	useEffect(() => {
		if (!navigator.geolocation) return;

		// getCurrentPosition non si puo' annullare, non c'e' un AbortController
		// per lui: questa variabile fa da interruttore, e impedisce di
		// scrivere nello stato di un componente ormai smontato
		let vivo = true;

		navigator.geolocation.getCurrentPosition(
			(rilevata) => {
				if (!vivo) return;
				setPosizione({
					lat: rilevata.coords.latitude,
					lon: rilevata.coords.longitude,
				});
				setIsLoading(false);
			},
			() => {
				if (!vivo) return;
				setSenzaPosizione(true);
				setIsLoading(false);
			},
			// senza timeout, se l'utente non risponde alla finestrella la
			// pagina resta a caricare per sempre
			{ timeout: 10000 },
		);

		return () => {
			vivo = false;
		};
	}, []);

	return { posizione, isLoading, senzaPosizione };
};
