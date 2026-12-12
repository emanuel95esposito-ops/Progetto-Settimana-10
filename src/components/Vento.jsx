import CardDato from './CardDato.jsx';
import { kmOrari, puntoCardinale } from '../data/vento.js';

const Vento = ({ attuale }) => {
	const gradi = attuale.wind.deg;

	return (
		<CardDato titolo='Vento' larga>
			<div className='vento-corpo'>
				<div className='tabella-vento'>
					<div>
						<span>Velocità</span>
						<strong>{kmOrari(attuale.wind.speed)} km/h</strong>
					</div>
					<div>
						<span>Direzione</span>
						<strong>
							{gradi}° {puntoCardinale(gradi)}
						</strong>
					</div>
					{attuale.wind.gust !== undefined && (
						<div>
							<span>Raffiche</span>
							<strong>{kmOrari(attuale.wind.gust)} km/h</strong>
						</div>
					)}
				</div>

				{/* la lancia indica dove VA il vento, mentre l'API dice da dove
				    viene: per questo si ruota di mezzo giro in meno */}
				<svg width='62' height='62' viewBox='0 0 80 80' aria-hidden='true'>
					<circle
						cx='40'
						cy='40'
						r='32'
						fill='none'
						stroke='rgba(255,255,255,.22)'
						strokeWidth='1.5'
					/>
					<g fill='rgba(255,255,255,.55)' fontSize='9' textAnchor='middle'>
						<text x='40' y='12'>
							N
						</text>
						<text x='40' y='74'>
							S
						</text>
						<text x='74' y='43'>
							E
						</text>
						<text x='7' y='43'>
							O
						</text>
					</g>
					<g transform={`rotate(${gradi - 180} 40 40)`}>
						<line
							x1='40'
							y1='16'
							x2='40'
							y2='64'
							stroke='#fff'
							strokeWidth='2.5'
							strokeLinecap='round'
						/>
						<circle cx='40' cy='16' r='4.5' fill='#fff' />
					</g>
				</svg>
			</div>
		</CardDato>
	);
};

export default Vento;
