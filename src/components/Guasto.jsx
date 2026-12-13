import { Alert } from 'react-bootstrap';

// il guasto vero: rete giu', chiave scaduta, API che risponde male.
// Non e' la citta' che non esiste, che invece e' un avviso dentro la
// pagina e non un errore
const Guasto = ({ cosa, errore }) => (
	<Alert variant='danger'>
		Non riesco a caricare {cosa}: {errore}
	</Alert>
);

export default Guasto;
