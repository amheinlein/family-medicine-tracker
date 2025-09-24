import React from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { removeById as removeDoc, persistDoctors } from '../store/slices/doctorSlice';
import { useNavigation } from '@react-navigation/native';
import { confirmAsync } from '../services/confirm';

export default function ManageDoctorsScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const doctors = useSelector((s: RootState) => s.doctors.items);

  const onDelete = async (id: string) => {
  const ok = await confirmAsync('Delete Doctor', 'Are you sure you want to delete this doctor?');
  if (!ok) return;
  dispatch(removeDoc(id));
  await (dispatch as any)(persistDoctors());
};

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Button title="Add" onPress={() => navigation.navigate('AddDoctor')} />
      </View>
      <FlatList
        data={doctors}
        keyExtractor={x => x.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex:1 }}>
              <Text style={styles.title}>{item.name}</Text>
              {!!item.phone && <Text style={{ color:'#555' }}>{item.phone}</Text>}
              {!!item.patientPortalUrl && <Text style={{ color:'#555' }}>{item.patientPortalUrl}</Text>}
            </View>
            <Button title="Delete" color="#c00" onPress={() => onDelete(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={{ color:'#777' }}>No doctors yet.</Text>}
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
