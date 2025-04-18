"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeftLong, FaRegClock } from "react-icons/fa6";
import useBlog from "../../../hooks/useBlog";
import Spinner from "../../../components/Spinner";

export default function BlogDetailsPage(): React.JSX.Element {
  const blogs = useBlog();
  const params = useParams<{ blogId: string }>();
  const blog = blogs.find((item) => item._id === params.blogId);

  if (!blog) {
    return (
      <div className="bg-cream py-20">
        <Spinner />
      </div>
    );
  }

  const wordCount = [blog.description1, blog.description2, blog.description3]
    .filter(Boolean)
    .join(" ")
    .split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 180));

  return (
    <article className="max-w-4xl mx-auto py-14 px-6">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-espresso transition mb-8"
      >
        <FaArrowLeftLong /> Back to Journal
      </Link>

      <div className="bg-white rounded-3xl shadow-soft border border-black/5 overflow-hidden">
        {blog.innerCoverURL && (
          <img
            src={blog.innerCoverURL}
            alt={blog.title}
            className="w-full max-h-[460px] object-cover"
          />
        )}

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 text-xs font-semibold text-gray mb-4">
            <span className="bg-yellow/20 text-amber px-3 py-1 rounded-full">
              HungryHulk Journal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaRegClock /> {readingMinutes} min read
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl font-bold text-espresso leading-tight mb-8">
            {blog.title}
          </h1>

          <div className="text-base text-gray leading-relaxed space-y-6">
            {blog.description1 && <p>{blog.description1}</p>}
            {blog.description2 && <p>{blog.description2}</p>}
            {blog.description3 && <p>{blog.description3}</p>}
          </div>
        </div>
      </div>
    </article>
  );
}
