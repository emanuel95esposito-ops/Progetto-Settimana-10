import { useEffect } from 'react';
import Particelle from './Particelle.jsx';

// un solo riquadro fisso dietro a tutto. Il colore lo mette il CSS; qui
// si aggiungono gli strati che si muovono, perche' un cielo fermo e'
// l'unica cosa che di sicuro non assomiglia a un cielo. Nessuna immagine
// e nessuna seconda API: sfumature, CSS e un canvas
const Sfondo = ({ famiglia, notte, bande }) => {
	const chiave = `${famiglia}${notte ? '-notte' : ''}`;

	// le card non stanno dentro questo riquadro, quindi una variabile CSS
	// messa qui non le raggiungerebbe: il cielo corrente va scritto in
	// cima al documento, da dove la tinta delle card puo' ereditarlo
	useEffect(() => {
		document.documentElement.dataset.cielo = chiave;
		return () => {
			delete document.documentElement.dataset.cielo;
		};
	}, [chiave]);

	return (
		<div
			className={`cielo cielo--${famiglia}${notte ? ' cielo--notte' : ''}`}
			aria-hidden='true'
		>
			<div className={`astro astro--${notte ? 'luna' : 'sole'}`} />

			{Array.from({ length: bande }, (_, i) => (
				<div key={i} className={`nuvola nuvola--${i + 1}`} />
			))}

			<Particelle tipo={famiglia} notte={notte} />
		</div>
	);
};

export default Sfondo;
