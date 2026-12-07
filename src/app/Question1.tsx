import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

interface Item {
  id: string;
  title: string;
  subtitle: string;
}

const DATA: Item[] = Array.from({ length: 1000 }, (_, i) => ({
  id: `item-${i}`,
  title: `Transaction #${i + 1}`,
  subtitle: `Processed via Node ${i % 12} • Status: Verified`,
}));

const ListRow = React.memo(({ item }: { item: Item }) => (
  <View style={styles.row}>
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{item.id.split('-')[1]}</Text>
    </View>
    <View style={styles.rowContent}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  </View>
));

export default function ListComparisonScreen() {
  const [useFlatList, setUseFlatList] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.btn, !useFlatList && styles.btnActive]}
          onPress={() => setUseFlatList(false)}
        >
          <Text style={styles.btnText}>ScrollView (1,000)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, useFlatList && styles.btnActive]}
          onPress={() => setUseFlatList(true)}
        >
          <Text style={styles.btnText}>FlatList (1,000)</Text>
        </TouchableOpacity>
      </View>

      {useFlatList ? (
        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ListRow item={item} />}
          initialNumToRender={15}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          getItemLayout={(_, index) => ({
            length: 72,
            offset: 72 * index,
            index,
          })}
        />
      ) : (
        <ScrollView>
          {DATA.map((item) => (
            <ListRow key={item.id} item={item} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  controls: { flexDirection: 'row', padding: 12, gap: 8, backgroundColor: '#FFF' },
  btn: { flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#CBD5E1', alignItems: 'center' },
  btnActive: { backgroundColor: '#2563EB' },
  btnText: { color: '#FFF', fontWeight: '600' },
  row: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    backgroundColor: '#FFF',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: { color: '#1D4ED8', fontWeight: '700', fontSize: 12 },
  rowContent: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: '#0F172A' },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 2 },
});