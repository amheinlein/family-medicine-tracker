import { AppDispatch } from '.';
import { loadFamilyMembers, setAll as setMembers, persistFamilyMembers } from './slices/familyMemberSlice';
import { loadMedications, setAll as setMeds, persistMedications } from './slices/medicationSlice';
import { loadPharmacies, setAll as setPharm, persistPharmacies } from './slices/pharmacySlice';
import { loadDoctors, setAll as setDocs, persistDoctors } from './slices/doctorSlice';
import defaultData from '../config/defaultData.json';
import { loadJSON } from '../services/storageService';

export const bootstrap = () => async (dispatch: AppDispatch) => {
  await Promise.all([
    dispatch(loadFamilyMembers()),
    dispatch(loadMedications()),
    dispatch(loadPharmacies()),
    dispatch(loadDoctors())
  ]);

  const fm = await loadJSON('familyMembers');
  const meds = await loadJSON('medications');
  const ph = await loadJSON('pharmacies');
  const dc = await loadJSON('doctors');

  if (!fm && defaultData.familyMembers?.length) {
    dispatch(setMembers(defaultData.familyMembers as any));
    await dispatch(persistFamilyMembers());
  }
  if (!meds && defaultData.medications?.length) {
    dispatch(setMeds(defaultData.medications as any));
    await dispatch(persistMedications());
  }
  if (!ph && defaultData.pharmacies?.length) {
    dispatch(setPharm(defaultData.pharmacies as any));
    await dispatch(persistPharmacies());
  }
  if (!dc && defaultData.doctors?.length) {
    dispatch(setDocs(defaultData.doctors as any));
    await dispatch(persistDoctors());
  }
};

export const restoreDefaults = () => async (dispatch: AppDispatch) => {
  // Overwrite in-memory state from defaultData
  dispatch(setMembers((defaultData as any).familyMembers ?? []));
  dispatch(setMeds((defaultData as any).medications ?? []));
  dispatch(setPharm((defaultData as any).pharmacies ?? []));
  dispatch(setDocs((defaultData as any).doctors ?? []));

  // Persist to AsyncStorage so it survives app restarts
  await Promise.all([
    dispatch<any>(persistFamilyMembers()),
    dispatch<any>(persistMedications()),
    dispatch<any>(persistPharmacies()),
    dispatch<any>(persistDoctors()),
  ]);
};