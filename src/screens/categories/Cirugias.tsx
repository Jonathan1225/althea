// components/categories/Cirugias.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChartBarIcon } from '@/src/components/Icons';

interface Cirugia {
  nombre: string;
  fecha: string;
}

interface CirugiasProps {
  cirugias: Cirugia[];
}

const Cirugias: React.FC<CirugiasProps> = ({ cirugias }) => {
   const cirugiallist = cirugias
    ? Array.isArray(cirugias)
      ? cirugias 
      : [cirugias]
      : [];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChartBarIcon width={24} height={24} color="#fbbf24" />
        <Text style={styles.title}>Cirugías Previas 🩻</Text>
      </View>

      {cirugiallist.length > 0 ? (
        <View style={styles.itemsContainer}>
          {cirugiallist.map((cirugia, index) => (
            <View key={index} style={styles.itemBox}>
              <Text style={styles.itemName}>{cirugia.nombre}</Text>
              <Text style={styles.itemDate}>Fecha: {new Date(cirugia.fecha).toLocaleDateString()}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noItemText}>No se han registrado cirugías previas.</Text>
      )}
    </View>
  );
};

export default Cirugias;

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
    color: '#080808ff',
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
