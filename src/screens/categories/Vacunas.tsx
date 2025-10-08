// components/categories/Vacunas.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChartBarIcon } from '@/src/components/Icons';

interface VacunaItem {
  nombre: string;
  fechaAplicacion: string;
}

interface VacunasProps {
  vacunas: VacunaItem[];
}

const Vacunas: React.FC<VacunasProps> = ({ vacunas }) => {
   const vacunaslist = vacunas
    ? Array.isArray(vacunas)
      ? vacunas 
      : [vacunas]
      : [];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChartBarIcon width={24} height={24} color="#10B981" />
        <Text style={styles.title}>Vacunas  💉</Text>
      </View>

      {vacunaslist.length > 0 ? (
        <View style={styles.itemsContainer}>
          {vacunaslist.map((item, index) => (
            <View key={index} style={styles.itemBox}>
              <Text style={styles.itemName}>{item.nombre}</Text>
              <Text style={styles.itemDetail}>Fecha de aplicación: {item.fechaAplicacion}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noItemText}>No se han registrado vacunas.</Text>
      )}
    </View>
  );
};

export default Vacunas;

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
  itemDetail: {
    color: '#000000ff',
    fontSize: 14,
    marginTop: 4,
  },
  noItemText: {
    color: '#9CA3AF',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
});
