import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Category, Usuario } from "../../types/types";
import { getCategories } from "../../services/api/categories.service";
import "./Categories.css";

interface CategoriesProps {
	user: Usuario | null;
}

const Categories = ({user} : CategoriesProps) => {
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

    // Función auxiliar para transformar el nombre de la categoría al nombre del archivo en assets
    // Ej: "Home Decoration" -> "home-decoration"
    const getAssetImagePath = (categoryName: string) => {
        return `../../../public/categories-icons/${categoryName}.svg`; 
    };

    {/*
    return (
        <div className="categories-container">
            <h1 className="categories-title">Categories</h1>
            
            <div className="categories-grid">
                {categories?.map((category) => (
                    <Link 
                        key={category.id} 
                        to={`/categories/${category.id}`} 
                        className="category-card"
                    >
                        <div className="category-icon-wrapper">
                            <img 
                                src={getAssetImagePath(category.name)} 
                                alt={category.name} 
                                className="category-icon"
                                onError={(e) => {
                                    // Imagen de respaldo por si falla alguna ruta de asset
                                    (e.target as HTMLElement).style.display = 'none';
                                }}
                            />
                        </div>
                        <h2 className="category-name">{category.name}</h2>
                    </Link>
                ))}
            </div>
        </div>
    );
        */}
    
    return (
		<div className="categories-container">
            <h1 className="categories-title">Categories</h1>

            <div className="categories-grid">
                {categories.map((category) => (
                    <Link key={category.id} to={`http://localhost:5173/categories/${category.id}`} className="category-card">
                        <div className="category-icon-wrapper">
                            <img  src={getAssetImagePath(category.id)} alt={category.name} className="category-icon" onError={(e) => {(e.target as HTMLElement).style.display = 'none';}}/>
                        </div>
                        <h2 className="category-name">{category.name}</h2>
                    </Link>
			    ))}
            </div>
			
		</div>
    )
};

export default Categories;