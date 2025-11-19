import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  phoneNumber: string;
}

const initialState: UserState = {
  phoneNumber: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setPhoneNumberInput(state, action: PayloadAction<string>) {
      state.phoneNumber = action.payload;
    },
    clearPhoneNumber(state) {
      state.phoneNumber = '';
    },
  },
});

export const { setPhoneNumberInput, clearPhoneNumber } = userSlice.actions;

export default userSlice.reducer;
