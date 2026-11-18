import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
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
  const [checkingConnection, setCheckingConnection] = useState(true);
  const [initialCheckDone, setInitialCheckDone] = useState(false);

  const checkBackendConnection = useCallback(async () => {
    if (!envStatus.success) return;
    setCheckingConnection(true);
    try {
      await axiosInstance.get('/products', { params: { page: 1 } });
      setBackendUnavailable(false);
    } catch {
      setBackendUnavailable(true);
    } finally {
      setCheckingConnection(false);
      setInitialCheckDone(true);
    }
  }, [envStatus.success]);

  useEffect(() => {
    const unsubscribe = subscribeBackendStatus(setBackendState);
    checkBackendConnection();
    return unsubscribe;
  }, [checkBackendConnection]);

  // 1. Falta el archivo .env o la URL es inválida
  if (!envStatus.success) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorCard}>
          <Text style={styles.badge}>ERROR DE CONFIGURACIÓN</Text>
          <Text style={styles.title}>Sitio en mantenimiento</Text>
          <Text style={styles.description}>
            No hay acceso al backend en este momento. Verificá que el archivo{' '}
            <Text style={styles.code}>.env</Text> exista y contenga la variable{' '}
            <Text style={styles.code}>EXPO_PUBLIC_API_URL</Text>.
          </Text>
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

  // 3. El .env existe, pero el backend no responde
  if (backendUnavailable) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorCard}>
          <Text style={styles.badge}>SIN CONEXIÓN AL SERVIDOR</Text>
          <Text style={styles.description}>
            No se pudo establecer conexión con el servidor.
          </Text>

          <TouchableOpacity
            style={styles.retryBtn}
            onPress={checkBackendConnection}
            disabled={checkingConnection}
          >
            {checkingConnection ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.retryBtnText}>Reintentar conexión</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return <>{children}</>;
};

export default BackendGuard;