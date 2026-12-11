import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink, Outlet } from 'react-router';
import BarraRicerca from './BarraRicerca.jsx';
import Preferiti from './Preferiti.jsx';

// la cornice del sito: ricerca e preferiti stanno qui, quindi ci sono su
// tutte e quattro le rotte, anche sulla pagina non trovata.
// Outlet e' il buco dove il router infila la pagina dell'indirizzo corrente
const Layout = () => (
	<>
		<Navbar expand='md' className='bg-body-tertiary border-bottom'>
			<Container fluid='lg' className='gap-3'>
				<Navbar.Brand as={Link} to='/'>
					Meteo
				</Navbar.Brand>
				<BarraRicerca />
				<Navbar.Toggle aria-controls='menu-preferiti' />
				<Navbar.Collapse id='menu-preferiti'>
					<Preferiti />
					<Nav className='ms-md-auto'>
						<Nav.Link as={NavLink} to='/citta'>
							Tutte le città
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>

		<Container fluid='lg' as='main' className='py-4'>
			<Outlet />
		</Container>
	</>
);

export default Layout;