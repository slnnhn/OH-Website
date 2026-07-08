import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./uiSlice";
import demoRequestReducer from "./demoRequestSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      ui: uiReducer,
      demoRequest: demoRequestReducer,
    },
  });

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
