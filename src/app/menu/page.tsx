"use client";

import React, { useMemo, useState } from "react";
import { MdStarRate } from "react-icons/md";
import { FiSearch, FiShoppingBag, FiX } from "react-icons/fi";
import Tags from "../../assets/data/menu/menuTags";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { AppDispatch, RootState } from "../../store/store";
import { parsePrice } from "../../lib/format";
import { MenuItem } from "../../types";
import { toast } from "react-toastify";
import useMenu from "../../hooks/useMenu";
import Spinner from "../../components/Spinner";
import SectionHeading from "../../components/SectionHeading";

type SortMode = "default" | "price-asc" | "price-desc" | "rating";

export default function MenuPage(): React.JSX.Element {
  const menuItems = useMenu();
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.allCart.cart);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortMode, setSortMode] = useState<SortMode>("default");

  const cartQuantityById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item._id] = item.quantity;
    }
    return map;
  }, [cart]);

  const filteredMenuItems = useMemo(() => {
    const filtered = menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        (item.description || "")
          .toLowerCase()
          .includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortMode === "price-asc") {
      return [...filtered].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    }
    if (sortMode === "price-desc") {
      return [...filtered].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    if (sortMode === "rating") {
      return [...filtered].sort((a, b) => b.ratings - a.ratings);
    }
    return filtered;
  }, [menuItems, selectedCategory, searchQuery, sortMode]);

  const handleAddToCart = (dish: MenuItem) => {
    dispatch(addToCart(dish));
    toast.success(`${dish.title} added to your basket!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <SectionHeading
          eyebrow="Our Menu"
          title="Handcrafted Dishes for Every Craving"
          subtitle="Filter by cuisine, search your favorites, and add freshly made plates straight to your basket."
        />
      </div>

      {menuItems.length !== 0 ? (
        <div>
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white rounded-2xl p-4 shadow-soft border border-black/5 mb-8">
            <div className="relative w-full md:max-w-md">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray text-lg" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, flavors, ingredients..."
                aria-label="Search menu dishes"
                className="w-full pl-11 pr-10 py-2.5 rounded-xl bg-cream border border-black/5 text-sm focus:outline-none focus:border-yellow"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray hover:text-espresso p-1"
                >
                  <FiX className="text-sm" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <span className="text-xs font-semibold text-gray uppercase tracking-wider">
                Sort:
              </span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="py-2.5 px-4 rounded-xl bg-cream border border-black/5 text-sm font-medium text-espresso focus:outline-none focus:border-yellow"
              >
                <option value="default">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="mb-10 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-white p-1.5 rounded-2xl border border-[#e8e0d4] shadow-soft">
              {Tags.map((tag, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedCategory(tag.title)}
                  className={`py-2 px-5 rounded-xl font-semibold text-sm transition-colors duration-200 ${
                    tag.title === selectedCategory
                      ? "bg-gradient-to-b from-[#2c2724] to-[#171412] text-white shadow-sm"
                      : "text-espresso/70 hover:text-espresso hover:bg-cream"
                  }`}
                >
                  {tag.title}
                </button>
              ))}
            </div>
          </div>

          {filteredMenuItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMenuItems.map((menu, index) => {
                const inCartQty = cartQuantityById[menu._id] || 0;
                return (
                  <div
                    key={menu._id || index}
                    className="group bg-white rounded-2xl overflow-hidden border border-black/5 flex flex-col justify-between p-4 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-[transform,box-shadow] duration-300"
                  >
                    <div>
                      <div className="relative overflow-hidden rounded-xl mb-4">
                        <img
                          src={menu.imageUrl}
                          alt={menu.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                        />
                        {inCartQty > 0 && (
                          <span className="absolute top-3 left-3 bg-espresso text-yellow text-xs font-bold px-2.5 py-1 rounded-full shadow">
                            {inCartQty} in basket
                          </span>
                        )}
                        <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-espresso text-xs font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                          <MdStarRate className="text-yellow text-base" />
                          {menu.ratings}.0
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-espresso">
                        {menu.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray leading-relaxed mt-2 line-clamp-3">
                        {menu.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-black/5">
                      <p className="font-display text-2xl font-bold text-espresso">
                        ${menu.price}
                      </p>
                      <button
                        type="button"
                        className="btn-accent py-2 px-4 text-xs sm:text-sm"
                        onClick={() => handleAddToCart(menu)}
                      >
                        <FiShoppingBag /> {inCartQty > 0 ? "Add More" : "Add"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl shadow-soft border border-black/5">
              <p className="font-display text-2xl font-bold text-espresso mb-2">
                No matching dishes found
              </p>
              <p className="text-sm text-gray">
                Try clearing your search or choosing another category.
              </p>
            </div>
          )}
        </div>
      ) : (
        <Spinner />
      )}
    </section>
  );
}
