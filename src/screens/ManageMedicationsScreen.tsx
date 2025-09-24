import React from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { removeById as removeMed, persistMedications } from '../store/slices/medicationSlice';
import { useNavigation } from '@react-navigation/native';
import { confirmAsync } from '../services/confirm';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

export default function ManageMedicationsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch();
  const meds = useSelector((s: RootState) => s.medications.items);
  const members = useSelector((s: RootState) => s.familyMembers.items);

  const memberName = (id: string) => members.find(m => m.id === id)?.name ?? 'Unknown';

  const onDelete = async (id: string) => {
    const ok = await confirmAsync('Delete Medication', 'Are you sure you want to delete this medication?');
    if (!ok) return;
    dispatch(removeMed(id));
    await (dispatch as any)(persistMedications());
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Button title="Add" onPress={() => navigation.navigate('AddMedication')} />
      </View>

      <FlatList
        data={meds}
        keyExtractor={x => x.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name} • {item.dose}</Text>
              <Text style={{ color: '#555' }}>{memberName(item.familyMemberId)} • {item.frequencyPerDay}/day</Text>
            </View>
            <Button title="Edit" onPress={() => navigation.navigate('EditMedication', { id: item.id })} />
            <View style={{ width: 8 }} />
            <Button title="Delete" color="#c00" onPress={() => onDelete(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: '#777' }}>No medications yet.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  row: { flexDirection: 'row', marginBottom: 12 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16, fontWeight: '600' }
});
