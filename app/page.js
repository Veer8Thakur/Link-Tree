"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [text, setText] = useState("");

  const createTree = () => {
    if (text.trim()) {
      router.push(`/generate?handle=${text}`);
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 via-[#254f1a] to-black min-h-screen grid md:grid-cols-2 grid-cols-1 items-center px-8 py-16">
        {/* Left Side */}
        <div className="flex flex-col justify-center gap-6 text-yellow-300">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent animate-pulse">
              Everything you are.
            </span>
            <br /> In one simple link in bio.
          </h1>
          <p className="text-lg md:text-xl text-yellow-100 mt-2">
            Join 50M+ people using Linktree. One link to share everything you create, curate, and sell — from Instagram, TikTok, Twitter, YouTube, and beyond.
          </p>

          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="px-4 py-3 rounded-lg bg-white/80 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400 transition w-full sm:w-auto"
              type="text"
              placeholder="Enter your handle"
            />
            <button
              onClick={createTree}
              className="bg-pink-400 hover:bg-pink-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300"
            >
              Claim your Bittree
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center items-center mt-12 md:mt-0">
          <Image
            src="/home.png"
            alt="Homepage visual"
            width={400}
            height={400}
            className="rounded-xl shadow-xl"
            priority
          />
        </div>
      </section>

      {/* Placeholder Section */}
      <section className="bg-red-700 min-h-screen flex items-center justify-center text-white text-3xl font-bold">
        Coming Soon...
      </section>
    </main>
  );
}