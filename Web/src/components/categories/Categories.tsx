import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import type { Category, Usuario } from "../../types/types";
import { getCategories } from "../../services/api/categories.service";
import Loading from "../loading/Loading";

interface CategoriesProps {
	user: Usuario | null;
}

const Categories = ({user} : CategoriesProps) => {
    const navigate = useNavigate();

    const [categories, setCategories] = useState<[Category] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        const fetchCategories = async () => {
            setIsLoading(true);
            try {
                const response = await getCategories();
                setCategories(response);
            } catch (error) {
                console.error("Error en la búsqueda:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (isLoading) return <p>Cargando usuarios...</p>;
    if (error) return <p>Error: {error}</p>;
    
    return (
		<div className="">
            <h1>Categories</h1>
			{categories.map((category) => (
				<h1 key={category.id}>{category.name}</h1>
			))}
		</div>
    )
};

export default Categories;