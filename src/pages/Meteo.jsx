import { Alert, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router';
import { useMeteo } from '../hooks/useMeteo.js';
import Sfondo from '../components/Sfondo.jsx';
import { eNotte, famigliaCielo } from '../data/sfondo.js';
import Testata from '../components/Testata.jsx';
import { perGiorno } from '../data/giorni.js';
import ProssimeOre from '../components/ProssimeOre.jsx';
import Giorni from '../components/Giorni.jsx';
import Andamento from '../components/Andamento.jsx';
import Dettagli from '../components/Dettagli.jsx';

const Meteo = () => {
	// il :citta dell'indirizzo. useParams decodifica da solo %20 e accenti
	const { citta } = useParams();
	const { dati, isLoading, errore } = useMeteo(citta);

	if (isLoading) {
		return (
			<div className='text-center py-5'>
				<Spinner animation='border' role='status' />
				<p className='mt-3 mb-0'>Carico il meteo di {citta}…</p>
			</div>
		);
	}

	// guasto vero: rete giu', chiave scaduta, API che risponde male
	if (errore) {
		return (
			<Alert variant='danger'>Non riesco a caricare il meteo: {errore}</Alert>
		);
	}

	// la richiesta e' andata a buon fine ma la citta' non esiste. Non e' un
	// errore e non e' la pagina non trovata: e' un avviso dentro la pagina,
	// e la barra di ricerca resta dov'e' perche' sta nel Layout
	if (!dati?.trovata) {
		return (
			<Alert variant='warning'>
				<Alert.Heading>Città non trovata</Alert.Heading>
				<p className='mb-0'>
					Nessun risultato per «{citta}». Controlla il nome e riprova.
				</p>
			</Alert>
		);
	}

	const { luogo, attuale, previsioni, aria } = dati;
	const giorni = perGiorno(previsioni, attuale);

	return (
		<section className='pila'>
			<Sfondo famiglia={famigliaCielo(attuale)} notte={eNotte(attuale)} />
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

export default Meteo;
