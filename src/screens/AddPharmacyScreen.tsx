import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { addOne as addPharmacy, persistPharmacies } from '../store/slices/pharmacySlice';
import { useNavigation } from '@react-navigation/native';

export default function AddPharmacyScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const canSubmit = useMemo(() => name.trim().length > 0, [name]);

  const onSave = async () => {
    if (!canSubmit) { Alert.alert('Missing info', 'Provide a name.'); return; }
    const item = { id: uuidv4(), name: name.trim(), phone: phone.trim() || undefined };
    dispatch(addPharmacy(item));
    await (dispatch as any)(persistPharmacies());
    Alert.alert('Saved', 'Pharmacy added.');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text style={styles.label}>Phone (optional)</Text>
      <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />
      <View style={{ marginTop:16 }}>
        <Button title="Save Pharmacy" onPress={onSave} disabled={!canSubmit} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, padding:16, backgroundColor:'#fff' },
  label:{ marginTop:12, marginBottom:6, fontWeight:'600' },
  input:{ borderWidth:1, borderColor:'#e2e2e2', borderRadius:8, padding:10 }
});
