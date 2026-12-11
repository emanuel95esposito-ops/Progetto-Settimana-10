import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router';

// la cornice: qui dentro arriveranno barra di ricerca e preferiti.
// Outlet e' il buco in mezzo dove il router infila la pagina dell'indirizzo
const Layout = () => (
	<Container fluid='lg' className='py-4'>
		<Outlet />
	</Container>
);

export default Layout;