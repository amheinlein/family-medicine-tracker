import React, { useMemo, useLayoutEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Button,
    Pressable
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { RootState } from '../store';
import { Medication } from '../models/Medication';
import { FamilyMember } from '../models/FamilyMember';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { markFilled, persistMedications } from '../store/slices/medicationSlice';
import { notify } from '../services/notify';

function medProgress(m: Medication) {
    // Only track progress for recurring meds via inventory
    if (!m.recurring) return 1; // non-recurring: treat as "complete"
    if (m.maxQuantity != null && m.maxQuantity > 0 && m.quantityRemaining != null) {
        // % left = remaining / max
        return Math.max(0, Math.min(1, m.quantityRemaining / m.maxQuantity));
    }
    // If we don't know inventory yet, show neutral 50%
    return 0.5;
}

function ProgressBar({ progress }: { progress: number }) {
    const pct = Math.round(progress * 100);
    return (
        <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${pct}%` }]} />
            <Text style={styles.progressText}>{pct}%</Text>
        </View>
    );
}

export default function HomeScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const dispatch = useDispatch();
    const members = useSelector((s: RootState) => s.familyMembers.items);
    const meds = useSelector((s: RootState) => s.medications.items);
    const doctors = useSelector((s: RootState) => s.doctors.items);
    const pharmacies = useSelector((s: RootState) => s.pharmacies.items);

    const nameOf = {
        member: (id?: string) => members.find(m => m.id === id)?.name ?? '—',
        doctor: (id?: string) => doctors.find(d => d.id === id)?.name ?? '—',
        pharmacy: (id?: string) => pharmacies.find(p => p.id === id)?.name ?? '—',
    };

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <Pressable
                    accessibilityRole="button"
                    hitSlop={10}
                    onPress={() => navigation.navigate('Settings')}
                    style={{ paddingHorizontal: 8, paddingVertical: 4 }}
                >
                    <Ionicons name="settings-outline" size={22} />
                </Pressable>
            ),
        });
    }, [navigation]);

    const grouped = useMemo(() => {
        const map: Record<string, Medication[]> = {};
        meds.forEach(m => {
            if (!map[m.familyMemberId]) map[m.familyMemberId] = [];
            map[m.familyMemberId].push(m);
        });
        return map;
    }, [meds]);

    const availableSoon = useMemo(() => {
        return meds.filter(m => m.recurring && (
            m.maxQuantity == null || m.quantityRemaining == null
                ? true
                : (m.quantityRemaining < m.maxQuantity)
        ));
    }, [meds]);

    const onFilled = async (id: string) => {
        dispatch(markFilled(id));
        await (dispatch as any)(persistMedications());
        notify('Medication filled');
    };
    return (
        <View style={styles.container}>
            <Text style={styles.header}>Family Overview</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                <Button title="Members" onPress={() => navigation.navigate('ManageFamilyMembers')} />
                <Button title="Medications" onPress={() => navigation.navigate('ManageMedications')} />
                <Button title="Pharmacies" onPress={() => navigation.navigate('ManagePharmacies')} />
                <Button title="Doctors" onPress={() => navigation.navigate('ManageDoctors')} />
            </View>
            <FlatList
                data={members}
                keyExtractor={(m: FamilyMember) => m.id}
                renderItem={({ item }) => {
                    const list = grouped[item.id] || [];
                    const recurring = list.filter(m => m.recurring);
                    const progress = recurring.length
                        ? recurring.map(medProgress).reduce((a, b) => a + b, 0) / recurring.length
                        : 1; // no recurring meds → show 100%
                    return (
                        <View style={styles.card}>
                            <Text style={styles.name}>{item.name}</Text>
                            <ProgressBar progress={progress} />
                            {list.map(m => (
                                <Text key={m.id} style={styles.medLine}>
                                    • {m.name}
                                    {m.recurring && (m.maxQuantity != null || m.quantityRemaining != null)
                                        ? ` — ${m.quantityRemaining ?? '?'} / ${m.maxQuantity ?? '?'} left`
                                        : ' — one-time'}
                                </Text>
                            ))}
                            {list.length === 0 && <Text style={styles.dim}>No medications</Text>}
                        </View>
                    );
                }}
                ListFooterComponent={
                    <View style={{ marginTop: 24 }}>
                        <Text style={styles.subHeader}>Available Soon</Text>
                        {availableSoon.length === 0 ? (
                            <Text style={styles.dim}>Nothing pending</Text>
                        ) : (
                            availableSoon.map(m => (
                                <View key={m.id} style={styles.soonRow}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.soonTitle}>{m.name}</Text>
                                        <Text style={styles.soonMeta}>
                                            {nameOf.member(m.familyMemberId)} • {nameOf.doctor(m.doctorId)} • {nameOf.pharmacy(m.pharmacyId)}
                                        </Text>
                                        {(m.maxQuantity != null && m.quantityRemaining != null) && (
                                            <Text style={styles.soonMeta}>
                                                {m.quantityRemaining}/{m.maxQuantity} remaining
                                            </Text>
                                        )}
                                    </View>
                                    <Button title="Filled" onPress={() => onFilled(m.id)} />
                                </View>
                            ))
                        )}
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    header: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
    subHeader: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
    card: { borderWidth: 1, borderColor: '#e2e2e2', borderRadius: 12, padding: 14, marginBottom: 12 },
    name: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
    progressBar: {
        height: 16, backgroundColor: '#f1f1f1', borderRadius: 10, overflow: 'hidden', marginBottom: 8
    },
    progressFill: {
        height: '100%', backgroundColor: '#3b82f6' // default RN blue; swap to UI lib later
    },
    progressText: { position: 'absolute', width: '100%', textAlign: 'center', fontSize: 11, color: '#222' },
    medLine: { marginTop: 2 },
    medSoon: { marginTop: 4 },
    dim: { color: '#777' },
    soonRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
    soonTitle: { fontWeight: '600' },
    soonMeta: { color: '#555' },
});
