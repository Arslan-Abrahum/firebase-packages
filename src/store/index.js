import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import packageSlice from './slices/package';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    packages: packageSlice,
  },
});