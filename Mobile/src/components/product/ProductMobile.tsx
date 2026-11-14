import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ProductMobileProps } from '../../types/types';


const ProductMobile = ({ id, image, title, author, price }: ProductMobileProps) => {
  const router = useRouter();
  const cuotas = (price / 12).toFixed(2);

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => router.push(`/product/${id}`)}
      activeOpacity={0.9}
    >
      {/* Botón de Favoritos (Mock) */}
      <TouchableOpacity style={styles.favoriteBtn}>
        <Text style={styles.starIcon}>☆</Text> 
      </TouchableOpacity>

      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.author} numberOfLines={1}>Por {author}</Text>
        <Text style={styles.price}>$ {price.toLocaleString('es-AR')}</Text>
        <Text style={styles.cuotas}>En 12 cuotas de ${cuotas}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductMobile;

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: 'white', margin: 4, borderRadius: 4, padding: 12, borderWidth: 1, borderColor: '#eee' },
  favoriteBtn: { position: 'absolute', top: 8, right: 8, zIndex: 1, backgroundColor: 'white', borderRadius: 15, padding: 4, elevation: 2 },
  starIcon: { fontSize: 16, color: '#333' },
  image: { width: '100%', height: 100, marginBottom: 12 },
  infoContainer: { gap: 2 },
  title: { fontSize: 12, fontWeight: '500', color: '#333' },
  author: { fontSize: 10, color: '#999', marginBottom: 4 },
  price: { fontSize: 16, fontWeight: '400', color: '#333' },
  cuotas: { fontSize: 10, color: '#00a650' }
});