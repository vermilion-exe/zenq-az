import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  phoneNumber: string;
  accessToken: string | null;
}

const initialState: AuthState = {
  phoneNumber: '',
  accessToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPhoneNumber(state, action: PayloadAction<string>) {
      state.phoneNumber = action.payload;
    },
    setAccessToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
    },
  },
});

export const { setPhoneNumber, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
