import { Alert, Button, Col, Row, Spinner } from 'react-bootstrap';
import { Link } from 'react-router';
import { PREFERITE } from '../data/citta.js';
import { usePosizione } from '../hooks/usePosizione.js';
import { useMeteoQui } from '../hooks/useMeteoQui.js';
import Cruscotto from '../components/Cruscotto.jsx';

// la home di prima, che adesso fa da ripiego: si vede quando la posizione
// non c'e', perche' il permesso e' negato o perche' il browser non la da'
const Presentazione = ({ motivo }) => (
	<section className='py-4'>
		<h1 className='h3'>Che tempo fa?</h1>
		<p className='text-secondary'>
			{motivo} Cerca una città nella barra qui sopra, oppure parti da una di
			queste.
		</p>

		<Row className='g-3 mt-1'>
			{PREFERITE.map((citta) => (
				<Col xs={6} md={3} key={citta}>
					<Button
						as={Link}
						to={`/meteo/${citta.toLowerCase()}`}
						variant='outline-primary'
						className='w-100 py-3'
					>
						{citta}
					</Button>
				</Col>
			))}
		</Row>
	</section>
);

const Home = () => {
	const { posizione, isLoading: cercoPosizione, senzaPosizione } = usePosizione();
	const { dati, isLoading, errore } = useMeteoQui(posizione?.lat, posizione?.lon);

	// quest'ordine non e' casuale: senza posizione si esce subito, PRIMA di
	// guardare isLoading. Li' l'effetto che lo spegnerebbe non parte nemmeno,
	// quindi resterebbe acceso per sempre e vedresti girare la rotella
	if (senzaPosizione) {
		return <Presentazione motivo='Non ho la tua posizione.' />;
	}

	if (cercoPosizione || isLoading) {
		return (
			<div className='text-center py-5'>
				<Spinner animation='border' role='status' />
				<p className='mt-3 mb-0'>Cerco il meteo del posto dove sei…</p>
			</div>
		);
	}

	if (errore) {
		return (
			<Alert variant='danger'>Non riesco a caricare il meteo: {errore}</Alert>
		);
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