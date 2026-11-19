import { View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { styles } from '@/styles/components-styles/productGallery.style';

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