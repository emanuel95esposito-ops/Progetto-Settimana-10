import { useCallback } from 'react';
import { caricaElenco } from '../data/api.js';
import { useCaricamento } from './useCaricamento.js';

// carica il meteo in sintesi di un elenco di nomi. Non sa da dove venga
// l'elenco: glielo passa chi lo usa, e riparte quando quello cambia
export const useMeteoElenco = (nomi) => {
	const chiamata = useCallback((signal) => caricaElenco(nomi, signal), [nomi]);

	// 'citta' invece di 'dati' perche' e' il nome con cui la pagina la
	// legge, e parte da un elenco vuoto invece che da niente
	const { dati, isLoading, errore } = useCaricamento(chiamata, {
		iniziale: [],
	});

	return { citta: dati, isLoading, errore };
};
