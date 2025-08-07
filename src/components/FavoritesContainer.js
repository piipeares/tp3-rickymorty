"use client";
import { useFav } from "@/context/FavContext";
import CharacterCard from "@/components/CharacterCard";
import Link from "next/link";

const FavoritesContainer = () => {
  const { favorites } = useFav();

  return (
    <div
      className="min-h-screen w-full relative px-4 py-10"
      style={{
        backgroundImage: "url('/fondo2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">Mis Favoritos 💛</h1>
          <Link
            href="/"
            className="bg-[#14b0c5] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1091a4] transition"
          >
            ← Volver al inicio
          </Link>
        </div>

        {favorites.length === 0 ? (
          <div className="max-w-3xl mx-auto bg-white/85 backdrop-blur-sm rounded-3xl p-1 border-4 border-[#14b0c5]">
            <div className="rounded-2xl border-4 border-[#dae74b] p-10 text-center">
              <p className="text-gray-800 text-lg mb-6">Todavía no tenés favoritos.</p>
              <Link
                href="/"
                className="inline-block bg-[#14b0c5] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1091a4] transition"
              >
                Explorar personajes
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-1 border-4 border-[#14b0c5]">
            <div className="rounded-2xl border-4 border-[#dae74b] p-6">
              <div className="grid grid-cols-12 gap-6">
                {favorites.map((char) => (
                  <CharacterCard key={char.id} character={char} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesContainer;