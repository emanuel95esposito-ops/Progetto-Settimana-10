// i tempi dell'API sono secondi in orario universale. Per avere l'ora del
// posto si somma l'offset del suo fuso e poi si legge l'ora in UTC: cosi'
// il risultato non dipende dall'orologio di chi sta guardando
export const oraLocale = (dt, fuso) => {
	const quando = new Date((dt + fuso) * 1000);
	return String(quando.getUTCHours()).padStart(2, '0');
};

// come oraLocale ma con i minuti: serve per alba e tramonto, dove
// l'ora tonda non basta
export const oraMinuti = (dt, fuso) => {
	const quando = new Date((dt + fuso) * 1000);
	const ore = String(quando.getUTCHours()).padStart(2, '0');
	const minuti = String(quando.getUTCMinutes()).padStart(2, '0');
	return `${ore}:${minuti}`;
};