import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { restoreDefaults } from '../store/bootstrap';
import { confirmAsync } from '../services/confirm';
import { notify } from '../services/notify';
import { exportSnapshot } from '../services/exportSnapshot';
import { RootState } from '../store';

export default function SettingsScreen() {
    const dispatch = useDispatch();

    const onRestore = async () => {
        const ok = await confirmAsync('Restore defaults', 'Replace current data with defaults?');
        if (!ok) return;
        await (dispatch as any)(restoreDefaults());
        notify('Defaults restored');
    };

    const state = useSelector((s: RootState) => ({
        familyMembers: s.familyMembers.items,
        medications: s.medications.items,
        pharmacies: s.pharmacies.items,
        doctors: s.doctors.items
    }));

    const onExport = async () => {
        try {
            const pathOrName = await exportSnapshot(state);
            notify(`Snapshot exported (${pathOrName})`);
        } catch (e) {
            notify('Export failed');
            console.error(e);
        }
    };

    return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>
      <View style={{ height: 12 }} />
      <Button title="Restore to defaults" color="#c00" onPress={onRestore} />
      <View style={{ height: 12 }} />
      <Button title="Export snapshot (JSON)" onPress={onExport} />
      <View style={{ height: 8 }} />
      <Text style={styles.help}>
        Tip: On web, this downloads a .json file. On iOS/Android, it opens the system share sheet.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    header: { fontSize: 20, fontWeight: '700' },
    help: { color:'#666', fontSize:12 }
});
