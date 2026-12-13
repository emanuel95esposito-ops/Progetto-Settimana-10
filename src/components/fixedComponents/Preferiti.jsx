import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router';
import { usePreferite } from '../../context/PreferiteContext.jsx';

// in barra ce ne stanno poche: oltre la quarta il gruppo va a capo e
// spinge 'Le tue città' su due righe. Le altre si vedono in /citta, e il
// contatore accanto al link dice quante sono in tutto
const IN_BARRA = 4;

// il gruppo di preferiti chiesto dalla traccia. L'elenco arriva dal
// contesto, non da un import: la navbar si rifa' da sola appena cambia,
// e la pagina che lo ha cambiato non deve sapere che la navbar esiste.
// NavLink, non Link: mette da solo la classe 'active' sulla citta' aperta
const Preferiti = () => {
	const { preferite } = usePreferite();

	return (
		<Nav>
			{preferite.slice(0, IN_BARRA).map((citta) => (
				<Nav.Link as={NavLink} key={citta} to={`/meteo/${citta.toLowerCase()}`}>
					{citta}
				</Nav.Link>
			))}
		</Nav>
	);
};

export default Preferiti;