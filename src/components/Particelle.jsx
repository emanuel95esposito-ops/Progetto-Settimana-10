import { useEffect, useRef } from 'react';

// Un solo canvas per cielo, non un elemento per particella: centosessanta
// strisce di pioggia animate una per una come elementi separati farebbero
// perdere fotogrammi. Qui il browser disegna tutto in un colpo solo.
//
// I numeri (quante, quanto grandi, quanto veloci) vengono dalla specifica
// del clone di Apple Weather di Vibecode, che li ha gia' calibrati.

const GRADI = (Math.PI / 180) * 10; // l'inclinazione della pioggia
const a_caso = (min, max) => min + Math.random() * (max - min);

// le particelle nascono sparse su tutta l'altezza, non in cima: cosi' al
// primo fotogramma la pioggia sta gia' cadendo invece di cominciare ora
const nuovaPioggia = (l, h) => ({
	x: a_caso(-0.1 * l, 1.1 * l),
	y: a_caso(-h, h),
	lung: a_caso(18, 30),
	vel: a_caso(1100, 1500),
	opacita: a_caso(0.3, 0.45),
});

const nuovoFiocco = (l, h) => ({
	x: a_caso(0, l),
	y: a_caso(-h, h),
	r: a_caso(2, 5) / 2,
	vel: a_caso(35, 80),
	opacita: a_caso(0.6, 0.85),
	fase: a_caso(0, Math.PI * 2),
	ondeggio: a_caso(0.4, 1),
});

// ognuna ha la sua fase: se lampeggiassero tutte insieme sembrerebbe un
// interruttore, non un cielo
const nuovaStella = (l, h) => ({
	x: a_caso(0, l),
	y: a_caso(0, h * 0.72),
	r: a_caso(1, 2) / 2,
	fase: a_caso(0, Math.PI * 2),
	ritmo: a_caso(0.5, 1.6),
});

// sette segmenti dall'alto, ognuno spostato di lato a caso
const nuovaSaetta = (l, h) => {
	const punti = [{ x: a_caso(0.2 * l, 0.8 * l), y: 0 }];
	for (let i = 1; i <= 7; i++) {
		const ultimo = punti[i - 1];
		punti.push({
			x: ultimo.x + a_caso(-0.06 * l, 0.06 * l),
			y: (h * 0.62 * i) / 7,
		});
	}
	return punti;
};

const Particelle = ({ tipo, notte }) => {
	const tela = useRef(null);

	useEffect(() => {
		const c = tela.current;
		if (!c) return;
		const g = c.getContext('2d');

		const pioggia = tipo === 'pioggia' || tipo === 'temporale';
		const neve = tipo === 'neve';
		const stelle = notte && tipo !== 'nebbia';
		const temporale = tipo === 'temporale';
		if (!pioggia && !neve && !stelle) return;

		// chi ha chiesto al sistema di ridurre le animazioni riceve un solo
		// fotogramma fermo: le particelle ci sono, non si muovono
		const fermo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		let anim = 0;
		let l = 0;
		let h = 0;
		let gocce = [];
		let fiocchi = [];
		let astri = [];

		// il canvas ha due misure: quella in pixel veri, che dipende dallo
		// schermo, e quella in CSS. Senza il rapporto fra le due, su uno
		// schermo denso le particelle verrebbero sfocate.
		//
		// Il rapporto si ferma a 2 anche dove lo schermo ne ha 3, come su
		// iPhone: a 3 il canvas e' 1170 per 2532, cioe' tre milioni di
		// pixel da cancellare e ridisegnare sessanta volte al secondo, e
		// sono il doppio che a 2. Su gocce e fiocchi, che sono sfumati e
		// in movimento, la differenza non si vede
		const ridimensiona = () => {
			const d = Math.min(window.devicePixelRatio || 1, 2);
			const nl = c.clientWidth;
			const nh = c.clientHeight;
			const pl = Math.round(nl * d);
			const ph = Math.round(nh * d);

			// dare la misura a un canvas lo svuota, anche quando e' la
			// stessa: si tocca solo se e' cambiata davvero
			if (pl !== c.width || ph !== c.height) {
				c.width = pl;
				c.height = ph;
			}
			g.setTransform(d, 0, 0, d, 0, 0);

			// su iPhone la barra degli indirizzi si ritrae mentre si scorre e
			// l'altezza della finestra cambia: rifare tutte le particelle a
			// ogni cambio le farebbe saltare da una parte all'altra. Si
			// rifanno quando cambia la larghezza, e al primo giro, dove l
			// vale ancora zero
			if (Math.abs(nl - l) > 1) {
				l = nl;
				h = nh;
				gocce = pioggia
					? Array.from({ length: 160 }, () => nuovaPioggia(l, h))
					: [];
				fiocchi = neve
					? Array.from({ length: 140 }, () => nuovoFiocco(l, h))
					: [];
				astri = stelle
					? Array.from({ length: 110 }, () => nuovaStella(l, h))
					: [];
			} else {
				l = nl;
				h = nh;
			}

			// si ridisegna subito e non al prossimo giro: durante lo
			// scorrimento iOS i giri li fa aspettare, e intanto le stelle
			// sparirebbero per riapparire solo quando ci si ferma
			cancelAnimationFrame(anim);
			disegna(performance.now());
		};
;


		let precedente = performance.now();
		let trascorso = 0;
		let prossimoLampo = 0.5;
		let numeroLampo = 0;
		let lampoDa = -1;
		let saetta = null;

		// un giro solo: si annulla sempre quello in corso prima di chiederne
		// un altro
		const avvia = () => {
			cancelAnimationFrame(anim);
			anim = requestAnimationFrame(disegna);
		};

		// la prima misura viene dopo queste, non prima: adesso ridimensiona()
		// disegna subito, e disegna() le userebbe prima che esistano
		ridimensiona();
		const osserva = new ResizeObserver(ridimensiona);
		osserva.observe(c);
		// il giro si avvia QUI e non dentro ridimensiona(): quella esce
		// subito quando la misura non e' cambiata, e non e' cambiata quando
		// l'effetto si rimonta, cioe' cambiando citta' e in sviluppo, dove
		// StrictMode monta due volte. Avviandolo solo li', la seconda volta
		// non partiva nessun giro e le particelle restavano ferme
		avvia();

		// dichiarata come funzione, non come costante: ridimensiona() la
		// nomina prima di questo punto
		function disegna(adesso) {
			const dt = fermo ? 0 : Math.min((adesso - precedente) / 1000, 0.05);
			precedente = adesso;
			trascorso += dt;
			g.clearRect(0, 0, l, h);

			for (const s of astri) {
				// non si spegne mai del tutto: oscilla fra 0,35 e 1
				const luce = 0.675 + 0.325 * Math.sin(trascorso * s.ritmo + s.fase);
				g.globalAlpha = luce;
				g.fillStyle = '#fff';
				g.beginPath();
				g.arc(s.x, s.y, s.r, 0, Math.PI * 2);
				g.fill();
			}

			g.lineCap = 'round';
			for (const p of gocce) {
				p.y += p.vel * dt;
				p.x += p.vel * dt * Math.tan(GRADI);
				if (p.y - p.lung > h) {
					p.y = -p.lung;
					p.x = a_caso(-0.1 * l, 1.1 * l);
				}
				g.globalAlpha = p.opacita;
				g.strokeStyle = '#fff';
				g.lineWidth = 1.2;
				g.beginPath();
				g.moveTo(p.x, p.y);
				g.lineTo(p.x - p.lung * Math.tan(GRADI), p.y - p.lung);
				g.stroke();
			}

			for (const f of fiocchi) {
				f.y += f.vel * dt;
				// l'ondeggio laterale e' una sinusoide: cadono a zig zag
				const scostamento = Math.sin(trascorso * f.ondeggio + f.fase) * 20;
				if (f.y - f.r > h) {
					f.y = -f.r;
					f.x = a_caso(0, l);
				}
				g.globalAlpha = f.opacita;
				g.fillStyle = '#fff';
				g.beginPath();
				g.arc(f.x + scostamento, f.y, f.r, 0, Math.PI * 2);
				g.fill();
			}

			if (temporale && !fermo) {
				if (trascorso >= prossimoLampo && lampoDa < 0) {
					lampoDa = trascorso;
					saetta = nuovaSaetta(l, h);
					numeroLampo += 1;
					// i primi due sono ravvicinati, poi uno ogni quattro secondi
					prossimoLampo = trascorso + (numeroLampo === 1 ? 1 : 4);
				}

				if (lampoDa >= 0) {
					const da = trascorso - lampoDa;
					// due bagliori da 0,08 s distanti 0,12 s
					const bagliore = (t) =>
						t >= 0 && t <= 0.08 ? Math.sin((t / 0.08) * Math.PI) * 0.32 : 0;
					const forza = Math.max(bagliore(da), bagliore(da - 0.12));

					if (forza > 0) {
						g.globalAlpha = forza;
						g.fillStyle = '#fff';
						g.fillRect(0, 0, l, h);
					}

					if (da <= 0.15 && saetta) {
						g.globalAlpha = 1 - da / 0.15;
						g.strokeStyle = '#fff';
						g.lineWidth = 2;
						g.shadowColor = '#cfe4ff';
						g.shadowBlur = 16;
						g.beginPath();
						g.moveTo(saetta[0].x, saetta[0].y);
						for (const punto of saetta.slice(1)) g.lineTo(punto.x, punto.y);
						g.stroke();
						g.shadowBlur = 0;
					}

					if (da > 0.3) lampoDa = -1;
				}
			}

			g.globalAlpha = 1;
			if (!fermo) anim = requestAnimationFrame(disegna);
		}

		return () => {
			cancelAnimationFrame(anim);
			osserva.disconnect();
		};
	}, [tipo, notte]);

	return <canvas ref={tela} className='particelle' aria-hidden='true' />;
};

export default Particelle;
