import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
// CAMBIO 1: Importamos nuestro objeto de colores
import CodeInput, { CodeInputRef } from '../../components/CodeInput';
import StyledButton from '../../components/StyledButton';
import { Colors } from '../../constants/theme';
import { verifyCode } from '../../services/authService';

export default function VerifyCodeScreen() {
  const router = useRouter();
  // CAMBIO 2: Restauramos la forma correcta de recibir los parámetros de la URL
  const { email, userId, role } = useLocalSearchParams<{ email: string, userId: string, role: string }>();
  
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const codeInputRef = useRef<CodeInputRef>(null);

  const handleVerification = async () => {
    if (code.length !== 6) {
      setError('Por favor, ingresa el código completo de 6 dígitos.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      // Usamos el 'email' y 'code' para llamar al servicio, como lo requiere el backend
      const result = await verifyCode({ userId: email!, code: code });
      
      Alert.alert('¡Cuenta Verificada!', result.message);

      // La lógica de navegación basada en el ROL no cambia
      if (role === 'patient') {
        router.replace(`/complete-profile-patient?userId=${userId}`);
      } else if (role === 'doctor') {
        router.replace(`/complete-profile-doctor?userId=${userId}`);
      } else {
        router.replace('/');
      }

    } catch (apiError: any) {
      setError(apiError.message);
      codeInputRef.current?.clear(); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
        <Ionicons name="shield-checkmark-outline" size={50} color={Colors.light.primary} />
        <Text style={styles.title}>Verifica tu cuenta</Text>
        <Text style={styles.subtitle}>
          Ingresa el código de 6 dígitos que enviamos a <Text style={{fontWeight: 'bold'}}>{email}</Text>
        </Text>
      
      <View style={styles.formContainer}>
        {error && <Text style={styles.errorText}>{error}</Text>}
        <CodeInput ref={codeInputRef} onCodeFilled={setCode} />
        <View style={{height: 30}} />
        <StyledButton 
          title={loading ? 'Verificando...' : 'Verificar Código'} 
          onPress={handleVerification}
          disabled={loading}
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
    container: { 
      flex: 1, 
      backgroundColor: Colors.light.background, 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: 20 
    },
    title: { 
      fontSize: 28, 
      fontWeight: 'bold', 
      color: Colors.light.text, 
      marginTop: 20, 
      textAlign: 'center' 
    },
    subtitle: { 
      fontSize: 16, 
      color: Colors.light.icon, 
      marginTop: 10, 
      textAlign: 'center', 
      paddingHorizontal: 20, 
      marginBottom: 30 
    },
    formContainer: { 
      width: '100%', 
      backgroundColor: Colors.light.white, 
      borderRadius: 20, 
      padding: 25, 
      shadowColor: "#000", 
      shadowOffset: { width: 0, height: 2 }, 
      shadowOpacity: 0.1, 
      shadowRadius: 3.84, 
      elevation: 5 
    },
    errorText: { 
      color: Colors.light.errorText, 
      backgroundColor: Colors.light.errorBackground, 
      padding: 10, 
      borderRadius: 5, 
      textAlign: 'center', 
      marginBottom: 15, 
      fontWeight: 'bold' 
    },
});
