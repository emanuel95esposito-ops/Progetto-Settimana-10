import { useCallback } from 'react';
import { caricaMeteo } from '../data/api.js';
import { useCaricamento } from './useCaricamento.js';

// il meteo di una citta' cercata per nome. Tutta l'impalcatura sta in
// useCaricamento: qui resta solo che cosa chiedere e quando ha senso
export const useMeteo = (citta) => {
	const chiamata = useCallback(
		(signal) => caricaMeteo(citta, signal),
		[citta],
	);

	// nessuna citta' nell'indirizzo: non si chiama la rete
	return useCaricamento(chiamata, { attivo: Boolean(citta) });
};
