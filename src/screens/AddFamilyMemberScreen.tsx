import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { v4 as uuidv4 } from 'uuid';
import { addOne as addFamilyMember } from '../store/slices/familyMemberSlice';
import { persistFamilyMembers } from '../store/slices/familyMemberSlice';
import { useNavigation } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';

export default function AddFamilyMemberScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [age, setAge] = useState<string>('');

  const doctors = useSelector((s: RootState) => s.doctors.items);
  const [primaryDoctorId, setPrimaryDoctorId] = useState<string>(doctors[0]?.id ?? '');


  const canSubmit = useMemo(() => name.trim().length > 0, [name]);

  const onSave = async () => {
    if (!canSubmit) {
      Alert.alert('Missing info', 'Please provide a name.');
      return;
    }
    const member = {
      id: uuidv4(),
      name: name.trim(),
      age: age ? Math.max(0, parseInt(age, 10)) : undefined,
      primaryDoctorId: primaryDoctorId || undefined
    };

    dispatch(addFamilyMember(member));
    await (dispatch as any)(persistFamilyMembers());
    Alert.alert('Saved', 'Family member added.');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} placeholder="e.g., Alex" style={styles.input} />

      <Text style={styles.label}>Age (optional)</Text>
      <TextInput
        value={age}
        onChangeText={setAge}
        placeholder="e.g., 40"
        keyboardType="number-pad"
        style={styles.input}
      />

      <View style={{ marginTop: 16 }}>
        <Button title="Save Family Member" onPress={onSave} disabled={!canSubmit} />
      </View>
      <Text style={styles.label}>Primary Doctor (optional)</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={primaryDoctorId} onValueChange={setPrimaryDoctorId}>
          <Picker.Item label="(None)" value="" />
          {doctors.map(d => (<Picker.Item key={d.id} label={`${d.name} • ${d.type}`} value={d.id} />))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { marginTop: 12, marginBottom: 6, fontWeight: '600' },
  input: {
    borderWidth: 1, borderColor: '#e2e2e2', borderRadius: 8, padding: 10
  },
  pickerWrap: {
    borderWidth: 1, borderColor: '#e2e2e2', borderRadius: 8, overflow: 'hidden'
  }
});
