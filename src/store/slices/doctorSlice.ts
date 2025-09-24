import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Doctor } from '../../models/Doctor';
import { saveJSON, loadJSON } from '../../services/storageService';
import { AppDispatch } from '..';

type State = { items: Doctor[] };
const initialState: State = { items: [] };
const KEY = 'doctors';

const slice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {
    setAll(state, action: PayloadAction<Doctor[]>) { state.items = action.payload; },
    addOne(state, action: PayloadAction<Doctor>) { state.items.push(action.payload); },
    updateOne(state, action: PayloadAction<Doctor>) {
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

export const loadDoctors = () => async (dispatch: AppDispatch) => {
  const data = await loadJSON<Doctor[]>(KEY);
  if (data) dispatch(setAll(data));
};
export const persistDoctors = () => async (_: AppDispatch, getState: any) => {
  const list: Doctor[] = getState().doctors.items;
  await saveJSON(KEY, list);
};
