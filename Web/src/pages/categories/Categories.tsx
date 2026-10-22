import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Category, Usuario } from "../../types/types.ts";
import { getCategories } from "../../services/api/categories.service.ts";
import "./Categories.css";
import { toast } from "react-toastify";

const Categories = () => {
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
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Error al buscar las categorías");
            } finally {
                setIsLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (isLoading) return <p>Cargando usuarios...</p>;
    if (error) return <p>Error: {error}</p>;

    const getAssetImagePath = (categoryName: string) => {
        return `/categories-icons/${categoryName}.svg`;
    };
    
    return (
		<div className="categories-container">
            <h1 className="categories-title">Categories</h1>

            <div className="categories-grid">
                {categories.map((category) => (
                    <Link key={category.id} to={`http://localhost:5173/categories/${category.id}`} className="category-card">
                        <div className="category-icon-wrapper">
                            <img  src={getAssetImagePath(category.id)} alt={category.name} className="category-icon" onError={(e) => {(e.target as HTMLElement).style.display = 'none';}}/>
                        </div>
                        <h2 className="category-name">{category.name.charAt(0).toUpperCase() + category.name.slice(1)}</h2>
                    </Link>
			    ))}
            </div>
			
		</div>
    )
};

export default Categories;