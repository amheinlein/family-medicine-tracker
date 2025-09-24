import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { updateOne as updateMember, persistFamilyMembers } from '../store/slices/familyMemberSlice';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function EditFamilyMemberScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const member = useSelector((s: RootState) => s.familyMembers.items.find(m => m.id === route.params?.id));

  const [name, setName] = useState(member?.name ?? '');
  const [age, setAge] = useState<string>(member?.age != null ? String(member.age) : '');

  const canSubmit = useMemo(() => name.trim().length > 0, [name]);

  const onSave = async () => {
    if (!member) return;
    if (!canSubmit) { Alert.alert('Missing info', 'Provide a name.'); return; }
    const updated = { ...member, name: name.trim(), age: age ? Math.max(0, parseInt(age, 10)) : undefined };
    dispatch(updateMember(updated));
    await (dispatch as any)(persistFamilyMembers());
    Alert.alert('Saved', 'Family member updated.');
    navigation.goBack();
  };

  if (!member) return <View style={styles.container}><Text>Member not found.</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />

      <Text style={styles.label}>Age (optional)</Text>
      <TextInput value={age} onChangeText={setAge} keyboardType="number-pad" style={styles.input} />

      <View style={{ marginTop:16 }}>
        <Button title="Save Changes" onPress={onSave} disabled={!canSubmit} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex:1, padding:16, backgroundColor:'#fff' },
  label: { marginTop:12, marginBottom:6, fontWeight:'600' },
  input: { borderWidth:1, borderColor:'#e2e2e2', borderRadius:8, padding:10 }
});
