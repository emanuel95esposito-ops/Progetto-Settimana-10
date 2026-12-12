import { useState } from 'react';
import { Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { BsSearch } from 'react-icons/bs';

// la ricerca parte al submit, non a ogni tasto: con un'API grossa come
// questa, cercare a onChange vuol dire una chiamata per lettera
const BarraRicerca = () => {
	const [testo, setTesto] = useState('');
	const navigate = useNavigate();

	const cerca = (evento) => {
		// senza questa riga il browser ricarica la pagina e React riparte da zero
		evento.preventDefault();

		const nome = testo.trim();
		// campo vuoto: non si fa nulla, come nella versione del docente
		if (!nome) return;

		// la ricerca non chiama la rete: cambia solo l'indirizzo.
		// A chiamare ci pensa la pagina Meteo, che legge :citta
		navigate(`/meteo/${encodeURIComponent(nome.toLowerCase())}`);
		setTesto('');
	};

	return (
		<Form onSubmit={cerca} className='flex-grow-1' role='search'>
			<InputGroup className='barra-ricerca'>
				<Form.Control
					type='search'
					value={testo}
					onChange={(evento) => setTesto(evento.target.value)}
					placeholder='Cerca una città'
					aria-label='Cerca una città'
				/>
				<button type='submit' className='lente' aria-label='Cerca'>
					<BsSearch size={16} />
				</button>
			</InputGroup>
		</Form>
	);
};

export default BarraRicerca;
