import { optionId, optionswithId } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OptionState {
  OptionCreated: optionswithId | null;
  OptionsList: optionswithId[];
  OptionEdit: optionswithId | null;
}

const initialState: OptionState = {
  OptionCreated: null,
  OptionsList: [],
  OptionEdit: null,
};

export const optionsSlice = createSlice({
  name: 'options',
  initialState,
  reducers: {
    setCreateOptions: (state, action: PayloadAction<optionswithId>) => {
      state.OptionCreated = action.payload;
    },
    setOptionsList: (state, action: PayloadAction<optionswithId[]>) => {
      state.OptionsList = action.payload;
    },
    setDeleteOption: (state, action: PayloadAction<optionId>) => {
      state.OptionsList = state.OptionsList.filter(
        (opts) => opts.id !== Number(action.payload.optId)
      );
    },
    setEditOption: (state, action: PayloadAction<optionswithId | null>) => {
      state.OptionEdit = action.payload;
    },
  },
});

export const { setCreateOptions, setOptionsList, setDeleteOption, setEditOption } =
  optionsSlice.actions;
