import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';

export default function FlexboxLayoutScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      {/* 1. Header: Fixed height / intrinsic content at top */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Midsemester Portal</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Fall 2026</Text>
        </View>
      </View>

      {/* 2. Scrollable Body: flex: 1 claims all remaining vertical space between header & footer */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
      >
        <View style={styles.summaryCard}>
          <Text style={styles.cardLabel}>Current GPA</Text>
          <Text style={styles.cardValue}>3.85</Text>
        </View>

        {['CS 301: Data Structures', 'CS 320: Mobile Systems', 'MATH 240: Linear Algebra', 'ENG 210: Technical Writing', 'PHYS 202: Electromagnetism'].map(
          (course, index) => (
            <View key={index} style={styles.courseRow}>
              <Text style={styles.courseName}>{course}</Text>
              <Text style={styles.courseGrade}>A</Text>
            </View>
          )
        )}
      </ScrollView>

      {/* 3. Fixed Footer: Sits naturally at bottom because body has flex: 1 */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton}>
          <Text style={styles.footerButtonText}>Download Transcript</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    flexDirection: 'column', // Default in RN, explicitly stated for clarity
    backgroundColor: '#F1F5F9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#1E293B',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#93C5FD',
    fontSize: 12,
    fontWeight: '600',
  },
  body: {
    flex: 1, // Expands to fill available space and constrains ScrollView bounds
  },
  bodyContent: {
    padding: 16,
    gap: 12,
  },
  summaryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    padding: 20,
    borderRadius: 12,
  },
  cardLabel: {
    color: '#DBEAFE',
    fontSize: 16,
    fontWeight: '500',
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  courseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 10,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  courseGrade: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16A34A',
  },
  footer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    justifyContent: 'center',
  },
  footerButton: {
    backgroundColor: '#0F172A',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  footerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});