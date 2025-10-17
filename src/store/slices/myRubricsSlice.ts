import { Group, myRubrics, Option, Question, RubricEvaluationId, RubricEvaluationPayload } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SurveyState {
  myRubricsList: Group[] | [];
  selectedGroup: Group | null;
  selectedQuestion: Question | null;
  selectedOptionsByQuestion: { [questionId: string]: Option | null };
  MyRubricEvalution:RubricEvaluationPayload[]|[]
}

const initialState: SurveyState = {
  myRubricsList:[],
  selectedGroup: null,
  selectedQuestion: null,
  selectedOptionsByQuestion: {},
   MyRubricEvalution:[]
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
    },
    setQuestion: (state, action: PayloadAction<Question | null>) => {
      state.selectedQuestion = action.payload;

    },
    setOption: (state, action: PayloadAction<{ questionId: string; option: Option | null }>) => {
 const { questionId, option } = action.payload;
      state.selectedOptionsByQuestion[questionId] = option;
    },
    setRubricEvalution:(state, action:PayloadAction<RubricEvaluationPayload[]>)=>{
  state.MyRubricEvalution = action.payload
    },
       setRubricEvalutionData:(state, action:PayloadAction<RubricEvaluationPayload[]>)=>{
  state.MyRubricEvalution = action.payload
    },
    setRubricEvalutionDelete:(state,action:PayloadAction<RubricEvaluationId>)=>{
  state.MyRubricEvalution = state.MyRubricEvalution.filter((evaluation) => evaluation.id !== action.payload.id);
    }
  },
});

export const { setmyRubrics, setGroup, setQuestion, setOption,setRubricEvalution, setRubricEvalutionData, setRubricEvalutionDelete } = myRubricsSlice.actions;
