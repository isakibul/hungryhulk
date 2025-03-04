"use client";

import React from "react";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import useBlog from "../../hooks/useBlog";
import Spinner from "../../components/Spinner";

export default function BlogsPage(): React.JSX.Element {
  const blogs = useBlog();

  return (
    <section className="bg-stone font-rubik py-16 px-6 md:px-16 lg:px-28 xl:px-44">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-widest font-semibold text-amber mb-2">
          Culinary Journal
        </p>
        <h1 className="font-righteous text-3xl md:text-5xl font-bold">
          All About Foods
        </h1>
        <p className="mt-3 text-sm md:text-base text-gray">
          Stories, recipes, and culinary inspiration from the HungryHulk kitchen.
        </p>
      </div>
      {blogs.length !== 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <article
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between"
              key={blog._id}
            >
              <div>
                <div className="overflow-hidden">
                  <img
                    src={blog.blogImageUrl}
                    alt={blog.title}
                    className="w-full h-60 object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-righteous text-2xl mb-3">{blog.title}</h2>
                  <p className="text-sm text-gray leading-relaxed mb-5">
                    {blog.subDescription}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link href={`/blogs/${blog._id}`}>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full bg-yellow text-black font-semibold text-sm shadow-sm hover:shadow-md transition"
                  >
                    Read More <FaArrowRightLong />
                  </button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Spinner />
      )}
    </section>
  );
}
