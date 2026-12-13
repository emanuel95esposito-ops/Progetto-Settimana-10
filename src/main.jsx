import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { PreferiteProvider } from './context/PreferiteContext.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';

// BrowserRouter sta fuori da App e avvolge tutto: da qui in giu' qualunque
// componente puo' leggere l'indirizzo e cambiarlo
createRoot(document.getElementById('root')).render(
	<StrictMode>
		{/* in sviluppo BASE_URL vale "/", nella build il sottopercorso di
		    Pages: cosi' le rotte funzionano in tutti e due i posti */}
		<BrowserRouter basename={import.meta.env.BASE_URL}>
			<PreferiteProvider>
				<App />
			</PreferiteProvider>
		</BrowserRouter>
	</StrictMode>,
);
