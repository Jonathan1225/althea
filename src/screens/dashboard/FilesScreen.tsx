import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronLeftIcon, DocumentTextIcon, ArrowDownTrayIcon } from '@/src/components/Icons';

interface FilesScreenProps {
  onBack: () => void;
}

const filesData = [
  {
    name: 'Resultados_Sangre_Jul24.pdf',
    type: 'PDF',
    date: '16 Julio, 2024',
    icon: DocumentTextIcon,
    color: '#f87171', // red-400
  },
  {
    name: 'Electrocardio-grama_Jul24.pdf',
    type: 'PDF',
    date: '16 Julio, 2024',
    icon: DocumentTextIcon,
    color: '#38bdf8', // blue-400
  },
  {
    name: 'Informe_Endocrino_Jul24.pdf',
    type: 'PDF',
    date: '03 Julio, 2024',
    icon: DocumentTextIcon,
    color: '#22c55e', // green-400
  },
  {
    name: 'Receta_Cardio_Jun24.pdf',
    type: 'PDF',
    date: '21 Junio, 2024',
    icon: DocumentTextIcon,
    color: '#facc15', // yellow-400
  },
];

const FilesList: React.FC = () => (
  <View style={styles.filesGrid}>
    {filesData.map((file, index) => {
      const Icon = file.icon;
      return (
        <TouchableOpacity
          key={index}
          style={styles.fileCard}
          activeOpacity={0.7}
        >
          <Icon width={48} height={48} fill={file.color} style={{ marginBottom: 8 }} />
          <Text style={styles.fileName}>{file.name}</Text>
          <Text style={styles.fileDate}>{file.date}</Text>
          <TouchableOpacity style={styles.downloadButton} activeOpacity={0.7}>
            <ArrowDownTrayIcon width={20} height={20} fill="#d4d4d4" />
          </TouchableOpacity>
        </TouchableOpacity>
      );
    })}
  </View>
);

const FilesScreen: React.FC<FilesScreenProps> = ({ onBack }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <ChevronLeftIcon width={24} height={24} fill="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Biblioteca de Archivos</Text>
      </View>

      {/* Files List */}
      <FilesList />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#111',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconButton: {
    padding: 8,
    borderRadius: 24,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  filesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  fileCard: {
    backgroundColor: '#1f1f1f',
    width: '48%',
    aspectRatio: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileName: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 4,
  },
  fileDate: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
  },
  downloadButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(31,31,31,0.5)',
    padding: 6,
    borderRadius: 16,
  },
});

export default FilesScreen;
