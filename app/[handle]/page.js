import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { handle } = params;

  const client = await clientPromise;
  const db = client.db("bittree");
  const collection = db.collection("links");

  const item = await collection.findOne({ handle });

  if (!item) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600 flex justify-center items-start py-16 px-4">
      <section className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md text-center">
        <img
          src={item.pic}
          alt={`${item.handle}'s profile picture`}
          className="w-24 h-24 rounded-full mx-auto shadow-md object-cover"
        />
        <h1 className="text-2xl font-bold text-gray-800 mt-4">@{item.handle}</h1>
        {item.desc && (
          <p className="text-gray-600 mt-2 mb-6">{item.desc}</p>
        )}
        <div className="space-y-4">
          {item.links?.map((linkItem, index) => (
            <Link key={index} href={linkItem.link} passHref>
              <div className="bg-gradient-to-r from-purple-300 to-indigo-300 hover:from-purple-400 hover:to-indigo-400 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 cursor-pointer">
                {linkItem.linktext}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}