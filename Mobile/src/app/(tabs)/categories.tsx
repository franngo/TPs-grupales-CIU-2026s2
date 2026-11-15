import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { getCategories } from '@/services/api/categories.service';
import { CATEGORY_ICONS } from '@/constants/categoryIcons';
import { Category } from '@/types/types';

export default function CategoriesScreen() {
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
            } catch (err) {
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EBEBEB',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EBEBEB',
        padding: 16,
    },
    listContent: {
        padding: 16,
        gap: 12,
    },
    row: {
        justifyContent: 'space-between',
        gap: 12,
    },
    card: {
        flex: 1,
        maxWidth: '48.5%',
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingVertical: 20,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    cardPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    iconWrapper: {
        marginBottom: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryIcon: {
        width: 40,
        height: 40,
        tintColor: '#3483FA',
    },
    categoryName: {
        fontSize: 14,
        fontWeight: '400',
        color: '#333333',
        textAlign: 'center',
        textTransform: 'capitalize',
    },
    errorText: {
        fontSize: 15,
        color: '#666666',
        textAlign: 'center',
    },
});