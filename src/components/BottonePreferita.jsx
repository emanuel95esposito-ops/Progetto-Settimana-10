import { BsStar, BsStarFill } from 'react-icons/bs';
import { usePreferite } from '../context/PreferiteContext.jsx';

// aggiunge o toglie dalle tue citta' il posto che la pagina sta mostrando.
// Un bottone solo con due stati e non due bottoni: l'azione e' la stessa,
// cambia solo il verso, e aria-pressed lo dice a chi non vede la stella
const BottonePreferita = ({ nome }) => {
	const { preferite, aggiungi, rimuovi } = usePreferite();

	// nell'elenco il nome sta come e' stato scritto, qui arriva quello
	// dell'API: il confronto ignora maiuscole e minuscole
	const dentro = preferite.some(
		(voce) => voce.toLowerCase() === nome.toLowerCase(),
	);

	return (
		<button
			type='button'
			className='segna-citta'
			aria-pressed={dentro}
			onClick={() => (dentro ? rimuovi(nome) : aggiungi(nome))}
		>
			{dentro ? <BsStarFill size={13} /> : <BsStar size={13} />}
			{dentro ? 'Nelle tue città' : 'Aggiungi alle tue città'}
		</button>
	);
};

export default BottonePreferita;
