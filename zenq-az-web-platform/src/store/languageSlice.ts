import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialLanguage = localStorage.getItem('selectedLanguage') || 'az';


const languageSlice = createSlice({
  name: 'language',
  initialState: initialLanguage,
  reducers: {
    setLanguage: (_state, action: PayloadAction<string>) => {
      localStorage.setItem('selectedLanguage', action.payload); 
      return action.payload;
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;



