import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authSlice } from './slices/authSlice';
import { featureFlagsSlice } from './slices/featureFlagsSlice';
import { uiSlice } from './slices/uiSlice';
import { apiSlice } from './api/apiSlice';
import { groupSlice } from './slices/groupsSlice';
import { questionSlice } from './slices/questionsSlice';
import { optionsSlice } from './slices/optionsSlice';
import { myRubricsSlice } from './slices/myRubricsSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    featureFlags: featureFlagsSlice.reducer,
    ui: uiSlice.reducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
    data: groupSlice.reducer,
    ques: questionSlice.reducer,
    option: optionsSlice.reducer,
    myRubrics: myRubricsSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(apiSlice.middleware),
  devTools: import.meta.env.DEV,
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const { login, logout, setUser, setTokens, clearAuth } = authSlice.actions;
export const { toggleFeatureFlag, setFeatureFlags } = featureFlagsSlice.actions;
export const { setLoading, setError, clearError, setNotification, clearNotification } =
  uiSlice.actions;
export const { setSelectedGroup, setGroupList, setDeleteGroup, setEditGroup } = groupSlice.actions;
export const { setCreateQues, setDeleteQues, setEditQues, setQuesList } = questionSlice.actions;
export const { setCreateOptions, setOptionsList, setDeleteOption, setEditOption } =
  optionsSlice.actions;
export const { setmyRubrics, setGroup, setQuestion, setOption } = myRubricsSlice.actions;
