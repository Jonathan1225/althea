import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { CATEGORIES } from '@/src/constants/constants';
import { Category } from '@/src/constants/types';
import Alergias from '@/src/components/categories/Alergias'
import Cronicas from '@/src/components/categories/EnfermedadesCronicas';
import Cirugias from '@/src/components/categories/Cirugias';
import HistorialFamiliar from '@/src/components/categories/HistorialFamiliar';
import Vacunas from '@/src/components/categories/Vacunas';

export default function CategoryDetail() {
  const { category } = useLocalSearchParams<{ category: string }>();

  const selectedCategory: Category | undefined = CATEGORIES.find(c => c.key === category);

  if (!selectedCategory) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Categoría no encontrada</Text>
      </View>
    );
  }

  const renderContent = () => {
    switch (selectedCategory.key) {
      case 'alergias':
        return <Alergias />;
      case 'cronicas':
        return <Cronicas />;
      case 'cirugias':
        return <Cirugias />;
      case 'familiar':
        return <HistorialFamiliar />;
      case 'vacunas':
        return <Vacunas />;
      case 'analiticas':
        return <Text>📊 Analíticas recientes: Hemograma, Colesterol...</Text>;
      case 'tension':
        return <Text>💓 Tensión arterial: 120/80 mmHg</Text>;
      case 'glucemia':
        return <Text>🧪 Glucemia: 95 mg/dL</Text>;
      case 'temperatura':
        return <Text>🌡 Temperatura: 36.7°C</Text>;
      case 'oxigeno':
        return <Text>🫁 Saturación de oxígeno: 98%</Text>;
      case 'frecuencia':
        return <Text>❤️ Frecuencia cardíaca: 72 bpm</Text>;
      case 'imc':
        return <Text>⚖ Peso: 70kg, Talla: 1.75m, IMC: 22.9</Text>;
      case 'notas':
        return <Text>📝 Notas médicas y recordatorios...</Text>;
      case 'sintomas':
        return <Text>🤒 Síntomas registrados: Dolor de cabeza, fatiga...</Text>;
      default:
        return <Text>No hay información disponible.</Text>;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
    
     
      {renderContent()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, backgroundColor: '#ffffffff' },
  title: { fontSize: 40, fontWeight: 'bold', color: '#47afd8ff', marginBottom: 16 },
});
