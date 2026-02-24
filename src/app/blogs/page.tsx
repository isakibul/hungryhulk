"use client";

import React from "react";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import useBlog from "../../hooks/useBlog";
import Spinner from "../../components/Spinner";
import SectionHeading from "../../components/SectionHeading";

export default function BlogsPage(): React.JSX.Element {
  const blogs = useBlog();
  const [featured, ...rest] = blogs;

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <div className="mb-14">
        <SectionHeading
          eyebrow="Culinary Journal"
          title="Stories & Flavors from Our Kitchen"
          subtitle="Behind-the-scenes recipes, seasonal ingredient guides, and food stories curated by our chefs."
        />
      </div>

      {blogs.length !== 0 ? (
        <div className="space-y-12">
          {featured && (
            <article className="group bg-white rounded-3xl overflow-hidden shadow-soft border border-black/5 grid grid-cols-1 lg:grid-cols-12 hover:shadow-elevated transition duration-300">
              <div className="lg:col-span-7 overflow-hidden">
                <img
                  src={featured.blogImageUrl}
                  alt={featured.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-72 lg:h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-center">
                <span className="inline-block w-fit text-xs font-bold uppercase tracking-widest text-amber bg-yellow/20 px-3 py-1 rounded-full mb-4">
                  Featured Story
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-espresso mb-4 leading-snug">
                  {featured.title}
                </h2>
                <p className="text-sm text-gray leading-relaxed mb-6">
                  {featured.subDescription}
                </p>
                <Link href={`/blogs/${featured._id}`} className="btn-primary group w-fit">
                  Read Full Article
                  <FaArrowRightLong className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((blog) => (
                <article
                  className="group bg-white rounded-2xl overflow-hidden shadow-soft border border-black/5 hover:shadow-elevated hover:-translate-y-1 transition-[transform,box-shadow] duration-300 flex flex-col justify-between"
                  key={blog._id}
                >
                  <div>
                    <div className="overflow-hidden">
                      <img
                        src={blog.blogImageUrl}
                        alt={blog.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-52 object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-espresso mb-3 leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-gray leading-relaxed">
                        {blog.subDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      href={`/blogs/${blog._id}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-amber hover:text-espresso transition"
                    >
                      Read More <FaArrowRightLong />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : (
        <Spinner />
      )}
    </section>
  );
}
