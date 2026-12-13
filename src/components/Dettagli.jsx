import CardDato from './CardDato.jsx';
import { visibilita } from '../data/visibilita.js';
import Vento from './Vento.jsx';
import Sole from './Sole.jsx';
import Pressione from './Pressione.jsx';
import Aria from './Aria.jsx';

// le note stanno fuori dal componente: non dipendono da React e cosi'
// non vengono ricreate a ogni render
const notaPercepita = (attuale) => {
	const scarto =
		Math.round(attuale.main.feels_like) - Math.round(attuale.main.temp);

	if (scarto === 0) return 'Uguale alla temperatura reale.';
	return scarto < 0 ? 'Più bassa per il vento.' : 'Più alta per l’umidità.';
};


// 'rain' e 'snow' compaiono solo se e' caduto qualcosa, e portano '1h' o
// '3h' a seconda di quello che la stazione ha mandato. La card si chiama
// Precipitazioni, quindi la neve va contata insieme alla pioggia: a
// Reykjavik sotto la neve l'API manda solo 'snow', e leggendo il solo
// 'rain' la card diceva 0,0 mm mentre annunciava il 97% di probabilita'
const precipitazione = (attuale) => {
	const ceLa = (finestra) =>
		attuale.rain?.[finestra] !== undefined ||
		attuale.snow?.[finestra] !== undefined;

	const somma = (finestra) =>
		(attuale.rain?.[finestra] ?? 0) + (attuale.snow?.[finestra] ?? 0);

	// si preferisce l'ultima ora; le tre ore solo quando sono l'unica cosa
	// che arriva, e allora lo dice anche la nota
	if (!ceLa('1h') && ceLa('3h')) {
		return { mm: somma('3h'), quando: 'Nelle ultime tre ore' };
	}

	return { mm: somma('1h'), quando: 'Nell’ultima ora' };
};

const Dettagli = ({ attuale, previsioni, aria }) => {
	const prossimo = previsioni.list[0];
	const caduta = precipitazione(attuale);
	const vista = visibilita(attuale.visibility);

	return (
		<div className='griglia-dati'>
			<CardDato
				titolo='Temp. percepita'
				valore={`${Math.round(attuale.main.feels_like)}°`}
				nota={notaPercepita(attuale)}
			/>

			<CardDato
				titolo='Umidità'
				valore={`${attuale.main.humidity}%`}
				nota={`Punto di rugiada: ${Math.round(prossimo.main.dew_point)}°.`}
			/>

			<CardDato
				titolo='Visibilità'
				valore={vista.valore}
				nota={vista.nota}
			/>

			<CardDato
				titolo='Precipitazioni'
				valore={`${caduta.mm.toFixed(1).replace('.', ',')} mm`}
				nota={`${caduta.quando}. Probabilità nelle prossime tre: ${Math.round(
					prossimo.pop * 100,
				)}%.`}
			/>

			<Vento attuale={attuale} />

			<Sole attuale={attuale} />

			<Pressione attuale={attuale} />

			<Aria aria={aria} />
		</div>
	);
};

export default Dettagli;
