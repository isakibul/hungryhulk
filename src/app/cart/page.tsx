"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  getCartTotal,
  removeItem,
  decreaseItemQuantity,
  increaseItemQuantity,
} from "../../store/cartSlice";
import { AppDispatch, RootState } from "../../store/store";
import { IoClose } from "react-icons/io5";
import { FaPlus, FaMinus, FaShoppingBasket } from "react-icons/fa";
import SectionHeading from "../../components/SectionHeading";

export default function CartPage(): React.JSX.Element {
  const { cart, totalQuantity, totalPrice } = useSelector(
    (state: RootState) => state.allCart
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cart, dispatch]);

  const handleCheckout = () => {
    toast.success("Order placed! Thank you for ordering from HungryHulk.");
  };

  return (
    <section className="max-w-6xl mx-auto py-16 px-6 min-h-[65vh]">
      <div className="mb-12">
        <SectionHeading
          eyebrow="Checkout"
          title="Your Food Basket"
          subtitle="Review your selected dishes and adjust quantities before placing your order."
        />
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-soft border border-black/5 p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-yellow/20 text-amber flex items-center justify-center text-3xl mx-auto mb-5">
            <FaShoppingBasket />
          </div>
          <h3 className="font-display text-2xl font-bold text-espresso mb-2">
            Your basket is empty
          </h3>
          <p className="text-sm text-gray mb-7">
            Explore our freshly prepared dishes and add your favorites to get started.
          </p>
          <Link href="/menu">
            <button
              type="button"
              className="py-3 px-8 rounded-full bg-espresso text-white font-semibold text-sm hover:bg-amber transition"
            >
              Browse Menu
            </button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((menu) => (
              <div
                key={menu._id}
                className="bg-white rounded-2xl p-4 sm:p-5 shadow-soft border border-black/5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={menu.imageUrl}
                    alt={menu.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-espresso truncate">
                      {menu.title}
                    </h3>
                    <p className="text-sm font-semibold text-amber mt-0.5">
                      ${menu.price} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center gap-2 bg-cream rounded-full p-1 border border-black/5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-espresso shadow-sm disabled:opacity-40 hover:bg-yellow transition"
                      onClick={() => dispatch(decreaseItemQuantity(menu._id))}
                      disabled={menu.quantity <= 1}
                    >
                      <FaMinus className="text-[10px]" />
                    </button>
                    <span className="text-sm font-bold min-w-[20px] text-center">
                      {menu.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-espresso shadow-sm hover:bg-yellow transition"
                      onClick={() => dispatch(increaseItemQuantity(menu._id))}
                    >
                      <FaPlus className="text-[10px]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${menu.title}`}
                    className="p-2 rounded-full text-gray hover:text-espresso hover:bg-cream transition"
                    onClick={() => dispatch(removeItem(menu._id))}
                  >
                    <IoClose className="text-xl" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-white rounded-3xl p-7 shadow-soft border border-black/5 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl font-bold text-espresso mb-6">
              Order Summary
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between text-gray">
                <span>Total Items</span>
                <span className="font-semibold text-espresso">{totalQuantity}</span>
              </li>
              <li className="flex justify-between text-gray">
                <span>Delivery</span>
                <span className="font-semibold text-amber">Free</span>
              </li>
              <li className="flex justify-between items-baseline pt-4 border-t border-black/10">
                <span className="font-bold text-espresso text-base">Total</span>
                <span className="font-display text-3xl font-bold text-espresso">
                  ${totalPrice}
                </span>
              </li>
            </ul>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-espresso text-white py-3.5 px-6 rounded-full font-semibold text-sm mt-7 shadow-md hover:bg-amber transition"
            >
              Place Order
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
