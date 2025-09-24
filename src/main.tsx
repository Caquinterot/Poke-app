import ReactDOM from 'react-dom/client';
import App from './App';
import './index.scss';
import PokemonProvider from './context/PokemonContext';
import { UserProvider } from './context/UserContext'; // 👈 importa tu nuevo contexto

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
	<PokemonProvider>
		<UserProvider>
			<App />
		</UserProvider>
	</PokemonProvider>,
);
