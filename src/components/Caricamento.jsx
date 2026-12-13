import { Spinner } from 'react-bootstrap';

// la rotella con la sua riga di testo, uguale su tutte e tre le pagine
// che aspettano la rete. Prima era copiata tre volte, e le tre copie
// avevano gia' cominciato a divergere
const Caricamento = ({ children }) => (
	<div className='text-center py-5'>
		<Spinner animation='border' role='status' />
		<p className='mt-3 mb-0'>{children}</p>
	</div>
);

export default Caricamento;
