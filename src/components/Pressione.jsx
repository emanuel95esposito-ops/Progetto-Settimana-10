import CardDato from './CardDato.jsx';

// l'arco e' un cerchio di raggio 38 centrato in (80,60), aperto in basso:
// parte a 135 gradi, gira per 270 e finisce a 405. La sua lunghezza e'
// 2 * PI * 38 * 270 / 360 = 179,07, e serve per il tratteggio
const RAGGIO = 38;
const CENTRO_X = 80;
const CENTRO_Y = 60;
const LUNGHEZZA = 179.07;

// la scala copre le pressioni che si misurano davvero al livello del mare
const MINIMA = 950;
const INTERVALLO = 100;

const notaPressione = (hPa) => {
	const scarto = hPa - 1013;
	if (scarto === 0) return 'Esattamente nella media.';
	return scarto > 0
		? `${scarto} hPa sopra la media.`
		: `${-scarto} hPa sotto la media.`;
};

const Pressione = ({ attuale }) => {
	const hPa = attuale.main.pressure;

	// Math.min e Math.max tengono la frazione fra 0 e 1: fuori scala il
	// riempimento diventerebbe negativo e il pallino uscirebbe dall'arco
	const frazione = Math.min(1, Math.max(0, (hPa - MINIMA) / INTERVALLO));

	const angolo = ((135 + 270 * frazione) * Math.PI) / 180;
	const pallinoX = CENTRO_X + RAGGIO * Math.cos(angolo);
	const pallinoY = CENTRO_Y + RAGGIO * Math.sin(angolo);

	return (
		<CardDato titolo='Pressione' nota={notaPressione(hPa)}>
			<svg className='arco' viewBox='28 12 104 100' role='img'>
				<title>{`Pressione ${hPa} hPa`}</title>

				{/* l'arco intero, spento: fa da binario */}
				<path
					d='M53.1 86.9 A38 38 0 1 1 106.9 86.9'
					fill='none'
					stroke='rgba(255,255,255,.2)'
					strokeWidth='6'
					strokeLinecap='round'
				/>

				{/* lo stesso arco acceso, tagliato con il tratteggio: il primo
				    numero e' quanto se ne vede, il secondo il buco che segue */}
				<path
					d='M53.1 86.9 A38 38 0 1 1 106.9 86.9'
					fill='none'
					stroke='#fff'
					strokeWidth='6'
					strokeLinecap='round'
					strokeDasharray={`${LUNGHEZZA * frazione} ${LUNGHEZZA}`}
				/>

				<circle cx={pallinoX} cy={pallinoY} r='4.5' fill='#fff' />

				<text x='80' y='62' textAnchor='middle' fill='#fff' fontSize='26' fontWeight='300'>
					{hPa}
				</text>
				<text x='80' y='80' textAnchor='middle' fill='rgba(255,255,255,.6)' fontSize='12'>
					hPa
				</text>
				<text x='40' y='100' fill='rgba(255,255,255,.4)' fontSize='10'>
					{MINIMA}
				</text>
				<text x='120' y='100' textAnchor='end' fill='rgba(255,255,255,.4)' fontSize='10'>
					{MINIMA + INTERVALLO}
				</text>
			</svg>
		</CardDato>
	);
};

export default Pressione;