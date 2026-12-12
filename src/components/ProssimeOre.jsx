import { Card } from 'react-bootstrap';
import { iconaMeteo } from '../data/icone.js';
import { oraLocale } from '../data/orario.js';

// la prima colonna e' 'Adesso' e viene da /weather; le altre sono i primi
// punti di /forecast, uno ogni tre ore
const ProssimeOre = ({ attuale, previsioni }) => {
	const fuso = previsioni.city.timezone;

	return (
		<Card>
			<Card.Body>
				<p className='titolo-card'>Prossime ore</p>

				<div className='ore'>
					<div className='ora'>
						<div className='q'>Adesso</div>
						{iconaMeteo(attuale.weather[0].icon)}
						<span className='pop' />
						<span className='t'>{Math.round(attuale.main.temp)}°</span>
					</div>

					{previsioni.list.slice(0, 7).map((punto) => (
						<div className='ora' key={punto.dt}>
							<div className='q'>{oraLocale(punto.dt, fuso)}</div>
							{iconaMeteo(punto.weather[0].icon)}
							<span className='pop'>
								{punto.pop >= 0.1 && `${Math.round(punto.pop * 100)}%`}
							</span>
							<span className='t'>{Math.round(punto.main.temp)}°</span>
						</div>
					))}
				</div>
			</Card.Body>
		</Card>
	);
};

export default ProssimeOre;
