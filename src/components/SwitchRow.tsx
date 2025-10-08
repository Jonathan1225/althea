// Archivo: src/components/SwitchRow.tsx
import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Colors } from '../constants/theme';

// CAMBIO 1: Definimos una interfaz para las props del componente.
interface SwitchRowProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

// CAMBIO 2: Aplicamos la interfaz a las props.
export default function SwitchRow({ label, value, onValueChange }: SwitchRowProps) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#767577', true: Colors.light.primary }}
        thumbColor={Colors.light.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    color: Colors.light.text,
    flex: 1,
  },
});
