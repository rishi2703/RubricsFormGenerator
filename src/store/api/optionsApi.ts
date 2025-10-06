import { optionId, options, optionswithId, quesId } from '@/types';
import apiSlice from './apiSlice';

export const OptionsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    OptionName: builder.mutation<optionswithId, options>({
      query: ({ quesId, title, text }) => ({
        url: `/options/${quesId}`,
        method: 'POST',
        body: { title, text },
      }),
    }),
    OptionsData: builder.query<optionswithId[], quesId>({
      query: ({ quesId }) => ({
        url: `/options/${quesId}`,
        method: 'GET',
      }),
    }),
    DeleteOption: builder.mutation<optionId, {quesId:number,optId:number}>({
      query: ({ quesId, optId }) => {
        return {
          url: `/options/${quesId}/${optId}`,
          method: 'DELETE',
        };
      },
    }),
    EditOption: builder.mutation<optionswithId, optionswithId>({
      query: ({ id, text, questionId, title }) => ({
        url: `/options/${questionId}/${id}`,
        method: 'PATCH',
        body: { text, title },
      }),
    }),
  }),
});

export const {
  useOptionNameMutation,
  useOptionsDataQuery,
  useDeleteOptionMutation,
  useEditOptionMutation,
} = OptionsApi;
