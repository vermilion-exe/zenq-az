import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AdvertsState {
  totalPhoneAdverts: number | null;
}

const initialState: AdvertsState = {
  totalPhoneAdverts: 0,
};

const advertsSlice = createSlice({
  name: 'adverts',
  initialState,
  reducers: {
    setTotalPhoneAdverts: (state, action: PayloadAction<number>) => {
      state.totalPhoneAdverts = action.payload;
    },
  },
});

export const { setTotalPhoneAdverts } = advertsSlice.actions;
export default advertsSlice.reducer;