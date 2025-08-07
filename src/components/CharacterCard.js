"use client";
import Image from "next/image";
import Link from "next/link";
import { useFav } from "@/context/FavContext";

const CharacterCard = ({ character }) => {
  const { favorites, toggleFavorite } = useFav();
  const isFav = favorites.some((f) => f.id === character.id);

  return (
    <article className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
      <div
        className="h-[480px] rounded-3xl p-4 shadow-lg hover:shadow-xl transition-all flex flex-col"
        style={{
          backgroundImage: `
      repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 2px, transparent 2px, transparent 8px),
      linear-gradient(135deg, #14b0c5, #0d8fa0)
    `,
          backgroundSize: "100% 100%",
        }}
      >
        <div className="relative w-full h-48 md:h-56 rounded-xl overflow-hidden">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <h2 className="text-white text-xl font-bold mt-3 line-clamp-2">
          {character.name}
        </h2>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={`px-2 py-1 rounded-full text-xs font-semibold ${
              character.status === "Alive"
                ? "bg-green-600 text-white"
                : character.status === "Dead"
                ? "bg-red-600 text-white"
                : "bg-gray-400 text-white"
            }`}
          >
            {character.status}
          </span>
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-white/20 text-white">
            {character.species}
          </span>
        </div>

        <p className="text-white/90 mt-2 text-sm line-clamp-1">
          Origen: {character.origin.name}
        </p>

        <div className="mt-auto">
          <button
            onClick={() => toggleFavorite(character)}
            className={`text-2xl ${
              isFav ? "text-yellow-400" : "text-white"
            } hover:scale-110 transition`}
            aria-label="Agregar a favoritos"
          >
            {isFav ? "💛" : "🤍"}
          </button>

          <Link
            href={`/character/${character.id}`}
            className="mt-3 block bg-[#dae74b] text-black text-center rounded-2xl p-3 font-semibold hover:bg-amber-200 transition"
          >
            Ver Detalles
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CharacterCard;
