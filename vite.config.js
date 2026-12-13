import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages non serve il sito alla radice del dominio ma sotto il nome
// della repository: senza questo, in pagina finirebbero indirizzi come
// /assets/index.js, che li' non esistono
const SOTTOPERCORSO = '/Progetto-Settimana-10/';

// Pages serve file statici e non sa niente delle rotte di React: aprendo
// /meteo/denpasar cerca un file con quel nome, non lo trova e mostra la
// sua pagina 404. Dandogli una 404.html identica alla index, quella
// pagina avvia l'app, che legge l'indirizzo e mostra la rotta giusta
const ripiegoPerLeRotte = () => ({
	name: 'ripiego-404',
	closeBundle() {
		const cartella = resolve(import.meta.dirname, 'dist');
		copyFileSync(resolve(cartella, 'index.html'), resolve(cartella, '404.html'));
	},
});

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
	plugins: [react(), ripiegoPerLeRotte()],
	// solo nella build: in sviluppo il sito resta su localhost:5173/ e non
	// su localhost:5173/Progetto-Settimana-10/
	base: command === 'build' ? SOTTOPERCORSO : '/',
}));
