import BottonePreferita from './BottonePreferita.jsx';

// luogo, temperatura grande, condizione, estremi. Gli estremi arrivano
// gia' calcolati dalla pagina: qui dentro non si fa aritmetica sui dati
const Testata = ({ luogo, attuale, oggi }) => (
	<div className='testata'>
		<h1 className='luogo'>{luogo.nome}</h1>
		<p className='grado'>
			{Math.round(attuale.main.temp)}
			<span className='simbolo-gradi'>°</span>
		</p>
		<p className='cond text-capitalize'>{attuale.weather[0].description}</p>
		<p className='estremi'>
			MIN: {Math.round(oggi.min)}° MAX: {Math.round(oggi.max)}°
		</p>
		<BottonePreferita nome={luogo.nome} />
	</div>
);

export default Testata;