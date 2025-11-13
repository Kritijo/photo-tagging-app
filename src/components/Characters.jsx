import { useState, useEffect } from "react";

function Characters({ characterOptions }) {
  const [sprites, setSprites] = useState({});

  useEffect(() => {
    characterOptions.forEach(async (name) => {
      if (sprites[name]) return;
      try {
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );
        const data = await res.json();
        setSprites((prev) => ({
          ...prev,
          [name]: data.sprites.other["official-artwork"].front_default,
        }));
      } catch (err) {
        console.error(`Error fetching ${name}`, err);
      }
    });
  }, [characterOptions]);

  return (
    <div className="flex gap-3 items-center justify-center">
      {characterOptions.map((character) => (
        <div
          key={character}
          className="flex items-center justify-center rounded-full bg-gradient-to-br from-[#f66] to-[#f8dbab] border-r-2 border-b-2 border-black/90 shadow-md p-1 lg:p-2 transition-transform hover:scale-105"
        >
          {sprites[character] ? (
            <img
              src={sprites[character]}
              alt={character}
              className="w-10 h-10 lg:w-14 lg:h-14 rounded-full object-contain drop-shadow-sm"
            />
          ) : (
            <span className="text-xs font-josefin text-gray-700 px-2">
              {character}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default Characters;
