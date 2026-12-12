import { Button, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router';
import { PREFERITE } from '../data/citta.js';

const Home = () => {
	return (
		<section className='py-4'>
			<h1 className='h3'>Che tempo fa?</h1>
			<p className='text-secondary'>
				Cerca una città nella barra qui sopra, oppure parti da una di queste.
			</p>

			<Row className='g-3 mt-1'>
				{PREFERITE.map((citta) => (
					<Col xs={6} md={3} key={citta}>
						<Button
							as={Link}
							to={`/meteo/${citta.toLowerCase()}`}
							variant='outline-primary'
							className='w-100 py-3'
						>
							{citta}
						</Button>
					</Col>
				))}
			</Row>
		</section>
	);
};

export default Home;