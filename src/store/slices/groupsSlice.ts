import { group, groupId, groupWithId } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface GroupState {
  SelectedGroup: group | null;
  GroupList: groupWithId[];
  status: 'idle' | 'loading' | 'success' | 'failed';
  error: string | null;
  groupId: groupId | null;
}
const initialState: GroupState = {
  SelectedGroup: null,
  GroupList: [],
  status: 'idle',
  error: null,
  groupId: null,
};
export const groupSlice = createSlice({
  name: 'group',
  initialState,
  reducers: {
    setSelectedGroup: (state, action: PayloadAction<group>) => {
      state.SelectedGroup = action.payload;
    },
    setGroupList: (state, action: PayloadAction<groupWithId[]>) => {
      state.GroupList = action.payload;
    },
    setDeleteGroup: (state, action: PayloadAction<groupId>) => {
      state.GroupList = state.GroupList.filter((group) => group.id !== action.payload.id);
    },
    setEditGroup: (state, action: PayloadAction<groupWithId[]>) => {
      state.GroupList = action.payload;
    },
  },
});

export const { setSelectedGroup, setGroupList, setDeleteGroup, setEditGroup } = groupSlice.actions;
