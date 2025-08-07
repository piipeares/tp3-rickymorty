"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { useFav } from "@/context/FavContext";

const CharacterCardSingle = ({ character }) => {
  const [episodes, setEpisodes] = useState([]);
  const { favorites, toggleFavorite } = useFav();
  const isFav = favorites.some((f) => f.id === character.id);

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        const episodeUrls = character.episode;
        const requests = episodeUrls.map((url) => axios.get(url));
        const responses = await Promise.all(requests);
        setEpisodes(responses.map((res) => res.data));
      } catch (error) {
        console.error("Error al cargar episodios", error);
      }
    };

    fetchEpisodes();
  }, [character]);

  const statusGradients = {
    Alive: "from-green-300/80 via-transparent to-green-300/80",
    Dead: "from-red-300/80 via-transparent to-red-300/80",
    unknown: "from-gray-400/80 via-transparent to-gray-400/80",
  };

  const creationDate = dayjs(character.created).format("DD/MM/YYYY");

  return (
    <div
      className="min-h-screen w-full relative flex flex-col"
      style={{
        backgroundImage: `url('/fondo.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-b ${statusGradients[character.status]}`}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t ${statusGradients[character.status]}`}
      />
      <div className="relative z-10 py-8 px-4">
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <Link
            href="/"
            className="bg-[#14b0c5] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1091a4] transition"
          >
            ← Volver al inicio
          </Link>

          <button
            onClick={() => toggleFavorite(character)}
            className={`font-semibold px-6 py-3 rounded-xl transition ${
              isFav
                ? "bg-yellow-400 text-black hover:bg-yellow-500"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            {isFav ? "💛 Quitar de favoritos" : "🤍 Agregar a favoritos"}
          </button>

          <Link
            href="/favorites"
            className="bg-[#14b0c5] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1091a4] transition"
          >
            📂 Ver favoritos
          </Link>
        </div>

        <div className="max-w-5xl mx-auto bg-white text-gray-800 rounded-3xl shadow-2xl p-1 border-4 border-[#14b0c5]">
          <div className="rounded-2xl border-4 border-[#dae74b] p-8 md:flex md:gap-10">
            <div className="md:w-1/3 w-full flex flex-col items-center text-center">
              <Image
                src={character.image}
                alt={character.name}
                width={300}
                height={300}
                className="rounded-2xl mb-4"
              />
              <span className="text-sm text-gray-500">
                Creado el {creationDate}
              </span>
            </div>

            <div className="md:w-2/3 w-full">
              <h1 className="text-4xl font-bold mb-4">{character.name}</h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-base">
                <p>
                  <strong>Estado:</strong>{" "}
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-sm font-semibold ${
                      character.status === "Alive"
                        ? "bg-green-600 text-white"
                        : character.status === "Dead"
                        ? "bg-red-600 text-white"
                        : "bg-gray-400 text-white"
                    }`}
                  >
                    {character.status}
                  </span>
                </p>
                <p>
                  <strong>Especie:</strong> {character.species}
                </p>
                <p>
                  <strong>Género:</strong> {character.gender}
                </p>
                <p>
                  <strong>Origen:</strong> {character.origin.name}
                </p>
                <p>
                  <strong>Ubicación actual:</strong> {character.location.name}
                </p>
                <p>
                  <strong>Total de episodios:</strong>{" "}
                  {character.episode.length}
                </p>
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">Episodios</h2>
                <div className="overflow-x-auto max-h-[300px] overflow-y-auto rounded-lg border border-gray-200">
                  <table className="min-w-full text-sm text-left text-gray-700">
                    <thead className="bg-[#14b0c5] text-white sticky top-0">
                      <tr>
                        <th scope="col" className="px-4 py-2">
                          #
                        </th>
                        <th scope="col" className="px-4 py-2">
                          Código
                        </th>
                        <th scope="col" className="px-4 py-2">
                          Nombre
                        </th>
                        <th scope="col" className="px-4 py-2">
                          Emitido
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {episodes.map((ep, index) => (
                        <tr
                          key={ep.id}
                          className="border-b hover:bg-gray-100"
                        >
                          <td className="px-4 py-2">{index + 1}</td>
                          <td className="px-4 py-2">{ep.episode}</td>
                          <td className="px-4 py-2">{ep.name}</td>
                          <td className="px-4 py-2">
                            {dayjs(ep.air_date).format("DD/MM/YYYY")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default CharacterCardSingle;