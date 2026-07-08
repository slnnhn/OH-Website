import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Audience = "users" | "care-teams" | "organizations";

export interface UiState {
  menuOpen: boolean;
  /** Persisted preference used to tailor audience-aware CTAs. */
  audience: Audience | null;
}

const initialState: UiState = {
  menuOpen: false,
  audience: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openMenu(state) {
      state.menuOpen = true;
    },
    closeMenu(state) {
      state.menuOpen = false;
    },
    toggleMenu(state) {
      state.menuOpen = !state.menuOpen;
    },
    setMenuOpen(state, action: PayloadAction<boolean>) {
      state.menuOpen = action.payload;
    },
    setAudience(state, action: PayloadAction<Audience | null>) {
      state.audience = action.payload;
    },
  },
});

export const { openMenu, closeMenu, toggleMenu, setMenuOpen, setAudience } =
  uiSlice.actions;

export default uiSlice.reducer;
