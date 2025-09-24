import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { Picker } from '@react-native-picker/picker';
import { addOne as addDoctor, persistDoctors } from '../store/slices/doctorSlice';
import { useNavigation } from '@react-navigation/native';
import { DoctorType } from '../models/Doctor';

export default function AddDoctorScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<DoctorType>('Primary Care');

  const canSubmit = useMemo(() => name.trim().length > 0, [name]);

  const onSave = async () => {
    if (!canSubmit) { Alert.alert('Missing info', 'Provide a name.'); return; }
    const item = {
      id: uuidv4(),
      name: name.trim(),
      phone: phone.trim() || undefined,
      patientPortalUrl: url.trim() || undefined,
      type
    };
    dispatch(addDoctor(item));
    await (dispatch as any)(persistDoctors());
    Alert.alert('Saved', 'Doctor added.');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text style={styles.label}>Phone (optional)</Text>
      <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />
      <Text style={styles.label}>Patient Portal URL (optional)</Text>
      <TextInput value={url} onChangeText={setUrl} autoCapitalize="none" style={styles.input} />
      <View style={{ marginTop:16 }}>
        <Button title="Save Doctor" onPress={onSave} disabled={!canSubmit} />
      </View>
       <Text style={styles.label}>Type</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={type} onValueChange={(v) => setType(v)}>
          <Picker.Item label="Primary Care" value="Primary Care" />
          <Picker.Item label="Psychiatrist" value="Psychiatrist" />
        </Picker>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, padding:16, backgroundColor:'#fff' },
  label:{ marginTop:12, marginBottom:6, fontWeight:'600' },
  input:{ borderWidth:1, borderColor:'#e2e2e2', borderRadius:8, padding:10 },
  pickerWrap: {
    borderWidth: 1, borderColor: '#e2e2e2', borderRadius: 8, overflow: 'hidden'
  }
});
