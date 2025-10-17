import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from "../lib/api";

export type UserRole = "CUSTOMER" | "ADMIN";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  hydrated: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  hydrated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth: (state) => {
      if (typeof window === "undefined") {
        state.hydrated = true;
        return;
      }
      try {
        const storedToken = window.localStorage.getItem(AUTH_TOKEN_KEY);
        const storedUser = window.localStorage.getItem(AUTH_USER_KEY);
        if (storedToken && storedUser) {
          state.token = storedToken;
          state.user = JSON.parse(storedUser) as AuthUser;
        }
      } catch {
        window.localStorage.removeItem(AUTH_TOKEN_KEY);
        window.localStorage.removeItem(AUTH_USER_KEY);
      }
      state.hydrated = true;
    },

    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.hydrated = true;
      if (typeof window !== "undefined") {
        window.localStorage.setItem(AUTH_TOKEN_KEY, action.payload.token);
        window.localStorage.setItem(
          AUTH_USER_KEY,
          JSON.stringify(action.payload.user)
        );
      }
    },

    updateUser: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          AUTH_USER_KEY,
          JSON.stringify(action.payload)
        );
      }
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.hydrated = true;
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(AUTH_TOKEN_KEY);
        window.localStorage.removeItem(AUTH_USER_KEY);
      }
    },
  },
});

export const { hydrateAuth, setCredentials, updateUser, logout } =
  authSlice.actions;

export default authSlice.reducer;
