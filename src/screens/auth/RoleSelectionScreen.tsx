import { useRouter } from 'expo-router';
import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
// CAMBIO 1: Importamos nuestro objeto de colores
import RoleButton from '../../components/RoleButton';
import { Colors } from '../../constants/theme';

export default function RoleSelectionScreen() {
   const router = useRouter();
 
   const handleSelectDoctor = () => {
     router.push('/register-doctor');
   };

   const handleSelectPatient = () => {
     router.push('/register-patient'); 
   };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Crea tu cuenta</Text>
        <Text style={styles.subtitle}>Para empezar, dinos qué tipo de cuenta necesitas.</Text>
      </View>
      <View style={styles.buttonContainer}>
        <RoleButton
          iconName="medkit"
          title="Soy Doctor"
          description="Necesitaras una cédula profesional valida"
          onPress={handleSelectDoctor}
        />
        <RoleButton
          iconName="person"
          title="Soy Paciente"
          description="Necesitaras tu CURP"
          onPress={handleSelectPatient}
        />
      </View>
    </View>
  );
}

// CAMBIO 2: Reemplazamos los colores hardcodeados por las variables del tema
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.icon,
    marginTop: 10,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
  },
});
