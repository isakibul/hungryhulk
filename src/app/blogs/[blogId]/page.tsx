"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeftLong } from "react-icons/fa6";
import useBlog from "../../../hooks/useBlog";
import Spinner from "../../../components/Spinner";

export default function BlogDetailsPage(): React.JSX.Element {
  const blogs = useBlog();
  const params = useParams<{ blogId: string }>();
  const blog = blogs.find((item) => item._id === params.blogId);

  if (!blog) {
    return (
      <div className="bg-stone py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <article className="bg-stone font-rubik py-14 px-6 md:px-20 lg:px-36 xl:px-64">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:underline mb-6"
      >
        <FaArrowLeftLong /> Back to Blogs
      </Link>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden p-6 md:p-10">
        <img
          src={blog.innerCoverURL}
          alt={blog.title}
          className="w-full max-h-[460px] object-cover rounded-xl mb-8"
        />
        <h1 className="text-2xl md:text-4xl font-bold font-righteous mb-6">
          {blog.title}
        </h1>
        <div className="text-justify text-sm md:text-base text-gray leading-relaxed space-y-5">
          {blog.description1 && <p>{blog.description1}</p>}
          {blog.description2 && <p>{blog.description2}</p>}
          {blog.description3 && <p>{blog.description3}</p>}
        </div>
      </div>
    </article>
  );
}
