"use client";

import { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import store from "../store/store";
import { hydrateCart } from "../store/cartSlice";
import ScrollToTopButton from "./ScrollToTopButton";

function CartHydrator() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrateCart());
  }, [dispatch]);

  return null;
}

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <CartHydrator />
      <ToastContainer />
      {children}
      <ScrollToTopButton />
    </Provider>
  );
}
