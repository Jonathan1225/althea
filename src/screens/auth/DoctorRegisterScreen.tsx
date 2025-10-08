import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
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
import { SafeAreaView } from 'react-native-safe-area-context';
import StyledButton from '../../components/StyledButton';
import StyledInput from '../../components/StyledInput';
import { Colors } from '../../constants/theme';
import { registerDoctor } from '../../services/authService';
import { isSecurePassword } from '../../utils/validators';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function DoctorRegisterScreen() {
  const router = useRouter();
  const [cedula, setCedula] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500 });
  }, []);
  const animatedContainerStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const handleRegister = async () => {
    setError(null);
    if (!cedula || !email || !password || !confirmPassword) {
      setError("Todos los campos son obligatorios.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (!isSecurePassword(password)) {
      setError("La contraseña no cumple los requisitos de seguridad.");
      return;
    }

    setLoading(true);
    const registrationData = { cedula, email, password };
    try {
      const result = await registerDoctor(registrationData);
      router.push(`/verify-code?email=${email}&userId=${result.usuario_id}&role=doctor`);
    } catch (apiError: any) {
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <AnimatedTouchableOpacity style={[styles.backButton, animatedContainerStyle]} onPress={() => router.back()}>
        <Ionicons name="arrow-back-outline" size={28} color={Colors.light.text} />
      </AnimatedTouchableOpacity>

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Espaciador flexible superior */}
          <View style={{ flex: 1 }} />

          <Animated.View style={[styles.contentWrapper, animatedContainerStyle]}>
            <View style={styles.header}>
              <Ionicons name="medkit-outline" size={40} color={Colors.light.primary} />
              <Text style={styles.title}>Cuenta de Doctor</Text>
              <Text style={styles.subtitle}>Regístrate para empezar.</Text>
            </View>

            <View style={styles.formContainer}>
              {error && <Text style={styles.errorText}>{error}</Text>}
              <Text style={styles.label}>Cédula Profesional</Text>
              <StyledInput
                iconName="document-text-outline"
                placeholder="Tu cédula profesional"
                value={cedula}
                onChangeText={setCedula}
              />
              <Text style={styles.label}>Correo Electrónico</Text>
              <StyledInput
                iconName="mail-outline"
                placeholder="tu.email@ejemplo.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Text style={styles.label}>Contraseña</Text>
              <StyledInput
                iconName="lock-closed-outline"
                placeholder="Crea una contraseña segura"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              <Text style={styles.label}>Confirmar Contraseña</Text>
              <StyledInput
                iconName="lock-closed-outline"
                placeholder="Confirma tu contraseña"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
              <View style={{ height: 20 }} />
              <StyledButton title={loading ? 'Creando...' : 'Crear Cuenta'} onPress={handleRegister} disabled={loading} />
            </View>
          </Animated.View>
          
          {/* Espaciador flexible inferior */}
          <View style={{ flex: 1 }} />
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
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 10,
  },
  contentWrapper: {
    width: '100%',
    maxWidth: 450,
    alignItems: 'center',
    paddingVertical: 40,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  formContainer: {
    width: '100%',
    backgroundColor: Colors.light.primary,
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: { fontSize: 32, fontWeight: 'bold', color: Colors.light.text, marginTop: 15 },
  subtitle: { fontSize: 16, color: Colors.light.icon, marginTop: 5 },
  label: { fontSize: 16, color: Colors.light.textOnPrimary, marginBottom: 5, fontWeight: '500' },
  errorText: {
    backgroundColor: Colors.light.errorBackground,
    color: Colors.light.text,
    padding: 10,
    borderRadius: 5,
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
});
