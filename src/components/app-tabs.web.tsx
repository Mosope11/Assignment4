import { Link, usePathname } from 'expo-router';
import { Tabs, TabSlot } from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AppTabs() {
  const pathname = usePathname();
  const isQuestion3 = pathname === '/Question3';

  return (
    <Tabs>
      <TabSlot style={styles.content} />
      <View style={styles.tabBar}>
        <Link href="/" asChild>
          <Pressable style={({ pressed }) => [styles.tab, !isQuestion3 && styles.selectedTab, pressed && styles.pressed]}>
            <Text style={[styles.label, !isQuestion3 && styles.selectedLabel]}>Question 4</Text>
          </Pressable>
        </Link>
        <Link href="/Question3" asChild>
          <Pressable style={({ pressed }) => [styles.tab, isQuestion3 && styles.selectedTab, pressed && styles.pressed]}>
            <Text style={[styles.label, isQuestion3 && styles.selectedLabel]}>Question 3</Text>
          </Pressable>
        </Link>
      </View>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  selectedTab: {
    backgroundColor: '#E0E1E6',
  },
  label: {
    color: '#60646C',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#000000',
  },
  pressed: {
    opacity: 0.7,
  },
});
