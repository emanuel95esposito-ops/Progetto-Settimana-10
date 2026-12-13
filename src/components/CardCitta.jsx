import { Card } from 'react-bootstrap';
import { Link } from 'react-router';

// una citta' dell'elenco. Riceve gia' pronta la voce che arriva da
// caricaElenco, e cambia aspetto a seconda che sia stata trovata o no
const CardCitta = ({ voce }) => {
	if (!voce.trovata) {
		return (
			<Card className='card-citta h-100 border-warning'>
				<Card.Body>
					<Card.Title className='h6 mb-1'>{voce.cercata}</Card.Title>
					<Card.Subtitle className='small text-secondary'>
						Non trovata
					</Card.Subtitle>
				</Card.Body>
			</Card>
		);
	}

	const { luogo, attuale } = voce;

	return (
		<Card
			as={Link}
			to={`/meteo/${voce.cercata.toLowerCase()}`}
			className='card-citta h-100 text-reset text-decoration-none'
		>
			<Card.Body className='d-flex justify-content-between align-items-center'>
				<div>
					<Card.Title className='h6 mb-1'>{luogo.nome}</Card.Title>
					<Card.Subtitle className='small text-secondary text-capitalize'>
						{attuale.weather[0].description}
					</Card.Subtitle>
				</div>
				<span className='gradi-citta'>{Math.round(attuale.main.temp)}°</span>
			</Card.Body>
		</Card>
	);
};

export default CardCitta;