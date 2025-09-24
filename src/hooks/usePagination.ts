import { useMemo } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';

export const usePagination = () => {
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const location = useLocation();

	const page = useMemo(
		() => Number(searchParams.get('page') || 1),
		[searchParams],
	);

	const goTo = (newPage: number) => {
		const p = Math.max(1, newPage);
		const base = location.pathname; // mantén la ruta actual (/pokedex)
		navigate(`${base}?page=${p}`);
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	};

	const nextPage = () => goTo(page + 1);
	const previousPage = () => goTo(page - 1);
	const changePage = (p: number) => goTo(p);
	const backToHome = () => {
		navigate('/');
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	};

	return { page, nextPage, previousPage, changePage, backToHome };
};
