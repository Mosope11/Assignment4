import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

interface PlatformCardProps {
  title: string;
  description: string;
}

export function PlatformCard({ title, description }: PlatformCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.platformTag}>
        Rendered on {Platform.OS === 'ios' ? 'iOS (CoreAnimation Shadow)' : 'Android (Material Elevation)'}
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

export default function Question3() {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Question 3</Text>
      <PlatformCard
        title="Platform-aware card"
        description="This card uses the native shadow style for the current platform."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 32,
  },
  screenTitle: {
    marginHorizontal: 16,
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  card: {
    backgroundColor: '#FFFFFF', // Mandatory on both platforms for shadow visibility
    borderRadius: 14,
    padding: 20,
    margin: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.14,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
        shadowColor: '#0F172A',
      },
    }),
  },
  platformTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
});