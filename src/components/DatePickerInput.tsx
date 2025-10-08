// Archivo: src/components/DatePickerInput.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Colors } from '../constants/theme';

// 1. Definimos una interfaz para las props del componente
interface DatePickerInputProps {
  value: string | null;
  onConfirm: (date: string) => void;
  placeholder?: string;
}

// 2. Aplicamos la interfaz a las props
export default function DatePickerInput({ value, onConfirm, placeholder = 'Selecciona una fecha' }: DatePickerInputProps) {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: Date) => {
    onConfirm(date.toISOString().split('T')[0]); // Formato AAAA-MM-DD
    hideDatePicker();
  };

  return (
    <View>
      <TouchableOpacity onPress={showDatePicker} style={styles.container}>
        <Ionicons name="calendar-outline" size={22} color={Colors.light.icon} style={styles.icon} />
        <Text style={[styles.text, value ? styles.valueText : styles.placeholderText]}>
          {value || placeholder}
        </Text>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        display="inline" // Estilo moderno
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
    height: 55,
  },
  icon: {
    marginRight: 10,
  },
  text: {
    fontSize: 16,
  },
  placeholderText: {
    color: '#6e7a8a',
  },
  valueText: {
    color: Colors.light.text,
  },
});
