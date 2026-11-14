import { View, Text } from 'react-native';
import type { Usuario, SimpleUser, SimpleProduct } from "../../../types/types.ts";


export default function Liked() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>SOY EL LIKED</Text>
    </View>
  );
}