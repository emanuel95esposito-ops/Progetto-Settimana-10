import { Alert } from 'react-bootstrap';
import { useParams } from 'react-router';
import { useMeteo } from '../hooks/useMeteo.js';
import Cruscotto from '../components/Cruscotto.jsx';
import Caricamento from '../components/Caricamento.jsx';
import Guasto from '../components/Guasto.jsx';

const Meteo = () => {
	// il :citta dell'indirizzo. useParams decodifica da solo %20 e accenti
	const { citta } = useParams();
	const { dati, isLoading, errore } = useMeteo(citta);

	if (isLoading) {
		return <Caricamento>Carico il meteo di {citta}…</Caricamento>;
	}

	// guasto vero: rete giu', chiave scaduta, API che risponde male
	if (errore) {
		return <Guasto cosa='il meteo' errore={errore} />;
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

	return (
		<Cruscotto
			luogo={luogo}
			attuale={attuale}
			previsioni={previsioni}
			aria={aria}
		/>
	);
};

export default Meteo;
