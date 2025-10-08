import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/theme';

const options = [
  { label: 'Masculino', value: 'Masculino', icon: 'male' as const },
  { label: 'Femenino', value: 'Femenino', icon: 'female' as const },
];

interface GenderSelectorProps {
  selectedValue: string;
  onSelect: (value: string) => void;
}

// Aseguramos que sea una función y se exporte por defecto
export default function GenderSelector({ selectedValue, onSelect }: GenderSelectorProps) {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.value}
          style={[styles.option, selectedValue === option.value && styles.selectedOption]}
          onPress={() => onSelect(option.value)}
        >
          <Ionicons 
            name={option.icon} 
            size={24} 
            color={selectedValue === option.value ? Colors.light.primary : Colors.light.icon} 
          />
          <Text style={[styles.label, selectedValue === option.value && styles.selectedLabel]}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: Colors.light.white,
    marginHorizontal: 5,
  },
  selectedOption: {
    backgroundColor: '#eaf4ff',
    borderColor: Colors.light.primary,
  },
  label: {
    fontSize: 16,
    marginLeft: 8,
    color: Colors.light.icon,
  },
  selectedLabel: {
    color: Colors.light.primary,
    fontWeight: 'bold',
  },
});
