import { useEffect, useState } from 'react';

// L'impalcatura che useMeteo, useMeteoQui e useMeteoElenco avevano
// ciascuno per conto suo, scritta tre volte identica: tre stati, un
// AbortController, lo stesso try/catch/finally con gli stessi controlli
// su signal.aborted. Qui sta una volta sola.
//
// 'chiamata' riceve il signal e restituisce i dati. DEVE essere stabile
// fra un render e l'altro, cioe' avvolta in useCallback da chi la passa:
// se cambiasse a ogni render, l'effetto ripartirebbe ogni volta e la
// pagina chiamerebbe la rete all'infinito. I tre hook qui sotto se ne
// occupano loro, cosi' le pagine non devono saperne niente.
//
// 'attivo' a falso vuol dire che non c'e' ancora niente da chiedere:
// nessuna citta' nell'indirizzo, o la posizione non ancora arrivata.
// 'inizialeInCorso' serve a chi aspetta qualcos'altro prima di poter
// partire e non vuole un lampo di pagina vuota nel frattempo
export const useCaricamento = (
	chiamata,
	{ attivo = true, iniziale = null, inizialeInCorso = attivo } = {},
) => {
	const [dati, setDati] = useState(iniziale);
	const [isLoading, setIsLoading] = useState(inizialeInCorso);
	const [errore, setErrore] = useState(null);

	useEffect(() => {
		if (!attivo) return;

		const controller = new AbortController();

		const chiedi = async () => {
			setIsLoading(true);
			setErrore(null);

			try {
				const risposta = await chiamata(controller.signal);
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
	}, [chiamata, attivo]);

	return { dati, isLoading, errore };
};
