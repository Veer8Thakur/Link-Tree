"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";

const Generate = () => {
  const searchParams = useSearchParams();

  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [handle, sethandle] = useState(searchParams.get("handle"));
  const [pic, setpic] = useState("");
  const [desc, setdesc] = useState("");

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks) =>
      initialLinks.map((item, i) => (i === index ? { link, linktext } : item))
    );
  };

  const addLink = () => {
    setLinks([...links, { link: "", linktext: "" }]);
  };

  const submitLinks = async () => {
    const raw = JSON.stringify({ links, handle, pic, desc });

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: raw,
      redirect: "follow",
    };

    try {
      const r = await fetch("http://localhost:3000/api/add", requestOptions);
      const result = await r.json();

      if (result.success) {
        toast.success(result.message);
        setLinks([{ link: "", linktext: "" }]);
        setpic("");
        sethandle("");
        setdesc("");
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="relative z-0 min-h-screen pt-[100px] bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-300 grid md:grid-cols-2 grid-cols-1 px-6">
      {/* Left Form Section */}
      <div className="flex justify-center items-center">
        <div className="bg-white/30 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-xl text-gray-900 space-y-8">
          <h1 className="text-4xl font-extrabold text-center text-purple-900">
            Create your Bittree
          </h1>

          {/* Step 1 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Step 1: Claim your Handle</h2>
            <input
              value={handle || ""}
              onChange={(e) => sethandle(e.target.value)}
              className="w-full px-4 py-3 rounded-full bg-white text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              type="text"
              placeholder="Choose a handle"
            />
          </div>

          {/* Step 2 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Step 2: Add Links</h2>
            {links.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-2 mb-3">
                <input
                  value={item.linktext || ""}
                  onChange={(e) =>
                    handleChange(index, item.link, e.target.value)
                  }
                  className="flex-1 px-4 py-2 rounded-full bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-400"
                  type="text"
                  placeholder="Link text"
                />
                <input
                  value={item.link || ""}
                  onChange={(e) =>
                    handleChange(index, e.target.value, item.linktext)
                  }
                  className="flex-1 px-4 py-2 rounded-full bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-400"
                  type="text"
                  placeholder="Link URL"
                />
              </div>
            ))}
            <button
              onClick={addLink}
              className="mt-2 bg-purple-800 hover:bg-purple-900 text-white font-bold py-2 px-6 rounded-full transition"
            >
              + Add Link
            </button>
          </div>

          {/* Step 3 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Step 3: Add Picture & Description</h2>
            <input
              value={pic || ""}
              onChange={(e) => setpic(e.target.value)}
              className="w-full px-4 py-2 mb-3 rounded-full bg-white text-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type="text"
              placeholder="Picture URL"
            />
            <input
              value={desc || ""}
              onChange={(e) => setdesc(e.target.value)}
              className="w-full px-4 py-2 mb-3 rounded-full bg-white text-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type="text"
              placeholder="Description"
            />
            <button
              disabled={!pic || !handle || !links[0].linktext}
              onClick={submitLinks}
              className={`w-full py-3 font-bold rounded-full transition ${
                !pic || !handle || !links[0].linktext
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-700 hover:bg-indigo-800 text-white"
              }`}
            >
              Create your Bittree
            </button>
          </div>
        </div>
      </div>

      {/* Right Image Section */}
      <div className="flex justify-center items-center">
        <img
          className="max-h-[80vh] object-contain rounded-xl shadow-lg"
          src="/generate.png"
          alt="Generate your links"
        />
      </div>

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default Generate;