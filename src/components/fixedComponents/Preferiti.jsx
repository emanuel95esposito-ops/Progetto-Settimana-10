import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router';
import { PREFERITE } from '../../data/citta.js';

// il gruppo di preferiti chiesto dalla traccia: statici, presi da citta.js.
// NavLink, non Link: mette da solo la classe 'active' sulla citta' aperta
const Preferiti = () => (
	<Nav>
		{PREFERITE.map((citta) => (
			<Nav.Link as={NavLink} key={citta} to={`/meteo/${citta.toLowerCase()}`}>
				{citta}
			</Nav.Link>
		))}
	</Nav>
);

export default Preferiti;