import { useCallback } from 'react';
import { caricaMeteoQui } from '../data/api.js';
import { useCaricamento } from './useCaricamento.js';

// gemello di useMeteo: cambia solo da dove parte, due coordinate invece
// di un nome
export const useMeteoQui = (lat, lon) => {
	const chiamata = useCallback(
		(signal) => caricaMeteoQui(lat, lon, signal),
		[lat, lon],
	);

	// finche' la posizione non arriva non c'e' niente da chiedere, ma la
	// pagina resta in caricamento: altrimenti fra la posizione e la
	// chiamata si vedrebbe un lampo di pagina vuota
	return useCaricamento(chiamata, {
		attivo: lat !== undefined && lon !== undefined,
		inizialeInCorso: true,
	});
};
