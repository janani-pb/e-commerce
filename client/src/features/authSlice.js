import { createSlice } from '@reduxjs/toolkit';

const user = JSON.parse(localStorage.getItem('vc_user') || 'null');
const accessToken = localStorage.getItem('vc_accessToken') || null;
const refreshToken = localStorage.getItem('vc_refreshToken') || null;

const authSlice = createSlice({
  name: 'auth',
  initialState: { user, accessToken, refreshToken },
  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      localStorage.setItem('vc_user', JSON.stringify(user));
      localStorage.setItem('vc_accessToken', accessToken);
      localStorage.setItem('vc_refreshToken', refreshToken);
    },
    setTokens: (state, action) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      localStorage.setItem('vc_accessToken', action.payload.accessToken);
      localStorage.setItem('vc_refreshToken', action.payload.refreshToken);
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('vc_user', JSON.stringify(state.user));
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('vc_user');
      localStorage.removeItem('vc_accessToken');
      localStorage.removeItem('vc_refreshToken');
    },
  },
});

export const { setCredentials, setTokens, updateUser, logout } = authSlice.actions;
export default authSlice.reducer;
