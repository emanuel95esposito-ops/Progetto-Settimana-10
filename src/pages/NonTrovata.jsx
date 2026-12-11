import { Button } from 'react-bootstrap';
import { Link } from 'react-router';

const NonTrovata = () => {
	return (
		<section className='text-center py-5'>
			<p className='display-1 mb-0'>404</p>
			<h1 className='h4 mb-3'>Questa pagina non esiste</h1>
			<p className='text-secondary'>
				L’indirizzo che hai aperto non corrisponde a nessuna pagina dell’app.
			</p>
			<Button as={Link} to='/'>
				Torna alla home
			</Button>
		</section>
	);
};

export default NonTrovata;