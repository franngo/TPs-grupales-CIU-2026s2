import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '@/styles/components-styles/productDetails.style';

interface ProductCharacteristicsProps {
  characteristics: any[];
}

 const ProductCharacteristics = ({ characteristics }: ProductCharacteristicsProps) => {
  if (!characteristics || characteristics.length === 0) return null;

  return (
    <View style={styles.whiteCard}>
      <Text style={styles.sectionTitle}>Caracteristicas</Text>
      <View style={styles.grid}>
        {characteristics.map((c: any, i: number) => (
          <View key={i} style={styles.gridItem}>
            <Text style={styles.charKey}>{c.name}: <Text style={styles.charValue}>{c.value}</Text></Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ProductCharacteristics;