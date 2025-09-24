import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FamilyMember } from '../../models/FamilyMember';
import { saveJSON, loadJSON } from '../../services/storageService';
import { AppDispatch } from '..';

type State = { items: FamilyMember[] };
const initialState: State = { items: [] };
const KEY = 'familyMembers';

const slice = createSlice({
  name: 'familyMembers',
  initialState,
  reducers: {
    setAll(state, action: PayloadAction<FamilyMember[]>) { state.items = action.payload; },
    addOne(state, action: PayloadAction<FamilyMember>) { state.items.push(action.payload); },
    updateOne(state, action: PayloadAction<FamilyMember>) {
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

export const loadFamilyMembers = () => async (dispatch: AppDispatch) => {
  const data = await loadJSON<FamilyMember[]>(KEY);
  if (data) dispatch(setAll(data));
};
export const persistFamilyMembers = () => async (_: AppDispatch, getState: any) => {
  const list: FamilyMember[] = getState().familyMembers.items;
  await saveJSON(KEY, list);
};
