import { useSearchParams } from 'react-router';

const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');

    return (
        <div>
            <h1>Resultados para: {query}</h1>
        </div>
    )
}

export default Search;