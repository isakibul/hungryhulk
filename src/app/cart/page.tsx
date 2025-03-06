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
    <section className="bg-stone font-rubik py-16 px-4 md:px-16 lg:px-32 xl:px-56 min-h-[60vh]">
      <h1 className="font-righteous text-3xl md:text-4xl font-bold text-center mb-10">
        Your Food Basket
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center max-w-lg mx-auto">
          <FaShoppingBasket className="text-5xl text-yellow mx-auto mb-4" />
          <p className="font-righteous text-2xl mb-2">Your cart is empty</p>
          <p className="text-sm text-gray mb-6">
            Explore our freshly prepared dishes and add your favorites to the basket.
          </p>
          <Link href="/menu">
            <button
              type="button"
              className="py-3 px-8 rounded-full bg-yellow text-black font-semibold shadow-sm hover:shadow-md transition"
            >
              Browse Menu
            </button>
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-stone/60 text-amber text-sm uppercase">
                  <th className="py-4 px-3 md:px-6 text-left">Product</th>
                  <th className="py-4 px-3 md:px-6 text-left">Quantity</th>
                  <th className="py-4 px-3 md:px-6 text-left">Price</th>
                  <th className="py-4 px-3 md:px-6 text-center">Remove</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((menu) => (
                  <tr key={menu._id} className="border-t border-stone">
                    <td className="py-4 px-3 md:px-6">
                      <div className="flex items-center">
                        <img
                          src={menu.imageUrl}
                          alt={menu.title}
                          className="hidden md:block w-12 h-12 object-cover rounded-lg mr-4"
                        />
                        <p className="text-sm md:text-base font-semibold">{menu.title}</p>
                      </div>
                    </td>
                    <td className="py-4 px-3 md:px-6">
                      <div className="flex items-center gap-2 md:gap-3">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          className="bg-yellow p-2 rounded-full disabled:opacity-40 transition"
                          onClick={() => dispatch(decreaseItemQuantity(menu._id))}
                          disabled={menu.quantity <= 1}
                        >
                          <FaMinus className="text-xs" />
                        </button>
                        <span className="text-base font-bold min-w-[20px] text-center">
                          {menu.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          className="bg-yellow p-2 rounded-full transition"
                          onClick={() => dispatch(increaseItemQuantity(menu._id))}
                        >
                          <FaPlus className="text-xs" />
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-3 md:px-6 text-sm md:text-lg font-bold">
                      ${menu.price}
                    </td>
                    <td className="py-4 px-3 md:px-6 text-center">
                      <button
                        type="button"
                        aria-label={`Remove ${menu.title}`}
                        className="text-amber hover:text-black text-xl transition"
                        onClick={() => dispatch(removeItem(menu._id))}
                      >
                        <IoClose />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md max-w-md ml-auto">
            <h2 className="font-righteous text-2xl mb-5">Order Summary</h2>
            <ul className="font-semibold space-y-2 text-sm md:text-base">
              <li className="flex justify-between py-2 border-b border-stone">
                <span className="text-gray">Total Quantity</span>
                <span>{totalQuantity}</span>
              </li>
              <li className="flex justify-between py-2 text-lg">
                <span>Total Amount</span>
                <span className="font-righteous text-2xl">${totalPrice}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-yellow py-3 px-5 rounded-full font-semibold mt-6 shadow-sm hover:shadow-md transition"
            >
              Go to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
