import { Card } from 'react-bootstrap';
import {
	Area,
	AreaChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';
import { nomeGiorno } from '../data/giorni.js';
import { oraLocale } from '../data/orario.js';

const Andamento = ({ previsioni }) => {
	const fuso = previsioni.city.timezone;

	// i quaranta punti di /forecast, uno ogni tre ore: cinque giorni pieni.
	// Le prossime ore si fermano a ventuno e il blocco dei giorni tiene solo
	// gli estremi, quindi la curva e' l'unico posto dove si vede la tendenza
	const punti = previsioni.list.map((punto) => ({
		gradi: Math.round(punto.main.temp),
		// la data UTC, la stessa base del blocco dei cinque giorni: cosi' le
		// due etichette dello stesso giorno non si contraddicono
		giorno: nomeGiorno(punto.dt_txt.slice(0, 10)),
		ora: oraLocale(punto.dt, fuso),
	}));

	// gli estremi servono alla descrizione dell'SVG: chi usa un lettore di
	// schermo non vede la curva, e l'intervallo e' l'informazione utile
	const gradi = punti.map((punto) => punto.gradi);

	// la scala si ferma sui multipli di cinque. Lasciando a Recharts gli
	// estremi esatti dei dati, quelli diventano per forza la prima e
	// l'ultima tacca e le altre cadono a distanze diverse: veniva
	// -1, 4, 9, 16, cioe' due passi da cinque e uno da sette
	const basso = Math.floor((Math.min(...gradi) - 1) / 5) * 5;
	const alto = Math.ceil((Math.max(...gradi) + 1) / 5) * 5;
	const tacche = [];

	for (let grado = basso; grado <= alto; grado += 5) {
		tacche.push(grado);
	}

	return (
		<Card className='card-andamento'>
			<Card.Body>
				<p className='titolo-card'>Andamento della temperatura</p>

				<div className='grafico'>
					<ResponsiveContainer width='100%' height='100%'>
						<AreaChart
							data={punti}
							margin={{ top: 6, right: 8, bottom: 0, left: 0 }}
							title='Temperatura prevista nei prossimi cinque giorni'
							desc={`Dai ${Math.min(...gradi)}° ai ${Math.max(...gradi)}°, un punto ogni tre ore`}
						>
							{/* il gradiente si dichiara una volta e si cita per nome
							    nel fill dell'area: e' il modo dell'SVG */}
							<defs>
								<linearGradient id='sfumaturaCurva' x1='0' y1='0' x2='0' y2='1'>
									<stop offset='0%' stopColor='#8ed479' stopOpacity='0.55' />
									<stop offset='100%' stopColor='#3fa3e8' stopOpacity='0.08' />
								</linearGradient>
							</defs>

							{/* solo le righe orizzontali: le verticali su quaranta punti
							    diventano un reticolo illeggibile */}
							<CartesianGrid
								stroke='rgba(255, 255, 255, 0.12)'
								vertical={false}
							/>

							<XAxis
								dataKey='giorno'
								interval={7}
								tick={{ fill: 'rgba(255, 255, 255, 0.58)', fontSize: 11 }}
								tickLine={false}
								axisLine={{ stroke: 'rgba(255, 255, 255, 0.16)' }}
							/>

							<YAxis
								width={36}
								domain={[basso, alto]}
								ticks={tacche}
								tickFormatter={(grado) => `${grado}°`}
								tick={{ fill: 'rgba(255, 255, 255, 0.58)', fontSize: 11 }}
								tickLine={false}
								axisLine={false}
							/>

							{/* carico e' l'elenco dei valori sotto il cursore: il primo
							    porta con se' il punto intero, da cui si prende l'ora */}
							<Tooltip
								contentStyle={{
									background: 'rgba(14, 20, 42, 0.92)',
									border: '1px solid rgba(255, 255, 255, 0.14)',
									borderRadius: '0.7rem',
									fontSize: '0.8rem',
								}}
								labelStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
								labelFormatter={(giorno, carico) =>
									carico.length
										? `${giorno}, ore ${carico[0].payload.ora}`
										: giorno
								}
								formatter={(gradi) => `${gradi}°`}
							/>

							<Area
								type='monotone'
								dataKey='gradi'
								name='Temperatura'
								stroke='#5ec8c0'
								strokeWidth={2}
								fill='url(#sfumaturaCurva)'
								dot={false}
								activeDot={{ r: 4, strokeWidth: 0 }}
							/>
						</AreaChart>
					</ResponsiveContainer>
				</div>
			</Card.Body>
		</Card>
	);
};

export default Andamento;
