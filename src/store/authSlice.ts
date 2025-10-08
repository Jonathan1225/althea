import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState { user: string | null; token: string | null; }
const initialState: AuthState = { user: null, token: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (s, a: PayloadAction<{ user: string; token: string }>) => {
      s.user = a.payload.user; s.token = a.payload.token;
    },
    logout: (s) => { s.user = null; s.token = null; },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
