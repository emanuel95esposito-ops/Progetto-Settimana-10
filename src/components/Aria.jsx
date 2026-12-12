import CardDato from './CardDato.jsx';
import { SCALA, livelloAria, microgrammi } from '../data/aria.js';

// la scala si disegna da Pessima a Buona, al contrario dell'indice.
// La copia con lo spread non e' un vezzo: reverse() rovescia l'array in
// posto, e senza copia rovescerebbe SCALA per chiunque la importi
const ROVESCIA = [...SCALA].reverse();

const Aria = ({ aria }) => {
	const rilevazione = aria.list[0];
	const indice = rilevazione?.main.aqi;
	const livello = indice && livelloAria(indice);

	// indice fuori scala: non c'e' un gradino per lui, e un giudizio
	// inventato sarebbe peggio di una card in meno
	if (!livello) return null;

	const { pm2_5: fini, pm10: grosse } = rilevazione.components;

	return (
		<CardDato
			titolo='Qualità dell’aria'
			valore={livello.nome}
			larga
			nota={
				<span className='polveri'>
					<span>
						PM2,5 <strong>{microgrammi(fini)} µg/m³</strong>
					</span>
					<span>
						PM10 <strong>{microgrammi(grosse)} µg/m³</strong>
					</span>
				</span>
			}
		>
			{/* il giudizio e' gia' scritto in parole qui sopra: la scala lo
			    ripete solo per gli occhi, e non va letta una seconda volta
			    da chi usa un lettore di schermo */}
			<div className='pista-aria' aria-hidden='true'>
				{ROVESCIA.map((gradino, posto) => (
					<i
						key={gradino.nome}
						className={
							posto === SCALA.length - indice ? 'gradino acceso' : 'gradino'
						}
						style={{ background: gradino.colore }}
					/>
				))}
			</div>

			<div className='estremi-aria' aria-hidden='true'>
				<span>{SCALA[SCALA.length - 1].nome}</span>
				<span>{SCALA[0].nome}</span>
			</div>
		</CardDato>
	);
};

export default Aria;
