import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChartBarIcon } from '@/src/components/Icons';

interface Alergiasitem {
  nombre: string; // lista de alergias
}


interface AlergiasProps {
  alergias?: Alergiasitem[] | Alergiasitem | null
}
const Alergias: React.FC<AlergiasProps> = ({ alergias }) => {
  const alergialist = alergias
    ? Array.isArray(alergias)
      ? alergias
      : [alergias]
      : [];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChartBarIcon width={24} height={24} color="#f87171" />
        <Text style={styles.title}>Alergias 🤧</Text>
      </View>

      {alergialist.length > 0 ? (
        <View style={styles.itemsContainer}>
          {alergialist.map((alergia, index) => (
            <View key={index} style={styles.itemBox}>
              <Text>{alergia.nombre}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noItemText}>No se han registrado alergias.</Text>
      )}
    </View>
  );
};

export default Alergias;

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
    color: '#0c0c0cff',
    fontWeight: '600',
    fontSize: 18,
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
    color: '#9CA3AF',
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

