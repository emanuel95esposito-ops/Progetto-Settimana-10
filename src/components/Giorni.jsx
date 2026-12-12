import { Card } from 'react-bootstrap';
import { etichettaGiorno } from '../data/giorni.js';
import { iconaMeteo } from '../data/icone.js';

const Giorni = ({ giorni }) => {
	// i gradi arrotondati sono quelli che l'utente legge: se le posizioni
	// sulla pista usassero i decimali, tre giorni che mostrano tutti 2 gradi
	// finirebbero in tre punti diversi
	const tondi = giorni.map((giorno) => ({
		...giorno,
		min: Math.round(giorno.min),
		max: Math.round(giorno.max),
	}));

	// una sola scala per tutte le righe: e' questo che rende le barre
	// confrontabili fra loro, che e' tutto il senso del disegno
	const minScala = Math.min(...tondi.map((giorno) => giorno.min));
	const maxScala = Math.max(...tondi.map((giorno) => giorno.max));
	// se tutti i giorni avessero la stessa temperatura la divisione
	// sarebbe per zero: l'1 di scorta evita il NaN
	const ampiezza = maxScala - minScala || 1;

	const posizione = (gradi) => ((gradi - minScala) / ampiezza) * 100;

	return (
		<Card>
			<Card.Body>
				<p className='titolo-card'>Previsione a 5 giorni</p>

				<div className='giorni'>
					{tondi.map((giorno, indice) => (
						<div className='giorno-riga' key={giorno.data}>
							<div className='g'>{etichettaGiorno(giorno.data, indice)}</div>
							<div className='ic'>
								{iconaMeteo(giorno.icona, 24)}
								{giorno.pioggia >= 0.1 && (
									<span>{Math.round(giorno.pioggia * 100)}%</span>
								)}
							</div>
							<div className='min'>{giorno.min}°</div>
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
							<div className='max'>{giorno.max}°</div>
						</div>
					))}
				</div>

				{/* il div interno serve per stare nella colonna della pista e
				    insieme sparpagliare i tre numeri agli estremi */}
				<div className='scala-gradi'>
					<div>
						<span>{minScala}°</span>
						<span>{Math.round((minScala + maxScala) / 2)}°</span>
						<span>{maxScala}°</span>
					</div>
				</div>

				<div className='legenda-giorni'>
					<span>
						<i className='campione-barra' />
						Massima
					</span>
					<span>
						<i className='campione-segno' />
						Minima
					</span>
				</div>
			</Card.Body>
		</Card>
	);
};

export default Giorni;
