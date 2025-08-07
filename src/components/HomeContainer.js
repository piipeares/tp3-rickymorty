"use client";
import CharacterGrid from "@/components/CharacterGrid";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useFav } from "@/context/FavContext";
import Link from "next/link";

const HomeContainer = () => {
  const BASE_URL = "https://rickandmortyapi.com/api/";
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [order, setOrder] = useState("az");
  const [page, setPage] = useState(1);

  const { favorites } = useFav();

  const getCharacters = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BASE_URL}character?page=${page}`);
      setCharacters(response.data.results);
      setLoading(false);
    } catch (error) {
      setError(true);
    }
  }, [page]);

  useEffect(() => {
    getCharacters();
  }, [getCharacters]);

  const filteredCharacters = characters
    .filter((char) => {
      const nameMatch = char.name.toLowerCase().includes(search.toLowerCase());
      const statusMatch = status === "all" || char.status === status;
      return nameMatch && statusMatch;
    })
    .sort((a, b) => {
      if (order === "az") return a.name.localeCompare(b.name);
      else return b.name.localeCompare(a.name);
    });

  return (
    <div className="min-h-screen bg-[#0b1120]">
      <section
        className="relative w-full bg-cover bg-center"
        style={{ backgroundImage: "url('/fondo.jpg')" }}
      >
        <div className="relative z-10 px-4">
          <div className="max-w-6xl mx-auto text-center pt-12">
            <h1 className="text-5xl font-extrabold text-white drop-shadow">
              Explorá el multiverso de Rick and Morty
            </h1>
            <p className="mt-3 text-lg text-white/90">
              Buscá personajes, filtrá por estado y descubrí tus favoritos
            </p>
          </div>

          <div className="max-w-4xl mx-auto mt-8 mb-16 bg-white/85 backdrop-blur-sm p-6 rounded-3xl shadow-md">
            <div className="text-center mb-6">
              <Link
                href="/favorites"
                className="inline-block bg-[#14b0c5] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1091a4] transition"
              >
                💛 Ver mis favoritos ({favorites.length})
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
              <input
                type="text"
                placeholder="Buscar por nombre..."
                className="p-3 rounded-lg border border-gray-400 w-full sm:w-[250px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                className="p-3 rounded-lg border border-gray-400 w-full sm:w-[200px]"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">Todos los estados</option>
                <option value="Alive">Alive 🟢</option>
                <option value="Dead">Dead 🔴</option>
                <option value="unknown">Unknown ⚪</option>
              </select>

              <select
                className="p-3 rounded-lg border border-gray-400 w-full sm:w-[200px]"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
              >
                <option value="az">Orden A-Z 🔼</option>
                <option value="za">Orden Z-A 🔽</option>
              </select>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0b1120]" />
      </section>

      <div className="px-4 pb-12">
        {!loading && <CharacterGrid characters={filteredCharacters} />}
        {loading && (
          <p className="text-center text-2xl text-[#14b0c5]">Loading...</p>
        )}
        {error && (
          <p className="text-center text-red-600">
            Error al cargar personajes.
          </p>
        )}

        <div className="flex justify-center my-10 gap-4">
          <button
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={page === 1}
            className="bg-[#14b0c5] text-white px-4 py-2 rounded hover:bg-[#1091a4] disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="px-4 py-2 text-lg font-semibold text-white">
            Página {page}
          </span>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="bg-[#14b0c5] text-white px-4 py-2 rounded hover:bg-[#1091a4]"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeContainer;
