import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { validateEnv } from '../services/config/env';
import { subscribeBackendStatus, setBackendUnavailable } from '../services/config/backendStatus';
import axiosInstance from '../services/api/axios';
import { colors } from '../constants/colors';
import { styles } from '../styles/rootLayout.style';

interface BackendGuardProps {
  children: React.ReactNode;
}

const BackendGuard = ({ children }: BackendGuardProps) => {
    
  const envStatus = useMemo(() => validateEnv(), []);
  const [backendUnavailable, setBackendState] = useState(false);
  const [initialCheckDone, setInitialCheckDone] = useState(false);

  useEffect(() => {
    if (!envStatus.success) return;

    const unsubscribe = subscribeBackendStatus(setBackendState);

    const checkInitialConnection = async () => {
      try {
        await axiosInstance.get('/products', { params: { page: 1 } });
      } catch {
        setBackendUnavailable(true);
      } finally {
        setInitialCheckDone(true);
      }
    };

    checkInitialConnection();
    return unsubscribe;
  }, [envStatus.success]);

  // 1. Falta el archivo .env o la URL es inválida
  if (!envStatus.success) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorCard}>
          <Text style={styles.badge}>SITIO EN MANTENIMIENTO</Text>
          <Text style={styles.title}>Se perdio la conexion con el servidor</Text>
          <View style={styles.detailBox}>
            <Text style={styles.detailText}>{envStatus.errorMessage}</Text>
          </View>
        </View>
      </View>
    );
  }

  // 2. Espera el ping inicial antes de montar la app
  if (!initialCheckDone) {
    return (
      <View style={styles.errorContainer}>
        <ActivityIndicator size="large" color={colors.info} />
      </View>
    );
  }

  // 3. Bloqueo definitivo si el backend no estaba levantado o se cayó en ejecución
  if (backendUnavailable) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorCard}>
          <Text style={styles.badge}>SIN CONEXIÓN AL SERVIDOR</Text>
          <Text style={styles.description}>
            Se perdió la conexión con el servidor.
          </Text>
        </View>
      </View>
    );
  }

  return <>{children}</>;
};

export default BackendGuard;