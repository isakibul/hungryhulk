"use client";

import React, { ReactNode, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import store, { AppDispatch } from "../store/store";
import { hydrateCart } from "../store/cartSlice";
import { AuthUser, hydrateAuth, logout, updateUser } from "../store/authSlice";
import api, { AUTH_TOKEN_KEY } from "../lib/api";
import ScrollToTopButton from "./ScrollToTopButton";

function AppHydrator(): null {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(hydrateCart());
    dispatch(hydrateAuth());

    const token =
      typeof window !== "undefined"
        ? window.localStorage.getItem(AUTH_TOKEN_KEY)
        : null;

    if (token) {
      api
        .get<{ data: AuthUser }>("/api/auth/me")
        .then((res) => {
          if (res.data.data) {
            dispatch(updateUser(res.data.data));
          }
        })
        .catch(() => {
          dispatch(logout());
        });
    }
  }, [dispatch]);

  return null;
}

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps): React.JSX.Element {
  return (
    <Provider store={store}>
      <AppHydrator />
      <ToastContainer
        position="top-center"
        autoClose={2500}
        theme="colored"
        hideProgressBar={false}
        newestOnTop
        toastClassName="!rounded-2xl !font-sans !text-sm !font-medium !shadow-elevated"
      />
      {children}
      <ScrollToTopButton />
    </Provider>
  );
}
