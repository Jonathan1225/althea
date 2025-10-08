import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ChevronLeftIcon, ChevronRightIcon, CalendarIcon, StethoscopeIcon } from '@/src/components/Icons';

interface ConsultationsScreenProps {
  onBack: () => void;
}

const consultationsData = [
  {
    specialty: 'Cardiología',
    doctor: 'Dr. Alejandro Pérez',
    date: '15 Julio, 2024',
    diagnosis: 'Revisión de rutina, control de presión arterial.',
  },
  {
    specialty: 'Endocrinología',
    doctor: 'Dra. Isabel Gutiérrez',
    date: '02 Julio, 2024',
    diagnosis: 'Ajuste de tratamiento para Diabetes Tipo 2.',
  },
  {
    specialty: 'Medicina General',
    doctor: 'Dr. Carlos Mendoza',
    date: '20 Junio, 2024',
    diagnosis: 'Diagnóstico de gripe estacional.',
  },
];

const ConsultationsList: React.FC = () => (
  <View style={{ marginBottom: 16 }}>
    {consultationsData.map((consultation, index) => (
      <TouchableOpacity
        key={index}
        style={styles.consultationCard}
        activeOpacity={0.7}
      >
        <View style={{ flex: 1 }}>
          <View style={styles.specialtyRow}>
            <StethoscopeIcon width={20} height={20} fill="#38bdf8" />
            <Text style={styles.specialtyText}>{consultation.specialty}</Text>
          </View>
          <Text style={styles.doctorText}>con {consultation.doctor}</Text>
          <Text style={styles.diagnosisText}>{consultation.diagnosis}</Text>
          <View style={styles.dateRow}>
            <CalendarIcon width={16} height={16} fill="#999" />
            <Text style={styles.dateText}>{consultation.date}</Text>
          </View>
        </View>
        <ChevronRightIcon width={24} height={24} fill="#999" />
      </TouchableOpacity>
    ))}
  </View>
);

const ConsultationsScreen: React.FC<ConsultationsScreenProps> = ({ onBack }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <ChevronLeftIcon width={24} height={24} fill="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mis Consultas</Text>
      </View>

      {/* Consultations List */}
      <ConsultationsList />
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
  consultationCard: {
    flexDirection: 'row',
    backgroundColor: '#4c4febc4',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    alignItems: 'center',
  },
  specialtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  specialtyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 6,
  },
  doctorText: {
    fontSize: 14,
    color: '#d4d4d4',
    marginBottom: 2,
  },
  diagnosisText: {
    fontSize: 14,
    color: '#999',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
});

export default ConsultationsScreen;
