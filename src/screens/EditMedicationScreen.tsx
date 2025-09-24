import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { updateOne as updateMed, persistMedications } from '../store/slices/medicationSlice';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';

export default function EditMedicationScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const med = useSelector((s: RootState) => s.medications.items.find(m => m.id === route.params?.id));
  const members = useSelector((s: RootState) => s.familyMembers.items);

  const [name, setName] = useState(med?.name ?? '');
  const [dose, setDose] = useState(med?.dose ?? '');
  const [frequencyPerDay, setFrequencyPerDay] = useState<string>(String(med?.frequencyPerDay ?? '1'));
  const [familyMemberId, setFamilyMemberId] = useState<string>(med?.familyMemberId ?? members[0]?.id ?? '');
  const [pillsRemaining, setPillsRemaining] = useState<string>(med?.pillsRemaining != null ? String(med.pillsRemaining) : '');
  const [totalDays, setTotalDays] = useState<string>(med?.totalDays != null ? String(med.totalDays) : '');

  const canSubmit = useMemo(() => name.trim().length > 0 && dose.trim().length > 0 && familyMemberId, [name, dose, familyMemberId]);

  const onSave = async () => {
    if (!med) return;
    if (!canSubmit) { Alert.alert('Missing info', 'Provide name, dose, and family member.'); return; }
    const updated = {
      ...med,
      name: name.trim(),
      dose: dose.trim(),
      frequencyPerDay: Math.max(0, parseInt(frequencyPerDay || '0', 10)),
      familyMemberId,
      pillsRemaining: pillsRemaining ? Math.max(0, parseInt(pillsRemaining, 10)) : undefined,
      totalDays: totalDays ? Math.max(1, parseInt(totalDays, 10)) : undefined
    };
    dispatch(updateMed(updated));
    await (dispatch as any)(persistMedications());
    Alert.alert('Saved', 'Medication updated.');
    navigation.goBack();
  };

  if (!med) return <View style={styles.container}><Text>Medication not found.</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Medication Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text style={styles.label}>Dose</Text>
      <TextInput value={dose} onChangeText={setDose} style={styles.input} />

      <Text style={styles.label}>Frequency Per Day</Text>
      <TextInput value={frequencyPerDay} onChangeText={setFrequencyPerDay} keyboardType="number-pad" style={styles.input} />

      <Text style={styles.label}>Family Member</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={familyMemberId} onValueChange={setFamilyMemberId}>
          {members.map(m => (<Picker.Item key={m.id} label={m.name} value={m.id} />))}
        </Picker>
      </View>

      <Text style={styles.label}>Pills Remaining (optional)</Text>
      <TextInput value={pillsRemaining} onChangeText={setPillsRemaining} keyboardType="number-pad" style={styles.input} />

      <Text style={styles.label}>Total Days (optional)</Text>
      <TextInput value={totalDays} onChangeText={setTotalDays} keyboardType="number-pad" style={styles.input} />

      <View style={{ marginTop:16 }}>
        <Button title="Save Changes" onPress={onSave} disabled={!canSubmit} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, padding:16, backgroundColor:'#fff' },
  label:{ marginTop:12, marginBottom:6, fontWeight:'600' },
  input:{ borderWidth:1, borderColor:'#e2e2e2', borderRadius:8, padding:10 },
  pickerWrap:{ borderWidth:1, borderColor:'#e2e2e2', borderRadius:8, overflow:'hidden' }
});
