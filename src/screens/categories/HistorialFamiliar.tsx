// components/categories/HistorialFamiliar.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChartBarIcon } from '@/src/components/Icons';

interface HistorialFamiliarItem {
  condicion: string;
  familiar: string;
}

interface HistorialFamiliarProps {
  historial: HistorialFamiliarItem[];
}

const HistorialFamiliar: React.FC<HistorialFamiliarProps> = ({ historial }) => {
   const historiallist = historial
    ? Array.isArray(historial)
      ? historial
      : [historial]
      : [];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChartBarIcon width={24} height={24} color="#60A5FA" />
        <Text style={styles.title}>Historial Familiar 👪</Text>
      </View>

      {historiallist.length > 0 ? (
        <View style={styles.itemsContainer}>
          {historiallist.map((item, index) => (
            <View key={index} style={styles.itemBox}>
              <Text style={styles.itemName}>{item.condicion}</Text>
              <Text style={styles.itemDetail}>Familiar: {item.familiar}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noItemText}>No hay historial familiar registrado.</Text>
      )}
    </View>
  );
};

export default HistorialFamiliar;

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
    color: '#ffffffff',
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
