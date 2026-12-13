// le quattro della traccia restano il punto di partenza: sono quello che
// trova chi apre l'app per la prima volta, non piu' un elenco fisso
export const PREFERITE_INIZIALI = ['Napoli', 'Perth', 'Bangkok', 'Denpasar'];

// il nome con cui l'elenco sta nel browser. Prefissato, perche' lo spazio
// di localStorage e' condiviso da tutto cio' che gira su questo indirizzo
const CHIAVE = 'meteo-preferite';

// localStorage conserva solo testo, quindi l'elenco passa per JSON.
// Il try non e' pigrizia: la lettura puo' fallire in due modi diversi,
// il browser che nega lo spazio e un contenuto non piu' leggibile
export const leggiPreferite = () => {
	try {
		const salvate = JSON.parse(localStorage.getItem(CHIAVE));
		// la prima volta non c'e' niente, e JSON.parse(null) da' null.
		// Il controllo copre anche il caso di un valore salvato a mano
		// che non sia un elenco
		return Array.isArray(salvate) ? salvate : PREFERITE_INIZIALI;
	} catch {
		return PREFERITE_INIZIALI;
	}
};

export const salvaPreferite = (elenco) => {
	try {
		localStorage.setItem(CHIAVE, JSON.stringify(elenco));
	} catch {
		// spazio negato, succede in navigazione privata su qualche browser:
		// l'app continua a funzionare, si perde solo la memoria fra una
		// visita e l'altra
	}
};
