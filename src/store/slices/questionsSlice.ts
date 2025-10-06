import { questionId, questionwithId } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface QuestionState {
  createdQuestion: questionwithId | null;
  QuesList: questionwithId[];
  editedQuestion: questionId | null;
}

const initialState: QuestionState = {
  createdQuestion: null,
  QuesList: [],
  editedQuestion: null,
};

export const questionSlice = createSlice({
  name: 'question',
  initialState,
  reducers: {
    setCreateQues: (state, action: PayloadAction<questionwithId>) => {
      state.createdQuestion = action.payload;
    },
    setQuesList: (state, action: PayloadAction<questionwithId[]>) => {
      state.QuesList = action.payload;
    },
    setDeleteQues: (state, action: PayloadAction<questionId>) => {
      state.QuesList = state.QuesList.filter((ques) => Number(ques.id) !== action.payload.quesId);
    },
    setEditQues: (state, action: PayloadAction<questionId>) => {
      state.editedQuestion = action.payload;
    },
  },
});

export const { setCreateQues, setDeleteQues, setQuesList, setEditQues } = questionSlice.actions;
