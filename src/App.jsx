import { Route, Routes } from 'react-router';
import Layout from './components/fixedComponents/Layout.jsx';
import Citta from './pages/Citta.jsx';
import Home from './pages/Home.jsx';
import Meteo from './pages/Meteo.jsx';
import NonTrovata from './pages/NonTrovata.jsx';

// App non decide cosa mostrare: lo dice l'indirizzo. Le quattro rotte
// stanno tutte dentro Layout, cosi' la barra di ricerca e i preferiti
// restano al loro posto anche sulla pagina non trovata
const App = () => (
	<Routes>
		<Route element={<Layout />}>
			<Route path='/' element={<Home />} />
			<Route path='/citta' element={<Citta />} />
			<Route path='/meteo/:citta' element={<Meteo />} />
			<Route path='*' element={<NonTrovata />} />
		</Route>
	</Routes>
);

export default App;