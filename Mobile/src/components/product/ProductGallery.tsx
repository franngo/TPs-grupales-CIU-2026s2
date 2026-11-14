import { View, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function ProductGallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState(images[0]);

  return (
    <View style={styles.container}>
      <Image source={{ uri: selected }} style={styles.mainImage} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbnailList}>
        {images.map((img, index) => (
          <TouchableOpacity key={index} onPress={() => setSelected(img)}>
            <Image 
              source={{ uri: img }} 
              style={[styles.thumbnail, selected === img && styles.thumbnailActive]} 
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', padding: 15, alignItems: 'center' },
  mainImage: { width: 250, height: 250, resizeMode: 'contain', marginBottom: 15 },
  thumbnailList: { flexDirection: 'row' },
  thumbnail: { width: 50, height: 50, borderWidth: 1, borderColor: '#eee', marginHorizontal: 5, borderRadius: 4 },
  thumbnailActive: { borderColor: '#3b82f6', borderWidth: 2 }
});