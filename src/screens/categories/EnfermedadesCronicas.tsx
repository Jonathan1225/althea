// components/categories/Cronicas.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChartBarIcon } from '@/src/components/Icons';

interface EnfermedadCronica {
  nombre: string;
  fechaDiagnostico: string;
}

interface CronicasProps {
  enfermedades: EnfermedadCronica[];
}

const Cronicas: React.FC<CronicasProps> = ({ enfermedades }) => {
   const enfermedadeslist = enfermedades
    ? Array.isArray(enfermedades)
      ? enfermedades
      : [enfermedades]
      : [];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChartBarIcon width={24} height={24} color="#34D399" />
        <Text style={styles.title}>Enfermedades Crónicas</Text>
      </View>

      {enfermedadeslist.length > 0 ? (
        <View style={styles.itemsContainer}>
          {enfermedadeslist.map((enfermedad, index) => (
            <View key={index} style={styles.itemBox}>
              <Text style={styles.itemName}>{enfermedad.nombre}</Text>
              <Text style={styles.itemDate}>Diagnóstico: {new Date(enfermedad.fechaDiagnostico).toLocaleDateString()}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noItemText}>No se han registrado enfermedades crónicas.</Text>
      )}
    </View>
  );
};

export default Cronicas;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffffff',
    padding: 16,
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  title: {
    color: '#000000ff',
    fontWeight: '600',
    fontSize: 25,
  },
  itemsContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  itemBox: {
    backgroundColor: '#4a90e2',
    padding: 12,
    borderRadius: 12,
    marginVertical: 4,
  },
  itemName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  itemDate: {
    color: '#020202ff',
    fontSize: 14,
    marginTop: 4,
  },
  noItemText: {
    color: '#f3f3f3ff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
});
