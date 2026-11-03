import { useEffect, useState } from "react";
import type { DraftProduct } from "../../types/types.ts";
import type { ProductFormValues } from "../../form/product.schema.ts";
import { imageSchema } from "../../form/product.schema.ts";
import { BlueButton } from "../"
import "./ProductForm.css";
import { toast } from "react-toastify";

interface ProductFormProps {
    title: string;
    submitText: string;
    initialData: DraftProduct;
    categories: { id: string; name: string }[];
    onSubmit: (formData: DraftProduct) => void;
    errors?: Partial<ProductFormValues>
}

const ProductForm = ({
                         title,
                         submitText,
                         initialData,
                         categories,
                         onSubmit,
                         errors
                     }: ProductFormProps) => {
    const [formData, setFormData] = useState<DraftProduct>(initialData);
    const [newImage, setNewImage] = useState("");
    const [newCharName, setNewCharName] = useState("");
    const [newCharValue, setNewCharValue] = useState("");

    useEffect(() => {
        setFormData(initialData);
    }, [initialData]);

    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) => {
        const { name, value } = e.target;

        if (name === "price" || name === "stock") {
            const numValue = Number(value);
            if (numValue < 0) return;
            setFormData((prev) => ({ ...prev, [name]: numValue }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const numValue = Number(e.target.value);
        if (numValue < 0) return;
        setFormData((prev) => ({ ...prev, shipping: { price: numValue } }));
    };

    const handleAddImage = () => {
        const image = newImage.trim();
        if (!image) return;
   
        const result = imageSchema.safeParse(image);

        if (!result.success) {
      
            toast.error("La imagen NO es válida. Debe ser una imagen válida en formato .jpg, .jpeg, .png, .webp");
            return;
        }
      
        setFormData((prev) => ({
            ...prev,
            images: [...(prev.images || []), image],
        }));
        setNewImage("");
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setFormData((prev) => ({
            ...prev,
            images: (prev.images || []).filter((_, index) => index !== indexToRemove),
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
                { name, value },
            ],
        }));
        setNewCharName("");
        setNewCharValue("");
    };

    const handleRemoveCharacteristic = (indexToRemove: number) => {
        setFormData((prev) => ({
            ...prev,
            characteristics: (prev.characteristics || []).filter(
                (_, index) => index !== indexToRemove,
            ),
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="edit-page-wrapper">
            <div className="edit-container">
                <h1 className="edit-title">{title}</h1>

                <form onSubmit={handleSubmit} className="edit-form">
                    <div className="edit-grid">
                        <div className="edit-field">
                            <label>Título</label>
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                className="edit-input"
                                placeholder="Título del producto..."
                            />
                            {errors?.title && <span className="error-text">{errors.title}</span>}
                        </div>
                        <div className="edit-field">
                            <label>Descripción</label>
                            <textarea
                                name="description"
                                rows={5}
                                value={formData.description}
                                onChange={handleInputChange}
                                className="edit-input"
                                placeholder="Descripción..."
                            />
                            {errors?.description && <span className="error-text">{errors.description}</span>}
                        </div>
                        <div className="edit-field">
                            <label>Precio</label>
                            <input
                                name="price"
                                type="number"
                                min="0"
                                step="any"
                                value={formData.price || ""}
                                onChange={handleInputChange}
                                className="edit-input"
                            />
                            {errors?.price && <span className="error-text">{errors.price}</span>}
                        </div>
                        <div className="edit-field">
                            <label>Stock</label>
                            <input
                                name="stock"
                                type="number"
                                min="0"
                                step="1"
                                value={formData.stock || ""}
                                onChange={handleInputChange}
                                className="edit-input"
                            />
                            {errors?.stock && <span className="error-text">{errors.stock}</span>}
                        </div>
                        <div className="edit-field">
                            <label>Envío</label>
                            <input
                                name="shipping"
                                type="number"
                                min="0"
                                step="any"
                                value={formData.shipping?.price ?? ""}
                                onChange={handleShippingChange}
                                className="edit-input"
                            />
                            {errors?.shipping?.price && <span className="error-text">{errors.shipping?.price}</span>}
                        </div>
                        <div className="edit-field">
                            <label>Categoría</label>
                            <select
                                name="categoryId"
                                value={formData.categoryId}
                                onChange={handleInputChange}
                                className="edit-input"
                            >
                                <option value="" disabled>
                                    Seleccionar categoría
                                </option>
                                {categories.map((cat) => {
                                    const formattedName =
                                        cat.name.charAt(0).toUpperCase() + cat.name.slice(1);
                                    return (
                                        <option key={cat.id} value={cat.id}>
                                            {formattedName}
                                        </option>
                                    );
                                })}
                            </select>
                            {errors?.categoryId && <span className="error-text">{errors.categoryId}</span>}
                        </div>
                    </div>

                    <div className="edit-section">
                        <label>Imágenes</label>
                        <div className="list-input-container">
                            <input
                                value={newImage}
                                onChange={(e) => setNewImage(e.target.value)}
                                placeholder="Agregá acá la url de tu imagen."
                                className="edit-input"
                            />
                            <BlueButton
                                variant="primary"
                                size="small"
                                type="button"
                                onClick={handleAddImage}
                            >
                                Agregar Imagen
                            </BlueButton>
                        </div>
                        {formData.images && formData.images.length > 0 && (
                            <ul className="edit-list">
                                {formData.images.map((img, idx) => (
                                    <li key={idx} className="edit-list-item">
                                        <span>{img}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveImage(idx)}
                                            className="btn-delete"
                                        >
                                            Eliminar
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {errors?.images && <span className="error-text">{errors.images}</span>}
                    </div>

                    <div className="edit-section last-edit-section">
                        <label>Características</label>
                        <div className="list-input-container">
                            <input
                                value={newCharName}
                                onChange={(e) => setNewCharName(e.target.value)}
                                placeholder="Clave"
                                className="edit-input"
                            />
                            <input
                                value={newCharValue}
                                onChange={(e) => setNewCharValue(e.target.value)}
                                placeholder="Valor"
                                className="edit-input"
                            />
                            <BlueButton
                                variant="primary"
                                size="small"
                                type="button"
                                onClick={handleAddCharacteristic}
                            >
                                Agregar
                            </BlueButton>
                        </div>
                        {(formData.characteristics && formData.characteristics.length > 0) && 
                            <ul className="edit-list">
                                {formData.characteristics.map((char, idx) => (
                                    <li key={idx} className="edit-list-item">
                               <span>
                                  {char.name}: {char.value}
                               </span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveCharacteristic(idx)}
                                            className="btn-delete"
                                        >
                                            Eliminar
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        }
                        {errors?.characteristics && <span className="error-text">{errors.characteristics}</span>}
                    </div>

                    <BlueButton
                        variant="primary"
                        size="full-width"
                        type="submit"
                        className="mt-10"
                    >
                        {submitText}
                    </BlueButton>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;