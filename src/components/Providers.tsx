"use client";

import React, { ReactNode, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import store, { AppDispatch } from "../store/store";
import { hydrateCart } from "../store/cartSlice";
import ScrollToTopButton from "./ScrollToTopButton";

function CartHydrator(): null {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(hydrateCart());
  }, [dispatch]);

  return null;
}

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps): React.JSX.Element {
  return (
    <Provider store={store}>
      <CartHydrator />
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="dark"
        toastClassName="!rounded-xl !font-sans !text-sm"
      />
      {children}
      <ScrollToTopButton />
    </Provider>
  );
}
