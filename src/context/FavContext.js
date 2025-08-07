"use client";
import { createContext, useContext, useState, useEffect } from "react";

const FavContext = createContext();

export const useFav = () => useContext(FavContext);

export const FavProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (character) => {
    const exists = favorites.some((fav) => fav.id === character.id);
    if (exists) {
      setFavorites((prev) => prev.filter((f) => f.id !== character.id));
    } else {
      setFavorites((prev) => [...prev, character]);
    }
  };

  return (
    <FavContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavContext.Provider>
  );
};