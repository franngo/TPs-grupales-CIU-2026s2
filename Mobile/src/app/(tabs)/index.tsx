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
    } catch (error: any) {
      setStatus('Error de red. Revisá la terminal.');
  
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ marginBottom: 20 }}>{status}</Text>
      <Button title="Probar conexión a backend" onPress={probarConexion} />
    </View>
  );
}