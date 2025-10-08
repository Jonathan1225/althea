// src/components/StyledInput.tsx
import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Usaremos iconos de Expo

// Extendemos las propiedades de un TextInput normal y añadimos las nuestras
interface StyledInputProps extends TextInputProps {
  iconName: React.ComponentProps<typeof Ionicons>['name'];
}

export default function StyledInput({ iconName, ...props }: StyledInputProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={iconName} size={22} color="#6e7a8a" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholderTextColor="#6e7a8a"
        {...props} // Pasa todas las demás propiedades (value, onChangeText, etc.)
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f0fe',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginVertical: 10,
    height: 55,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
});