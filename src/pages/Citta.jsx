import { useState } from 'react';
import { Col, Form, InputGroup, Row } from 'react-bootstrap';
import { BsInfoCircle, BsX } from 'react-icons/bs';
import CardCitta from '../components/CardCitta.jsx';
import DettaglioCitta from '../components/DettaglioCitta.jsx';
import { esisteCitta } from '../data/api.js';
import { usePreferite } from '../context/PreferiteContext.jsx';
import Caricamento from '../components/Caricamento.jsx';
import Guasto from '../components/Guasto.jsx';
import { useMeteoElenco } from '../hooks/useMeteoElenco.js';

const Citta = () => {
	const { preferite, aggiungi, rimuovi } = usePreferite();
	const { citta, isLoading, errore } = useMeteoElenco(preferite);

	// quello che stai scrivendo nel campo e' uno stato di questa pagina, non
	// del contesto: a nessun altro componente serve saperlo
	const [nuova, setNuova] = useState('');

	// quale citta' mostra il pannello a destra. Si tiene il nome e non la
	// voce intera: a ogni ricaricamento dell'elenco le voci sono oggetti
	// nuovi, e il confronto fallirebbe. Il nome no, quello resta lo stesso
	const [scelta, setScelta] = useState(null);

	// il controllo del nome in corso, e l'esito quando va male
	const [controllo, setControllo] = useState(false);
	const [avviso, setAvviso] = useState('');

	const invia = async (evento) => {
		// senza questo il form ricaricherebbe la pagina da zero, e con lei
		// si perderebbe tutto quello che sta in memoria
		evento.preventDefault();

		const nome = nuova.trim();
		if (!nome) return;

		setControllo(true);
		setAvviso('');

		try {
			// si chiede alla geocodifica prima di aggiungere: un errore di
			// battitura altrimenti resterebbe salvato nel browser
			if (await esisteCitta(nome)) {
				aggiungi(nome);
				setNuova('');
			} else {
				setAvviso(`Non ho trovato «${nome}». Controlla il nome.`);
			}
		} catch {
			// il controllo stesso e' fallito, rete giu' o API muta: non si
			// puo' dire che la citta' non esista, quindi entra lo stesso.
			// Se davvero non esiste, lo dira' la sua card
			aggiungi(nome);
			setNuova('');
		} finally {
			setControllo(false);
		}
	};

	if (isLoading) {
		return <Caricamento>Carico le tue città…</Caricamento>;
	}

	if (errore) {
		return <Guasto cosa='le città' errore={errore} />;
	}

	// si mostrano solo le citta' ancora nell'elenco: 'citta' contiene il
	// risultato dell'ultimo caricamento, che quando ne togli una e' ancora
	// quello vecchio. Senza il filtro la card rimossa resterebbe a schermo
	// fino alla fine della richiesta
	const visibili = citta.filter((voce) => preferite.includes(voce.cercata));

	// il pannello mostra la citta' scelta; se non ce n'e' una, o se quella
	// scelta e' stata appena tolta, ricade sulla prima trovata dell'elenco.
	// Delle non trovate non c'e' niente da mostrare: non hanno dati
	const mostrata =
		visibili.find((voce) => voce.cercata === scelta && voce.trovata) ??
		visibili.find((voce) => voce.trovata);

	return (
		<section className='py-4'>
			<h1 className='h3 mb-3'>Le tue città</h1>

			{/* la griglia si accende solo quando c'e' un pannello da mettere a
			    destra: senza, resterebbe una colonna vuota larga 21 rem */}
			<div className={mostrata ? 'pila-citta' : undefined}>
				<Form onSubmit={invia} className='barra-riga'>
					<InputGroup className='barra-aggiungi'>
						<Form.Control
							type='text'
							value={nuova}
							onChange={(evento) => {
								setNuova(evento.target.value);
								// l'avviso riguarda il nome di prima: appena lo
								// correggi non ha piu' niente da dire
								setAvviso('');
							}}
							placeholder='Aggiungi una città'
							aria-label='Nome della città da aggiungere'
						/>
						<button
							type='submit'
							className='aggiungi'
							disabled={!nuova.trim() || controllo}
						>
							{controllo ? 'Controllo…' : 'Aggiungi'}
						</button>
					</InputGroup>

					{/* role=alert: chi usa un lettore di schermo lo sente senza
					    dover tornare indietro a cercarlo */}
					{avviso && (
						<p className='avviso-aggiunta' role='alert'>
							{avviso}
						</p>
					)}
				</Form>

				<div className='elenco-citta'>
					{preferite.length === 0 ? (
						<p className='text-secondary'>
							Non hai nessuna città. Aggiungine una col campo qui sopra.
						</p>
					) : (
						<Row className='g-3'>
							{visibili.map((voce) => (
								<Col xs={12} lg={6} key={voce.cercata}>
									{/* i comandi stanno accanto alla card e non dentro: la
									    card e' tutta un collegamento, e un bottone dentro
									    un collegamento non e' HTML valido */}
									<div className='position-relative h-100'>
										<CardCitta voce={voce} />

										<div className='comandi-citta'>
											{/* solo da tablet in su: sotto non c'e' nessuna
											    colonna destra da riempire. E solo per le
											    citta' trovate, le altre non hanno dati */}
											{voce.trovata && (
												<button
													type='button'
													className='dett-citta d-none d-md-flex'
													aria-pressed={mostrata?.cercata === voce.cercata}
													aria-label={`Dettaglio di ${voce.cercata}`}
													onClick={() => setScelta(voce.cercata)}
												>
													<BsInfoCircle size={15} />
												</button>
											)}

											<button
												type='button'
												className='togli-citta'
												onClick={() => rimuovi(voce.cercata)}
												aria-label={`Togli ${voce.cercata}`}
											>
												<BsX size={20} />
											</button>
										</div>
									</div>
								</Col>
							))}
						</Row>
					)}
				</div>

				{mostrata && (
					<div className='colonna-dettaglio d-none d-md-block'>
						<DettaglioCitta voce={mostrata} />
					</div>
				)}
			</div>
		</section>
	);
};

export default Citta;
