import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../modules/Auth/authSlice";
import loaderReducer from "../redux/loaderSlice";
import menuReducer from "../redux/menuSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    loader: loaderReducer,
    menu: menuReducer,
  },
});