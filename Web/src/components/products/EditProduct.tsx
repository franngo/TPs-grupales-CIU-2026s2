import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import type { Usuario, DraftProduct } from '../../types/types';
import { editProduct, getProductById } from '../../services/api/product.service';
import { getCategories } from '../../services/api/categories.service';
import './EditProduct.css';

interface EditProductProps {
    user: Usuario | null;
}

const EditProduct = ({ user }: EditProductProps) => {
    const { productId } = useParams<{ productId: string }>();
    const navigate = useNavigate();

    const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState<DraftProduct>({
        title: '',
        description: '',
        price: 0,
        stock: 0,
        categoryId: '',
        images: [],
        characteristics: [],
        shipping: { price: 0 }
    });

    const [newImage, setNewImage] = useState('');
    const [newCharName, setNewCharName] = useState('');
    const [newCharValue, setNewCharValue] = useState('');

    useEffect(() => {
        if (!productId) return;

        const fetchData = async () => {
            try {
                const [productResponse, categoriesResponse] = await Promise.all([
                    getProductById(productId),
                    getCategories()
                ]);

                const p = productResponse.data;

                if (p?.owner?.id !== user?.id) {
                    toast.error("No tenés permisos para editar este producto.");
                    navigate('/login');
                    return;
                }

                setCategories(categoriesResponse.data);

                setFormData({
                    title: p.title || '',
                    description: p.description || '',
                    price: p.price || 0,
                    stock: p.stock || 0,
                    categoryId: p.category?.id || '',
                    images: p.images || [],
                    characteristics: p.characteristics || [],
                    shipping: { price: p.shipping?.price || 0 }
                });
            } catch (error) {
                console.error("Error al cargar los datos", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [productId, user, navigate]);

    if (isLoading) return <h2>Cargando editor...</h2>;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name === 'price' || name === 'stock') {
            const numValue = Number(value);
            if (numValue < 0) return;
            setFormData(prev => ({ ...prev, [name]: numValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const numValue = Number(e.target.value);
        if (numValue < 0) return;
        setFormData(prev => ({ ...prev, shipping: { price: numValue } }));
    };

    const handleAddImage = () => {
        if (!newImage) return;
        setFormData(prev => ({ ...prev, images: [...prev.images, newImage] }));
        setNewImage('');
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, index) => index !== indexToRemove)
        }));
    };

    const handleAddCharacteristic = () => {
        if (!newCharName || !newCharValue) return;
        setFormData(prev => ({
            ...prev,
            characteristics: [...prev.characteristics, { name: newCharName, value: newCharValue }]
        }));
        setNewCharName('');
        setNewCharValue('');
    };

    const handleRemoveCharacteristic = (indexToRemove: number) => {
        setFormData(prev => ({
            ...prev,
            characteristics: prev.characteristics.filter((_, index) => index !== indexToRemove)
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!productId) return;

        try {
            await editProduct(productId, formData);
            toast.success("Producto editado exitosamente");
            navigate(`/product/${productId}`);
        } catch (error) {
            console.error("Error al editar:", error);
            toast.error("Hubo un error al guardar los cambios.");
        }
    };

    return (
        <div className="edit-page-wrapper">
            <div className="edit-container">
                <h1 className="edit-title">Editar</h1>

                <form onSubmit={handleSubmit} className="edit-form">
                    <div className="edit-grid">
                        <div className="edit-field">
                            <label>Title</label>
                            <input name="title" value={formData.title} onChange={handleInputChange} className="edit-input" />
                        </div>
                        <div className="edit-field">
                            <label>Description</label>
                            <textarea name="description" rows={5} value={formData.description} onChange={handleInputChange} className="edit-input" style={{ resize: 'vertical' }} />
                        </div>
                        <div className="edit-field">
                            <label>Price</label>
                            <input name="price" type="number" min="0" value={formData.price} onChange={handleInputChange} className="edit-input" />
                        </div>
                        <div className="edit-field">
                            <label>Stock</label>
                            <input name="stock" type="number" min="0" value={formData.stock} onChange={handleInputChange} className="edit-input" />
                        </div>
                        <div className="edit-field">
                            <label>Shipping</label>
                            <input name="shipping" type="number" min="0" value={formData.shipping.price} onChange={handleShippingChange} className="edit-input" />
                        </div>
                        <div className="edit-field">
                            <label>Category</label>
                            <select name="categoryId" value={formData.categoryId} onChange={handleInputChange} className="edit-input">
                                <option value="" disabled>Seleccionar categoría</option>
                                {categories.map(cat => {
                                    const formattedName = cat.name.charAt(0).toUpperCase() + cat.name.slice(1);
                                    return (
                                        <option key={cat.id} value={cat.id}>
                                            {formattedName}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>
                    </div>

                    <div className="edit-section">
                        <label>Imagenes</label>
                        <div className="list-input-container">
                            <input value={newImage} onChange={e => setNewImage(e.target.value)} placeholder="Placeholder..." className="edit-input" />
                            <button type="button" onClick={handleAddImage} className="btn-primary small">Agregar Imagen</button>
                        </div>
                        <ul className="edit-list">
                            {formData.images.map((img, idx) => (
                                <li key={idx} className="edit-list-item">
                                    <span>{img}</span>
                                    <button type="button" onClick={() => handleRemoveImage(idx)} className="btn-delete">Delete</button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="edit-section">
                        <label>Caracteristicas</label>
                        <div className="list-input-container">
                            <input value={newCharName} onChange={e => setNewCharName(e.target.value)} placeholder="Clave" className="edit-input" />
                            <input value={newCharValue} onChange={e => setNewCharValue(e.target.value)} placeholder="Valor" className="edit-input" />
                            <button type="button" onClick={handleAddCharacteristic} className="btn-primary small">Agregar</button>
                        </div>
                        <ul className="edit-list">
                            {formData.characteristics.map((char, idx) => (
                                <li key={idx} className="edit-list-item">
                                    <span>{char.name}: {char.value}</span>
                                    <button type="button" onClick={() => handleRemoveCharacteristic(idx)} className="btn-delete">Delete</button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button type="submit" className="btn-primary large">Guardar Cambios</button>
                </form>
            </div>
        </div>
    );
}

export default EditProduct;