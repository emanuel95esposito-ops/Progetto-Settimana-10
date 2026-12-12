// luogo, temperatura grande, condizione, estremi. Gli estremi arrivano
// gia' calcolati dalla pagina: qui dentro non si fa aritmetica sui dati
const Testata = ({ luogo, attuale, oggi }) => (
	<div className='testata'>
		<h1 className='luogo'>{luogo.nome}</h1>
		<p className='grado'>{Math.round(attuale.main.temp)}°</p>
		<p className='cond text-capitalize'>{attuale.weather[0].description}</p>
		<p className='estremi'>
			MAX: {Math.round(oggi.max)}° MIN: {Math.round(oggi.min)}°
		</p>
	</div>
);

export default Testata;