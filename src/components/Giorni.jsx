import { Card } from 'react-bootstrap';
import { etichettaGiorno } from '../data/giorni.js';
import { iconaMeteo } from '../data/icone.js';

const Giorni = ({ giorni }) => {
	// una sola scala per tutte le righe: e' questo che rende le barre
	// confrontabili fra loro, che e' tutto il senso del disegno
	const minScala = Math.min(...giorni.map((giorno) => giorno.min));
	const maxScala = Math.max(...giorni.map((giorno) => giorno.max));
	// se tutti i giorni avessero la stessa temperatura la divisione
	// sarebbe per zero: l'1 di scorta evita il NaN
	const ampiezza = maxScala - minScala || 1;

	const posizione = (gradi) => ((gradi - minScala) / ampiezza) * 100;

	return (
		<Card>
			<Card.Body>
				<p className='titolo-card'>Previsione a 5 giorni</p>

				<div className='giorni'>
					{giorni.map((giorno, indice) => (
						<div className='giorno-riga' key={giorno.data}>
							<div className='g'>{etichettaGiorno(giorno.data, indice)}</div>
							<div className='ic'>
								{iconaMeteo(giorno.icona, 24)}
								{giorno.pioggia >= 0.1 && (
									<span>{Math.round(giorno.pioggia * 100)}%</span>
								)}
							</div>
							<div className='min'>{Math.round(giorno.min)}°</div>
							<div className='pista'>
								<i
									className='fino-max'
									style={{ width: `${posizione(giorno.max)}%` }}
								/>
								<i
									className='segno-min'
									style={{ left: `${posizione(giorno.min)}%` }}
								/>
							</div>
							<div className='max'>{Math.round(giorno.max)}°</div>
						</div>
					))}
				</div>

				<div className='scala-gradi'>
					<span>{Math.round(minScala)}°</span>
					<span>{Math.round((minScala + maxScala) / 2)}°</span>
					<span>{Math.round(maxScala)}°</span>
				</div>
			</Card.Body>
		</Card>
	);
};

export default Giorni;
