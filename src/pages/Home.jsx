import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router';
import { BsPinMap } from 'react-icons/bs';
import { usePreferite } from '../context/PreferiteContext.jsx';
import { usePosizione } from '../hooks/usePosizione.js';
import { useMeteoQui } from '../hooks/useMeteoQui.js';
import Cruscotto from '../components/Cruscotto.jsx';
import Caricamento from '../components/Caricamento.jsx';
import Guasto from '../components/Guasto.jsx';

// la home di prima, che adesso fa da ripiego: si vede quando la posizione
// non c'e', perche' il permesso e' negato o perche' il browser non la da'
const Presentazione = ({ motivo }) => {
	const { preferite } = usePreferite();

	return (
		<section className='py-4 pila-vuota'>
			<h1 className='h3'>{motivo}</h1>

			{/* aria-hidden: il disegno ripete quello che dice il titolo, e a un
			    lettore di schermo non serve sentirlo due volte */}
			<BsPinMap className='icona-vuota' aria-hidden='true' />

			<p className='text-secondary invito-vuota'>
				Cerca una città nella barra qui sopra, oppure parti da una di queste.
			</p>

			<Row className='g-3 w-100'>
				{preferite.map((citta) => (
					<Col xs={6} md={3} lg={2} key={citta}>
						<Link
							to={`/meteo/${citta.toLowerCase()}`}
							className='card scheda-nome'
						>
							{citta}
						</Link>
					</Col>
				))}
			</Row>
		</section>
	);
};

const Home = () => {
	const { posizione, isLoading: cercoPosizione, senzaPosizione } = usePosizione();
	const { dati, isLoading, errore } = useMeteoQui(posizione?.lat, posizione?.lon);

	// quest'ordine non e' casuale: senza posizione si esce subito, PRIMA di
	// guardare isLoading. Li' l'effetto che lo spegnerebbe non parte nemmeno,
	// quindi resterebbe acceso per sempre e vedresti girare la rotella
	if (senzaPosizione) {
		return <Presentazione motivo='Non ho la tua posizione!' />;
	}

	if (cercoPosizione || isLoading) {
		return <Caricamento>Cerco il meteo del posto dove sei…</Caricamento>;
	}

	if (errore) {
		return <Guasto cosa='il meteo' errore={errore} />;
	}

	// coordinate in mezzo al mare o ai poli: la geocodifica inversa non
	// restituisce nessuna localita'
	if (!dati?.trovata) {
		return <Presentazione motivo='Dalle tue coordinate non risulta nessuna località.' />;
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

export default Home;