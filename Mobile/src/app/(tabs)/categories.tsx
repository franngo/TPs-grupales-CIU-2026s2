import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { getCategories } from '@/services/api/categories.service';
import { CATEGORY_ICONS } from '@/constants/categoryIcons';
import { styles } from '@/styles/pages-styles/categories.style';
import { Category } from '@/types/types';

const CategoriesScreen = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await getCategories();
                setCategories(data);
            } catch {
                setError('No se pudieron cargar las categorías.');
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const handleSelectCategory = (category: Category) => {
        router.push({
            pathname: '/categories/[id]',
            params: { id: category.id, name: category.name },
        });
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#3483FA" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    const renderCategoryCard = ({ item }: { item: Category }) => {
        const iconSource = CATEGORY_ICONS[item.id];

        return (
            <Pressable
                onPress={() => handleSelectCategory(item)}
                style={({ pressed }) => [
                    styles.card,
                    pressed && styles.cardPressed,
                ]}
            >
                <View style={styles.iconWrapper}>
                    {iconSource ? (
                        <Image
                            source={iconSource}
                            style={styles.categoryIcon}
                            resizeMode="contain"
                        />
                    ) : null}
                </View>
                <Text style={styles.categoryName} numberOfLines={2}>
                    {item.name}
                </Text>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={categories}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderCategoryCard}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

export default CategoriesScreen;