import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Switch } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { addOne as addMedication } from '../store/slices/medicationSlice';
import { persistMedications } from '../store/slices/medicationSlice';
import { v4 as uuidv4 } from 'uuid';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

import { notify } from '../services/notify';

export default function AddMedicationScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const members = useSelector((s: RootState) => s.familyMembers.items);
  const doctors = useSelector((s: RootState) => s.doctors.items);
  const pharmacies = useSelector((s: RootState) => s.pharmacies.items);

  const [name, setName] = useState('');
  const [familyMemberId, setFamilyMemberId] = useState<string>(members[0]?.id ?? '');
  const [doctorId, setDoctorId] = useState<string>(doctors[0]?.id ?? '');
  const [pharmacyId, setPharmacyId] = useState<string>(pharmacies[0]?.id ?? '');
  const [recurring, setRecurring] = useState<boolean>(true);
  const [maxQuantity, setMaxQuantity] = useState<string>('30');
  const [quantityRemaining, setQuantityRemaining] = useState<string>('30');

  const canSubmit = useMemo(() => name.trim().length > 0 && familyMemberId, [name, familyMemberId]);

  const onSave = async () => {
    if (!canSubmit) { notify('Please provide a name and select a family member.'); return; }
    const med = {
      id: uuidv4(),
      name: name.trim(),
      recurring,
      maxQuantity: maxQuantity ? Math.max(0, parseInt(maxQuantity, 10)) : undefined,
      quantityRemaining: quantityRemaining ? Math.max(0, parseInt(quantityRemaining, 10)) : undefined,
      familyMemberId,
      doctorId: doctorId || undefined,
      pharmacyId: pharmacyId || undefined,
      startDate: new Date().toISOString()
    };
    dispatch(addMedication(med));
    await (dispatch as any)(persistMedications());
    notify('Medication added');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />

      <Text style={styles.label}>Family Member</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={familyMemberId} onValueChange={setFamilyMemberId}>
          {members.map(m => <Picker.Item key={m.id} label={m.name} value={m.id} />)}
        </Picker>
      </View>

      <Text style={styles.label}>Doctor (optional)</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={doctorId} onValueChange={setDoctorId}>
          <Picker.Item label="(None)" value="" />
          {doctors.map(d => <Picker.Item key={d.id} label={`${d.name} • ${d.type}`} value={d.id} />)}
        </Picker>
      </View>

      <Text style={styles.label}>Pharmacy (optional)</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={pharmacyId} onValueChange={setPharmacyId}>
          <Picker.Item label="(None)" value="" />
          {pharmacies.map(p => <Picker.Item key={p.id} label={p.name} value={p.id} />)}
        </Picker>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
        <Text style={{ marginRight: 8 }}>Recurring</Text>
        <Switch value={recurring} onValueChange={setRecurring} />
      </View>

      <Text style={styles.label}>Max Quantity</Text>
      <TextInput value={maxQuantity} onChangeText={setMaxQuantity} keyboardType="number-pad" style={styles.input} />

      <Text style={styles.label}>Quantity Remaining</Text>
      <TextInput value={quantityRemaining} onChangeText={setQuantityRemaining} keyboardType="number-pad" style={styles.input} />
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
