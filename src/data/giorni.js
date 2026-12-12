// /forecast risponde con 40 punti da tre ore l'uno, in fila. Qui si
// raggruppano per data, cosi' si possono chiedere gli estremi veri di una
// giornata, che /weather da solo non sa dare
export const perGiorno = (previsioni, attuale) => {
	const giorni = new Map();

	for (const punto of previsioni.list) {
		// dt_txt e' '2026-12-12 15:00:00': i primi dieci caratteri sono la data
		const data = punto.dt_txt.slice(0, 10);

		if (!giorni.has(data)) {
			giorni.set(data, []);
		}
		giorni.get(data).push(punto);
	}

	const elenco = (
		[...giorni.entries()]
			// l'ultimo giorno del forecast e' troncato: con uno o due punti
			// minimo e massimo coincidono e la barra non dice niente
			.filter(
				([, punti], indice, tutti) =>
					indice < tutti.length - 1 || punti.length >= 4,
			)
			.map(([data, punti]) => ({
				data,
				min: Math.min(...punti.map((punto) => punto.main.temp_min)),
				max: Math.max(...punti.map((punto) => punto.main.temp_max)),
				// la probabilita' di pioggia del giorno e' la piu' alta fra le sue ore
				pioggia: Math.max(...punti.map((punto) => punto.pop)),
				// l'icona di meta' giornata racconta il giorno meglio di quella
				// delle tre di notte
				icona: punti[Math.floor(punti.length / 2)].weather[0].icon,
			}))
	);

	// il forecast parte dalla prossima fascia di tre ore, quindi la
	// rilevazione di adesso non sta in nessun gruppo. Senza di lei la
	// massima di oggi copre solo le ore che restano, e nel pomeriggio
	// puo' risultare piu' bassa della temperatura in corso: in testata
	// si leggerebbe 11 gradi e subito sotto MAX 10
	const dataDiAdesso = new Date(attuale.dt * 1000).toISOString().slice(0, 10);
	const oggi = elenco.find((giorno) => giorno.data === dataDiAdesso);

	// il confronto e' sulla data UTC e non sull'indice: a cavallo della
	// mezzanotte il primo gruppo del forecast puo' essere gia' domani
	if (oggi) {
		oggi.min = Math.min(oggi.min, attuale.main.temp);
		oggi.max = Math.max(oggi.max, attuale.main.temp);
	}

	return elenco;
};

// '2026-12-13' -> 'Sab'. Si parte da mezzogiorno e non da mezzanotte,
// altrimenti il fuso puo' spostare la data al giorno prima
export const nomeGiorno = (data) => {
	const quando = new Date(`${data}T12:00:00`);
	const nome = quando.toLocaleDateString('it-IT', { weekday: 'short' });

	return nome.charAt(0).toUpperCase() + nome.slice(1);
};

// nel blocco dei cinque giorni la prima riga porta 'Oggi' invece del nome;
// il grafico invece vuole il nome sempre, e chiama nomeGiorno direttamente
export const etichettaGiorno = (data, indice) =>
	indice === 0 ? 'Oggi' : nomeGiorno(data);
