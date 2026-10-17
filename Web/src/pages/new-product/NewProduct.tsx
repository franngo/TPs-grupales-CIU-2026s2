import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify"
import type { DraftProduct } from "../../types/types.ts";
import { getCategories } from "../../services/api/categories.service.ts";
import { createProduct } from "../../services/api/product.service.ts";
import "./NewProduct.css"; 

const NewProduct = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState< { id: string; name: string } [] >
    ([]);

    const [formData, setFormData] = useState<DraftProduct>({
            title: "",
            description: "",
            price: 0,
            stock: 0,
            categoryId: "",
            images: [],
            characteristics: [],
            shipping: { price: 0 },
    });

    const [newImage, setNewImage] = useState("");
    const [newCharName, setNewCharName] = useState("");
    const [newCharValue, setNewCharValue] = useState("");

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(response);
            } catch (error) {
                console.error("Error al cargar las categorias", error);
                toast.error("No se pudieron cargar las categorías, intentelo mas tarde.");
            }
        };
        loadCategories();
    },[]);

    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        if (name === "price" || name === "stock") {
            const numValue = Number(value);
            if (numValue < 0) return;
            setFormData((prev) => ({ ...prev, [name]: numValue}));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleShippingChange = ( e: React.ChangeEvent<HTMLInputElement> ) => {
        const numValue = Number(e.target.value);
        if (numValue < 0) return;
        setFormData((prev) => ({
            ...prev,
            shipping: { price: numValue }
        }));
    };

    const handleAddImage = () => {
        const image = newImage.trim();
        if (!image) return;
        setFormData((prev) => ({ ...prev, images: [...(prev.images || []), image] }));
        setNewImage("");
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setFormData((prev) => ({ ...prev, images: (prev.images || []).filter(
                (_, index) => index !== indexToRemove
            )
        }));
    };

    const handleAddCharacteristic = () => {
        const name = newCharName.trim();
        const value = newCharValue.trim();

        if (!name || !value) return;

        setFormData((prev) => ({
            ...prev,
            characteristics: [
                ...(prev.characteristics || []),
                { name, value }
            ]
        }));

        setNewCharName("");
        setNewCharValue("");
    };

    const handleRemoveCharacteristic = (indexToRemove: number) => {
        setFormData((prev) => ({
            ...prev,
            characteristics: (prev.characteristics || []).filter(
                (_, index) => index !== indexToRemove
            )
        }));
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!formData.images || formData.images.length === 0) {
            toast.error("Agregá al menos una imagen.");
            return;
        }

        if (formData.price <= 0) {
            toast.error("El precio debe ser mayor a 0.");
            return;
        }

        try {
            const response = await createProduct(formData);

            toast.success("Producto creado exitosamente");

            navigate(`/product/${response.data.id}`);
        } catch (error) {
            console.error("Error al crear el producto", error);
            toast.error("No se pudo crear el producto.");
        }
    };

    return (
        <div className="new-product-container">
            <h1>New Product</h1>

            <form onSubmit={handleSubmit}>
                <div className="new-product-grid">

                    <div>
                        <label>Title</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="Placeholder..."
                            required
                        />
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Placeholder..."
                            required
                        />
                    </div>

                    <div>
                        <label>Price</label>
                        <input
                            name="price"
                            type="number"
                            min="0.01"
                            step="any"
                            value={formData.price || ""}
                            onChange={handleInputChange}
                            placeholder="Placeholder..."
                            required
                        />
                    </div>

                    <div>
                        <label>Stock</label>
                        <input
                            name="stock"
                            type="number"
                            min="0"
                            step="1"
                            value={formData.stock}
                            onChange={handleInputChange}
                            placeholder="Placeholder..."
                            required
                        />
                    </div>

                    <div>
                        <label>Shipping</label>
                        <input
                            type="number"
                            min="0"
                            step="any"
                            value={formData.shipping?.price}
                            onChange={handleShippingChange}
                            placeholder="Placeholder..."
                            required
                        />
                    </div>

                    <div>
                        <label>Category</label>
                        <select
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="" disabled>
                                Seleccionar
                            </option>

                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>

                <hr />

                <section>
                    <label>Images</label>

                    <div>
                        <input
                            value={newImage}
                            onChange={(e) =>
                                setNewImage(e.target.value)
                            }
                            placeholder="URL de la imagen"
                        />

                        <button
                            type="button"
                            onClick={handleAddImage}
                        >
                            Agregar Imagen
                        </button>
                    </div>

                    {(!formData.images || formData.images.length === 0) ? (
                        <p>No agregaste ninguna imagen</p>
                    ) : (
                        <ul>
                            {/* Protección con ?. añadida */}
                            {formData.images?.map((image, index) => (
                                <li key={`${image}-${index}`}>
                                    <img
                                        src={image}
                                        alt={`Imagen ${index + 1}`}
                                        width="80"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleRemoveImage(index)
                                        }
                                    >
                                        Eliminar
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <hr />

                <section>
                    <label>Características</label>

                    <div>
                        <input
                            value={newCharName}
                            onChange={(e) =>
                                setNewCharName(e.target.value)
                            }
                            placeholder="Clave"
                        />

                        <input
                            value={newCharValue}
                            onChange={(e) =>
                                setNewCharValue(e.target.value)
                            }
                            placeholder="Valor"
                        />

                        <button
                            type="button"
                            onClick={handleAddCharacteristic}
                        >
                            Agregar
                        </button>
                    </div>

                    {(!formData.characteristics || formData.characteristics.length === 0) ? (
                        <p>No agregaste ninguna característica</p>
                    ) : (
                        <ul>
                            {/* Protección con ?. añadida */}
                            {formData.characteristics?.map(
                                (characteristic, index) => (
                                    <li
                                        key={`${characteristic.name}-${index}`}
                                    >
                                        {characteristic.name}:{" "}
                                        {characteristic.value}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveCharacteristic(
                                                    index
                                                )
                                            }
                                        >
                                            Eliminar
                                        </button>
                                    </li>
                                )
                            )}
                        </ul>
                    )}
                </section>

                <hr />

                <button type="submit">
                    Create
                </button>
            </form>
        </div>
    );
};

export default NewProduct;