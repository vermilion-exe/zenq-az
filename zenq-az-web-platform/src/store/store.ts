import { configureStore } from '@reduxjs/toolkit';
import likedAdsSlice from './likedAdsSlice';
import filtersReducer from './filterSlice';
import userReducer from './userSlice';
import loginReducer from './loginSlice';
import languageReducer from './languageSlice';
import advertsReducer from './advertSlice';
 

export const store = configureStore({
  reducer: {
    likedAds: likedAdsSlice,
    filters: filtersReducer,
    user: userReducer,
    auth: loginReducer,
    language: languageReducer,
    adverts: advertsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
