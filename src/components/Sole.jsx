import CardDato from './CardDato.jsx';
import { oraMinuti } from '../data/orario.js';

// l'arco e' una Bezier quadratica da (6,48) a (154,48) con il punto di
// controllo in (80,-6). Siccome il controllo sta esattamente a meta' in
// orizzontale, la x avanza in modo regolare e solo la y fa la curva:
// per questo bastano due conti invece della formula completa
const posizioneSole = (frazione) => ({
	x: 6 + 148 * frazione,
	y: 48 - 108 * frazione * (1 - frazione),
});

const Sole = ({ attuale }) => {
	const fuso = attuale.timezone;
	const { sunrise, sunset } = attuale.sys;
	const alba = oraMinuti(sunrise, fuso);
	const tramonto = oraMinuti(sunset, fuso);

	// quanta parte del giorno e' trascorsa: 0 all'alba, 1 al tramonto.
	// Prima dell'alba viene negativa, dopo il tramonto supera 1
	const frazione = (attuale.dt - sunrise) / (sunset - sunrise);
	const eGiorno = frazione >= 0 && frazione <= 1;
	const sole = posizioneSole(frazione);

	return (
		// in grande l'ora del posto, non uno dei due estremi: quelli stanno
		// nella nota. E' l'ora di dt, cioe' della rilevazione, la stessa da
		// cui si calcola il pallino: cosi' numero e disegno dicono sempre
		// lo stesso istante
		<CardDato
			titolo='Ora locale'
			valore={oraMinuti(attuale.dt, fuso)}
			nota={
				<span className='estremi-sole'>
					<span>
						Alba <strong>{alba}</strong>
					</span>
					<span>
						Tramonto <strong>{tramonto}</strong>
					</span>
				</span>
			}
		>
			{/* torna aria-hidden: le due ore sono testo vero nella nota, qui
			    dentro non c'e' piu' niente da leggere */}
			<svg className='arco' viewBox='0 0 160 60' aria-hidden='true'>
				<path
					d='M6 48 Q80 -6 154 48'
					fill='none'
					stroke='rgba(255,255,255,.35)'
					strokeWidth='2'
				/>
				<line
					x1='0'
					y1='48'
					x2='160'
					y2='48'
					stroke='rgba(255,255,255,.5)'
					strokeWidth='1'
				/>

				{eGiorno && <circle cx={sole.x} cy={sole.y} r='4' fill='#e8ddb8' />}
			</svg>
		</CardDato>
	);
};

export default Sole;
