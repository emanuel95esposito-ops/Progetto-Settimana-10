import CardDato from './CardDato.jsx';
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

const notaVisibilita = (metri) =>
	metri >= 10000 ? 'Aria tersa.' : 'Ridotta dalle condizioni in corso.';

const Dettagli = ({ attuale, previsioni, aria }) => {
	const prossimo = previsioni.list[0];
	// 'rain' c'e' solo se ha piovuto: senza il ?? avremmo 'undefined mm'
	const caduta = attuale.rain?.['1h'] ?? 0;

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
				valore={`${Math.round(attuale.visibility / 1000)} km`}
				nota={notaVisibilita(attuale.visibility)}
			/>

			<CardDato
				titolo='Precipitazioni'
				valore={`${caduta.toFixed(1).replace('.', ',')} mm`}
				nota={`Nell’ultima ora. Probabilità nelle prossime tre: ${Math.round(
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
