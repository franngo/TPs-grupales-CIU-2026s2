import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { updateUserCart } from '../../services/api/cart.service';
import { getProductById, getRelatedProducts, askQuestion, answerQuestion } from '../../services/api/product.service';
import { useAuth } from '../../context/AuthContext';
import { styles } from '../../styles/components-styles/productDetails.style';
import { ProductInfo, ProductCharacteristics, ProductRelated, ProductQuestions } from '../../components/product';
import { useCart } from '../../context/CartContext';

const ProductDetail = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { isAuthenticated, user } = useAuth();
    const { refreshCart } = useCart();

    const [product, setProduct] = useState<any>(null);
    const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [amount, setAmount] = useState(1);

    const [newQuestion, setNewQuestion] = useState('');
    const [answers, setAnswers] = useState<{ [key: string]: string }>({});
    const isOwner = Boolean(isAuthenticated && user && product?.owner && user.id === product.owner.id);

    const fetchProductData = async () => {
        try {
            setLoading(true);
            const [productRes, relatedRes] = await Promise.all([
                getProductById(id as string),
                getRelatedProducts(id as string)
            ]);

            const productData = (productRes as any)?.data || productRes;
            setProduct(productData);

            const relatedData = (relatedRes as any)?.data || relatedRes;
            setRelatedProducts(relatedData?.items || relatedData || []);
        } catch (error) {
            Alert.alert('Error', 'No se pudo cargar la información del producto.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchProductData();
        }
    }, [id]);

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            Alert.alert(
                'Iniciá sesión',
                'Necesitás estar logueado para agregar productos al carrito.',
                [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Iniciar Sesión', onPress: () => router.push('/profile/login') }
                ]
            );
            return;
        }

        if (isOwner) {
            Alert.alert('Acción no permitida', 'No podés agregar tu propio producto al carrito.');
            return;
        }
        if (product.stock !== undefined && amount > product.stock) {
            Alert.alert(
                'Stock insuficiente',
                `Solo hay ${product.stock} unidades disponibles.`
            );
            return;
        }
        try {
            await updateUserCart({ productId: product.id, amount: amount });
            await refreshCart(true);
            Alert.alert('¡Éxito!', 'Producto agregado al carrito', [
                { text: 'Seguir comprando', style: 'cancel' },
                { text: 'Ir al carrito', onPress: () => router.push('/cart') }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Hubo un problema al agregar al carrito.');
        }
    };

    const handleAskQuestion = async () => {
       if (!isAuthenticated) {
            Alert.alert(
                'Iniciá sesión',
                'Necesitás estar logueado para hacer preguntas.',
                [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Iniciar Sesión', onPress: () => router.push('/profile/login') }
                ]
            );
            return;
        }
        if (!newQuestion.trim()) return;

        try {
            await askQuestion(product.id, newQuestion);
            setNewQuestion('');
            fetchProductData();
        } catch (error) {
            Alert.alert('Error', 'No se pudo enviar la pregunta.');
        }
    };

    const handleAnswerQuestion = async (questionId: string) => {
        const text = answers[questionId];
        if (!text || !text.trim()) return;

        try {
            await answerQuestion(product.id, questionId, text);
            setAnswers(prev => ({ ...prev, [questionId]: '' }));
            fetchProductData();
        } catch (error: any) {
            Alert.alert('Error', 'No se pudo enviar la respuesta. ¿Eres el dueño del producto?');
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#3483FA" />
            </View>
        );
    }

    if (!product) return null;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Text style={styles.backIcon}>{"<"}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>{product.title}</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollPadding}>

                <ProductInfo
                    product={product}
                    amount={amount}
                    setAmount={setAmount}
                    onAddToCart={handleAddToCart}
                    isOwner={isOwner}
                />


                <ProductCharacteristics characteristics={product.characteristics} />


                {product.description ? (
                    <View style={styles.whiteCard}>
                        <Text style={styles.sectionTitle}>Descripcion</Text>
                        <Text style={styles.descriptionText}>{product.description}</Text>
                    </View>
                ) : null}


                <ProductRelated relatedProducts={relatedProducts} />


                <ProductQuestions
                    questions={product.questions}
                    newQuestion={newQuestion}
                    setNewQuestion={setNewQuestion}
                    onAskQuestion={handleAskQuestion}
                    answers={answers}
                    setAnswers={setAnswers}
                    onAnswerQuestion={handleAnswerQuestion}
                    isAuthenticated={isAuthenticated}
                    user={user}
                    productOwner={product.owner}
                />
            </ScrollView>
        </View>
    );
};

export default ProductDetail;