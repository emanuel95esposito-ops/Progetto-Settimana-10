// l'API tronca la visibilita' a 10 km: tutto cio' che e' piu' limpido
// arriva come 10000 esatto, ed e' di gran lunga il caso piu' frequente -
// su quindici citta' provate, undici erano al tetto. Sotto il tetto il
// decimo conta, perche' i 1600 m di Delhi nella foschia non sono 2 km,
// mentre sopra non c'e' piu' niente da distinguere.
// Il campo puo' anche mancare: senza il controllo si leggerebbe 'NaN km'
export const visibilita = (metri) => {
	if (typeof metri !== 'number') {
		return { valore: 'n.d.', nota: 'Non riportata per questa località.' };
	}

	if (metri >= 10000) {
		return { valore: '10 km', nota: 'Aria tersa: 10 km o più.' };
	}

	return {
		valore: `${(metri / 1000).toFixed(1).replace('.', ',')} km`,
		nota: 'Ridotta dalle condizioni in corso.',
	};
};
