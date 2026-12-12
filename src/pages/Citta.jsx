import { Alert, Col, Row, Spinner } from 'react-bootstrap';
import CardCitta from '../components/CardCitta.jsx';
import { usePreferite } from '../hooks/usePreferite.js';

const Citta = () => {
	const { citta, isLoading, errore } = usePreferite();

	if (isLoading) {
		return (
			<div className='text-center py-5'>
				<Spinner animation='border' role='status' />
				<p className='mt-3 mb-0'>Carico le tue città…</p>
			</div>
		);
	}

	if (errore) {
		return (
			<Alert variant='danger'>Non riesco a caricare le città: {errore}</Alert>
		);
	}

	return (
		<section className='py-4'>
			<h1 className='h3 mb-3'>Le tue città</h1>

			<Row className='g-3'>
				{citta.map((voce) => (
					<Col xs={12} sm={6} lg={3} key={voce.cercata}>
						<CardCitta voce={voce} />
					</Col>
				))}
			</Row>
		</section>
	);
};

export default Citta;