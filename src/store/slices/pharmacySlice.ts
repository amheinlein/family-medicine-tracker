import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Pharmacy } from '../../models/Pharmacy';
import { saveJSON, loadJSON } from '../../services/storageService';
import { AppDispatch } from '..';

type State = { items: Pharmacy[] };
const initialState: State = { items: [] };
const KEY = 'pharmacies';

const slice = createSlice({
  name: 'pharmacies',
  initialState,
  reducers: {
    setAll(state, action: PayloadAction<Pharmacy[]>) { state.items = action.payload; },
    addOne(state, action: PayloadAction<Pharmacy>) { state.items.push(action.payload); },
    updateOne(state, action: PayloadAction<Pharmacy>) {
      const i = state.items.findIndex(x => x.id === action.payload.id);
      if (i >= 0) state.items[i] = action.payload;
    },
    removeById(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    }
  }
});

export const { setAll, addOne, updateOne, removeById } = slice.actions;
export default slice.reducer;

export const loadPharmacies = () => async (dispatch: AppDispatch) => {
  const data = await loadJSON<Pharmacy[]>(KEY);
  if (data) dispatch(setAll(data));
};
export const persistPharmacies = () => async (_: AppDispatch, getState: any) => {
  const list: Pharmacy[] = getState().pharmacies.items;
  await saveJSON(KEY, list);
};
