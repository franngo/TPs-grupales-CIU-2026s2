import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../../styles/productDetails.style';
import ProductCard from './ProductCard';
import type { Product, SimpleProduct } from '../../types/types';

interface ProductRelatedProps {
  relatedProducts: (Product | SimpleProduct)[];
}

const ProductRelated = ({ relatedProducts }: ProductRelatedProps) => {
  if (!relatedProducts || relatedProducts.length === 0) return null;

  return (
    <View style={styles.whiteCard}>
      <Text style={styles.sectionTitle}>Productos relacionados</Text>
      <View style={styles.relatedGrid}>
        {relatedProducts.map((rp) => (
          <ProductCard key={rp.id} product={rp} />
        ))}
      </View>
    </View>
  );
};

export default ProductRelated;