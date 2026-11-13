import { Redirect, useRouter } from 'expo-router';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

export default function UserProfile() {
  const router = useRouter();
  const user = { email: "emily.johnson@gmail.com", password: "emilyspass" }; //usuario temporalmente hardcodeado

  if(!user) {
    return <Redirect href="/(tabs)/profile/login"/>
  }

  //remplazar lo que se retorna por la lista vertical de 4 botones a las 4 opciones del usuario.
  return (
    <View>
      <ScrollView showsVerticalScrollIndicator={false} >
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/liked")}>
            <Text>Liked</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/sales")}>
            <Text>Sales</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/my-purchases")}>
            <Text>Purchases</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/my-products")}>
            <Text>My Products</Text>
          </TouchableOpacity>
      </ScrollView>
    </View>
  );
}