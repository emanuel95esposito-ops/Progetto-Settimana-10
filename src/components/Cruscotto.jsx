import { useEffect, useRef } from 'react';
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
	// estratte perche' servono a rimisurare la testata quando cambiano, e
	// un'espressione composta non si puo' mettere nell'elenco di useEffect
	const nome = luogo.nome;
	const condizione = attuale.weather[0].description;

	const testata = useRef(null);
	const estesa = useRef(null);
	const scorrevole = useRef(null);

	// Due cose, a ogni fotogramma di scorrimento.
	//
	// Prima si misurano le due altezze vere della testata, aperta e chiusa,
	// mettendo --p a 1 e poi a 0 e leggendo quanto viene alta: la differenza
	// e' --crollo, e serve al CSS per restituire come spazio vuoto quello
	// che la testata smette di occupare. Misurare invece di scrivere un
	// numero a mano perche' cambia con la larghezza dello schermo, con la
	// lunghezza del nome e con la taglia dei caratteri di sistema.
	//
	// Poi si scrive --p, da 0 a 1, che e' quanto si e' scorso rispetto alla
	// corsa. Non e' uno stato di React apposta: cambierebbe a ogni pixel e
	// farebbe ridisegnare tutta la pagina decine di volte al secondo. Qui si
	// tocca una sola proprieta' CSS e il resto lo calcola il foglio di stile.
	//
	// requestAnimationFrame fa da filtro: l'evento scroll arriva piu' volte
	// per fotogramma. passive: true dice al browser che non si blocchera' lo
	// scorrimento, cosi' non deve aspettare questa funzione per muovere la
	// pagina
	useEffect(() => {
		const el = testata.current;
		const parte = estesa.current;
		const card = scorrevole.current;
		const barraEl = document.querySelector('.navbar');
		if (!el || !parte || !card) return;

		let corsa = 260;
		let altaAperta = 0;
		let crolloOra = 0;
		let barra = 56;
		let atteso = false;

		const misura = () => {
			el.style.setProperty('--alta', `${parte.scrollHeight}px`);
			el.style.setProperty('--p', '1');
			const chiusa = el.offsetHeight;
			el.style.setProperty('--p', '0');
			const aperta = el.offsetHeight;
			const crollo = Math.max(0, aperta - chiusa);
			el.style.setProperty('--crollo', `${crollo}px`);
			altaAperta = aperta;
			crolloOra = crollo;
			barra = barraEl ? barraEl.offsetHeight : 56;
			// la testata e' chiusa quando si e' scorso quanto lei e' alta:
			// cosi' la corsa dura quanto il blocco che sta sparendo
			corsa = Math.max(120, crollo);
		};

		const scrivi = () => {
			atteso = false;

			// si legge PRIMA di scrivere: leggere dopo costringerebbe il
			// browser a rifare i conti del posizionamento a meta' fotogramma.
			// Il bordo delle card dipende solo da quanto si e' scorso, quindi
			// il valore del fotogramma precedente va benissimo
			const bordo = card.getBoundingClientRect().top;

			const p = Math.min(1, Math.max(0, window.scrollY / corsa));
			el.style.setProperty('--p', p.toFixed(3));

			// dove finisce la testata adesso, e quanto del bordo di sopra
			// delle card e' gia' passato oltre quella riga
			const sotto = barra + altaAperta - p * crolloOra;
			const taglio = Math.max(0, sotto - bordo);
			card.style.setProperty('--taglio', `${Math.round(taglio)}px`);
			// La sfumatura non puo' essere di lunghezza fissa: a pagina ferma
			// mangerebbe il bordo di sopra della prima card, che dista appena
			// 11 px dalla testata. Cresce quindi insieme al taglio, ma tre
			// volte piu' in fretta, cosi' e' gia' lunga quando il contenuto
			// comincia appena a salire: legata uno a uno restava cortissima
			// proprio li', e si leggeva come un taglio netto invece che come
			// una dissolvenza
			card.style.setProperty('--sfuma', `${Math.round(Math.min(56, taglio * 3))}px`);
		};
		const alloScorrere = () => {
			if (atteso) return;
			atteso = true;
			requestAnimationFrame(scrivi);
		};
		const alRidimensionare = () => {
			misura();
			scrivi();
		};

		misura();
		scrivi();
		window.addEventListener('scroll', alloScorrere, { passive: true });
		window.addEventListener('resize', alRidimensionare);
		return () => {
			window.removeEventListener('scroll', alloScorrere);
			window.removeEventListener('resize', alRidimensionare);
		};
		// si rimisura anche quando cambia citta': nome e condizione hanno
		// lunghezze diverse e possono andare a capo, cambiando l'altezza
	}, [nome, condizione]);

	return (
		<section className='pila'>
			<Sfondo
				famiglia={famigliaCielo(attuale)}
				notte={eNotte(attuale)}
				bande={bandeNuvole(attuale)}
			/>
			<Testata
				luogo={luogo}
				attuale={attuale}
				oggi={giorni[0]}
				riferimento={testata}
				riferimentoEstesa={estesa}
			/>

			{/* involucro delle card: da 768 in su e' lui a diventare la griglia
			    a due colonne, e la testata ne resta fuori per poter stare
			    appiccicata in alto */}
			<div className='scorrevole' ref={scorrevole}>
				{/* i tre blocchi delle previsioni stanno insieme perche' da tablet
				    in su occupano una colonna sola: senza questo involucro la
				    griglia dovrebbe collocarli uno per uno */}
				<div className='blocco-previsioni'>
					<ProssimeOre attuale={attuale} previsioni={previsioni} />
					<Giorni giorni={giorni} />
					<Andamento previsioni={previsioni} />
				</div>

				<Dettagli attuale={attuale} previsioni={previsioni} aria={aria} />
			</div>
		</section>
	);
};

export default Cruscotto;
