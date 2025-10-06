import { Group, myRubrics } from '@/types';
import apiSlice from './apiSlice';

export const myRubricsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    MyRubricsData: builder.query<{ groups: Group[] }, void>({
      query: () => ({
        url: `/groups/rubrics`,
        method: 'GET',
      }),
    }),
  
  }),
});
export const{useMyRubricsDataQuery} = myRubricsApi
