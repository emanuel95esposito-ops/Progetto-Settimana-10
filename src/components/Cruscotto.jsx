import Sfondo from './Sfondo.jsx';
import { bandeNuvole, eNotte, famigliaCielo } from '../data/sfondo.js';
import Testata from './Testata.jsx';
import { perGiorno } from '../data/giorni.js';
import ProssimeOre from './ProssimeOre.jsx';
import Giorni from './Giorni.jsx';
import Andamento from './Andamento.jsx';
import Dettagli from './Dettagli.jsx';

// quello che si vede quando il meteo c'e', separato da chi e' andato a
// prenderlo: /meteo/:citta lo chiede per nome, la home per coordinate,
// ma la pagina e' la stessa e sta scritta una volta sola
const Cruscotto = ({ luogo, attuale, previsioni, aria }) => {
	const giorni = perGiorno(previsioni, attuale);

	return (
		<section className='pila'>
			<Sfondo
				famiglia={famigliaCielo(attuale)}
				notte={eNotte(attuale)}
				bande={bandeNuvole(attuale)}
			/>
			<Testata luogo={luogo} attuale={attuale} oggi={giorni[0]} />

			{/* i tre blocchi delle previsioni stanno insieme perche' da tablet
			    in su occupano una colonna sola: senza questo involucro la
			    griglia dovrebbe collocarli uno per uno */}
			<div className='blocco-previsioni'>
				<ProssimeOre attuale={attuale} previsioni={previsioni} />
				<Giorni giorni={giorni} />
				<Andamento previsioni={previsioni} />
			</div>

			<Dettagli attuale={attuale} previsioni={previsioni} aria={aria} />
		</section>
	);
};

export default Cruscotto;