import React from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { removeById as removeMember, persistFamilyMembers } from '../store/slices/familyMemberSlice';
import { useNavigation } from '@react-navigation/native';
import { confirmAsync } from '../services/confirm';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

export default function ManageFamilyMembersScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch();
  const members = useSelector((s: RootState) => s.familyMembers.items);

const onDelete = async (id: string) => {
  const ok = await confirmAsync('Delete Member', 'Are you sure you want to delete this family member?');
  if (!ok) return;
  dispatch(removeMember(id));
  await (dispatch as any)(persistFamilyMembers());
};

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Button title="Add" onPress={() => navigation.navigate('AddFamilyMember')} />
      </View>

      <FlatList
        data={members}
        keyExtractor={x => x.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name}{item.age != null ? ` • ${item.age}` : ''}</Text>
            </View>
            <Button title="Edit" onPress={() => navigation.navigate('EditFamilyMember', { id: item.id })} />
            <View style={{ width: 8 }} />
            <Button title="Delete" color="#c00" onPress={() => onDelete(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: '#777' }}>No family members yet.</Text>}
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
