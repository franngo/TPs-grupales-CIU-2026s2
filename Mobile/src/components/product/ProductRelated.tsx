import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from '../../styles/productDetails.style';

interface ProductRelatedProps {
  relatedProducts: any[];
}

const ProductRelated = ({ relatedProducts }: ProductRelatedProps) => {
  const router = useRouter();

  if (!relatedProducts || relatedProducts.length === 0) return null;

  return (
    <View style={styles.whiteCard}>
      <Text style={styles.sectionTitle}>Related Products</Text>
      <View style={styles.relatedGrid}>
        {relatedProducts.map((rp: any) => (
          <TouchableOpacity 
            key={rp.id} 
            style={styles.relatedCard}
            onPress={() => router.push(`/product/${rp.id}`)}
          >
            {rp.images && rp.images[0] && (
              <Image source={{ uri: rp.images[0] }} style={styles.relatedImg} />
            )}
            <Text style={styles.relatedTitle} numberOfLines={1}>{rp.title}</Text>
            <Text style={styles.relatedSeller} numberOfLines={1}>Por {rp.owner?.name}</Text>
            <Text style={styles.relatedPrice}>$ {rp.price?.toLocaleString('es-AR')}</Text>
            <Text style={styles.relatedInstallments}>En 12 cuotas de $ {(rp.price/12).toFixed(2)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default ProductRelated;