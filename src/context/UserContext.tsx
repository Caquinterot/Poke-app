import { createContext, useState, useEffect, ReactNode } from 'react';

interface UserContextType {
	trainerName: string | null; // null = cargando, "" = sin usuario
	setTrainerName: (name: string) => void;
	logout: () => void;
}

export const UserContext = createContext<UserContextType>({
	trainerName: null,
	setTrainerName: () => {},
	logout: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
	const [trainerName, setTrainerName] = useState<string | null>(null);

	// Al montar, revisa si hay un nombre guardado en localStorage
	useEffect(() => {
		const savedName = localStorage.getItem('trainerName');
		if (savedName) {
			setTrainerName(savedName);
		} else {
			setTrainerName(''); // ya cargó, pero no hay usuario
		}
	}, []);

	// Cada vez que cambie el nombre, lo guarda en localStorage
	useEffect(() => {
		if (trainerName && trainerName !== '') {
			localStorage.setItem('trainerName', trainerName);
		}
	}, [trainerName]);

	// Cerrar sesión → limpia estado y localStorage
	const logout = () => {
		setTrainerName('');
		localStorage.removeItem('trainerName');
	};

	return (
		<UserContext.Provider value={{ trainerName, setTrainerName, logout }}>
			{children}
		</UserContext.Provider>
	);
};
