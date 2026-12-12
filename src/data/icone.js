import { createElement } from 'react';
import {
	WiCloud,
	WiCloudy,
	WiDayCloudy,
	WiDayRain,
	WiDaySunny,
	WiFog,
	WiNightAltCloudy,
	WiNightAltRain,
	WiNightClear,
	WiShowers,
	WiSnow,
	WiThunderstorm,
} from 'react-icons/wi';

// weather[0].icon e' un codice tipo '01d' o '10n': due cifre per la
// condizione, una lettera per giorno o notte. Qui ognuno diventa un'icona
const ICONE = {
	'01d': WiDaySunny,
	'01n': WiNightClear,
	'02d': WiDayCloudy,
	'02n': WiNightAltCloudy,
	'03d': WiCloud,
	'03n': WiCloud,
	'04d': WiCloudy,
	'04n': WiCloudy,
	'09d': WiShowers,
	'09n': WiShowers,
	'10d': WiDayRain,
	'10n': WiNightAltRain,
	'11d': WiThunderstorm,
	'11n': WiThunderstorm,
	'13d': WiSnow,
	'13n': WiSnow,
	'50d': WiFog,
	'50n': WiFog,
};

// restituisce l'icona gia' pronta da mettere nel JSX, non il componente:
// cosi' chi la usa non deve assegnarla a una variabile maiuscola
export const iconaMeteo = (codice, size = 34) =>
	createElement(ICONE[codice] ?? WiCloud, { size });