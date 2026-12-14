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
// in quale tratto della corsa se ne va ogni riga del blocco esteso: dal
// basso verso l'alto, con un po' di sovrapposizione perche' non sembrino
// quattro gradini staccati
const TRATTI = [
	['.estremi', 0.04, 0.3],
	['.segna-citta', 0.04, 0.3],
	['.cond', 0.26, 0.52],
	['.grado', 0.48, 0.78],
];

// quanto si e' percorso del tratto fra da e a, da 0 a 1
const tratto = (p, da, a) => Math.min(1, Math.max(0, (p - da) / (a - da)));

const Cruscotto = ({ luogo, attuale, previsioni, aria }) => {
	const giorni = perGiorno(previsioni, attuale);

	// estratte perche' servono a rimisurare la testata quando cambiano, e
	// un'espressione composta non si puo' mettere nell'elenco di useEffect
	const nome = luogo.nome;
	const condizione = attuale.weather[0].description;

	const testata = useRef(null);
	const estesa = useRef(null);
	const scorrevole = useRef(null);

	// La testata si chiude man mano che si scorre, e le card si dissolvono
	// sulla riga dove lei finisce. A muovere le cose sono tre grandezze:
	// --p, da 0 a 1, quanto e' chiusa; --taglio, quanto del bordo di sopra
	// delle card e' gia' passato oltre quella riga; --sfuma, la lunghezza
	// della dissolvenza.
	//
	// Dove il browser sa animare col solo scorrimento (Safari dalla 26,
	// Chrome dalla 115) le muove il foglio di stile, e qui si misurano solo
	// le corse, una volta sola. E' l'unico modo per restare fluidi su
	// telefono: la pagina scorre su un thread suo, il JavaScript sta su
	// quello principale, e se quello e' occupato (qui ci girano la pioggia
	// sul canvas e due grafici) resta indietro. Si vede come una testata
	// che si chiude a scatti e una sfumatura che sparisce e torna di colpo.
	//
	// Dove non lo sa fare si ripiega sul giro a mano piu' sotto, che fa la
	// stessa cosa ma soffre di quel ritardo.
	useEffect(() => {
		const el = testata.current;
		const parte = estesa.current;
		const card = scorrevole.current;
		const barraEl = document.querySelector('.navbar');
		if (!el || !parte || !card) return;

		const daFoglio =
			typeof CSS !== 'undefined' &&
			CSS.supports('animation-timeline', 'scroll()');

		let corsa = 260;
		let apertaOra = 344;
		let croll = 258;
		let barra = 56;
		let acceso = false;
		let ultimaY = -1;
		let fermoDa = 0;

		// le altezze non si possono scrivere a mano: cambiano con la
		// larghezza, con la lunghezza del nome e con i caratteri di sistema
		const misura = () => {
			// la scatola non cambia piu' misura, quindi non c'e' niente da
			// aprire e chiudere per misurarla: le due altezze si ricavano
			// dai pezzi
			const titolo = el.querySelector('.luogo');
			const riga = el.querySelector('.riga-stretta');
			const sopra = parseFloat(getComputedStyle(el).paddingTop);
			const nomeAlto = titolo.offsetHeight;
			const sottoNome = sopra + nomeAlto;
			el.style.setProperty('--sotto-nome', `${Math.round(sottoNome)}px`);

			// la striscia che resta fuori: nome, riga sotto, un filo d'aria
			const chiusa = Math.round(sottoNome + riga.offsetHeight + 8);
			const aperta = el.offsetHeight;

			const crollo = Math.max(0, aperta - chiusa);
			el.style.setProperty('--crollo', `${crollo}px`);
			barra = barraEl ? barraEl.offsetHeight : 56;
			// la corsa non e' --crollo ma quanto si deve scorrere perche' la
			// testata finisca di appiccicarsi, cioe' --crollo piu' l'aria che
			// ha sopra. Con --crollo e basta il nome restava fermo fino a
			// fine corsa e poi scattava in su di quei pixel d'aria
			const posizione = el.style.position;
			el.style.position = 'static';
			const suDoc = el.getBoundingClientRect().top + window.scrollY;
			el.style.position = posizione;
			corsa = Math.max(120, crollo + Math.max(0, suDoc - barra));

			// da dove in poi le card cominciano a finire sotto alla testata
			const cardNelDocumento =
				card.getBoundingClientRect().top + window.scrollY;
			const soglia = Math.max(0, Math.round(cardNelDocumento - barra - chiusa));
			apertaOra = aperta;
			croll = crollo;

			// il velo sotto la testata: pieno fin dove il contenuto deve
			// sparire, cioe' barra piu' testata chiusa, e poi sfumato
			const velo = document.querySelector('.velo');
			document.documentElement.style.setProperty(
				'--velo-pieno',
				`${barra + chiusa}px`,
			);
			if (daFoglio) {
				// i fotogrammi della discesa si scrivono qui, in pixel: nel
				// foglio di stile servirebbe var(), e dentro i fotogrammi
				// Safari non lo regge. E' una traslazione vera e non una
				// variabile, cosi' il browser la puo' mandare sul
				// compositore invece di rifare i conti a ogni fotogramma
				let foglio = document.getElementById('corsa-testata');
				if (!foglio) {
					foglio = document.createElement('style');
					foglio.id = 'corsa-testata';
					document.head.appendChild(foglio);
				}
				foglio.textContent =
					`@keyframes testata-scende { to { transform: translateY(${crollo}px) } }`;

				// i tratti di corsa, anche questi in pixel: dentro
				// animation-range var() non regge, e la maschera non partiva
				const q = (f) => `${Math.round(corsa * f)}px`;
				// compare in 80 px, da quando il contenuto comincia a
				// passare sotto alla testata
				if (velo) velo.style.animationRange = `${soglia}px ${soglia + 80}px`;
				titolo.style.animationRange = `0px ${corsa}px`;
				// scende per tutta la corsa, compare nell'ultimo quinto
				riga.style.animationRange = `0px ${corsa}px, ${q(0.78)} ${q(1)}`;
				// quando l'ultima riga e' sparita smette di prendere i tocchi
				parte.style.animationRange = `0px ${q(0.78)}`;
				// una per volta, dal basso verso l'alto
				TRATTI.forEach(([sel, da, a]) => {
					const n = el.querySelector(sel);
					if (n) n.style.animationRange = `${q(da)} ${q(a)}`;
				});
			}
		};

		misura();

		if (daFoglio) {
			window.addEventListener('resize', misura);
			return () => window.removeEventListener('resize', misura);
		}

		// --- ripiego, per i browser che non animano con lo scorrimento ---

		const scrivi = () => {
			// si legge PRIMA di scrivere: leggere dopo costringerebbe il
			// browser a rifare i conti del posizionamento a meta' fotogramma.
			// Il bordo delle card dipende solo da quanto si e' scorso, quindi
			// il valore del fotogramma precedente va benissimo
			const bordo = card.getBoundingClientRect().top;

			const p = Math.min(1, Math.max(0, window.scrollY / corsa));
			// --p non si eredita: la vogliono i due elementi che la usano
			const q = p.toFixed(3);
			const rigaEl = el.querySelector('.riga-stretta');
			el.querySelector('.luogo').style.setProperty('--p', q);
			rigaEl.style.setProperty('--p', q);
			parte.style.setProperty('--p', q);
			// le quattro dissolvenze sfalsate, che nel foglio di stile sono
			// quattro animazioni con tratti di corsa diversi
			TRATTI.forEach(([sel, da, a]) => {
				const n = el.querySelector(sel);
				if (n) n.style.opacity = `${1 - tratto(p, da, a)}`;
			});
			rigaEl.style.opacity = `${tratto(p, 0.78, 1)}`;
			parte.style.visibility = p >= 0.78 ? 'hidden' : '';

			// quanto del bordo di sopra delle card e' gia' passato sotto
			// alla testata: il velo compare appena comincia a succedere
			const sotto = Math.max(0, barra + apertaOra - p * croll - bordo);
			const velo = document.querySelector('.velo');
			if (velo) velo.style.opacity = `${Math.min(1, sotto / 80)}`;
		};

		// l'evento serve solo a svegliare il giro: a leggere quanto si e'
		// scorso ci pensa poi ogni fotogramma, perche' l'evento da solo non
		// arriva abbastanza spesso. Il giro si ferma dopo mezzo secondo
		// senza movimenti, per non tenere sveglio il browser a vuoto
		const giro = () => {
			const y = window.scrollY;
			if (y !== ultimaY) {
				ultimaY = y;
				fermoDa = 0;
				scrivi();
			} else {
				fermoDa += 1;
			}
			if (fermoDa > 30) {
				acceso = false;
				return;
			}
			requestAnimationFrame(giro);
		};
		const sveglia = () => {
			fermoDa = 0;
			if (acceso) return;
			acceso = true;
			requestAnimationFrame(giro);
		};
		const alRidimensionare = () => {
			misura();
			scrivi();
		};

		scrivi();
		const eventi = ['scroll', 'touchstart', 'touchmove', 'wheel'];
		eventi.forEach((e) =>
			window.addEventListener(e, sveglia, { passive: true }),
		);
		window.addEventListener('resize', alRidimensionare);
		return () => {
			eventi.forEach((e) => window.removeEventListener(e, sveglia));
			window.removeEventListener('resize', alRidimensionare);
			acceso = false;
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
