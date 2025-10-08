import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ChevronLeftIcon, ChevronRightIcon, BellIcon } from '@/src/components/Icons'; // Iconos adaptados a react-native-svg

interface CalendarScreenProps {
  onBack: () => void;
}

const CalendarScreen: React.FC<CalendarScreenProps> = ({ onBack }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysOfWeek = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const today = new Date();
  const reminderDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Lunes = 0
  };

  const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", 
                      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = getFirstDayOfMonth(currentYear, currentMonth);

  const blanks = Array(firstDayOfMonth).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <ChevronLeftIcon width={24} height={24} fill="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Calendario</Text>
      </View>

      {/* Calendar */}
      <View style={styles.calendarContainer}>
        <View style={styles.monthHeader}>
          <TouchableOpacity onPress={prevMonth} style={styles.iconButton}>
            <ChevronLeftIcon width={20} height={20} fill="#ccc" />
          </TouchableOpacity>
          <Text style={styles.monthTitle}>{monthNames[currentMonth]} {currentYear}</Text>
          <TouchableOpacity onPress={nextMonth} style={styles.iconButton}>
            <ChevronRightIcon width={20} height={20} fill="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Days of week */}
        <View style={styles.daysOfWeek}>
          {daysOfWeek.map(day => (
            <Text key={day} style={styles.dayOfWeekText}>{day}</Text>
          ))}
        </View>

        {/* Dates */}
        <View style={styles.datesGrid}>
          {blanks.map((_, index) => <View key={`blank-${index}`} style={styles.dateCell} />)}
          {days.map(day => {
            const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
            const hasReminder = day === reminderDate.getDate() && currentMonth === reminderDate.getMonth() && currentYear === reminderDate.getFullYear();

            return (
              <View key={day} style={[styles.dateCell, isToday && styles.todayCell]}>
                <Text style={[styles.dateText, isToday && styles.todayText]}>{day}</Text>
                {hasReminder && (
                  <View style={styles.reminderIcon}>
                    <BellIcon width={12} height={12} fill={isToday ? "#a5d8ff" : "#38bdf8"} />
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#053cf1dc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconButton: {
    padding: 8,
    borderRadius: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
  },
  calendarContainer: {
    backgroundColor: '#aaa2a273',
    borderRadius: 20,
    padding: 16,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00000073',
  },
  daysOfWeek: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dayOfWeekText: {
    color: '#ccc',
    fontSize: 12,
    width: 32,
    textAlign: 'center',
  },
  datesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dateCell: {
    width: 32,
    height: 48,
    margin: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  todayCell: {
    backgroundColor: '#2563eb',
  },
  dateText: {
    color: '#e5e5e5',
    fontSize: 14,
  },
  todayText: {
    color: 'white',
    fontWeight: 'bold',
  },
  reminderIcon: {
    marginTop: 4,
  },
});

export default CalendarScreen;