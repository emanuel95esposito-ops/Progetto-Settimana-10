import BottonePreferita from './BottonePreferita.jsx';

// luogo, temperatura grande, condizione, estremi. Gli estremi arrivano
// gia' calcolati dalla pagina: qui dentro non si fa aritmetica sui dati.
//
// Quanto e' chiusa non lo decide questo componente: il Cruscotto scrive
// --p sul riquadro (0 aperta, 1 chiusa) e il CSS ci calcola misure e
// opacita'. Per questo prende un riferimento invece di uno stato: cosi'
// la chiusura segue lo scorrimento senza ridisegnare React a ogni
// fotogramma
const Testata = ({ luogo, attuale, oggi, riferimento, riferimentoEstesa }) => {
	const gradi = Math.round(attuale.main.temp);
	const condizione = attuale.weather[0].description;

	return (
		<div className='testata' ref={riferimento}>
			<h1 className='luogo'>{luogo.nome}</h1>

			{/* prende il posto di tutto il resto quando il blocco si chiude */}
			<p className='riga-stretta'>
				{gradi}° · <span className='text-capitalize'>{condizione}</span>
			</p>

			<div className='testata-estesa' ref={riferimentoEstesa}>
				<p className='grado'>
					{gradi}
					<span className='simbolo-gradi'>°</span>
				</p>
				<p className='cond text-capitalize'>{condizione}</p>
				<p className='estremi'>
					MIN: {Math.round(oggi.min)}° MAX: {Math.round(oggi.max)}°
				</p>
				<BottonePreferita nome={luogo.nome} />
			</div>
		</div>
	);
};

export default Testata;
