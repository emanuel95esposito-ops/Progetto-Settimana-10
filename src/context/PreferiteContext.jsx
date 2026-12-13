import { createContext, useContext, useEffect, useState } from 'react';
import { leggiPreferite, salvaPreferite } from '../data/citta.js';

// il canale. Nasce vuoto: il valore vero lo mette il Provider qui sotto
const PreferiteContext = createContext(null);

export const PreferiteProvider = ({ children }) => {
	// leggiPreferite passata senza parentesi: React la chiama una volta
	// sola, al primo render. Scrivendo leggiPreferite() leggeremmo
	// localStorage a ogni render, per poi buttare via il risultato
	const [preferite, setPreferite] = useState(leggiPreferite);

	// ogni cambiamento dell'elenco finisce nel browser. Un effetto e non
	// una riga dentro aggiungi e rimuovi: cosi' il salvataggio e' scritto
	// una volta e non si puo' dimenticare in uno dei due
	useEffect(() => {
		salvaPreferite(preferite);
	}, [preferite]);

	const aggiungi = (nome) => {
		const pulito = nome.trim();
		if (!pulito) return;

		setPreferite((elenco) =>
			// gia' presente: si confronta ignorando maiuscole e minuscole,
			// altrimenti 'napoli' e 'Napoli' entrerebbero tutte e due
			elenco.some((voce) => voce.toLowerCase() === pulito.toLowerCase())
				? elenco
				: [...elenco, pulito],
		);
	};

	const rimuovi = (nome) => {
		// anche qui il confronto ignora maiuscole e minuscole: dalla pagina
		// del meteo arriva il nome dell'API ('Napoli'), mentre nell'elenco
		// puo' esserci quello scritto a mano ('napoli')
		setPreferite((elenco) =>
			elenco.filter((voce) => voce.toLowerCase() !== nome.toLowerCase()),
		);
	};

	return (
		<PreferiteContext.Provider value={{ preferite, aggiungi, rimuovi }}>
			{children}
		</PreferiteContext.Provider>
	);
};

// l'unico modo per leggere il canale: chi lo usa non deve sapere che
// dietro c'e' useContext, ne' quale contesto
export const usePreferite = () => {
	const valore = useContext(PreferiteContext);

	// capita se un componente finisce fuori dal Provider. Senza questo
	// controllo l'errore sarebbe 'cannot destructure property of null',
	// che non dice da nessuna parte qual e' il vero problema
	if (!valore) {
		throw new Error('usePreferite va usato dentro PreferiteProvider');
	}

	return valore;
};