import { Group, myRubrics, RubricEvaluationId, RubricEvaluationPayload } from '@/types';
import apiSlice from './apiSlice';

export const myRubricsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    MyRubricsData: builder.query<{ groups: Group[] }, void>({
      query: () => ({
        url: `/groups/rubrics`,
        method: 'GET',
      }),
    }),
RubricsEvaluation: builder.mutation<
      { success: boolean; message: string },
      RubricEvaluationPayload
    >({
      query: (payload) => ({
        url: '/evaluation',
        method: 'POST',
        body: payload,
      }),
    }),
    RubricsEvaluationData: builder.query<
 RubricEvaluationPayload[] ,void
    >({
      query: (payload) => ({
        url: '/evaluation',
        method: 'GET',
        body: payload,
      }),
    }),
    RubricsEvaluationDelete: builder.mutation<
RubricEvaluationId,RubricEvaluationId
    >({
      query: ({id}) => ({
        url: `/evaluation/${id}`,
        method: 'Delete',
      }),
    }),
  }),
});
export const{useMyRubricsDataQuery, useRubricsEvaluationMutation, useRubricsEvaluationDataQuery,useRubricsEvaluationDeleteMutation} = myRubricsApi
