// un solo riquadro fisso dietro a tutto. Non contiene niente: serve solo
// a portare la classe giusta, e il colore lo mette il CSS
const Sfondo = ({ famiglia, notte }) => (
	<div
		className={`cielo cielo--${famiglia}${notte ? ' cielo--notte' : ''}`}
		aria-hidden='true'
	/>
);

export default Sfondo;