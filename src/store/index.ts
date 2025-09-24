import { configureStore } from '@reduxjs/toolkit';
import familyMemberReducer from './slices/familyMemberSlice';
import medicationReducer from './slices/medicationSlice';
import pharmacyReducer from './slices/pharmacySlice';
import doctorReducer from './slices/doctorSlice';

export const store = configureStore({
  reducer: {
    familyMembers: familyMemberReducer,
    medications: medicationReducer,
    pharmacies: pharmacyReducer,
    doctors: doctorReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
