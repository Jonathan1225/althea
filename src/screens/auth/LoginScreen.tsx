import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
// CAMBIO 1: Importamos el hook para leer los márgenes de seguridad
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import StyledButton from '../../components/StyledButton';
import StyledInput from '../../components/StyledInput';
import { Colors } from '../../constants/theme';

export default function LoginScreen() {
  const router = useRouter();
  // CAMBIO 2: Obtenemos el valor del margen inferior seguro
  const insets = useSafeAreaInsets();

  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500 });
  }, []);
  const animatedContainerStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const handleGoToRegister = () => {
    router.push('/register');
  };

  const handleLogin = () => {
    console.log('Iniciando sesión...');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[styles.contentWrapper, animatedContainerStyle]}>
            <View style={styles.header}>
              <View style={styles.heartContainer}>
                <Ionicons name="heart-outline" size={40} color={Colors.light.primary} />
              </View>
              <Text style={styles.title}>¡Bienvenido de nuevo!</Text>
              <Text style={styles.subtitle}>Inicia sesión para continuar.</Text>
            </View>

            {/* CAMBIO 3: Aplicamos el padding dinámico al contenedor del formulario */}
            <View style={[styles.formContainer, { paddingBottom: insets.bottom + 30 }]}>
              <Text style={styles.label}>Email o Nombre de Usuario</Text>
              <StyledInput
                iconName="mail-outline"
                placeholder="tu.email@ejemplo.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Text style={styles.label}>Contraseña</Text>
              <StyledInput
                iconName="lock-closed-outline"
                placeholder="********"
                secureTextEntry
              />
              <View style={{ height: 20 }} />
              <StyledButton title="Ingresar" variant="primary" onPress={handleLogin} />
              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>¿No tienes cuenta? </Text>
                <TouchableOpacity onPress={handleGoToRegister}>
                  <Text style={[styles.registerText, styles.registerLink]}>Regístrate ahora</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  contentWrapper: {
    flex: 1,
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heartContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.icon,
    marginTop: 5,
  },
  formContainer: {
    flex: 1.5,
    backgroundColor: Colors.light.primary,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 25,
    paddingTop: 30, // Mantenemos el padding superior
    // Eliminamos paddingVertical y lo manejamos dinámicamente
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    color: Colors.light.textOnPrimary,
    marginBottom: 5,
    fontWeight: '500',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  registerText: {
    color: Colors.light.textOnPrimary,
    fontSize: 15,
  },
  registerLink: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});