const BASE = 'https://api.openweathermap.org';

// la chiave arriva da .env: qui dentro non ci va mai il valore
const CHIAVE = import.meta.env.VITE_OPENWEATHER_KEY;

// un solo punto in cui si costruiscono gli indirizzi: la chiave e la
// codifica dei parametri stanno qui, non sparse nelle funzioni che chiamano
const url = (percorso, params) =>
	`${BASE}${percorso}?${new URLSearchParams({
		appid: CHIAVE,
		...params,
	})}`;

// nome della citta' -> coordinate. limit=1 prende la prima corrispondenza
export const urlGeo = (nome) => url('/geo/1.0/direct', { q: nome, limit: 1 });

// units=metric per i gradi Celsius, lang=it per la descrizione in italiano
export const urlMeteo = (lat, lon) =>
	url('/data/2.5/weather', { lat, lon, units: 'metric', lang: 'it' });

export const urlPrevisioni = (lat, lon) =>
	url('/data/2.5/forecast', { lat, lon, units: 'metric', lang: 'it' });

// la qualità dell'aria. Niente units né lang: risponde solo con numeri,
// non c'è nessun testo da tradurre e nessuna unità da scegliere
export const urlAria = (lat, lon) =>
	url('/data/2.5/air_pollution', { lat, lon });

// coordinate -> nome del posto. E' l'inverso di urlGeo e risponde con la
// stessa forma, un elenco: con limit=1 al massimo un elemento
export const urlReverse = (lat, lon) =>
	url('/geo/1.0/reverse', { lat, lon, limit: 1 });
