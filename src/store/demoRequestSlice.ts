import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Audience } from "./uiSlice";

export type DemoRequestStatus = "idle" | "submitting" | "success";

export interface DemoRequestFields {
  name: string;
  email: string;
  organization: string;
  role: string;
  audience: Audience | "";
  message: string;
}

export interface DemoRequestState extends DemoRequestFields {
  status: DemoRequestStatus;
}

const initialState: DemoRequestState = {
  name: "",
  email: "",
  organization: "",
  role: "",
  audience: "",
  message: "",
  status: "idle",
};

const demoRequestSlice = createSlice({
  name: "demoRequest",
  initialState,
  reducers: {
    updateField<K extends keyof DemoRequestFields>(
      state: DemoRequestState,
      action: PayloadAction<{ field: K; value: DemoRequestFields[K] }>,
    ) {
      const { field, value } = action.payload;
      (state[field] as DemoRequestFields[K]) = value;
    },
    setStatus(state, action: PayloadAction<DemoRequestStatus>) {
      state.status = action.payload;
    },
    resetForm() {
      return initialState;
    },
  },
});

export const { updateField, setStatus, resetForm } = demoRequestSlice.actions;

export default demoRequestSlice.reducer;
