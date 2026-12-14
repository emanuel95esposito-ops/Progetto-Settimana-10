import { Container, Nav, Navbar } from 'react-bootstrap';
import { BsListUl } from 'react-icons/bs';
import { Link, NavLink, Outlet } from 'react-router';
import BarraRicerca from './BarraRicerca.jsx';
import Preferiti from './Preferiti.jsx';
import { usePreferite } from '../../context/PreferiteContext.jsx';

// la cornice del sito: ricerca e preferiti stanno qui, quindi ci sono su
// tutte e quattro le rotte, anche sulla pagina non trovata.
// Outlet e' il buco dove il router infila la pagina dell'indirizzo corrente
const Layout = () => {
	const { preferite } = usePreferite();

	return (
		<>
			<Navbar expand='md' className='barra-fissa sticky-top'>
				<Container fluid='lg' className='gap-3'>
					{/* me-0 toglie il margine che Bootstrap mette dopo la marca:
					    si sommava al gap-3 del contenitore e lasciava 32 px a
					    sinistra della barra contro i 16 a destra */}
					<Navbar.Brand as={Link} to='/' className='me-0'>
						Meteo
					</Navbar.Brand>
					<BarraRicerca />

					{/* sotto i 768 px non c'e' nessun menu da aprire: l'icona porta
					    diritta a /citta, che e' l'unica cosa che il menu conteneva */}
					<NavLink
						to='/citta'
						className='icona-citta d-md-none'
						aria-label={`Le tue città, ${preferite.length}`}
					>
						<BsListUl size={22} />
					</NavLink>

					{/* da tablet in su l'elenco ci sta in riga e si vede per intero */}
					<div className='d-none d-md-flex flex-grow-1 align-items-center'>
						<Preferiti />
						<Nav className='ms-auto'>
							<Nav.Link as={NavLink} to='/citta' className='link-citta'>
								Le tue città ({preferite.length})
							</Nav.Link>
						</Nav>
					</div>
				</Container>
			</Navbar>

			<Container fluid='lg' as='main' className='py-4'>
				<Outlet />
			</Container>

			<footer className='pie'>
				<Container fluid='lg'>
					{/* OpenWeather chiede di dire da dove vengono i dati */}
					<p className='mb-1'>
						Dati meteo di{' '}
						<a
							href='https://openweathermap.org/'
							target='_blank'
							rel='noreferrer'
						>
							OpenWeather
						</a>
					</p>
					<p className='mb-0'>
						© Emanuel Esposito - Progetto settimanale Front-End EPICODE
					</p>
				</Container>
			</footer>
		</>
	);
};

export default Layout;
