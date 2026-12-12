import { Card } from 'react-bootstrap';

// la forma comune a tutte: etichetta piccola in alto, un valore grande,
// una nota in fondo. Le card col disegno useranno children al posto
// del valore
const CardDato = ({ titolo, valore, nota, larga, children }) => (
	<Card className={larga ? 'h-100 card-larga' : 'h-100'}>
		<Card.Body className='d-flex flex-column'>
			<p className='titolo-card'>{titolo}</p>
			{valore !== undefined && <p className='dato'>{valore}</p>}
			{children}
			{nota && <p className='dato-sotto mt-auto'>{nota}</p>}
		</Card.Body>
	</Card>
);

export default CardDato;
