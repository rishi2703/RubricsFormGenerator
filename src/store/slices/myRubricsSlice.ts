import { Group, myRubrics, Option, Question } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SurveyState {
  myRubricsList: Group[] | null;
  selectedGroup: Group | null;
  selectedQuestion: Question | null;
  selectedOption: Option | null;
}

const initialState: SurveyState = {
  myRubricsList: null,
  selectedGroup: null,
  selectedQuestion: null,
  selectedOption: null,
};

export const myRubricsSlice = createSlice({
  name: 'myRubrics',
  initialState,
  reducers: {
    setmyRubrics: (state, action: PayloadAction<Group[]>) => {
      state.myRubricsList = action.payload;
    },
    setGroup: (state, action: PayloadAction<Group | null>) => {
      state.selectedGroup = action.payload;
      state.selectedQuestion = null;
      state.selectedOption = null;
    },
    setQuestion: (state, action: PayloadAction<Question | null>) => {
      state.selectedQuestion = action.payload;
      state.selectedOption = null;
    },
    setOption: (state, action: PayloadAction<Option | null>) => {
      state.selectedOption = action.payload;
    },
  },
});

export const { setmyRubrics, setGroup, setQuestion, setOption } = myRubricsSlice.actions;
