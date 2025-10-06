import {  groupId,  question, questionId, questionwithId } from '@/types';
import apiSlice from './apiSlice';

export const questionApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    QuestionName: builder.mutation<questionwithId, question>({
      query: ({id,text}) => ({
        url: `/questions/${id}`,
        method: 'POST',
        body:{text},
      }),
    }),
     QuestionData:builder.query<questionwithId[], groupId>({
      query: ({id}) => ({
        url: `/questions/${id}`,
        method: 'GET',
      }),
    }),
       DeleteQues:builder.mutation<questionId,questionId>({
        query:({id,quesId}) =>({
            url:`/questions/${id}/${quesId}`,
            method:'DELETE',
        }),
     }),
     EditQuestion:builder.mutation<questionId,questionId>({
        query:({id,text,quesId}) =>({
            url:`/questions/${id}/${quesId}`,
            method:'PATCH',
            body: { text },
        }),
     })
  }),
});


export const{
useQuestionNameMutation,
useQuestionDataQuery,
useDeleteQuesMutation,
useEditQuestionMutation,
} = questionApi