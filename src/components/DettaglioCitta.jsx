import { Card } from 'react-bootstrap';
import { Link } from 'react-router';
import { iconaMeteo } from '../data/icone.js';
import { oraMinuti } from '../data/orario.js';
import { kmOrari, puntoCardinale } from '../data/vento.js';
import { visibilita } from '../data/visibilita.js';

// il pannello a destra di /citta. Non chiede niente alla rete: sono gli
// stessi dati che /weather ha gia' mandato per l'elenco e che nella card
// non ci stavano.
// Previsioni, grafico e qualita' dell'aria non ci sono perche' vengono da
// altre due chiamate, che per l'elenco non si fanno apposta: per quelle
// c'e' il collegamento in fondo
const DettaglioCitta = ({ voce }) => {
	const { luogo, attuale } = voce;
	const fuso = attuale.timezone;

	// un elenco di coppie invece di otto blocchi uguali scritti a mano:
	// la riga si disegna una volta sola, e aggiungerne una e' una riga qui
	const righe = [
		['Percepita', `${Math.round(attuale.main.feels_like)}°`],
		['Umidità', `${attuale.main.humidity}%`],
		[
			'Vento',
			`${kmOrari(attuale.wind.speed)} km/h ${puntoCardinale(attuale.wind.deg)}`,
		],
		['Pressione', `${attuale.main.pressure} hPa`],
		['Visibilità', visibilita(attuale.visibility).valore],
		['Nuvolosità', `${attuale.clouds.all}%`],
		['Alba', oraMinuti(attuale.sys.sunrise, fuso)],
		['Tramonto', oraMinuti(attuale.sys.sunset, fuso)],
	];

	return (
		<Card>
			<Card.Body>
				<p className='titolo-card'>Dettaglio</p>

				<div className='testa-dettaglio'>
					<div>
						<p className='nome-dettaglio'>{luogo.nome}</p>
						<p className='cond-dettaglio text-capitalize'>
							{attuale.weather[0].description}
						</p>
					</div>
					<div className='d-flex align-items-center gap-2'>
						{iconaMeteo(attuale.weather[0].icon, 30)}
						<span className='gradi-dettaglio'>
							{Math.round(attuale.main.temp)}°
						</span>
					</div>
				</div>

				{/* dl, dt e dd: sono coppie etichetta-valore, ed e' l'elemento
				    che l'HTML ha per questo. Un lettore di schermo legge le due
				    cose come legate invece che come due testi di fila */}
				<dl className='righe-dettaglio'>
					{righe.map(([etichetta, valore]) => (
						<div key={etichetta}>
							<dt>{etichetta}</dt>
							<dd>{valore}</dd>
						</div>
					))}
				</dl>

				<Link to={`/meteo/${voce.cercata.toLowerCase()}`} className='vai-meteo'>
					Previsioni e qualità dell’aria →
				</Link>
			</Card.Body>
		</Card>
	);
};

export default DettaglioCitta;
