// OpenWeather non manda una concentrazione da interpretare ma un indice
// gia' sintetizzato, da 1 a 5. Qui ogni gradino prende un nome italiano e
// un colore: la rampa parte dallo stesso verde delle barre della previsione
export const SCALA = [
	{ nome: 'Buona', colore: '#8ed479' },
	{ nome: 'Discreta', colore: '#cdd96c' },
	{ nome: 'Moderata', colore: '#f0c457' },
	{ nome: 'Scarsa', colore: '#ec8d57' },
	{ nome: 'Pessima', colore: '#e05c66' },
];

// l'indice va da 1 a 5, l'array da 0 a 4. Se l'API mandasse un valore
// fuori scala qui esce undefined, e la card non si disegna: meglio una
// card in meno che un giudizio inventato
export const livelloAria = (aqi) => SCALA[aqi - 1];

// microgrammi per metro cubo con una cifra decimale e la virgola, come
// i millimetri di pioggia. L'API ne manda due, ma il centesimo di
// microgrammo non lo sa leggere nessuno
export const microgrammi = (valore) => valore.toFixed(1).replace('.', ',');