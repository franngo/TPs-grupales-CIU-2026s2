import { View, Text, Button } from 'react-native';
import { useState } from 'react';
// Asegurate de importar tu instancia de Axios
import axiosInstance from '../../services/api/axios'; 

export default function Home() {
  const [status, setStatus] = useState('Esperando prueba...');

  const probarConexion = async () => {
    try {
      setStatus('Consultando al backend...');
      const response = await axiosInstance.get('/categories'); 
      setStatus('¡Éxito! Mirá la terminal.');
      console.log('✅ DATOS:', response.data);
    } catch (error: any) {
      setStatus('Error de red. Revisá la terminal.');
      console.log('❌ ERROR:', error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ marginBottom: 20 }}>{status}</Text>
      {/* ESTE ES EL BOTÓN */}
      <Button title="Probar conexión a Spring Boot" onPress={probarConexion} />
    </View>
  );
}