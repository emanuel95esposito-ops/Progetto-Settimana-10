// OpenWeather dà un codice numerico in weather[0].id. Le centinaia dicono
// la famiglia: 2xx temporale, 3xx pioggerella, 5xx pioggia, 6xx neve,
// 7xx foschia, 800 sereno, 801-804 nuvole. Qui si riducono a sei sfondi
export const famigliaCielo = (attuale) => {
	const id = attuale.weather[0].id;

	if (id >= 200 && id < 300) return 'temporale';
	if (id >= 300 && id < 600) return 'pioggia';
	if (id >= 600 && id < 700) return 'neve';
	if (id >= 700 && id < 800) return 'nebbia';
	if (id === 800) return 'sereno';
	return 'nuvoloso';
};

// l'ultima lettera di weather[0].icon e' 'd' o 'n': e' l'API a dirci se in
// quel posto e' giorno o notte, e tiene gia' conto del fuso orario
export const eNotte = (attuale) => attuale.weather[0].icon.endsWith('n');
// 801-804 non sono la stessa cosa: 801 e' un cielo quasi sereno con due
// nuvole, 804 e' una coltre. La famiglia li unisce tutti in 'nuvoloso'
// per il colore di fondo, ma i banchi che derivano possono essere di piu'
// o di meno. L'idea viene da un clone di Apple Weather in SwiftUI, che
// tiene quattro sfondi distinti per questi quattro codici
export const bandeNuvole = (attuale) => {
	const id = attuale.weather[0].id;

	if (id === 800) return 0;
	if (id === 801) return 1;
	if (id === 802) return 2;
	if (id >= 700 && id < 800) return 0; // con la foschia non si vedrebbero
	return 3;
};
