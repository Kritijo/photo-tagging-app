import { useState, useEffect } from "react";

export function useSprites(characterNames = []) {
  const [sprites, setSprites] = useState({});

  useEffect(() => {
    characterNames.forEach(async (name) => {
      if (sprites[name]) return;

      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await res.json();
        setSprites((prev) => ({
          ...prev,
          [name]: data.sprites.other["official-artwork"].front_default,
        }));
      } catch (err) {
        console.error(`Error fetching ${name}`, err);
      }
    });
  }, [characterNames]);

  return sprites;
}
