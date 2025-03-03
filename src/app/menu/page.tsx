"use client";

import React, { useState } from "react";
import { MdStarRate } from "react-icons/md";
import { FiSearch } from "react-icons/fi";
import Tags from "../../assets/data/menu/menuTags";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { AppDispatch } from "../../store/store";
import { MenuItem } from "../../types";
import { toast } from "react-toastify";
import useMenu from "../../hooks/useMenu";
import Spinner from "../../components/Spinner";

export default function MenuPage(): React.JSX.Element {
  const menuItems = useMenu();
  const dispatch = useDispatch<AppDispatch>();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredMenuItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      (item.description || "").toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (dish: MenuItem) => {
    dispatch(addToCart(dish));
    toast.success(`${dish.title} added to Cart!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 bg-stone font-rubik">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-widest font-semibold text-amber mb-2">
          Freshly Prepared
        </p>
        <h1 className="font-righteous text-3xl md:text-5xl font-bold">
          Our Regular Menu Pack
        </h1>
      </div>

      {menuItems.length !== 0 ? (
        <div>
          <div className="max-w-md mx-auto mb-6 relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray text-lg" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-gray/20 shadow-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {Tags.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedCategory(tag.title)}
                className={`py-2 px-5 rounded-full font-semibold text-sm border transition duration-200 ${
                  tag.title === selectedCategory
                    ? "bg-yellow text-black border-yellow shadow-sm"
                    : "bg-white text-amber border-amber/30 hover:bg-yellow hover:text-black hover:border-yellow"
                }`}
              >
                {tag.title}
              </button>
            ))}
          </div>

          {filteredMenuItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMenuItems.map((menu, index) => (
                <div
                  key={menu._id || index}
                  className="bg-white rounded-xl overflow-hidden flex flex-col justify-between p-5 shadow-md hover:shadow-xl transition duration-300"
                >
                  <div>
                    <div className="overflow-hidden rounded-lg mb-4">
                      <img
                        src={menu.imageUrl}
                        alt={menu.title}
                        className="w-full h-48 object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                    <h2 className="font-righteous text-2xl text-center">{menu.title}</h2>
                    <div className="flex justify-center text-2xl text-yellow my-2">
                      {Array.from({ length: menu.ratings }, (_, idx) => (
                        <MdStarRate key={idx} />
                      ))}
                    </div>
                    <p className="text-sm text-gray text-center leading-relaxed">
                      {menu.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone">
                    <p className="font-righteous text-2xl text-black">${menu.price}</p>
                    <button
                      type="button"
                      className="rounded-full bg-yellow hover:opacity-90 font-semibold py-2 px-5 text-sm text-black shadow-sm transition duration-200"
                      onClick={() => handleAddToCart(menu)}
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm">
              <p className="font-righteous text-2xl text-amber mb-2">No dishes found</p>
              <p className="text-sm text-gray">Try a different search term or category.</p>
            </div>
          )}
        </div>
      ) : (
        <Spinner />
      )}
    </section>
  );
}
