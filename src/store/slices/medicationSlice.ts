import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Medication } from '../../models/Medication';
import { saveJSON, loadJSON } from '../../services/storageService';
import { AppDispatch } from '..';

type State = { items: Medication[] };
const initialState: State = { items: [] };
const KEY = 'medications';

const slice = createSlice({
  name: 'medications',
  initialState,
  reducers: {
    setAll(state, action: PayloadAction<Medication[]>) { state.items = action.payload; },
    addOne(state, action: PayloadAction<Medication>) { state.items.push(action.payload); },
    updateOne(state, action: PayloadAction<Medication>) {
      const i = state.items.findIndex(x => x.id === action.payload.id);
      if (i >= 0) state.items[i] = action.payload;
    },
    removeById(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    // NEW: mark filled -> reset quantityRemaining to maxQuantity
    markFilled(state, action: PayloadAction<string>) {
      const med = state.items.find(x => x.id === action.payload);
      if (!med) return;
      if (med.maxQuantity != null) {
        med.quantityRemaining = med.maxQuantity;
      }
    },
    // Optional: decrement inventory helper
    decrementOne(state, action: PayloadAction<{ id: string; amount?: number }>) {
      const med = state.items.find(x => x.id === action.payload.id);
      if (!med) return;
      const amt = action.payload.amount ?? 1;
      const q = med.quantityRemaining ?? 0;
      med.quantityRemaining = Math.max(0, q - amt);
    }
  }
});

export const { setAll, addOne, updateOne, removeById, markFilled, decrementOne } = slice.actions;
export default slice.reducer;

export const loadMedications = () => async (dispatch: AppDispatch) => {
  const data = await loadJSON<Medication[]>(KEY);
  if (data) dispatch(setAll(data));
};
export const persistMedications = () => async (_: AppDispatch, getState: any) => {
  const list: Medication[] = getState().medications.items;
  await saveJSON(KEY, list);
};
