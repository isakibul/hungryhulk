"use client";

import React, { useMemo, useState } from "react";
import { MdStarRate } from "react-icons/md";
import {
  FiChevronDown,
  FiSearch,
  FiShoppingBag,
  FiSliders,
  FiX,
} from "react-icons/fi";
import {
  IoCafeOutline,
  IoFlameOutline,
  IoGridOutline,
  IoMoonOutline,
  IoPizzaOutline,
  IoSunnyOutline,
} from "react-icons/io5";

const categoryIcons: Record<string, React.JSX.Element> = {
  All: <IoGridOutline />,
  Turkish: <IoFlameOutline />,
  Italian: <IoPizzaOutline />,
  Breakfast: <IoCafeOutline />,
  Lunch: <IoSunnyOutline />,
  Dinner: <IoMoonOutline />,
};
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

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: menuItems.length };
    for (const item of menuItems) {
      const cat = item.category || "Other";
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return counts;
  }, [menuItems]);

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

  const hasActiveFilters =
    selectedCategory !== "All" ||
    searchQuery.trim().length > 0 ||
    sortMode !== "default";

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortMode("default");
  };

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
          <div className="bg-white rounded-2xl px-4 sm:px-6 pt-4 sm:pt-5 pb-0 shadow-soft border border-[#e8e0d4] mb-8">
            <div className="flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center pb-4">
              <div className="relative flex-1">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-amber text-base pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, flavors, ingredients..."
                  aria-label="Search menu dishes"
                  className="w-full h-11 pl-11 pr-10 rounded-xl bg-cream/75 border border-[#e8e0d4] text-sm text-espresso placeholder:text-gray/70 focus:outline-none focus:bg-white focus:border-yellow focus:ring-2 focus:ring-yellow/20 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray hover:text-espresso p-1 rounded-lg hover:bg-black/5 transition-colors"
                  >
                    <FiX className="text-sm" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 shrink-0">
                <div className="relative inline-flex items-center w-full md:w-auto">
                  <FiSliders className="absolute left-3.5 text-amber text-sm pointer-events-none" />
                  <select
                    aria-label="Sort menu dishes"
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="appearance-none w-full md:w-auto h-11 pl-9 pr-9 rounded-xl bg-cream/75 border border-[#e8e0d4] text-sm font-semibold text-espresso hover:border-yellow/70 focus:outline-none focus:bg-white focus:border-yellow focus:ring-2 focus:ring-yellow/20 cursor-pointer transition-colors"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="rating">Sort: Top Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                  <FiChevronDown className="absolute right-3 text-gray text-sm pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="border-t border-black/[0.06] flex items-center justify-between gap-4">
              <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
                {Tags.map((tag, idx) => {
                  const isActive = tag.title === selectedCategory;
                  const count = categoryCounts[tag.title] ?? 0;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedCategory(tag.title)}
                      className={`group relative inline-flex items-center gap-2 px-3.5 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        isActive
                          ? "text-espresso"
                          : "text-espresso/55 hover:text-espresso"
                      }`}
                    >
                      <span
                        className={`text-base transition-colors ${
                          isActive
                            ? "text-amber"
                            : "text-gray/70 group-hover:text-amber"
                        }`}
                      >
                        {categoryIcons[tag.title] || <IoGridOutline />}
                      </span>
                      <span>{tag.title}</span>
                      <span
                        className={`text-[11px] font-bold tabular-nums ${
                          isActive ? "text-amber" : "text-gray/60"
                        }`}
                      >
                        ({count})
                      </span>
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-[#d97706] to-[#9a3412]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-3 shrink-0 py-2">
                <span className="text-xs font-medium text-gray whitespace-nowrap">
                  <strong className="text-espresso">
                    {filteredMenuItems.length}
                  </strong>{" "}
                  of {menuItems.length} dishes
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber hover:text-espresso px-2.5 py-1 rounded-lg hover:bg-cream whitespace-nowrap transition-colors"
                  >
                    <FiX className="text-sm" /> Reset
                  </button>
                )}
              </div>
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
              <p className="text-sm text-gray mb-6">
                Try clearing your search or choosing another category.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-primary px-6"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <Spinner />
      )}
    </section>
  );
}
