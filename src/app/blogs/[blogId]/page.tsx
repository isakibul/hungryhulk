"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeftLong, FaRegClock } from "react-icons/fa6";
import api from "../../../lib/api";
import { BlogItem } from "../../../types";
import Spinner from "../../../components/Spinner";

export default function BlogDetailsPage(): React.JSX.Element {
  const params = useParams<{ blogId: string }>();
  const [blog, setBlog] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    const fetchBlog = async () => {
      if (!params?.blogId) {
        setLoading(false);
        setNotFound(true);
        return;
      }

      setLoading(true);
      setNotFound(false);
      try {
        const response = await api.get<{ data: BlogItem }>(
          `/api/blog/${params.blogId}`
        );
        if (isMounted) {
          setBlog(response.data.data ?? null);
          if (!response.data.data) {
            setNotFound(true);
          }
        }
      } catch (error) {
        console.error("Error fetching blog details:", error);
        if (isMounted) {
          setNotFound(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBlog();

    return () => {
      isMounted = false;
    };
  }, [params?.blogId]);

  if (loading) {
    return (
      <div className="bg-cream py-20">
        <Spinner />
      </div>
    );
  }

  if (notFound || !blog) {
    return (
      <section className="max-w-3xl mx-auto py-20 px-6 text-center">
        <div className="bg-white rounded-3xl shadow-soft border border-black/5 p-12">
          <h1 className="font-display text-3xl font-bold text-espresso mb-3">
            Article Not Found
          </h1>
          <p className="text-sm text-gray mb-7">
            The journal story you are looking for may have been moved or removed.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 py-3 px-7 rounded-full bg-espresso text-white font-semibold text-sm hover:bg-amber transition"
          >
            <FaArrowLeftLong /> Back to Journal
          </Link>
        </div>
      </section>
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
