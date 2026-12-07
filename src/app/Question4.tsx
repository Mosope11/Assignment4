import { Platform } from 'react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export const theme = {
  colors: {
    primary: '#2563EB',
    primaryDark: '#1D4ED8',
    primarySoft: '#DBEAFE',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textInverse: '#FFFFFF',
    border: '#E2E8F0',
    success: '#16A34A',
    danger: '#DC2626',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radii: {
    sm: 6,
    md: 12,
    lg: 16,
    full: 9999,
  },
  typography: {
    h1: {
      fontSize: 24,
      fontWeight: '700' as const,
      lineHeight: 32,
    },
    h2: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 15,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    caption: {
      fontSize: 12,
      fontWeight: '600' as const,
      lineHeight: 16,
    },
  },
  shadows: {
    card: Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
      default: {},
    }),
  },
} as const;

export type Theme = typeof theme;

const palette = [
  ['Primary', theme.colors.primary],
  ['Primary dark', theme.colors.primaryDark],
  ['Primary soft', theme.colors.primarySoft],
  ['Success', theme.colors.success],
  ['Danger', theme.colors.danger],
] as const;

export default function Question4() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.eyebrow}>ASSIGNMENT 4</Text>
      <Text style={styles.title}>Question 4</Text>
      <Text style={styles.description}>
        A preview of the reusable colors, spacing, typography, and card styles in this theme.
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Color palette</Text>
        {palette.map(([label, color]) => (
          <View key={label} style={styles.colorRow}>
            <View style={[styles.swatch, { backgroundColor: color }]} />
            <Text style={styles.colorLabel}>{label}</Text>
            <Text style={styles.colorValue}>{color}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.card, theme.shadows.card]}>
        <Text style={styles.sectionTitle}>Typography</Text>
        <Text style={styles.headingSample}>Reusable heading</Text>
        <Text style={styles.bodySample}>
          Shared theme tokens keep the app&apos;s screens visually consistent.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Spacing scale</Text>
        {Object.entries(theme.spacing).map(([label, value]) => (
          <View key={label} style={styles.spacingRow}>
            <Text style={styles.colorLabel}>{label}</Text>
            <View style={[styles.spacingBar, { width: value * 2 }]} />
            <Text style={styles.colorValue}>{value}px</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  eyebrow: {
    color: theme.colors.primary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.h1.fontSize,
    fontWeight: theme.typography.h1.fontWeight,
    lineHeight: theme.typography.h1.lineHeight,
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    marginBottom: theme.spacing.sm,
  },
  card: {
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight,
    lineHeight: theme.typography.h2.lineHeight,
    marginBottom: theme.spacing.xs,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  swatch: {
    width: 24,
    height: 24,
    borderRadius: theme.radii.sm,
  },
  colorLabel: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
  },
  colorValue: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
  headingSample: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight,
    lineHeight: theme.typography.h2.lineHeight,
  },
  bodySample: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
  },
  spacingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  spacingBar: {
    height: theme.spacing.xs,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.primary,
  },
});