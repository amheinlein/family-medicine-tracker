import React from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { confirmAsync } from '../services/confirm';
import { removeById as removePh, persistPharmacies } from '../store/slices/pharmacySlice';
import { useNavigation } from '@react-navigation/native';

export default function ManagePharmaciesScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const pharmacies = useSelector((s: RootState) => s.pharmacies.items);

  const onDelete = async (id: string) => {
  const ok = await confirmAsync('Delete Pharmacy', 'Are you sure you want to delete this pharmacy?');
  if (!ok) return;
  dispatch(removePh(id));
  await (dispatch as any)(persistPharmacies());
};

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Button title="Add" onPress={() => navigation.navigate('AddPharmacy')} />
      </View>
      <FlatList
        data={pharmacies}
        keyExtractor={x => x.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex:1 }}>
              <Text style={styles.title}>{item.name}</Text>
              {!!item.phone && <Text style={{ color:'#555' }}>{item.phone}</Text>}
            </View>
            <Button title="Delete" color="#c00" onPress={() => onDelete(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={{ color:'#777' }}>No pharmacies yet.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, padding:16, backgroundColor:'#fff' },
  row:{ flexDirection:'row', marginBottom:12 },
  item:{ flexDirection:'row', alignItems:'center', paddingVertical:10, borderBottomWidth:1, borderColor:'#eee' },
  title:{ fontSize:16, fontWeight:'600' }
});
